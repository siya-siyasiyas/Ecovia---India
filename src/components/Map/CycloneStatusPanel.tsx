import {
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  Radio,
  RefreshCw,
  WifiOff,
  Wind,
} from 'lucide-react';
import type {
  CycloneEvent,
  DisasterFeedSource,
  GdacsAlertEvent,
  LatLngTuple,
} from '../../types/climate';
import {
  formatDistanceKm,
  haversineKm,
  IMD_RSMC_URL,
} from '../../data/cycloneData';
import { bearingToCardinal, computeBearingDeg } from './CompassWidget';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  localizeAlertLevel,
  localizeBasin,
  localizeCycloneCategory,
  localizeSampleSystem,
} from '../../i18n/placeTranslations';

interface CycloneStatusPanelProps {
  liveCyclones: CycloneEvent[];
  liveAlerts: GdacsAlertEvent[];
  sampleSystems: CycloneEvent[];
  feedSource: DisasterFeedSource | null;
  feedAgeMinutes: number;
  feedLoading: boolean;
  feedFetchedAt: number | null;
  showSampleWatch: boolean;
  cycloneThresholdKm: number;
  otherThresholdKm: number;
  referenceCoord: LatLngTuple;
  referenceLabel: string;
  onRefreshFeed: () => void;
  onToggleSampleWatch: () => void;
  onCycloneThresholdChange: (km: number) => void;
  onOtherThresholdChange: (km: number) => void;
  onSelectCyclone: (cyclone: CycloneEvent) => void;
}

function formatSyncTime(ts: number | null): string {
  if (!ts) return '—';
  const dt = new Date(ts);
  return `${String(dt.getHours()).padStart(2, '0')}:${String(
    dt.getMinutes()
  ).padStart(2, '0')}`;
}

export function CycloneStatusPanel({
  liveCyclones,
  liveAlerts,
  sampleSystems,
  feedSource,
  feedAgeMinutes,
  feedLoading,
  feedFetchedAt,
  showSampleWatch,
  cycloneThresholdKm,
  otherThresholdKm,
  referenceCoord,
  referenceLabel,
  onRefreshFeed,
  onToggleSampleWatch,
  onCycloneThresholdChange,
  onOtherThresholdChange,
  onSelectCyclone,
}: CycloneStatusPanelProps) {
  const { t } = useLanguage();

  const statusBadgeText =
    feedSource === 'live'
      ? t.cyclone.feedLive
      : feedSource === 'cache'
      ? t.cyclone.feedCached.replace('{min}', String(feedAgeMinutes))
      : t.cyclone.feedOffline;

  const badgeClass =
    feedSource === 'offline-cache'
      ? 'border-[#C05633] bg-[color-mix(in_srgb,#C05633_14%,var(--bg-elevated))] text-[#C05633]'
      : feedSource === 'cache'
      ? 'border-[color-mix(in_srgb,var(--amber)_70%,var(--border-strong))] bg-[var(--status-caution-bg)] text-[var(--ink)]'
      : 'border-[var(--hazard-cyclone)] bg-[var(--hazard-cyclone)] text-[#F3F0E7]';

  const nearbyLiveCount = liveCyclones.filter(
    (c) =>
      haversineKm(
        referenceCoord.lat,
        referenceCoord.lng,
        c.coordinates.lat,
        c.coordinates.lng
      ) <= cycloneThresholdKm
  ).length;

  const nearbyAlertCount = liveAlerts.filter(
    (a) =>
      haversineKm(
        referenceCoord.lat,
        referenceCoord.lng,
        a.coordinates.lat,
        a.coordinates.lng
      ) <= otherThresholdKm
  ).length;

  return (
    <section
      aria-label={t.cyclone.panelTitle}
      className="border border-[color-mix(in_srgb,var(--hazard-cyclone)_45%,var(--border-strong))] bg-[var(--bg-elevated)] overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-[var(--border-hairline)] bg-[color-mix(in_srgb,var(--hazard-cyclone)_8%,var(--bg-surface))] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <span
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] border font-mono-tech text-[10px] uppercase tracking-[0.04em] font-semibold whitespace-nowrap ${badgeClass}`}
          >
            {feedSource === 'offline-cache' ? (
              <WifiOff className="w-3 h-3 shrink-0" aria-hidden="true" />
            ) : feedSource === 'cache' ? (
              <Database className="w-3 h-3 shrink-0" aria-hidden="true" />
            ) : (
              <Radio className="w-3 h-3 shrink-0" aria-hidden="true" />
            )}
            <span>{statusBadgeText}</span>
          </span>
          <h2 className="font-display text-sm font-bold text-[var(--ink)] flex items-center gap-1.5">
            <Wind className="w-3.5 h-3.5 text-[var(--hazard-cyclone)]" aria-hidden="true" />
            {t.cyclone.panelTitle}
          </h2>
          <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)] hidden md:inline">
            {referenceLabel} · {formatSyncTime(feedFetchedAt)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={IMD_RSMC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-7 px-2.5 text-[11px] font-medium border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] hover:bg-[var(--bg-subtle)] rounded-[2px] inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>{t.cyclone.officialRsmcBtn}</span>
            <ExternalLink className="w-3 h-3 text-[var(--hazard-cyclone)]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onRefreshFeed}
            disabled={feedLoading}
            className="h-7 px-2.5 text-[11px] font-medium border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] hover:bg-[var(--bg-subtle)] rounded-[2px] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            <RefreshCw
              className={`w-3 h-3 ${feedLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{t.liveWeather.refresh}</span>
          </button>
        </div>
      </div>

      {/* Body split: Live GDACS Advisories vs Illustrative Basin Watch Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
        {/* Live GDACS Section */}
        <div className="lg:col-span-7 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.05em] font-semibold text-[var(--ink)]">
                {t.cyclone.liveAdvisoriesLabel}
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                {nearbyLiveCount > 0 || nearbyAlertCount > 0
                  ? `${t.cyclone.activeNearby}: ${nearbyLiveCount + nearbyAlertCount}`
                  : t.cyclone.noActiveInRange}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono-tech text-[var(--ink-muted)]">
              <label className="inline-flex items-center gap-1">
                <span>{t.cyclone.cycloneRangeLabel}:</span>
                <select
                  value={cycloneThresholdKm}
                  onChange={(e) => onCycloneThresholdChange(Number(e.target.value))}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[2px] px-1 py-0.5 text-[var(--ink)] cursor-pointer"
                >
                  <option value={300}>300 km</option>
                  <option value={500}>500 km</option>
                  <option value={800}>800 km</option>
                  <option value={1200}>1200 km</option>
                </select>
              </label>
              <label className="inline-flex items-center gap-1">
                <span>{t.cyclone.otherRangeLabel}:</span>
                <select
                  value={otherThresholdKm}
                  onChange={(e) => onOtherThresholdChange(Number(e.target.value))}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[2px] px-1 py-0.5 text-[var(--ink)] cursor-pointer"
                >
                  <option value={150}>150 km</option>
                  <option value={250}>250 km</option>
                  <option value={400}>400 km</option>
                </select>
              </label>
            </div>
          </div>

          {liveCyclones.length === 0 && liveAlerts.length === 0 ? (
            <div className="p-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs text-[var(--ink-secondary)]">
              {t.cyclone.noLiveEvents}
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              {liveCyclones.slice(0, 4).map((c) => {
                const distKm = haversineKm(
                  referenceCoord.lat,
                  referenceCoord.lng,
                  c.coordinates.lat,
                  c.coordinates.lng
                );
                const brg = computeBearingDeg(
                  referenceCoord.lat,
                  referenceCoord.lng,
                  c.coordinates.lat,
                  c.coordinates.lng
                );
                const inRange = distKm <= cycloneThresholdKm;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectCyclone(c)}
                    className="w-full text-left px-3 py-2.5 hover:bg-[var(--bg-elevated)] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`font-mono-tech text-[9px] uppercase px-1.5 py-0.5 rounded-[2px] border font-semibold ${
                            c.kind === 'potential_formation'
                              ? 'border-[#C4841D] bg-[var(--status-caution-bg)] text-[var(--status-caution)]'
                              : 'border-[#C05633] bg-[var(--status-risk-bg)] text-[#C05633]'
                          }`}
                        >
                          {c.kind === 'potential_formation'
                            ? t.cyclone.potentialFormation
                            : t.cyclone.activeCyclone}
                        </span>
                        <span className="font-display text-xs font-bold text-[var(--ink)] truncate">
                          {c.name}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono-tech text-[var(--ink-muted)] mt-0.5">
                        {localizeCycloneCategory(c.category, t)} · {c.windSpeedKmh} km/h · {localizeBasin(c.basin, t)}
                      </div>
                    </div>
                    <div className="text-right shrink-0 font-mono-tech">
                      <div
                        className={`text-xs font-semibold tabular-nums ${
                          inRange ? 'text-[#C05633]' : 'text-[var(--ink)]'
                        }`}
                      >
                        {formatDistanceKm(distKm)}
                      </div>
                      <div className="text-[9.5px] text-[var(--ink-muted)]">
                        {bearingToCardinal(brg)} {Math.round(brg)}°
                      </div>
                    </div>
                  </button>
                );
              })}

              {liveAlerts.slice(0, 3).map((a) => {
                const distKm = haversineKm(
                  referenceCoord.lat,
                  referenceCoord.lng,
                  a.coordinates.lat,
                  a.coordinates.lng
                );
                return (
                  <a
                    key={a.id}
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-3 py-2 hover:bg-[var(--bg-elevated)] flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono-tech text-[9px] uppercase px-1.5 py-0.5 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]">
                          {a.eventType} · {localizeAlertLevel(a.alertLevel, t)}
                        </span>
                        <span className="text-xs font-medium text-[var(--ink)] truncate">
                          {a.name}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[var(--ink-secondary)] tabular-nums shrink-0">
                      {formatDistanceKm(distKm)}
                    </span>
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {/* Illustrative Basin Watch Reference Section (strictly separated) */}
        <div className="lg:col-span-5 p-4 bg-[color-mix(in_srgb,var(--bg-surface)_70%,var(--bg-elevated))] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.05em] px-1.5 py-0.5 border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] rounded-[2px] font-semibold">
              {t.cyclone.sampleWatchLabel}
            </span>
            <button
              type="button"
              onClick={onToggleSampleWatch}
              aria-pressed={showSampleWatch}
              className={`h-7 px-2 text-[11px] font-medium border rounded-[2px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                showSampleWatch
                  ? 'border-[var(--hazard-cyclone)] bg-[var(--hazard-cyclone-bg)] text-[var(--ink)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {showSampleWatch ? (
                <Eye className="w-3 h-3" aria-hidden="true" />
              ) : (
                <EyeOff className="w-3 h-3" aria-hidden="true" />
              )}
              <span>{t.cyclone.sampleToggleLabel}</span>
            </button>
          </div>

          <p className="text-[11px] text-[var(--ink-muted)] leading-snug">
            {t.cyclone.sampleDisclaimer}
          </p>

          <div className="space-y-1.5 pt-0.5">
            {sampleSystems.map((s) => {
              const distKm = haversineKm(
                referenceCoord.lat,
                referenceCoord.lng,
                s.coordinates.lat,
                s.coordinates.lng
              );
              const sampleLoc = localizeSampleSystem(s, t);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectCyclone(s)}
                  disabled={!showSampleWatch}
                  className="w-full text-left px-2.5 py-2 border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface)] disabled:opacity-50 rounded-[2px] flex items-center justify-between gap-2 cursor-pointer disabled:cursor-not-allowed transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-semibold text-[var(--ink)] truncate">
                      {sampleLoc.name}
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                      {s.kind === 'potential_formation'
                        ? t.cyclone.potentialFormation
                        : t.cyclone.activeCyclone}{' '}
                      · {s.windSpeedKmh} km/h
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10.5px] text-[var(--ink-secondary)] tabular-nums shrink-0">
                    {formatDistanceKm(distKm)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
