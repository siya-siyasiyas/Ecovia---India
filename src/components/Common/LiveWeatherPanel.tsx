import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CloudRain,
  Database,
  Droplets,
  Radio,
  RefreshCw,
  Thermometer,
  WifiOff,
  Wind,
} from 'lucide-react';
import type { LiveWeatherData } from '../../types/climate';
import {
  DEFAULT_WEATHER_TTL_MS,
  fetchLiveWeatherWithCache,
  formatCoord,
  readWeatherCache,
  type WeatherCacheSource,
} from '../../data/dataProvider';
import { useLanguage } from '../../i18n/LanguageContext';

interface LiveWeatherPanelProps {
  districtName: string;
  lat: number;
  lng: number;
  isNationalView: boolean;
  cacheScopeKey?: string;
  ttlMs?: number;
  onWeatherChange?: (data: LiveWeatherData | null) => void;
}

function formatObservedTime(iso: string): string {
  if (!iso) return '—';
  const match = iso.match(/(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/);
  if (match) return `${match[1]} ${match[2]}`;
  return iso;
}

function formatSyncTime(ts: number): string {
  try {
    const dt = new Date(ts);
    const hh = String(dt.getHours()).padStart(2, '0');
    const mm = String(dt.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  } catch {
    return '—';
  }
}

export function LiveWeatherPanel({
  districtName,
  lat,
  lng,
  isNationalView,
  cacheScopeKey,
  ttlMs = DEFAULT_WEATHER_TTL_MS,
  onWeatherChange,
}: LiveWeatherPanelProps) {
  const { t } = useLanguage();
  const [weather, setWeather] = useState<LiveWeatherData | null>(null);
  const [cacheSource, setCacheSource] = useState<WeatherCacheSource | null>(null);
  const [fetchedAt, setFetchedAt] = useState<number | null>(null);
  const [ageMinutes, setAgeMinutes] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState<number>(0);
  const lastHandledRefreshRef = useRef<number>(0);

  const handleRefresh = useCallback(() => {
    setRefreshTick((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const isManualRefresh = refreshTick !== lastHandledRefreshRef.current;
    lastHandledRefreshRef.current = refreshTick;
    const scope = cacheScopeKey || (isNationalView ? 'all_india' : undefined);

    // Immediately show cached reading on load or city switch while deciding whether to fetch
    const existing = readWeatherCache(lat, lng, scope);
    if (existing) {
      const ageMs = Math.max(0, Date.now() - existing.fetchedAt);
      setWeather(existing.data);
      setFetchedAt(existing.fetchedAt);
      setAgeMinutes(Math.floor(ageMs / 60000));
      setCacheSource('cache');
      onWeatherChange?.(existing.data);
      setError(null);
      if (!isManualRefresh && ageMs < ttlMs) {
        setLoading(false);
        return () => controller.abort();
      }
    } else {
      setWeather(null);
      setCacheSource(null);
      setFetchedAt(null);
    }

    setLoading(true);
    setError(null);

    fetchLiveWeatherWithCache(lat, lng, {
      scopeKey: scope,
      forceRefresh: isManualRefresh,
      ttlMs,
      signal: controller.signal,
    })
      .then((res) => {
        if (controller.signal.aborted) return;
        setWeather(res.data);
        setCacheSource(res.source);
        setFetchedAt(res.fetchedAt);
        setAgeMinutes(res.ageMinutes);
        onWeatherChange?.(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        if (!existing) {
          setWeather(null);
          setCacheSource(null);
          onWeatherChange?.(null);
        }
        setError(err instanceof Error ? err.message : 'Network error');
        setLoading(false);
      });

    return () => controller.abort();
  }, [lat, lng, cacheScopeKey, isNationalView, ttlMs, refreshTick, onWeatherChange]);

  const statusBadgeText = (() => {
    if (cacheSource === 'live') return t.weatherCache.statusLive;
    if (cacheSource === 'offline-cache') {
      const ageText =
        ageMinutes < 1
          ? t.weatherCache.justNow
          : t.weatherCache.minutesAgoTpl.replace('{min}', String(ageMinutes));
      return `${t.weatherCache.statusOfflineCached} · ${ageText}`;
    }
    if (cacheSource === 'cache') {
      return ageMinutes < 1
        ? `${t.weatherCache.statusCached.split('·')[0].trim()} · ${t.weatherCache.justNow}`
        : t.weatherCache.statusCached.replace('{min}', String(ageMinutes));
    }
    return t.liveWeather.badge;
  })();

  const statusBadgeClasses =
    cacheSource === 'offline-cache'
      ? 'border-[#C05633] bg-[color-mix(in_srgb,#C05633_16%,var(--bg-elevated))] text-[#C05633]'
      : cacheSource === 'cache'
      ? 'border-[color-mix(in_srgb,var(--amber)_70%,var(--border-strong))] bg-[var(--status-caution-bg)] text-[var(--ink)]'
      : 'border-[var(--forest)] bg-[var(--forest)] text-[#F3F0E7]';

  return (
    <section
      aria-label={t.liveWeather.title}
      className="border border-[color-mix(in_srgb,var(--forest)_48%,var(--border-strong))] bg-[color-mix(in_srgb,var(--forest)_5%,var(--bg-elevated))]"
    >
      {/* Distinct header bar marking live / cached observation data */}
      <div className="px-4 py-2.5 border-b border-[color-mix(in_srgb,var(--forest)_30%,var(--border-hairline))] bg-[color-mix(in_srgb,var(--forest)_9%,var(--bg-surface))] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <span
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] border font-mono-tech text-[10px] uppercase tracking-[0.05em] font-semibold whitespace-nowrap shrink-0 ${statusBadgeClasses}`}
          >
            {cacheSource === 'offline-cache' ? (
              <WifiOff className="w-3 h-3 shrink-0" aria-hidden="true" />
            ) : cacheSource === 'cache' ? (
              <Database className="w-3 h-3 shrink-0" aria-hidden="true" />
            ) : (
              <Radio className="w-3 h-3 shrink-0" aria-hidden="true" />
            )}
            <span>{statusBadgeText}</span>
          </span>
          <h2 className="font-display text-sm font-bold text-[var(--ink)] whitespace-nowrap">
            {t.liveWeather.title}
          </h2>
          <span className="text-[11px] font-mono-tech text-[var(--ink-secondary)]">
            {districtName} ·{' '}
            {isNationalView
              ? t.liveWeather.nationalRefNote
              : `${t.liveWeather.cityRefNote} (${formatCoord(lat, 'lat')}, ${formatCoord(lng, 'lng')})`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {weather && fetchedAt && (
            <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)] whitespace-nowrap">
              {t.weatherCache.lastSynced}: {formatSyncTime(fetchedAt)} · {t.liveWeather.observedAt}:{' '}
              {formatObservedTime(weather.observedAt)}{' '}
              <span className="opacity-75">({weather.timezone})</span>
            </span>
          )}
          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="h-7 px-2.5 inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] hover:bg-[var(--bg-subtle)] rounded-[2px] text-[11px] font-medium cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
          >
            <RefreshCw
              className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {t.liveWeather.refresh}
          </button>
        </div>
      </div>

      {/* Offline cached fallback & stale warning notice */}
      {(cacheSource === 'offline-cache' || (cacheSource === 'cache' && ageMinutes >= 15)) && weather && (
        <div className="px-4 py-1.5 border-b border-[color-mix(in_srgb,#C05633_30%,var(--border-hairline))] bg-[color-mix(in_srgb,#C05633_8%,var(--bg-surface))] text-[11px] text-[var(--ink)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <WifiOff className="w-3.5 h-3.5 text-[#C05633] shrink-0" aria-hidden="true" />
            <span>{t.safety.stale_warning.replace('{min}', String(ageMinutes))}</span>
          </div>
          <span className="font-mono-tech text-[10px] text-[#A34129] dark:text-[#F2A38F]">
            {t.safety.stop_relying_fallback}
          </span>
        </div>
      )}

      {/* Body: loading / error / live or cached metrics */}
      <div className="px-4 py-3.5">
        {loading && !weather ? (
          <div className="py-2 flex items-center gap-2.5 text-xs font-mono-tech text-[var(--ink-secondary)]">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-[var(--forest)]" aria-hidden="true" />
            <span>{t.liveWeather.loading}</span>
          </div>
        ) : error && !weather ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-1">
            <div className="flex items-start gap-2.5 text-xs">
              <AlertCircle
                className="w-4 h-4 text-[var(--status-caution)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="font-semibold text-[var(--ink)]">
                  {t.liveWeather.errorTitle}
                </div>
                <div className="text-[var(--ink-secondary)] mt-0.5 leading-snug">
                  {t.liveWeather.errorBody}
                </div>
                <div className="font-mono-tech text-[10.5px] text-[#A34129] dark:text-[#F2A38F] mt-1">
                  {t.safety.stop_relying_fallback}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRefresh}
              className="self-start sm:self-center px-3 py-1.5 text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] hover:bg-[var(--bg-subtle)] rounded-[2px] cursor-pointer whitespace-nowrap"
            >
              {t.liveWeather.retry}
            </button>
          </div>
        ) : weather ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[color-mix(in_srgb,var(--forest)_20%,var(--border-hairline))] gap-y-3 lg:gap-y-0">
            <div className="pr-4">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                <Thermometer className="w-3.5 h-3.5 text-[var(--hazard-heat)]" aria-hidden="true" />
                {t.liveWeather.temperature}
              </div>
              <div className="mt-1 font-mono-tech text-2xl font-semibold text-[var(--ink)] tabular-nums">
                {weather.temperatureC.toFixed(1)}
                <span className="text-xs font-normal text-[var(--ink-muted)] ml-1">°C</span>
              </div>
            </div>

            <div className="pl-0 lg:pl-4 pr-4">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                <Droplets className="w-3.5 h-3.5 text-[var(--hazard-flood)]" aria-hidden="true" />
                {t.liveWeather.humidity}
              </div>
              <div className="mt-1 font-mono-tech text-2xl font-semibold text-[var(--ink)] tabular-nums">
                {Math.round(weather.humidityPct)}
                <span className="text-xs font-normal text-[var(--ink-muted)] ml-1">%</span>
              </div>
            </div>

            <div className="pt-2 lg:pt-0 lg:pl-4 pr-4">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                <CloudRain className="w-3.5 h-3.5 text-[var(--hazard-flood)]" aria-hidden="true" />
                {t.liveWeather.precipitation}
              </div>
              <div className="mt-1 font-mono-tech text-2xl font-semibold text-[var(--ink)] tabular-nums">
                {weather.precipitationMm.toFixed(1)}
                <span className="text-xs font-normal text-[var(--ink-muted)] ml-1">mm</span>
              </div>
            </div>

            <div className="pt-2 lg:pt-0 lg:pl-4">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                <Wind className="w-3.5 h-3.5 text-[var(--ink-secondary)]" aria-hidden="true" />
                {t.liveWeather.windSpeed}
              </div>
              <div className="mt-1 font-mono-tech text-2xl font-semibold text-[var(--ink)] tabular-nums">
                {weather.windSpeedKmh.toFixed(1)}
                <span className="text-xs font-normal text-[var(--ink-muted)] ml-1">km/h</span>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* Explicit separation footer */}
      <div className="px-4 py-1.5 border-t border-[color-mix(in_srgb,var(--forest)_20%,var(--border-hairline))] bg-[var(--bg-surface)] text-[10.5px] font-mono-tech text-[var(--ink-muted)] flex flex-wrap items-center justify-between gap-2">
        <span>{t.liveWeather.separationNote}</span>
        <span className="opacity-80 whitespace-nowrap">{t.weatherCache.ttlNote}</span>
      </div>
    </section>
  );
}
