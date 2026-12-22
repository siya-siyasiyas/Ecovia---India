import type { ConfidenceLevel, ExposureStatus, HazardType } from '../../types/climate';
import { useLanguage } from '../../i18n/LanguageContext';
import { localizeConfidence, localizeExposure } from '../../i18n/placeTranslations';

interface ConfidenceTagProps {
  level: ConfidenceLevel;
  compact?: boolean;
}

export function ConfidenceTag({ level, compact = false }: ConfidenceTagProps) {
  const { t } = useLanguage();
  let glyph = '○';
  let toneStyle =
    'border-[var(--border-strong)] text-[var(--ink-secondary)] bg-[var(--bg-subtle)]';

  switch (level) {
    case 'HIGH CONFIDENCE':
      glyph = '●';
      toneStyle =
        'border-[color-mix(in_srgb,var(--status-verified)_40%,transparent)] text-[var(--status-verified)] bg-[var(--status-verified-bg)]';
      break;
    case 'LIMITED COVERAGE':
      glyph = '◐';
      toneStyle =
        'border-[color-mix(in_srgb,var(--status-caution)_45%,transparent)] text-[var(--status-caution)] bg-[var(--status-caution-bg)]';
      break;
    case 'LOW CONFIDENCE':
      glyph = '△';
      toneStyle =
        'border-[color-mix(in_srgb,var(--status-risk)_40%,transparent)] text-[var(--status-risk)] bg-[var(--status-risk-bg)]';
      break;
    case 'REQUIRES GIS VERIFICATION':
      glyph = '◇';
      toneStyle =
        'border-[color-mix(in_srgb,var(--amber)_55%,transparent)] text-[var(--status-caution)] bg-[var(--status-caution-bg)]';
      break;
    case 'ILLUSTRATIVE DATA':
      glyph = '◌';
      toneStyle =
        'border-[var(--border-strong)] text-[var(--ink-secondary)] bg-[var(--bg-subtle)]';
      break;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 border rounded-[2px] font-mono-tech uppercase tracking-[0.04em] whitespace-nowrap shrink-0 leading-none ${
        compact ? 'px-1.5 py-1 text-[10px]' : 'px-2 py-1 text-[10.5px]'
      } ${toneStyle}`}
    >
      <span aria-hidden="true" className="text-[10px] leading-none">
        {glyph}
      </span>
      <span>{localizeConfidence(level, t)}</span>
    </span>
  );
}

interface ExposureTagProps {
  status: ExposureStatus;
  kind: 'direct' | 'route';
}

export function ExposureTag({ status, kind }: ExposureTagProps) {
  const { t } = useLanguage();
  const label = localizeExposure(status, kind, t);
  let glyph = '○';
  let style =
    'border-[color-mix(in_srgb,var(--status-verified)_35%,transparent)] text-[var(--status-verified)] bg-[var(--status-verified-bg)]';

  if (status === 'exposed') {
    glyph = '▲';
    style =
      kind === 'direct'
        ? 'border-[color-mix(in_srgb,var(--status-risk)_45%,transparent)] text-[var(--status-risk)] bg-[var(--status-risk-bg)]'
        : 'border-[color-mix(in_srgb,var(--amber)_60%,transparent)] text-[var(--status-caution)] bg-[var(--status-caution-bg)]';
  } else if (status === 'potential') {
    glyph = '◐';
    style =
      'border-[color-mix(in_srgb,var(--amber)_55%,transparent)] text-[var(--status-caution)] bg-[var(--status-caution-bg)]';
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 border rounded-[2px] px-2 py-1 font-mono-tech text-[10px] uppercase tracking-[0.04em] whitespace-nowrap shrink-0 leading-none ${style}`}
    >
      <span aria-hidden="true">{glyph}</span>
      <span>{label}</span>
    </span>
  );
}

interface HazardMarkerLabelProps {
  hazard: HazardType;
}

export function HazardMarkerLabel({ hazard }: HazardMarkerLabelProps) {
  const { t } = useLanguage();
  const map: Record<HazardType, { label: string; colorVar: string; symbol: string }> = {
    heat: { label: t.hazards.heat, colorVar: 'var(--hazard-heat)', symbol: '◆' },
    flood: { label: t.hazards.flood, colorVar: 'var(--hazard-flood)', symbol: '▲' },
    drought: { label: t.hazards.drought, colorVar: 'var(--hazard-drought)', symbol: '■' },
    cyclone: { label: t.hazards.cyclone, colorVar: 'var(--hazard-cyclone)', symbol: '◎' },
  };
  const item = map[hazard];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink)] whitespace-nowrap">
      <span style={{ color: item.colorVar }} className="text-[10px]" aria-hidden="true">
        {item.symbol}
      </span>
      {item.label}
    </span>
  );
}
