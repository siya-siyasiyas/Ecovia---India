import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Compass,
  Copy,
  Lock,
  Navigation,
  RefreshCw,
  Route,
  Square,
  Volume2,
  Wind,
  X,
} from 'lucide-react';
import type {
  CycloneEvent,
  DistrictRecord,
  FacilityRecord,
  HazardType,
  LiveWeatherData,
  PinRiskTier,
  PinnedPlace,
} from '../../types/climate';
import {
  fetchLiveWeatherWithCache,
  formatCoord,
  getHazardColor,
  readWeatherCache,
  type WeatherCacheSource,
} from '../../data/dataProvider';
import { formatDistanceKm } from '../../data/cycloneData';
import { useLanguage } from '../../i18n/LanguageContext';
import { useVoiceAssistant } from '../../hooks/useVoiceAssistant';
import {
  evaluatePinDailyRisk,
  PIN_TYPE_TO_ROLE,
} from '../../services/pinnedPlaces';
import { getPinTypeAccent, getPinTypeIcon } from './PinnedPlacesBar';
import { CompassWidget } from '../Map/CompassWidget';
import { resolveAlertWindowKey } from '../../config/alertWindows';

interface DailyRiskBriefDrawerProps {
  pin: PinnedPlace;
  activeHazard: HazardType;
  districts: DistrictRecord[];
  facilities: FacilityRecord[];
  cyclones: CycloneEvent[];
  cycloneThresholdKm: number;
  isDark: boolean;
  onClose: () => void;
  onInspectFacility: (facilityId: string, hazard?: HazardType) => void;
  onInspectCyclone: (cyclone: CycloneEvent) => void;
  onOpenEmergencyDirections: (pin: PinnedPlace, hazard: HazardType) => void;
}

function interpolate(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) =>
    k in vars ? String(vars[k]) : ''
  );
}

function getRiskTierStyles(tier: PinRiskTier): {
  border: string;
  bg: string;
  text: string;
} {
  switch (tier) {
    case 'high':
      return {
        border: '#B33A22',
        bg: 'color-mix(in srgb, #B33A22 12%, transparent)',
        text: '#B33A22',
      };
    case 'elevated':
      return {
        border: '#C05633',
        bg: 'color-mix(in srgb, #C05633 12%, transparent)',
        text: '#C05633',
      };
    case 'moderate':
      return {
        border: '#B57B1B',
        bg: 'color-mix(in srgb, #D6A34D 16%, transparent)',
        text: '#8F6012',
      };
    case 'low':
      return {
        border: 'var(--forest)',
        bg: 'color-mix(in srgb, var(--forest) 10%, transparent)',
        text: 'var(--forest)',
      };
  }
}

export function DailyRiskBriefDrawer({
  pin,
  activeHazard,
  districts,
  facilities,
  cyclones,
  cycloneThresholdKm,
  isDark,
  onClose,
  onInspectFacility,
  onInspectCyclone,
  onOpenEmergencyDirections,
}: DailyRiskBriefDrawerProps) {
  const { lang, t } = useLanguage();
  const voice = useVoiceAssistant(lang);
  const [weather, setWeather] = useState<LiveWeatherData | null>(null);
  const [weatherSource, setWeatherSource] = useState<WeatherCacheSource | null>(null);
  const [cacheAgeMin, setCacheAgeMin] = useState<number>(0);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(false);
  const [refreshTick, setRefreshTick] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [compassFocus, setCompassFocus] = useState<'facility' | 'cyclone' | 'bottleneck'>('facility');

  const scopeKey = `pin_${pin.coordinates.lat.toFixed(2)}_${pin.coordinates.lng.toFixed(2)}`;

  useEffect(() => {
    const controller = new AbortController();
    const force = refreshTick > 0;
    const cached = readWeatherCache(pin.coordinates.lat, pin.coordinates.lng, scopeKey);

    if (cached && !force) {
      setWeather(cached.data);
      setWeatherSource('cache');
      setCacheAgeMin(Math.floor(Math.max(0, Date.now() - cached.fetchedAt) / 60000));
    }

    setWeatherLoading(!cached || force);

    fetchLiveWeatherWithCache(pin.coordinates.lat, pin.coordinates.lng, {
      scopeKey,
      forceRefresh: force,
      signal: controller.signal,
    })
      .then((res) => {
        if (controller.signal.aborted) return;
        setWeather(res.data);
        setWeatherSource(res.source);
        setCacheAgeMin(res.ageMinutes);
        setWeatherLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        if (!cached) {
          setWeather(null);
          setWeatherSource(null);
        }
        setWeatherLoading(false);
      });

    return () => controller.abort();
  }, [pin.coordinates.lat, pin.coordinates.lng, scopeKey, refreshTick]);

  const assessment = useMemo(
    () =>
      evaluatePinDailyRisk({
        pin,
        activeHazard,
        districts,
        facilities,
        cyclones,
        cycloneThresholdKm,
        weather,
        weatherSource,
      }),
    [pin, activeHazard, districts, facilities, cyclones, cycloneThresholdKm, weather, weatherSource]
  );

  // Pick a sensible default compass target based on hazard and availability
  useEffect(() => {
    if (activeHazard === 'cyclone' && assessment.nearestCyclone) {
      setCompassFocus('cyclone');
    } else if (assessment.nearestBottleneck && activeHazard === 'flood') {
      setCompassFocus('bottleneck');
    } else {
      setCompassFocus('facility');
    }
  }, [pin.id, activeHazard, assessment.nearestCyclone, assessment.nearestBottleneck]);

  const compassTarget =
    compassFocus === 'cyclone' && assessment.nearestCyclone
      ? {
          bearingDeg: assessment.nearestCyclone.bearingDeg,
          name: assessment.nearestCyclone.item.name,
          distance: formatDistanceKm(assessment.nearestCyclone.distanceKm),
        }
      : compassFocus === 'bottleneck' && assessment.nearestBottleneck
      ? {
          bearingDeg: assessment.nearestBottleneck.bearingDeg,
          name: assessment.nearestBottleneck.item.feederCorridor.name,
          distance: formatDistanceKm(assessment.nearestBottleneck.distanceKm),
        }
      : assessment.nearestFacility
      ? {
          bearingDeg: assessment.nearestFacility.bearingDeg,
          name: assessment.nearestFacility.item.name,
          distance: formatDistanceKm(assessment.nearestFacility.distanceKm),
        }
      : null;

  const PinIcon = getPinTypeIcon(pin.type);
  const pinAccent = getPinTypeAccent(pin.type);
  const hazardColor = getHazardColor(activeHazard, isDark);
  const tierStyle = getRiskTierStyles(assessment.riskTier);
  const todayActions = t.pinned.actions[pin.type][activeHazard];
  const mappedRole = PIN_TYPE_TO_ROLE[pin.type];

  const telemetryBadgeText =
    assessment.telemetrySource === 'live'
      ? t.pinned.telemetryLive
      : assessment.telemetrySource === 'cache'
      ? interpolate(t.pinned.telemetryCached, { min: cacheAgeMin })
      : assessment.telemetrySource === 'offline-cache'
      ? t.pinned.telemetryOffline
      : t.pinned.telemetryBaseline;

  const handleCopyAnnouncement = async () => {
    const header = interpolate(t.pinned.briefHeaderTpl, {
      pin: pin.label,
      role: t.roles[mappedRole],
      hazard: t.hazards[activeHazard],
      tier: t.pinned.riskTiers[assessment.riskTier],
    });

    const b1 = interpolate(t.pinned.briefBullet1Tpl, {
      source: telemetryBadgeText,
      temp: weather ? `${weather.temperatureC.toFixed(1)}°C` : '—',
      humidity: weather ? Math.round(weather.humidityPct) : '—',
      precip: weather ? `${weather.precipitationMm.toFixed(1)} mm` : '—',
      wind: weather ? `${weather.windSpeedKmh.toFixed(1)} km/h` : '—',
    });

    const facText = assessment.nearestFacility
      ? `${assessment.nearestFacility.item.name}`
      : '—';
    const facDist = assessment.nearestFacility
      ? formatDistanceKm(assessment.nearestFacility.distanceKm)
      : '—';
    const facBrg = assessment.nearestFacility
      ? `${assessment.nearestFacility.cardinal} ${Math.round(assessment.nearestFacility.bearingDeg)}°`
      : '—';
    const cycText = assessment.nearestCyclone
      ? `${assessment.nearestCyclone.item.name} (${formatDistanceKm(assessment.nearestCyclone.distanceKm)}, ${assessment.nearestCyclone.cardinal} ${Math.round(assessment.nearestCyclone.bearingDeg)}°)`
      : t.pinned.noCycloneTracked;
    const botText = assessment.nearestBottleneck
      ? `${assessment.nearestBottleneck.item.feederCorridor.name} (${formatDistanceKm(assessment.nearestBottleneck.distanceKm)}, ${assessment.nearestBottleneck.cardinal})`
      : t.pinned.noBottleneckNearby;

    const b2 = interpolate(t.pinned.briefBullet2Tpl, {
      fac: facText,
      facDist,
      facBrg,
      cyc: cycText,
      bot: botText,
    });

    const b3 = interpolate(t.pinned.briefBullet3Tpl, {
      role: t.roles[mappedRole],
      action: todayActions[0],
    });

    const text = `${header}\n• ${b1}\n• ${b2}\n• ${b3}`;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label={t.pinned.briefTitle}
      className="border border-[var(--border-strong)] bg-[var(--bg-elevated)] rounded-[2px] overflow-hidden animate-ecovia-in"
    >
      {/* Header strip */}
      <div
        className="px-4 py-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-wrap items-start justify-between gap-3"
        style={{ borderTopWidth: '3px', borderTopColor: pinAccent }}
      >
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.06em] font-semibold text-[#C05633]">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {t.pinned.briefTitle}
            </span>
            <span className="inline-flex items-center gap-1 font-mono-tech text-[9.5px] px-1.5 py-0.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]">
              <Lock className="w-2.5 h-2.5" aria-hidden="true" />
              {t.pinned.privacyNote}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PinIcon className="w-4 h-4 shrink-0" style={{ color: pinAccent }} aria-hidden="true" />
            <h2 className="font-display text-base sm:text-lg font-bold text-[var(--ink)] leading-tight">
              {pin.label}
            </h2>
            <span className="font-mono-tech text-[9px] uppercase px-1.5 py-0.5 rounded-[2px] border border-[var(--status-caution)] bg-[var(--status-caution-bg)] text-[var(--status-caution)] font-semibold">
              {t.safety.unverified_pin_badge}
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
              {t.pinned.pinTypes[pin.type]} · {t.pinned.pinRoles[pin.type]}
            </span>
          </div>

          {(() => {
            const wk = resolveAlertWindowKey(activeHazard, {
              isPotentialFormation: assessment.nearestCyclone?.item.kind === 'potential_formation',
              alertLevel: assessment.nearestCyclone?.item.alertLevel,
            });
            return wk ? (
              <div className="inline-flex items-center font-mono-tech text-[9.5px] px-1.5 py-0.5 border border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_8%,var(--bg-elevated))] text-[var(--forest)] rounded-[2px] font-semibold">
                {t.window[wk]}
              </div>
            ) : null;
          })()}

          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)] tabular-nums">
            {formatCoord(pin.coordinates.lat, 'lat')}, {formatCoord(pin.coordinates.lng, 'lng')}
            {assessment.nearestDistrict ? ` · ${assessment.nearestDistrict.name}` : ''}
          </div>
        </div>

        {/* Risk badge + telemetry + controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div
            className="px-2.5 py-1.5 border rounded-[2px] flex items-center gap-2"
            style={{
              borderColor: tierStyle.border,
              backgroundColor: tierStyle.bg,
            }}
          >
            <span
              className="w-2 h-2 inline-block shrink-0"
              style={{ backgroundColor: hazardColor }}
              aria-hidden="true"
            />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.04em] text-[var(--ink-secondary)]">
              {t.hazards[activeHazard]}:
            </span>
            <span
              className="font-mono-tech text-xs font-bold uppercase tracking-[0.04em]"
              style={{ color: tierStyle.text }}
            >
              {t.pinned.riskTiers[assessment.riskTier]}
            </span>
          </div>

          {voice.ttsSupported && (
            <button
              type="button"
              onClick={() => {
                if (voice.speaking && voice.activeSpeechId === 'brief-card') {
                  voice.stopSpeaking();
                } else {
                  const summary = `${t.pinned.briefTitle}. ${pin.label}. ${t.hazards[activeHazard]} ${t.pinned.riskTiers[assessment.riskTier]}. ${
                    weather
                      ? `${weather.temperatureC.toFixed(1)} degrees, ${Math.round(weather.humidityPct)} percent humidity, ${weather.windSpeedKmh.toFixed(1)} km/h wind.`
                      : t.pinned.telemetryBaselineHint
                  } ${todayActions[0]}`;
                  voice.speak(summary, 'brief-card', lang);
                }
              }}
              className="h-8 px-2.5 border border-[var(--forest)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] rounded-[2px] font-mono-tech text-[10px] text-[var(--forest)] inline-flex items-center gap-1 cursor-pointer"
              title={voice.speaking ? t.assistant.stopSpeakingLabel : t.assistant.readAloudLabel}
            >
              {voice.speaking && voice.activeSpeechId === 'brief-card' ? (
                <Square className="w-3 h-3 text-[#C05633]" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3 h-3" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {voice.speaking && voice.activeSpeechId === 'brief-card'
                  ? t.assistant.stopSpeakingLabel
                  : t.assistant.readAloudLabel}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setRefreshTick((n) => n + 1)}
            disabled={weatherLoading}
            className="h-8 px-2.5 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)] rounded-[2px] font-mono-tech text-[10px] text-[var(--ink-secondary)] hover:text-[var(--ink)] inline-flex items-center gap-1 cursor-pointer"
            title={t.pinned.refreshWeather}
          >
            <RefreshCw
              className={`w-3 h-3 ${weatherLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{t.pinned.refreshWeather}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.pinned.briefCloseBtn}
            className="h-8 w-8 inline-flex items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink)] rounded-[2px] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Telemetry & Provenance strip + stale/fallback guardrails */}
      <div className="px-4 py-2 border-b border-[var(--border-hairline)] bg-[color-mix(in_srgb,var(--bg-surface)_55%,var(--bg-elevated))] space-y-1.5 text-[11px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`font-mono-tech text-[9.5px] uppercase tracking-[0.05em] px-1.5 py-0.5 rounded-[2px] border font-semibold whitespace-nowrap ${
                assessment.telemetrySource === 'live'
                  ? 'border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_10%,transparent)] text-[var(--forest)]'
                  : assessment.telemetrySource === 'baseline'
                  ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-muted)]'
                  : 'border-[#B57B1B] bg-[var(--status-caution-bg)] text-[#8F6012]'
              }`}
            >
              {telemetryBadgeText}
            </span>
            {weather && (
              <span className="font-mono-tech text-[11px] text-[var(--ink)] tabular-nums">
                {weather.temperatureC.toFixed(1)}°C · {Math.round(weather.humidityPct)}% RH ·{' '}
                {weather.precipitationMm.toFixed(1)} mm · {weather.windSpeedKmh.toFixed(1)} km/h
              </span>
            )}
          </div>
          <span className="text-[10.5px] text-[var(--ink-muted)]">
            {assessment.telemetrySource === 'baseline'
              ? t.pinned.telemetryBaselineHint
              : t.pinned.telemetryLiveHint}
          </span>
        </div>

        {(assessment.telemetrySource === 'offline-cache' ||
          (assessment.telemetrySource === 'cache' && cacheAgeMin >= 15)) && (
          <div className="font-mono-tech text-[10px] text-[#C05633]">
            {t.safety.stale_warning.replace('{min}', String(cacheAgeMin))}
          </div>
        )}
        {assessment.telemetrySource === 'baseline' && (
          <div className="font-mono-tech text-[10px] text-[#A34129] dark:text-[#F2A38F]">
            {t.safety.stop_relying_fallback}
          </div>
        )}
      </div>

      {/* Main 60-second body */}
      <div className="p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Column 1: Distance & Bearing cards + live Compass dial */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {/* Nearest Facility */}
            <button
              type="button"
              onClick={() => setCompassFocus('facility')}
              className={`text-left p-3 border rounded-[2px] transition-colors cursor-pointer flex flex-col justify-between ${
                compassFocus === 'facility'
                  ? 'border-[#C05633] bg-[color-mix(in_srgb,#C05633_6%,var(--bg-surface))]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.04em] text-[var(--ink-muted)] flex items-center gap-1">
                <Compass className="w-3 h-3 text-[var(--forest)]" aria-hidden="true" />
                {t.pinned.nearestFacilityLabel}
              </div>
              {assessment.nearestFacility ? (
                <>
                  <div className="font-display text-xs font-bold text-[var(--ink)] mt-1.5 leading-snug line-clamp-2">
                    {assessment.nearestFacility.item.name}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 font-mono-tech text-[10.5px] tabular-nums">
                    <span className="font-semibold text-[#C05633]">
                      {formatDistanceKm(assessment.nearestFacility.distanceKm)} ·{' '}
                      {assessment.nearestFacility.cardinal}{' '}
                      {Math.round(assessment.nearestFacility.bearingDeg)}°
                    </span>
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectFacility(assessment.nearestFacility!.item.id, activeHazard);
                      }}
                      className="text-[var(--forest)] hover:underline text-[9.5px] uppercase"
                    >
                      {t.pinned.inspectOnMapBtn}
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-[11px] text-[var(--ink-muted)] mt-2">—</div>
              )}
            </button>

            {/* Nearest Cyclone / Formation */}
            <button
              type="button"
              onClick={() => setCompassFocus('cyclone')}
              className={`text-left p-3 border rounded-[2px] transition-colors cursor-pointer flex flex-col justify-between ${
                compassFocus === 'cyclone' && assessment.nearestCyclone
                  ? 'border-[#C05633] bg-[color-mix(in_srgb,#C05633_6%,var(--bg-surface))]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.04em] text-[var(--ink-muted)] flex items-center gap-1">
                <Wind className="w-3 h-3 text-[var(--hazard-cyclone)]" aria-hidden="true" />
                {t.pinned.nearestCycloneLabel}
              </div>
              {assessment.nearestCyclone ? (
                <>
                  <div className="font-display text-xs font-bold text-[var(--ink)] mt-1.5 leading-snug line-clamp-2">
                    {assessment.nearestCyclone.item.name}
                  </div>
                  <div className="mt-1 font-mono-tech text-[9px] uppercase text-[var(--ink-muted)]">
                    {assessment.nearestCyclone.item.isIllustrative
                      ? t.pinned.sampleWatchTag
                      : t.pinned.liveGdacsTag}
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2 font-mono-tech text-[10.5px] tabular-nums">
                    <span className="font-semibold text-[#C05633]">
                      {formatDistanceKm(assessment.nearestCyclone.distanceKm)} ·{' '}
                      {assessment.nearestCyclone.cardinal}{' '}
                      {Math.round(assessment.nearestCyclone.bearingDeg)}°
                    </span>
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectCyclone(assessment.nearestCyclone!.item);
                      }}
                      className="text-[var(--forest)] hover:underline text-[9.5px] uppercase"
                    >
                      {t.pinned.inspectOnMapBtn}
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-[11px] text-[var(--ink-muted)] mt-2 leading-snug">
                  {t.pinned.noCycloneTracked}
                </div>
              )}
            </button>

            {/* Route-Only Access Bottleneck */}
            <button
              type="button"
              onClick={() => setCompassFocus('bottleneck')}
              className={`text-left p-3 border rounded-[2px] transition-colors cursor-pointer flex flex-col justify-between ${
                compassFocus === 'bottleneck' && assessment.nearestBottleneck
                  ? 'border-[#C05633] bg-[color-mix(in_srgb,#C05633_6%,var(--bg-surface))]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.04em] text-[var(--ink-muted)] flex items-center gap-1">
                <Route className="w-3 h-3 text-[var(--status-caution)]" aria-hidden="true" />
                {t.pinned.nearestBottleneckLabel}
              </div>
              {assessment.nearestBottleneck ? (
                <>
                  <div className="font-display text-xs font-bold text-[var(--ink)] mt-1.5 leading-snug line-clamp-2">
                    {assessment.nearestBottleneck.item.feederCorridor.name}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 font-mono-tech text-[10.5px] tabular-nums">
                    <span className="font-semibold text-[var(--status-caution)]">
                      {formatDistanceKm(assessment.nearestBottleneck.distanceKm)} ·{' '}
                      {assessment.nearestBottleneck.cardinal}{' '}
                      {Math.round(assessment.nearestBottleneck.bearingDeg)}°
                    </span>
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectFacility(assessment.nearestBottleneck!.item.id, activeHazard);
                      }}
                      className="text-[var(--forest)] hover:underline text-[9.5px] uppercase"
                    >
                      {t.pinned.inspectOnMapBtn}
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-[11px] text-[var(--ink-muted)] mt-2 leading-snug">
                  {t.pinned.noBottleneckNearby}
                </div>
              )}
            </button>
          </div>

          <CompassWidget
            variant="card"
            targetBearingDeg={compassTarget?.bearingDeg ?? null}
            targetName={compassTarget?.name}
            targetDistanceLabel={compassTarget?.distance}
          />
        </div>

        {/* Column 2: 3 concrete today actions + one-tap Copy & Emergency Directions */}
        <div className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[2px] p-3.5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.05em] font-semibold text-[var(--ink-muted)]">
                {t.pinned.todayActionsTitle}
              </span>
              <span className="font-mono-tech text-[9.5px] text-[var(--forest)] uppercase font-medium">
                {t.pinned.pinRoles[pin.type]}
              </span>
            </div>

            <ol className="mt-3 space-y-2.5">
              {todayActions.map((action, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs text-[var(--ink)] leading-snug"
                >
                  <span
                    className="font-mono-tech text-[10px] font-bold px-1.5 py-0.5 rounded-[2px] shrink-0 tabular-nums mt-0.5"
                    style={{
                      backgroundColor: 'color-mix(in srgb, #C05633 14%, transparent)',
                      color: '#C05633',
                      border: '1px solid color-mix(in srgb, #C05633 38%, transparent)',
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <span>{action}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={handleCopyAnnouncement}
              className="flex-1 h-9 px-3 rounded-[2px] border border-[var(--forest)] bg-[var(--forest)] hover:opacity-90 text-[#F3F0E7] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-opacity whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D6A34D]" aria-hidden="true" />
                  <span>{t.pinned.copiedBriefBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.pinned.copyBriefBtn}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenEmergencyDirections(pin, activeHazard)}
              className="flex-1 h-9 px-3 rounded-[2px] border border-[#8D3B20] bg-[#C05633] hover:bg-[#A64728] text-[#FAF8F2] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.pinned.openEmergencyBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
