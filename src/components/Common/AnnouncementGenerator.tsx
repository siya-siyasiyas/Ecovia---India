import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Globe, Megaphone, X } from 'lucide-react';
import type {
  DistrictComputedMetrics,
  HazardType,
  LiveWeatherData,
  UserRole,
} from '../../types/climate';
import { fetchLiveWeatherWithCache, readWeatherCache } from '../../data/dataProvider';
import {
  LANGUAGE_OPTIONS,
  useLanguage,
  type LanguageCode,
} from '../../i18n/LanguageContext';
import { TRANSLATIONS } from '../../i18n/translations';

interface AnnouncementGeneratorProps {
  locationName: string;
  activeHazard: HazardType;
  activeRole: UserRole;
  metrics: DistrictComputedMetrics;
  weather?: LiveWeatherData | null;
  fetchCoords?: { lat: number; lng: number } | null;
  onClose?: () => void;
  compact?: boolean;
}

function interpolate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : ''
  );
}

export function AnnouncementGenerator({
  locationName,
  activeHazard,
  activeRole,
  metrics,
  weather: providedWeather,
  fetchCoords,
  onClose,
  compact = false,
}: AnnouncementGeneratorProps) {
  const { lang, t } = useLanguage();
  const [noticeLang, setNoticeLang] = useState<LanguageCode>(lang);
  const [fetchedWeather, setFetchedWeather] = useState<LiveWeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync default output language when the user switches the global app language
  useEffect(() => {
    setNoticeLang(lang);
  }, [lang]);

  // Only fetch Open-Meteo directly when a parent does not already pass live weather
  useEffect(() => {
    if (providedWeather !== undefined || !fetchCoords) return;
    const controller = new AbortController();
    const cached = readWeatherCache(fetchCoords.lat, fetchCoords.lng);
    if (cached) {
      setFetchedWeather(cached.data);
    }
    setWeatherLoading(!cached);
    fetchLiveWeatherWithCache(fetchCoords.lat, fetchCoords.lng, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!controller.signal.aborted) {
          setFetchedWeather(res.data);
          setWeatherLoading(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          if (!cached) setFetchedWeather(null);
          setWeatherLoading(false);
        }
      });
    return () => controller.abort();
  }, [providedWeather, fetchCoords?.lat, fetchCoords?.lng]);

  const effectiveWeather = providedWeather !== undefined ? providedWeather : fetchedWeather;
  const outT = TRANSLATIONS[noticeLang];
  const aT = outT.announcement;

  const { header, bullets, clipboardText } = useMemo(() => {
    const hazardLabel = outT.hazards[activeHazard];
    const roleLabel = outT.roles[activeRole];

    const hdr = interpolate(aT.headerTpl, {
      location: locationName,
      hazard: hazardLabel,
      role: roleLabel,
    });

    const b1 = effectiveWeather
      ? interpolate(aT.bullet1WeatherTpl, {
          hazard: hazardLabel,
          location: locationName,
          temp: effectiveWeather.temperatureC.toFixed(1),
          humidity: Math.round(effectiveWeather.humidityPct),
          precip: effectiveWeather.precipitationMm.toFixed(1),
          wind: effectiveWeather.windSpeedKmh.toFixed(1),
        })
      : interpolate(aT.bullet1NoWeatherTpl, {
          hazard: hazardLabel,
          location: locationName,
        });

    const b2 = interpolate(aT.bullet2Tpl, {
      monitored: metrics.facilitiesMonitored,
      routeBottlenecks: metrics.routeBottleneckCount,
      routeOnly: metrics.routeOnlyExposureCount,
      hazard: hazardLabel,
    });

    const action = aT.roleActions[activeRole][activeHazard];
    const b3 = interpolate(aT.bullet3Tpl, {
      role: roleLabel,
      action,
      helplines: aT.helplineLine,
    });

    const plain = `${hdr}\n• ${b1}\n• ${b2}\n• ${b3}`;
    return {
      header: hdr,
      bullets: [
        { label: aT.bullet1Label, text: b1 },
        { label: aT.bullet2Label, text: b2 },
        { label: aT.bullet3Label, text: b3 },
      ],
      clipboardText: plain,
    };
  }, [outT, aT, activeHazard, activeRole, locationName, effectiveWeather, metrics]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(clipboardText);
      } else {
        const ta = document.createElement('textarea');
        ta.value = clipboardText;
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
      aria-label={t.announcement.panelTitle}
      className="border border-[color-mix(in_srgb,var(--forest)_45%,var(--border-strong))] bg-[var(--bg-elevated)] rounded-[2px] overflow-hidden"
    >
      {/* Editorial Header */}
      <div
        className={`border-t-[3px] border-[#C05633] bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] flex flex-wrap items-start justify-between gap-3 ${
          compact ? 'px-3.5 py-2.5' : 'px-4 sm:px-5 py-3.5'
        }`}
      >
        <div className="flex items-start gap-2.5 min-w-0">
          <Megaphone
            className="w-4 h-4 text-[#C05633] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-sm font-bold text-[var(--ink)]">
                {t.announcement.panelTitle}
              </h3>
              <span
                className={`font-mono-tech text-[9.5px] uppercase tracking-[0.04em] px-1.5 py-0.5 rounded-[2px] border whitespace-nowrap ${
                  effectiveWeather
                    ? 'border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_10%,transparent)] text-[var(--forest)]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-muted)]'
                }`}
              >
                {weatherLoading
                  ? t.announcement.weatherLoadingTag
                  : effectiveWeather
                  ? t.announcement.weatherLiveTag
                  : t.announcement.weatherUnavailableTag}
              </span>
            </div>
            <p className="text-[11px] text-[var(--ink-secondary)] mt-0.5">
              {t.announcement.panelSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="h-8 px-3 inline-flex items-center gap-1.5 bg-[var(--forest)] hover:opacity-90 text-[#F3F0E7] rounded-[2px] text-xs font-semibold cursor-pointer transition-opacity whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#D6A34D]" aria-hidden="true" />
                <span>{t.announcement.copiedBtn}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.announcement.copyBtn}</span>
              </>
            )}
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t.announcement.hideLabel}
              className="h-8 w-8 inline-flex items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink)] rounded-[2px] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Independent Local-Language Switcher */}
      <div
        className={`border-b border-[var(--border-hairline)] bg-[color-mix(in_srgb,var(--bg-surface)_65%,var(--bg-elevated))] flex flex-wrap items-center justify-between gap-2 ${
          compact ? 'px-3.5 py-2' : 'px-4 sm:px-5 py-2.5'
        }`}
      >
        <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
          <Globe className="w-3 h-3" aria-hidden="true" />
          <span>{t.announcement.outputLangLabel}:</span>
        </div>
        <div
          className="flex flex-wrap items-center gap-1"
          role="group"
          aria-label={t.announcement.outputLangLabel}
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = noticeLang === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => {
                  setNoticeLang(opt.code);
                  setCopied(false);
                }}
                className={`px-2 py-1 text-[11px] font-medium border rounded-[2px] cursor-pointer transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#C05633] text-[#FAF8F2] border-[#8D3B20]'
                    : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                }`}
                aria-pressed={active}
              >
                {opt.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Generated 3-Bullet Notice Body */}
      <div className={compact ? 'p-3.5 space-y-2.5' : 'p-4 sm:p-5 space-y-3'}>
        <div className="font-display text-xs sm:text-[13px] font-bold text-[var(--ink)] pb-2 border-b border-dashed border-[var(--border-strong)]">
          {header}
        </div>

        <ul className="space-y-2.5" lang={noticeLang}>
          {bullets.map((b, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs sm:text-[12.5px] leading-relaxed text-[var(--ink)]"
            >
              <span
                className="font-mono-tech text-[10px] font-semibold mt-0.5 px-1.5 py-0.5 rounded-[2px] bg-[color-mix(in_srgb,#C05633_14%,transparent)] text-[#C05633] border border-[color-mix(in_srgb,#C05633_40%,transparent)] shrink-0 tabular-nums"
                aria-hidden="true"
              >
                0{idx + 1}
              </span>
              <div className="min-w-0">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.04em] text-[var(--ink-muted)] mr-1.5">
                  {b.label}:
                </span>
                <span>{b.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
