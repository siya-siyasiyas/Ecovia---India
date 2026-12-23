import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  buildClimateSnapshot,
  CLIMATE_SNAPSHOT_CACHE_CONTROL,
} from './api/climate-snapshot.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const ALLOWED_LANGS = new Set(['en', 'hi', 'te', 'ta', 'bn', 'mr']);
const ALLOWED_HAZARDS = new Set(['heat', 'flood', 'drought', 'cyclone']);
const ALLOWED_ACTION_TYPES = new Set([
  'switch_hazard',
  'focus_city',
  'focus_pin',
  'open_emergency_step2',
  'open_emergency_step3',
  'copy_announcement',
]);

const LANG_NAMES: Record<string, string> = {
  en: 'English (India)',
  hi: 'Hindi (हिन्दी)',
  te: 'Telugu (తెలుగు)',
  ta: 'Tamil (தமிழ்)',
  bn: 'Bengali (বাংলা)',
  mr: 'Marathi (मराठी)',
};

const apiKey = process.env.GEMINI_API_KEY?.trim();
const ai =
  apiKey && apiKey !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      })
    : null;

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

interface AssistantActionPayload {
  type: string;
  label: string;
  value?: string;
}

function sanitizeActions(raw: unknown): AssistantActionPayload[] {
  if (!Array.isArray(raw)) return [];
  const out: AssistantActionPayload[] = [];
  for (const item of raw.slice(0, 4)) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as { type?: unknown; label?: unknown; value?: unknown };
    if (typeof obj.type !== 'string' || !ALLOWED_ACTION_TYPES.has(obj.type)) continue;
    if (typeof obj.label !== 'string' || !obj.label.trim()) continue;
    const clean: AssistantActionPayload = {
      type: obj.type,
      label: obj.label.trim().slice(0, 48),
    };
    if (obj.type === 'switch_hazard' && typeof obj.value === 'string' && ALLOWED_HAZARDS.has(obj.value)) {
      clean.value = obj.value;
    } else if (obj.type === 'focus_city' && typeof obj.value === 'string' && obj.value.length <= 40) {
      clean.value = obj.value.replace(/[^a-z0-9_-]/gi, '');
    } else if (obj.type === 'focus_pin' && typeof obj.value === 'string' && obj.value.length <= 64) {
      clean.value = obj.value.replace(/[^a-z0-9_-]/gi, '');
    }
    out.push(clean);
  }
  return out;
}

function sanitizeCitations(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
    .map((x) => x.trim().slice(0, 80))
    .slice(0, 5);
}

app.get('/api/climate-snapshot', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', CLIMATE_SNAPSHOT_CACHE_CONTROL);
  res.json(buildClimateSnapshot());
});

app.get('/api/assistant/health', (_req: Request, res: Response) => {
  res.json({ ok: true, configured: Boolean(ai) });
});

app.post('/api/assistant', async (req: Request, res: Response) => {
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server.',
      code: 'KEY_MISSING',
    });
    return;
  }

  const body = req.body as {
    message?: unknown;
    lang?: unknown;
    context?: unknown;
    history?: unknown;
  };

  const message =
    typeof body?.message === 'string' ? body.message.trim().slice(0, 600) : '';
  if (!message) {
    res.status(400).json({ error: 'Message is required.' });
    return;
  }

  const lang =
    typeof body?.lang === 'string' && ALLOWED_LANGS.has(body.lang)
      ? body.lang
      : 'en';

  const contextJson = (() => {
    try {
      const serialized = JSON.stringify(body?.context ?? {});
      return serialized.slice(0, 8000);
    } catch {
      return '{}';
    }
  })();

  const historyLines = Array.isArray(body?.history)
    ? body.history
        .slice(-4)
        .filter(
          (m): m is { role: string; text: string } =>
            Boolean(m) &&
            typeof m === 'object' &&
            (m.role === 'user' || m.role === 'assistant') &&
            typeof m.text === 'string'
        )
        .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text.slice(0, 300)}`)
        .join('\n')
    : '';

  const systemInstruction = [
    'You are ECOVIA Assistant, a concise, grounded climate-risk and community-preparedness guide for India.',
    `Always respond in ${LANG_NAMES[lang] || 'English (India)'}.`,
    'GROUNDING RULES (STRICT):',
    '- Use ONLY the numbers, cache ages, bearings, distances, facilities, cyclones, and alerts provided in the ECOVIA_STATE_SNAPSHOT JSON.',
    '- NEVER invent or fabricate live weather readings, river levels, cyclone wind speeds, landfall times, or official evacuation/closure orders.',
    '- If a live reading is missing or stale, explicitly state that it is cached/offline or absent.',
    '- Clearly label 1991–2020 / 2019–2024 figures as illustrative planning baseline.',
    '- Always distinguish illustrative/sample watch tracks from real live GDACS advisories.',
    '- For urgent life-safety emergencies, direct the user to 112 (National Emergency), 108 (Ambulance), and IMD RSMC New Delhi (https://rsmcnewdelhi.imd.gov.in/).',
    '- Keep replies scannable, practical, and under 140 words unless drafting a 3-bullet WhatsApp alert.',
    '- Suggest 0 to 3 safe UI actions strictly from these types: switch_hazard (value: heat|flood|drought|cyclone), focus_city (value: districtId from snapshot), focus_pin (value: activePin.id), open_emergency_step2, open_emergency_step3, copy_announcement.',
  ].join('\n');

  const prompt = [
    `ECOVIA_STATE_SNAPSHOT:\n${contextJson}`,
    historyLines ? `RECENT_CONVERSATION:\n${historyLines}` : '',
    `USER_QUESTION:\n${message}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction: systemInstruction,
      generation_config: {
        thinking_level: 'low',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            reply: {
              type: 'string',
              description: 'Grounded, concise reply in the requested language.',
            },
            citations: {
              type: 'array',
              items: { type: 'string' },
              description: 'Short provenance labels echoed from the snapshot.',
            },
            suggestedActions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  type: {
                    type: 'string',
                    description:
                      'One of switch_hazard, focus_city, focus_pin, open_emergency_step2, open_emergency_step3, copy_announcement',
                  },
                  label: { type: 'string' },
                  value: { type: 'string' },
                },
                required: ['type', 'label'],
              },
            },
          },
          required: ['reply'],
        },
      },
      store: false,
    });

    const rawText = interaction.output_text?.trim() ?? '';
    if (!rawText) {
      res.status(502).json({ error: 'Empty response from assistant model.' });
      return;
    }

    let parsed: {
      reply?: unknown;
      citations?: unknown;
      suggestedActions?: unknown;
    } | null = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { reply: rawText, citations: [], suggestedActions: [] };
    }

    const reply =
      typeof parsed?.reply === 'string' && parsed.reply.trim()
        ? parsed.reply.trim()
        : rawText;

    res.json({
      reply,
      citations: sanitizeCitations(parsed?.citations),
      suggestedActions: sanitizeActions(parsed?.suggestedActions),
      model: 'gemini-helium',
    });
  } catch (err) {
    const status =
      typeof (err as { status?: number })?.status === 'number'
        ? (err as { status: number }).status
        : 502;
    console.error('[ECOVIA /api/assistant] upstream error:', status);
    res.status(status === 429 ? 429 : 502).json({
      error:
        status === 429
          ? 'Rate limit reached. Please try again shortly.'
          : 'Assistant service temporarily unavailable.',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (isProd) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ECOVIA server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start ECOVIA server:', err);
  process.exit(1);
});
