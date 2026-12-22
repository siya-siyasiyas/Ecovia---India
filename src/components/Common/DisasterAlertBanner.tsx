import { useState } from 'react';
import {
  AlertTriangle,
  BellOff,
  Compass,
  ExternalLink,
  MapPin,
  RotateCcw,
  Square,
  Volume2,
  Wind,
  X,
} from 'lucide-react';
import type { CycloneEvent } from '../../types/climate';
import type { ProximityAlert } from '../../services/cycloneFeedAdapter';
import { formatDistanceKm, IMD_RSMC_URL } from '../../data/cycloneData';
import { useLanguage } from '../../i18n/LanguageContext';
import { useVoiceAssistant } from '../../hooks/useVoiceAssistant';
import {
  isVerifiedOfficialAlert,
  OFFICIAL_BULLETIN_LINKS,
} from '../../config/alertWindows';

interface DisasterAlertBannerProps {
  proximityAlerts: ProximityAlert[];
  snoozedInRangeCount: number;
  referenceLabel: string;
  onMuteEvent: (eventId: string) => void;
  onUnmuteAll: () => void;
  onInspectCyclone: (cyclone: CycloneEvent) => void;
}

export function DisasterAlertBanner({
  proximityAlerts,
  snoozedInRangeCount,
  referenceLabel,
  onMuteEvent,
  onUnmuteAll,
  onInspectCyclone,
}: DisasterAlertBannerProps) {
  const { lang, t } = useLanguage();
  const voice = useVoiceAssistant(lang);
  const [dismissedIds, setDismissedIds] = useState<Record<string, boolean>>({});

  const activeVisible = proximityAlerts.filter(
    (item) =>
      !dismissedIds[item.id] &&
      isVerifiedOfficialAlert({
        verifiedSource: item.verifiedSource,
        verifiedAt: item.verifiedAt,
      })
  );

  // STRICT: Never render a banner when getProximityAlerts returns nothing in range
  if (activeVisible.length === 0) {
    if (snoozedInRangeCount > 0) {
      return (
        <div className="px-4 sm:px-6 lg:px-8 py-1.5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-2 text-[11px] font-mono-tech text-[var(--ink-muted)]">
          <span>
            {t.cyclone.mutedCountTpl.replace('{count}', String(snoozedInRangeCount))} ·{' '}
            {referenceLabel}
          </span>
          <button
            type="button"
            onClick={onUnmuteAll}
            className="inline-flex items-center gap-1 text-[var(--forest)] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            {t.cyclone.unmuteAllBtn}
          </button>
        </div>
      );
    }
    return null;
  }

  const top = activeVisible[0];
  const isCritical = top.kind === 'cyclone' && top.cyclone?.alertLevel === 'Red';
  const msg = t.cyclone.bannerProximityTpl
    .replace('{name}', top.name)
    .replace('{dist}', formatDistanceKm(top.distanceKm))
    .replace('{bearing}', `${top.bearingCardinal} ${Math.round(top.bearingDeg)}°`)
    .replace('{severity}', top.severity);

  return (
    <div
      role="alert"
      className={`border-b border-[var(--border-strong)] px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 ${
        isCritical
          ? 'border-l-4 border-l-[#B33A22] bg-[var(--status-risk-bg)]'
          : 'border-l-4 border-l-[#C05633] bg-[var(--status-caution-bg)]'
      }`}
    >
      <div className="flex items-start gap-2.5 min-w-0">
        {top.kind === 'cyclone' ? (
          <Wind className="w-4 h-4 text-[#C05633] shrink-0 mt-0.5" aria-hidden="true" />
        ) : (
          <AlertTriangle
            className="w-4 h-4 text-[var(--status-caution)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
        )}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.05em] text-[#C05633]">
              {t.cyclone.bannerActiveTitle}
            </span>
            <span className="font-mono-tech text-[9.5px] px-1.5 py-0.5 border border-[#C05633]/50 bg-[var(--bg-elevated)] text-[var(--ink)] rounded-[2px]">
              {top.verifiedSource} · {top.eventType} · {referenceLabel}
            </span>
            {top.alertWindowKey && (
              <span className="font-mono-tech text-[9.5px] px-1.5 py-0.5 border border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_10%,var(--bg-elevated))] text-[var(--forest)] rounded-[2px] font-semibold">
                {t.window[top.alertWindowKey]}
              </span>
            )}
            {activeVisible.length > 1 && (
              <span className="font-mono-tech text-[10px] text-[var(--ink-secondary)]">
                +{activeVisible.length - 1}
              </span>
            )}
          </div>
          <p className="text-xs font-medium text-[var(--ink)] mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span>{msg}</span>
            <span className="inline-flex items-center gap-1 font-mono-tech text-[10.5px] text-[var(--ink-secondary)]">
              <Compass className="w-3 h-3" aria-hidden="true" />
              {top.bearingCardinal} {Math.round(top.bearingDeg)}°
            </span>
            <span className="font-mono-tech text-[9.5px] text-[var(--ink-muted)]">
              {t.safety.verified_source_label}: {top.verifiedSource} ({top.verifiedAt})
            </span>
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono-tech text-[9.5px] text-[var(--ink-muted)]">
            <span>{t.safety.official_bulletins_label}:</span>
            {OFFICIAL_BULLETIN_LINKS.filter((l) => l.code !== 'GDACS').map((link) => (
              <a
                key={link.code}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--forest)] hover:underline inline-flex items-center gap-0.5"
              >
                {link.code}
                <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
        {voice.ttsSupported && (
          <button
            type="button"
            onClick={() => {
              if (voice.speaking && voice.activeSpeechId === top.id) {
                voice.stopSpeaking();
              } else {
                voice.speak(
                  `${t.cyclone.bannerActiveTitle}. ${msg}. ${t.assistant.helpline112}.`,
                  top.id,
                  lang
                );
              }
            }}
            className="h-7 px-2 text-[11px] font-medium bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] text-[var(--ink)] border border-[var(--border-strong)] rounded-[2px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            title={voice.speaking ? t.assistant.stopSpeakingLabel : t.assistant.readAlertQuickBtn}
          >
            {voice.speaking && voice.activeSpeechId === top.id ? (
              <Square className="w-3 h-3 text-[#C05633]" aria-hidden="true" />
            ) : (
              <Volume2 className="w-3 h-3 text-[var(--forest)]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {voice.speaking && voice.activeSpeechId === top.id
                ? t.assistant.stopSpeakingLabel
                : t.assistant.readAlertQuickBtn}
            </span>
          </button>
        )}

        {top.cyclone && (
          <button
            type="button"
            onClick={() => onInspectCyclone(top.cyclone!)}
            className="h-7 px-2.5 text-[11px] font-semibold bg-[#C05633] hover:bg-[#A64728] text-[#FAF8F2] border border-[#8D3B20] rounded-[2px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <MapPin className="w-3 h-3" aria-hidden="true" />
            {t.cyclone.bannerInspectBtn}
          </button>
        )}

        <a
          href={top.gdacsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="h-7 px-2.5 text-[11px] font-medium bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] text-[var(--ink)] border border-[var(--border-strong)] rounded-[2px] inline-flex items-center gap-1 whitespace-nowrap"
        >
          GDACS
          <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
        </a>

        {top.kind === 'cyclone' && (
          <a
            href={top.imdRsmcUrl || IMD_RSMC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-7 px-2.5 text-[11px] font-medium bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] text-[var(--ink)] border border-[var(--border-strong)] rounded-[2px] inline-flex items-center gap-1 whitespace-nowrap"
          >
            {t.cyclone.officialRsmcBtn}
            <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
          </a>
        )}

        <button
          type="button"
          onClick={() => onMuteEvent(top.id)}
          className="h-7 px-2 text-[11px] font-medium bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] text-[var(--ink-secondary)] border border-[var(--border-hairline)] rounded-[2px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          title={t.cyclone.snoozeBtn}
        >
          <BellOff className="w-3 h-3" aria-hidden="true" />
          <span className="hidden sm:inline">{t.cyclone.snoozeBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => setDismissedIds((prev) => ({ ...prev, [top.id]: true }))}
          aria-label={t.cyclone.dismissBtn}
          title={t.cyclone.dismissBtn}
          className="h-7 w-7 inline-flex items-center justify-center bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--border-hairline)] rounded-[2px] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
