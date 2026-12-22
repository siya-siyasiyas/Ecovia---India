import type {
  CycloneEvent,
  DistrictComputedMetrics,
  DistrictRecord,
  FacilityRecord,
  HazardType,
  LiveWeatherData,
  PinnedPlace,
  UserRole,
} from '../types/climate';
import type { WeatherCacheSource } from '../data/dataProvider';
import { formatDistanceKm } from '../data/cycloneData';
import type { ProximityAlert } from './cycloneFeedAdapter';
import { evaluatePinDailyRisk, PIN_TYPE_TO_ROLE } from './pinnedPlaces';
import type { LanguageCode, TranslationDict } from '../i18n/translations';

export type AssistantActionType =
  | 'switch_hazard'
  | 'focus_city'
  | 'focus_pin'
  | 'open_emergency_step2'
  | 'open_emergency_step3'
  | 'copy_announcement';

export interface AssistantAction {
  type: AssistantActionType;
  label: string;
  value?: string;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'ai' | 'local-fallback';
  citations?: string[];
  suggestedActions?: AssistantAction[];
  timestamp: number;
}

export interface EcoviaAssistantContext {
  location: {
    districtId: string;
    name: string;
    state: string;
    isAllIndia: boolean;
    referencePeriod: string;
  };
  activeHazard: HazardType;
  activeRole: UserRole;
  baselineTag: string;
  weather: {
    source: WeatherCacheSource | 'unavailable';
    cacheAgeMinutes: number;
    temperatureC?: number;
    humidityPct?: number;
    precipitationMm?: number;
    windSpeedKmh?: number;
    observedAt?: string;
  };
  metrics: {
    facilitiesMonitored: number;
    directExposureCount: number;
    routeBottleneckCount: number;
    routeOnlyExposureCount: number;
  };
  cycloneFeed: {
    source: 'live' | 'cached' | 'offline';
    cacheAgeMinutes: number;
    liveCount: number;
    activeProximityAlertCount: number;
    nearest?: {
      name: string;
      basin: string;
      category: string;
      windSpeedKmh: number;
      distanceKm: number;
      bearingCardinal: string;
      bearingDeg: number;
      isIllustrative: boolean;
    };
    proximitySummary?: string;
  };
  activePin: {
    id: string;
    type: PinnedPlace['type'];
    label: string;
    riskTier: string;
    nearestFacility?: string;
    nearestFacilityDistKm?: number;
    nearestFacilityBearing?: string;
    nearestBottleneck?: string;
    nearestBottleneckDistKm?: number;
  } | null;
  topChecklistActions: string[];
}

export function buildAssistantContext(params: {
  district: DistrictRecord;
  isNationalView: boolean;
  activeHazard: HazardType;
  activeRole: UserRole;
  metrics: DistrictComputedMetrics;
  weather: LiveWeatherData | null;
  weatherSource: WeatherCacheSource | null;
  weatherCacheAgeMin: number;
  cycloneSource: 'live' | 'cached' | 'offline';
  cycloneCacheAgeMin: number;
  liveCyclones: CycloneEvent[];
  mapCyclones: CycloneEvent[];
  proximityAlerts: ProximityAlert[];
  activePin: PinnedPlace | null;
  allDistricts: DistrictRecord[];
  allFacilities: FacilityRecord[];
  cycloneThresholdKm: number;
  t: TranslationDict;
}): EcoviaAssistantContext {
  const {
    district,
    isNationalView,
    activeHazard,
    activeRole,
    metrics,
    weather,
    weatherSource,
    weatherCacheAgeMin,
    cycloneSource,
    cycloneCacheAgeMin,
    liveCyclones,
    mapCyclones,
    proximityAlerts,
    activePin,
    allDistricts,
    allFacilities,
    cycloneThresholdKm,
    t,
  } = params;

  const pinEval = activePin
    ? evaluatePinDailyRisk({
        pin: activePin,
        activeHazard,
        districts: allDistricts,
        facilities: allFacilities,
        cyclones: mapCyclones,
        cycloneThresholdKm,
        weather,
        weatherSource,
      })
    : null;

  const nearestCyc = pinEval?.nearestCyclone ?? null;
  const effectiveRole = activePin ? PIN_TYPE_TO_ROLE[activePin.type] : activeRole;
  const checklist = activePin
    ? t.pinned.actions[activePin.type][activeHazard]
    : [t.announcement.roleActions[effectiveRole][activeHazard]];

  const topAlert = proximityAlerts[0];

  return {
    location: {
      districtId: district.id,
      name: isNationalView ? t.topbar.allIndiaOption : district.name,
      state: isNationalView ? 'India' : district.state,
      isAllIndia: isNationalView,
      referencePeriod: district.referencePeriod,
    },
    activeHazard,
    activeRole: effectiveRole,
    baselineTag: t.assistant.baselineTag,
    weather: weather
      ? {
          source: weatherSource ?? 'cache',
          cacheAgeMinutes: weatherCacheAgeMin,
          temperatureC: Number(weather.temperatureC.toFixed(1)),
          humidityPct: Math.round(weather.humidityPct),
          precipitationMm: Number(weather.precipitationMm.toFixed(1)),
          windSpeedKmh: Number(weather.windSpeedKmh.toFixed(1)),
          observedAt: weather.observedAt,
        }
      : {
          source: 'unavailable',
          cacheAgeMinutes: 0,
        },
    metrics: {
      facilitiesMonitored: metrics.facilitiesMonitored,
      directExposureCount: metrics.directExposureCount,
      routeBottleneckCount: metrics.routeBottleneckCount,
      routeOnlyExposureCount: metrics.routeOnlyExposureCount,
    },
    cycloneFeed: {
      source: cycloneSource,
      cacheAgeMinutes: cycloneCacheAgeMin,
      liveCount: liveCyclones.length,
      activeProximityAlertCount: proximityAlerts.length,
      nearest: nearestCyc
        ? {
            name: nearestCyc.item.name,
            basin: nearestCyc.item.basin,
            category: nearestCyc.item.category,
            windSpeedKmh: nearestCyc.item.windSpeedKmh,
            distanceKm: Math.round(nearestCyc.distanceKm),
            bearingCardinal: nearestCyc.cardinal,
            bearingDeg: Math.round(nearestCyc.bearingDeg),
            isIllustrative: nearestCyc.item.isIllustrative,
          }
        : undefined,
      proximitySummary: topAlert
        ? `${topAlert.name} (${formatDistanceKm(topAlert.distanceKm)}, ${topAlert.bearingCardinal} ${Math.round(topAlert.bearingDeg)}°)`
        : undefined,
    },
    activePin: activePin && pinEval
      ? {
          id: activePin.id,
          type: activePin.type,
          label: activePin.label,
          riskTier: pinEval.riskTier,
          nearestFacility: pinEval.nearestFacility?.item.name,
          nearestFacilityDistKm: pinEval.nearestFacility
            ? Number(pinEval.nearestFacility.distanceKm.toFixed(1))
            : undefined,
          nearestFacilityBearing: pinEval.nearestFacility
            ? `${pinEval.nearestFacility.cardinal} ${Math.round(pinEval.nearestFacility.bearingDeg)}°`
            : undefined,
          nearestBottleneck: pinEval.nearestBottleneck?.item.feederCorridor.name,
          nearestBottleneckDistKm: pinEval.nearestBottleneck
            ? Number(pinEval.nearestBottleneck.distanceKm.toFixed(1))
            : undefined,
        }
      : null,
    topChecklistActions: [...checklist],
  };
}

export function buildLocalFallbackReply(
  query: string,
  ctx: EcoviaAssistantContext,
  t: TranslationDict
): {
  reply: string;
  citations: string[];
  suggestedActions: AssistantAction[];
} {
  const q = query.toLowerCase();
  const hazardLabel = t.hazards[ctx.activeHazard];
  const weatherTag =
    ctx.weather.source === 'unavailable'
      ? t.pinned.telemetryBaseline
      : ctx.weather.source === 'live'
      ? t.weatherCache.statusLive
      : ctx.weather.source === 'cache'
      ? t.weatherCache.statusCached.replace('{min}', String(ctx.weather.cacheAgeMinutes))
      : t.weatherCache.statusOfflineCached;

  const weatherLine =
    ctx.weather.source !== 'unavailable'
      ? `${ctx.weather.temperatureC}°C, ${ctx.weather.humidityPct}% RH, ${ctx.weather.precipitationMm} mm, ${ctx.weather.windSpeedKmh} km/h (${weatherTag})`
      : `${t.pinned.telemetryBaselineHint}`;

  const citations = [
    `Open-Meteo: ${weatherTag}`,
    `GDACS: ${ctx.cycloneFeed.source}`,
    ctx.baselineTag,
  ];

  // WhatsApp / 3-bullet alert intent
  if (q.includes('whatsapp') || q.includes('alert') || q.includes('draft') || q.includes('सूचना') || q.includes('అలర్ట్') || q.includes('அறிவிப்பு') || q.includes('বার্তা') || q.includes('इशारा')) {
    const loc = ctx.activePin ? `${ctx.activePin.label} (${ctx.location.name})` : ctx.location.name;
    const action = ctx.topChecklistActions[0] ?? t.announcement.roleActions[ctx.activeRole][ctx.activeHazard];
    const reply = [
      `ECOVIA · ${loc} · ${hazardLabel}`,
      `• ${t.announcement.bullet1Label}: ${weatherLine}. (${ctx.baselineTag})`,
      `• ${t.announcement.bullet2Label}: ${ctx.metrics.facilitiesMonitored} monitored, ${ctx.metrics.routeBottleneckCount} route bottlenecks (${ctx.metrics.routeOnlyExposureCount} route-only).`,
      `• ${t.announcement.bullet3Label}: ${action} Helplines: 112 / 108.`,
    ].join('\n');

    return {
      reply,
      citations,
      suggestedActions: [
        { type: 'copy_announcement', label: t.assistant.actionCopyAnnouncement },
        { type: 'open_emergency_step3', label: t.assistant.actionOpenStep3 },
      ],
    };
  }

  // Cyclone / bearing intent
  if (q.includes('cyclone') || q.includes('storm') || q.includes('bearing') || q.includes('चक्रवात') || q.includes('తుఫాను') || q.includes('புயல்') || q.includes('ঘূর্ণিঝড়') || q.includes('चक्रीवादळ')) {
    const cyc = ctx.cycloneFeed.nearest;
    const body = cyc
      ? `${cyc.name} (${cyc.isIllustrative ? t.pinned.sampleWatchTag : t.pinned.liveGdacsTag}) — ${cyc.distanceKm} km away, bearing ${cyc.bearingCardinal} ${cyc.bearingDeg}°, ${cyc.windSpeedKmh} km/h (${cyc.category}, ${cyc.basin}). Official advisories: IMD RSMC New Delhi.`
      : t.cyclone.noLiveEvents;

    return {
      reply: `${t.assistant.localSummaryPrefix}\n${body}\n${t.assistant.helpline112} · ${t.assistant.helpline108}.`,
      citations,
      suggestedActions: [
        { type: 'switch_hazard', value: 'cyclone', label: t.assistant.actionSwitchHazard.replace('{hazard}', t.hazards.cyclone) },
        { type: 'open_emergency_step3', label: t.assistant.actionOpenStep3 },
      ],
    };
  }

  // Default / active pin risk summary
  const pinLine = ctx.activePin
    ? `${ctx.activePin.label} (${t.pinned.pinTypes[ctx.activePin.type]}): ${ctx.activePin.riskTier.toUpperCase()} ${hazardLabel} risk. ${
        ctx.activePin.nearestFacility
          ? `Nearest facility: ${ctx.activePin.nearestFacility} (${ctx.activePin.nearestFacilityDistKm} km, ${ctx.activePin.nearestFacilityBearing}).`
          : ''
      }`
    : `${ctx.location.name}: ${ctx.metrics.directExposureCount}/${ctx.metrics.facilitiesMonitored} direct, ${ctx.metrics.routeBottleneckCount} route bottlenecks.`;

  const topAction = ctx.topChecklistActions[0] ?? '';

  const actions: AssistantAction[] = [
    { type: 'open_emergency_step3', label: t.assistant.actionOpenStep3 },
    { type: 'copy_announcement', label: t.assistant.actionCopyAnnouncement },
  ];
  if (ctx.activePin) {
    actions.unshift({
      type: 'focus_pin',
      value: ctx.activePin.id,
      label: t.assistant.actionFocusPin,
    });
  } else if (!ctx.location.isAllIndia) {
    actions.unshift({
      type: 'focus_city',
      value: ctx.location.districtId,
      label: t.assistant.actionFocusCity.replace('{city}', ctx.location.name),
    });
  }

  return {
    reply: `${t.assistant.localSummaryPrefix}\n${pinLine}\n${weatherLine}.\n${topAction}\n(${t.assistant.helpline112} · ${t.assistant.helpline108})`,
    citations,
    suggestedActions: actions.slice(0, 3),
  };
}

export async function sendAssistantMessage(params: {
  message: string;
  lang: LanguageCode;
  context: EcoviaAssistantContext;
  history: AssistantMessage[];
  t: TranslationDict;
}): Promise<{
  reply: string;
  source: 'ai' | 'local-fallback';
  citations: string[];
  suggestedActions: AssistantAction[];
}> {
  const { message, lang, context, history, t } = params;

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    const fallback = buildLocalFallbackReply(message, context, t);
    return { ...fallback, source: 'local-fallback' };
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 16000);

  try {
    const res = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        message,
        lang,
        context,
        history: history.slice(-4).map((m) => ({
          role: m.role,
          text: m.text.slice(0, 300),
        })),
      }),
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = (await res.json()) as {
      reply?: string;
      citations?: string[];
      suggestedActions?: AssistantAction[];
    };

    if (!data?.reply) {
      throw new Error('Empty reply');
    }

    return {
      reply: data.reply,
      source: 'ai',
      citations: Array.isArray(data.citations) ? data.citations : [],
      suggestedActions: Array.isArray(data.suggestedActions)
        ? data.suggestedActions
        : [],
    };
  } catch {
    const fallback = buildLocalFallbackReply(message, context, t);
    return { ...fallback, source: 'local-fallback' };
  } finally {
    window.clearTimeout(timeout);
  }
}

export function buildSpeakableDailyBrief(
  ctx: EcoviaAssistantContext,
  t: TranslationDict
): string {
  const loc = ctx.activePin ? ctx.activePin.label : ctx.location.name;
  const hazardLabel = t.hazards[ctx.activeHazard];
  const weatherPart =
    ctx.weather.source !== 'unavailable'
      ? `${ctx.weather.temperatureC} degrees, ${ctx.weather.humidityPct} percent humidity, ${ctx.weather.precipitationMm} mm rain, ${ctx.weather.windSpeedKmh} km/h wind.`
      : t.pinned.telemetryBaselineHint;
  const cycPart = ctx.cycloneFeed.nearest
    ? `${t.pinned.nearestCycloneLabel}: ${ctx.cycloneFeed.nearest.name}, ${ctx.cycloneFeed.nearest.distanceKm} km, ${ctx.cycloneFeed.nearest.bearingCardinal}.`
    : t.pinned.noCycloneTracked;
  const actionPart = ctx.topChecklistActions[0] ?? '';
  return `${t.pinned.briefTitle}. ${loc}. ${hazardLabel}. ${weatherPart} ${cycPart} ${actionPart}`;
}
