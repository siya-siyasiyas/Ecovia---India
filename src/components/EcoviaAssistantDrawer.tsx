import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Check,
  ExternalLink,
  Loader2,
  Mic,
  MicOff,
  PhoneCall,
  RotateCcw,
  Send,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { HazardType } from '../types/climate';
import { IMD_RSMC_URL } from '../data/cycloneData';
import { useLanguage } from '../i18n/LanguageContext';
import { useVoiceAssistant } from '../hooks/useVoiceAssistant';
import {
  buildSpeakableDailyBrief,
  sendAssistantMessage,
  type AssistantAction,
  type AssistantMessage,
  type EcoviaAssistantContext,
} from '../services/assistantService';

interface EcoviaAssistantDrawerProps {
  open: boolean;
  onClose: () => void;
  context: EcoviaAssistantContext;
  onExecuteAction: (action: AssistantAction) => void;
  onSwitchHazard?: (hazard: HazardType) => void;
}

function makeMessageId(): string {
  return `msg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export function EcoviaAssistantDrawer({
  open,
  onClose,
  context,
  onExecuteAction,
}: EcoviaAssistantDrawerProps) {
  const { lang, t } = useLanguage();
  const voice = useVoiceAssistant(lang);

  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lastFallback, setLastFallback] = useState(false);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) {
      voice.stopListening();
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const weatherBadge =
    context.weather.source === 'live'
      ? t.weatherCache.statusLive
      : context.weather.source === 'cache'
      ? t.weatherCache.statusCached.replace('{min}', String(context.weather.cacheAgeMinutes))
      : context.weather.source === 'offline-cache'
      ? t.weatherCache.statusOfflineCached
      : t.pinned.telemetryBaseline;

  const handleSend = async (rawText?: string) => {
    const text = (rawText ?? input).trim();
    if (!text || loading) return;

    const userMsg: AssistantMessage = {
      id: makeMessageId(),
      role: 'user',
      text,
      timestamp: Date.now(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);
    voice.clearMicError();

    const result = await sendAssistantMessage({
      message: text,
      lang,
      context,
      history: nextHistory,
      t,
    });

    const assistantMsg: AssistantMessage = {
      id: makeMessageId(),
      role: 'assistant',
      text: result.reply,
      source: result.source,
      citations: result.citations,
      suggestedActions: result.suggestedActions,
      timestamp: Date.now(),
    };

    setLastFallback(result.source === 'local-fallback');
    setMessages((prev) => [...prev, assistantMsg]);
    setLoading(false);

    if (!voice.muted && voice.ttsSupported) {
      voice.speak(result.reply, assistantMsg.id, lang);
    }
  };

  const handleMicToggle = () => {
    if (voice.listening) {
      voice.stopListening();
      return;
    }
    voice.startListening((transcript) => {
      setInput(transcript);
      void handleSend(transcript);
    });
  };

  const handleActionClick = (action: AssistantAction, msgId: string) => {
    onExecuteAction(action);
    if (action.type === 'copy_announcement') {
      setCopiedId(msgId);
      window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const handleReadBrief = () => {
    if (voice.speaking && voice.activeSpeechId === 'quick-brief') {
      voice.stopSpeaking();
      return;
    }
    voice.speak(buildSpeakableDailyBrief(context, t), 'quick-brief', lang);
  };

  const handleReadAlert = () => {
    if (!context.cycloneFeed.proximitySummary) return;
    if (voice.speaking && voice.activeSpeechId === 'quick-alert') {
      voice.stopSpeaking();
      return;
    }
    voice.speak(
      `${t.cyclone.bannerActiveTitle}. ${context.cycloneFeed.proximitySummary}. ${t.assistant.helpline112}.`,
      'quick-alert',
      lang
    );
  };

  const micErrorMsg =
    voice.micError === 'unsupported'
      ? t.assistant.micUnsupported
      : voice.micError === 'denied'
      ? t.assistant.micDenied
      : voice.micError === 'error'
      ? t.assistant.micError
      : null;

  return (
    <div
      className="fixed inset-0 z-[1300] flex justify-end bg-black/35"
      role="dialog"
      aria-modal="true"
      aria-label={t.assistant.drawerTitle}
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[440px] h-full flex flex-col bg-[var(--bg-surface)] border-l border-[var(--border-strong)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top editorial header */}
        <div className="px-4 py-3 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] border-t-[3px] border-t-[var(--forest)] flex items-start justify-between gap-2 shrink-0">
          <div className="flex items-start gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-[2px] bg-[var(--forest)] text-[#F3F0E7] flex items-center justify-center shrink-0 mt-0.5">
              <Bot className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-sm font-bold text-[var(--ink)] truncate">
                  {t.assistant.drawerTitle}
                </h2>
                <span className="font-mono-tech text-[9px] uppercase px-1.5 py-0.5 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-muted)] shrink-0">
                  {voice.locale}
                </span>
              </div>
              <p className="text-[11px] text-[var(--ink-secondary)] leading-snug mt-0.5">
                {t.assistant.drawerSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={voice.toggleMute}
              title={voice.muted ? t.assistant.unmuteLabel : t.assistant.muteLabel}
              aria-label={voice.muted ? t.assistant.unmuteLabel : t.assistant.muteLabel}
              className={`h-8 w-8 inline-flex items-center justify-center border rounded-[2px] cursor-pointer transition-colors ${
                voice.muted
                  ? 'border-[#C05633] bg-[color-mix(in_srgb,#C05633_12%,transparent)] text-[#C05633]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              {voice.muted ? (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  voice.stopSpeaking();
                  setMessages([]);
                  setLastFallback(false);
                }}
                title={t.assistant.clearChatLabel}
                aria-label={t.assistant.clearChatLabel}
                className="h-8 w-8 inline-flex items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--ink)] rounded-[2px] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={t.assistant.closeLabel}
              className="h-8 w-8 inline-flex items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--ink)] rounded-[2px] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Always-visible Emergency Guardrail strip */}
        <div className="px-4 py-2 border-b border-[var(--border-hairline)] bg-[color-mix(in_srgb,#C05633_9%,var(--bg-surface))] flex flex-wrap items-center justify-between gap-2 text-[10.5px] shrink-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech font-semibold text-[#A34129] dark:text-[#F2A38F]">
            <a href="tel:112" className="inline-flex items-center gap-1 hover:underline">
              <PhoneCall className="w-3 h-3" aria-hidden="true" />
              {t.assistant.helpline112}
            </a>
            <a href="tel:108" className="inline-flex items-center gap-1 hover:underline">
              {t.assistant.helpline108}
            </a>
          </div>
          <a
            href={IMD_RSMC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono-tech font-medium text-[var(--forest)] hover:underline whitespace-nowrap"
          >
            {t.assistant.rsmcLink}
            <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
          </a>
        </div>

        {/* Live grounded state snapshot strip */}
        <div className="px-4 py-2 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1.5 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[9.5px] text-[var(--ink-secondary)]">
            <span className="px-1.5 py-0.5 border border-[var(--border-strong)] bg-[var(--bg-elevated)] rounded-[2px] font-semibold text-[var(--ink)]">
              {context.location.name}
            </span>
            <span className="px-1.5 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[2px]">
              {t.hazards[context.activeHazard]}
            </span>
            <span className="px-1.5 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[2px]">
              {weatherBadge}
            </span>
            <span className="px-1.5 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[2px]">
              GDACS: {context.cycloneFeed.source}
            </span>
            {context.activePin && (
              <span className="px-1.5 py-0.5 border border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_10%,transparent)] text-[var(--forest)] rounded-[2px] font-semibold">
                {t.pinned.pinTypes[context.activePin.type]}: {context.activePin.label}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[9px] text-[var(--ink-muted)]">
              {t.assistant.baselineTag}
            </span>

            {voice.ttsSupported && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReadBrief}
                  disabled={voice.muted}
                  className="px-2 py-0.5 text-[10px] font-mono-tech border border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] text-[var(--ink)] rounded-[2px] inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  {voice.speaking && voice.activeSpeechId === 'quick-brief' ? (
                    <Square className="w-2.5 h-2.5 text-[#C05633]" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-2.5 h-2.5 text-[var(--forest)]" aria-hidden="true" />
                  )}
                  <span>{t.assistant.readBriefQuickBtn}</span>
                </button>
                {context.cycloneFeed.proximitySummary && (
                  <button
                    type="button"
                    onClick={handleReadAlert}
                    disabled={voice.muted}
                    className="px-2 py-0.5 text-[10px] font-mono-tech border border-[#C05633] bg-[color-mix(in_srgb,#C05633_10%,var(--bg-elevated))] text-[#C05633] rounded-[2px] inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    {voice.speaking && voice.activeSpeechId === 'quick-alert' ? (
                      <Square className="w-2.5 h-2.5" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="w-2.5 h-2.5" aria-hidden="true" />
                    )}
                    <span>{t.assistant.readAlertQuickBtn}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Fallback notice if offline or live API unavailable */}
        {lastFallback && (
          <div className="px-4 py-1.5 border-b border-[var(--border-hairline)] bg-[var(--status-caution-bg)] text-[10.5px] font-mono-tech text-[var(--status-caution)] flex items-center gap-1.5 shrink-0">
            <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{t.assistant.fallbackNotice}</span>
          </div>
        )}

        {/* Chat message stream */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-[var(--bg-canvas)]">
          {/* Welcome card */}
          <div className="p-3 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] rounded-[2px] text-xs text-[var(--ink-secondary)] leading-relaxed">
            {t.assistant.welcomeMessage}
          </div>

          {/* Starter chips */}
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
              {t.assistant.starterTitle}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                t.assistant.starterPinRisk,
                t.assistant.starterCyclone,
                t.assistant.starterWhatsapp,
              ].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading}
                  onClick={() => void handleSend(prompt)}
                  className="px-2.5 py-1.5 text-[11px] font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--forest)] hover:text-[var(--forest)] text-[var(--ink)] rounded-[2px] cursor-pointer transition-colors disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[92%] p-3 rounded-[2px] border text-xs leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[var(--forest)] text-[#F3F0E7] border-[var(--forest)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--ink)] border-[var(--border-strong)]'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="flex items-center justify-between gap-2 mb-1.5 pb-1 border-b border-[var(--border-hairline)]">
                    <span
                      className={`font-mono-tech text-[9px] uppercase tracking-[0.05em] px-1.5 py-0.5 rounded-[2px] border font-semibold ${
                        msg.source === 'ai'
                          ? 'border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_10%,transparent)] text-[var(--forest)]'
                          : 'border-[#B57B1B] bg-[var(--status-caution-bg)] text-[#8F6012]'
                      }`}
                    >
                      {msg.source === 'ai'
                        ? t.assistant.groundedTag
                        : t.assistant.offlineTag}
                    </span>

                    {voice.ttsSupported && (
                      <button
                        type="button"
                        onClick={() => {
                          if (voice.speaking && voice.activeSpeechId === msg.id) {
                            voice.stopSpeaking();
                          } else {
                            voice.speak(msg.text, msg.id, lang);
                          }
                        }}
                        disabled={voice.muted}
                        className="inline-flex items-center gap-1 font-mono-tech text-[9.5px] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer disabled:opacity-40"
                      >
                        {voice.speaking && voice.activeSpeechId === msg.id ? (
                          <>
                            <Square className="w-2.5 h-2.5 text-[#C05633]" aria-hidden="true" />
                            <span>{t.assistant.stopSpeakingLabel}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-2.5 h-2.5" aria-hidden="true" />
                            <span>{t.assistant.readAloudLabel}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}

                <div>{msg.text}</div>

                {msg.role === 'assistant' &&
                  msg.citations &&
                  msg.citations.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {msg.citations.map((cit, i) => (
                        <span
                          key={i}
                          className="font-mono-tech text-[9px] px-1.5 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] rounded-[2px]"
                        >
                          {cit}
                        </span>
                      ))}
                    </div>
                  )}

                {msg.role === 'assistant' &&
                  msg.suggestedActions &&
                  msg.suggestedActions.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[var(--border-hairline)] flex flex-wrap gap-1.5">
                      {msg.suggestedActions.map((act, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleActionClick(act, msg.id)}
                          className="px-2 py-1 text-[10.5px] font-semibold border border-[#C05633] bg-[color-mix(in_srgb,#C05633_10%,var(--bg-surface))] hover:bg-[#C05633] hover:text-[#FAF8F2] text-[#C05633] rounded-[2px] inline-flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          {act.type === 'copy_announcement' && copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3" aria-hidden="true" />
                              <span>{t.assistant.copiedNotice}</span>
                            </>
                          ) : (
                            <span>{act.label}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--ink-muted)] py-1">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--forest)]" aria-hidden="true" />
              <span>{t.assistant.thinkingLabel}</span>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Voice error / fallback strip */}
        {micErrorMsg && (
          <div className="px-4 py-1.5 border-t border-[var(--border-hairline)] bg-[var(--status-caution-bg)] text-[10.5px] text-[var(--status-caution)] font-medium shrink-0">
            {micErrorMsg}
          </div>
        )}

        {/* Composer: Push-to-talk Mic + Text fallback */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSend();
          }}
          className="px-3.5 py-3 border-t border-[var(--border-strong)] bg-[var(--bg-elevated)] flex items-center gap-2 shrink-0"
        >
          <button
            type="button"
            onClick={handleMicToggle}
            title={
              !voice.sttSupported
                ? t.assistant.micUnsupported
                : voice.listening
                ? t.assistant.micStopLabel
                : `${t.assistant.micStartLabel} (${voice.locale})`
            }
            aria-label={
              voice.listening ? t.assistant.micStopLabel : t.assistant.micStartLabel
            }
            aria-pressed={voice.listening}
            className={`h-9 w-9 inline-flex items-center justify-center rounded-[2px] border shrink-0 cursor-pointer transition-colors ${
              voice.listening
                ? 'bg-[#C05633] border-[#8D3B20] text-[#FAF8F2]'
                : !voice.sttSupported
                ? 'bg-[var(--bg-surface)] border-[var(--border-hairline)] text-[var(--ink-muted)]'
                : 'bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--forest)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            {voice.listening ? (
              <MicOff className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Mic className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              voice.listening
                ? t.assistant.micListeningLabel
                : t.assistant.inputPlaceholder
            }
            maxLength={600}
            className="flex-1 h-9 px-3 text-xs border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink)] rounded-[2px] focus:outline-none focus:border-[var(--forest)] min-w-0"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label={t.assistant.sendLabel}
            className="h-9 px-3 rounded-[2px] bg-[var(--forest)] hover:opacity-90 disabled:opacity-45 text-[#F3F0E7] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.assistant.sendLabel}</span>
          </button>
        </form>
      </aside>
    </div>
  );
}
