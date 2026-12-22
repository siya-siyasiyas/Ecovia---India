import { ArrowUpRight, MapPin, Route, ShieldAlert } from 'lucide-react';
import type { FacilityRecord, HazardType } from '../../types/climate';
import { formatCoord } from '../../data/dataProvider';
import { ConfidenceTag, ExposureTag } from '../Common/ConfidenceTag';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  localizeCorridorName,
  localizeFacilityName,
} from '../../i18n/placeTranslations';

interface FacilityInspectorProps {
  facility: FacilityRecord | null;
  activeHazard: HazardType;
  onInspectExposure: () => void;
  onOpenPreparedness: () => void;
}

export function FacilityInspector({
  facility,
  activeHazard,
  onInspectExposure,
  onOpenPreparedness,
}: FacilityInspectorProps) {
  const { lang, t } = useLanguage();

  if (!facility) {
    return (
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 h-full flex flex-col justify-between">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
            {t.ui.inspector.kicker}
          </div>
          <h3 className="font-display text-lg font-semibold text-[var(--ink)] mt-2">
            {t.ui.inspector.emptyTitle}
          </h3>
          <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
            {t.ui.inspector.emptyBody}
          </p>
        </div>
        <div className="pt-4 mt-4 border-t border-[var(--border-hairline)] text-xs text-[var(--ink-muted)]">
          {t.ui.inspector.markerHintTpl.split('{symbol}').map((part, idx, arr) => (
            <span key={idx}>
              {part}
              {idx < arr.length - 1 && (
                <span className="font-mono-tech font-semibold text-[var(--amber)]">!</span>
              )}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const exp = facility.exposure[activeHazard];
  const isCompoundRouteOnly =
    exp.directExposure === 'outside' && exp.routeExposure !== 'outside';

  return (
    <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] flex flex-col h-full animate-ecovia-in">
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
              {t.emergency.facilityTypes[facility.type]} · {facility.wardOrArea}
            </div>
            <h3 className="font-display text-[17px] font-bold text-[var(--ink)] mt-1 leading-snug">
              {localizeFacilityName(facility, lang, t)}
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-2.5">
          <ConfidenceTag level={facility.verificationStatus} compact />
          <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)] flex items-center gap-1">
            <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
            {formatCoord(facility.coordinates.lat, 'lat')},{' '}
            {formatCoord(facility.coordinates.lng, 'lng')}
          </span>
        </div>
        <div className="text-[11px] text-[var(--ink-muted)] mt-1.5">
          {facility.coordinateSource}
        </div>
      </div>

      {/* Exposure separation */}
      <div className="p-4 space-y-4 flex-1 overflow-y-auto">
        <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
          {facility.servingNote}
        </p>

        {/* Direct vs Route two-part block */}
        <div className="space-y-3 border-t border-[var(--border-hairline)] pt-3.5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                {t.ui.inspector.directExposureLabel} ({t.hazards[activeHazard]})
              </span>
              <ExposureTag status={exp.directExposure} kind="direct" />
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              {exp.directNote}
            </p>
          </div>

          <div className="pt-3 border-t border-[var(--border-hairline)]">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)] flex items-center gap-1">
                <Route className="w-3 h-3 text-[var(--amber)]" aria-hidden="true" />
                {t.ui.inspector.routeExposureLabel}
              </span>
              <ExposureTag status={exp.routeExposure} kind="route" />
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              {exp.routeNote}
            </p>
            <div className="mt-2 font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
              {t.ui.inspector.corridorLabel}: {localizeCorridorName(facility.feederCorridor.name, t, facility.feeder_i18n, lang)}
            </div>
          </div>
        </div>

        {/* Highlighted note for compound route-only case */}
        {isCompoundRouteOnly && (
          <div className="p-3 border border-[color-mix(in_srgb,var(--amber)_55%,var(--border-hairline))] bg-[var(--status-caution-bg)] text-xs text-[var(--ink)] leading-relaxed">
            <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--status-caution)] font-semibold mb-1">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {t.ui.inspector.compoundTitle}
            </div>
            {t.ui.inspector.compoundBody}
          </div>
        )}

        {/* Recommended inspection action */}
        <div className="pt-3 border-t border-[var(--border-hairline)] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
              {t.ui.inspector.recommendedInspection}
            </span>
            <ConfidenceTag level={exp.confidence} compact />
          </div>
          <p className="text-xs text-[var(--ink)] leading-relaxed">
            {exp.recommendedAction}
          </p>
        </div>
      </div>

      {/* Footer actions */}
      <div className="px-4 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center gap-2">
        <button
          type="button"
          onClick={onInspectExposure}
          className="flex-1 py-2 px-3 text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] hover:bg-[var(--bg-subtle)] rounded-[2px] flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          {t.ui.inspector.routeAnalysisBtn}
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onOpenPreparedness}
          className="flex-1 py-2 px-3 text-xs font-medium bg-[var(--forest)] text-[#F3F0E7] hover:opacity-90 rounded-[2px] flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          {t.ui.inspector.preparednessBtn}
        </button>
      </div>
    </div>
  );
}
