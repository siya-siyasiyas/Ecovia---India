import { ArrowUpRight, MapPin } from 'lucide-react';
import type {
  DistrictRecord,
  FacilityRecord,
  HazardType,
} from '../../types/climate';
import {
  computeDistrictMetrics,
  getHazardColor,
} from '../../data/dataProvider';
import { ConfidenceTag } from '../Common/ConfidenceTag';
import { useLanguage } from '../../i18n/LanguageContext';
import { localizeCity, localizeState } from '../../i18n/placeTranslations';

interface NationalCityPanelProps {
  districts: DistrictRecord[];
  allFacilities: FacilityRecord[];
  activeHazard: HazardType;
  isDark: boolean;
  onSelectCity: (districtId: string) => void;
}

export function NationalCityPanel({
  districts,
  allFacilities,
  activeHazard,
  isDark,
  onSelectCity,
}: NationalCityPanelProps) {
  const { t } = useLanguage();
  const hazardColor = getHazardColor(activeHazard, isDark);

  const sortedDistricts = [...districts].sort((a, b) => {
    const va = a.hazards[activeHazard].indicatorValue;
    const vb = b.hazards[activeHazard].indicatorValue;
    if (activeHazard === 'drought') return va - vb; // Most negative first
    return vb - va; // Highest temp / rainfall first
  });

  return (
    <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] flex flex-col h-full animate-ecovia-in">
      <div className="px-4 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
          {t.cityPanel.kicker} · {districts.length}
        </div>
        <h3 className="font-display text-[17px] font-bold text-[var(--ink)] mt-1 leading-snug">
          {t.cityPanel.title}
        </h3>
        <p className="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">
          {t.cityPanel.subtitle} ({t.hazards[activeHazard]})
        </p>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-[var(--border-hairline)] max-h-[430px] xl:max-h-[475px]">
        {sortedDistricts.map((city) => {
          const cityFacilities = allFacilities.filter(
            (f) => f.districtId === city.id
          );
          const m = computeDistrictMetrics(cityFacilities, activeHazard);
          const hMeta = city.hazards[activeHazard];
          const formattedVal =
            activeHazard === 'drought' && hMeta.indicatorValue > 0
              ? `+${hMeta.indicatorValue.toFixed(1)}`
              : hMeta.indicatorValue.toFixed(activeHazard === 'flood' ? 0 : 1);

          return (
            <button
              key={city.id}
              type="button"
              onClick={() => onSelectCity(city.id)}
              className="w-full text-left px-4 py-3 hover:bg-[var(--bg-surface)] transition-colors flex items-center justify-between gap-3 group cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <MapPin
                    className="w-3 h-3 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--forest)]"
                    aria-hidden="true"
                  />
                  <span className="font-display text-sm font-semibold text-[var(--ink)] truncate">
                    {localizeCity(city.id, city.name, t)}
                  </span>
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] mt-0.5 truncate">
                  {localizeState(city.state, t)} · {m.facilitiesMonitored} {t.cityPanel.sites}
                  {m.routeBottleneckCount > 0
                    ? ` · ${m.routeBottleneckCount} ${t.cityPanel.routeFlags}`
                    : ''}
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <div className="text-right">
                  <div
                    className="font-mono-tech text-sm font-semibold tabular-nums leading-none"
                    style={{ color: hazardColor }}
                  >
                    {formattedVal}
                    <span className="text-[10px] font-normal text-[var(--ink-muted)] ml-0.5">
                      {hMeta.indicatorUnit === 'index' ? ' idx' : hMeta.indicatorUnit}
                    </span>
                  </div>
                  <div className="mt-1">
                    <ConfidenceTag level={hMeta.confidence} compact />
                  </div>
                </div>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] text-[var(--ink-muted)] font-mono-tech">
        {t.cityPanel.footerNote}
      </div>
    </div>
  );
}
