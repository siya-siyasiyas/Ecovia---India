import { AlertTriangle, CheckCircle2, Info, Route } from 'lucide-react';
import type {
  CycloneEvent,
  DistrictRecord,
  FacilityRecord,
  HazardType,
  LatLngTuple,
} from '../../types/climate';
import { getFacilityTypeLabel, getHazardColor } from '../../data/dataProvider';
import { ClimateMap } from '../Map/ClimateMap';
import { ConfidenceTag, ExposureTag } from '../Common/ConfidenceTag';
import { useLanguage } from '../../i18n/LanguageContext';

interface ExposureAnalysisViewProps {
  district: DistrictRecord;
  facilities: FacilityRecord[];
  activeHazard: HazardType;
  selectedFacilityId: string | null;
  isDark: boolean;
  isNationalView: boolean;
  allDistricts: DistrictRecord[];
  allFacilities: FacilityRecord[];
  onSelectFacility: (id: string) => void;
  onSelectCity: (districtId: string) => void;
  onReturnNational: () => void;
  onHazardChange: (h: HazardType) => void;
  cyclones?: CycloneEvent[];
  referenceCoord?: LatLngTuple;
}

export function ExposureAnalysisView({
  district,
  facilities,
  activeHazard,
  selectedFacilityId,
  isDark,
  isNationalView,
  allDistricts,
  allFacilities,
  onSelectFacility,
  onSelectCity,
  onReturnNational,
  onHazardChange,
  cyclones = [],
  referenceCoord,
}: ExposureAnalysisViewProps) {
  const { t } = useLanguage();
  const selected =
    facilities.find((f) => f.id === selectedFacilityId) ||
    facilities.find(
      (f) =>
        f.exposure[activeHazard].directExposure === 'outside' &&
        f.exposure[activeHazard].routeExposure !== 'outside'
    ) ||
    facilities[0] ||
    null;

  const hazardColor = getHazardColor(activeHazard, isDark);

  return (
    <div className="space-y-6 animate-ecovia-in">
      <header className="pb-5 border-b border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
            {t.views.exposureKicker} · {district.regionLabel}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] mt-1 tracking-[-0.015em]">
            {t.views.exposureTitle}
          </h1>
          <p className="text-sm text-[var(--ink-secondary)] mt-1.5 max-w-3xl leading-relaxed">
            A hospital, school, or civic facility can sit outside a mapped hazard area while the feeder corridor connecting it to surrounding communities crosses a potentially exposed zone. ECOVIA tracks both dimensions separately.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1 shrink-0" role="group" aria-label="Select hazard">
          {(['heat', 'flood', 'drought', 'cyclone'] as HazardType[]).map((h) => {
            const active = activeHazard === h;
            return (
              <button
                key={h}
                type="button"
                onClick={() => onHazardChange(h)}
                className={`px-3 py-1.5 text-xs font-medium border rounded-[2px] flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[var(--forest)] text-[#F3F0E7] border-[var(--forest)]'
                    : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span
                  className="w-2 h-2 inline-block"
                  style={{ backgroundColor: active ? '#D6A34D' : getHazardColor(h, isDark) }}
                />
                {t.hazards[h]}
              </button>
            );
          })}
        </div>
      </header>

      {/* Conceptual Schematic + Active Case Explanation */}
      {selected && (
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          <div className="xl:col-span-7 flex flex-col">
            <ClimateMap
              district={district}
              facilities={facilities}
              activeHazard={activeHazard}
              selectedFacilityId={selected.id}
              onSelectFacility={onSelectFacility}
              onHazardChange={onHazardChange}
              isDark={isDark}
              heightClass="h-[380px] sm:h-[420px]"
              showHazardSelector={false}
              focusSelected={!isNationalView}
              isNationalView={isNationalView}
              allDistricts={allDistricts}
              allFacilities={allFacilities}
              onSelectCity={onSelectCity}
              onReturnNational={onReturnNational}
              cyclones={cyclones}
              referenceCoord={referenceCoord}
            />
          </div>

          <div className="xl:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                  Active Facility Case Study
                </div>
                <h2 className="font-display text-lg font-bold text-[var(--ink)] mt-1">
                  {selected.name}
                </h2>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  {getFacilityTypeLabel(selected.type)} · {selected.wardOrArea}
                </p>
              </div>

              {/* Clean schematic vector diagram */}
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 carto-grid-bg">
                <svg
                  viewBox="0 0 420 112"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Schematic illustrating separation between direct facility exposure and feeder corridor intersection"
                >
                  {/* Reference Hazard Zone */}
                  <rect
                    x="130"
                    y="16"
                    width="156"
                    height="78"
                    rx="2"
                    fill={hazardColor}
                    fillOpacity="0.16"
                    stroke={hazardColor}
                    strokeWidth="1.5"
                    strokeDasharray="5 4"
                  />
                  <text
                    x="208"
                    y="32"
                    textAnchor="middle"
                    fill="var(--ink-secondary)"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {t.hazards[activeHazard].toUpperCase()}
                  </text>

                  {/* Feeder corridor polyline */}
                  <line
                    x1="56"
                    y1="62"
                    x2="342"
                    y2="62"
                    stroke={
                      selected.exposure[activeHazard].routeExposure !== 'outside'
                        ? isDark
                          ? '#E5B763'
                          : '#C4841D'
                        : 'var(--sage)'
                    }
                    strokeWidth="3.5"
                    strokeDasharray={
                      selected.exposure[activeHazard].routeExposure !== 'outside'
                        ? '8 5'
                        : undefined
                    }
                  />

                  {/* Community node */}
                  <circle cx="52" cy="62" r="8" fill="var(--bg-elevated)" stroke="var(--ink)" strokeWidth="1.8" />
                  <text x="52" y="90" textAnchor="middle" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="DM Sans, sans-serif">
                    Community
                  </text>

                  {/* Facility node positioned inside or outside based on real record */}
                  <rect
                    x={selected.exposure[activeHazard].directExposure === 'outside' ? '338' : '202'}
                    y="50"
                    width="24"
                    height="24"
                    rx="2"
                    fill={
                      selected.exposure[activeHazard].directExposure === 'outside'
                        ? 'var(--forest)'
                        : '#A34129'
                    }
                    stroke="var(--bg-elevated)"
                    strokeWidth="2"
                  />
                  <text
                    x={selected.exposure[activeHazard].directExposure === 'outside' ? '350' : '214'}
                    y="90"
                    textAnchor="middle"
                    fill="var(--ink)"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="DM Sans, sans-serif"
                  >
                    Facility
                  </text>
                </svg>
              </div>

              {/* Dual status breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="space-y-1.5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                    Direct Facility Exposure
                  </div>
                  <ExposureTag
                    status={selected.exposure[activeHazard].directExposure}
                    kind="direct"
                  />
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed pt-1">
                    {selected.exposure[activeHazard].directNote}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                    Access Route Exposure
                  </div>
                  <ExposureTag
                    status={selected.exposure[activeHazard].routeExposure}
                    kind="route"
                  />
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed pt-1">
                    {selected.exposure[activeHazard].routeNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex items-start gap-2 text-xs text-[var(--ink-secondary)] leading-relaxed">
              <Info className="w-4 h-4 shrink-0 text-[var(--amber)] mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-[var(--ink)]">Limitation:</strong> Exposure is not proof of disruption. A dashed amber corridor flags where municipal planners should inspect road elevation, drainage grates, shade cover, or alternate detours.
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Side-by-side matrix across all district facilities */}
      <section className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
        <div className="px-5 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Route className="w-4 h-4 text-[var(--amber)]" aria-hidden="true" />
            <h2 className="font-display text-sm font-semibold text-[var(--ink)]">
              {district.name} — {t.hazards[activeHazard]}
            </h2>
          </div>
          <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
            Click any row to focus map &amp; diagram
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono-tech text-[10.5px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                <th className="py-2.5 px-4 font-medium">Facility</th>
                <th className="py-2.5 px-4 font-medium">Feeder Corridor</th>
                <th className="py-2.5 px-4 font-medium">Direct Exposure</th>
                <th className="py-2.5 px-4 font-medium">Route Exposure</th>
                <th className="py-2.5 px-4 font-medium">Assessment Pattern</th>
                <th className="py-2.5 px-4 font-medium">Confidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)] text-xs">
              {facilities.map((f) => {
                const exp = f.exposure[activeHazard];
                const isSelected = selected?.id === f.id;
                const isRouteOnly =
                  exp.directExposure === 'outside' && exp.routeExposure !== 'outside';
                const isBoth =
                  exp.directExposure !== 'outside' && exp.routeExposure !== 'outside';

                return (
                  <tr
                    key={f.id}
                    onClick={() => {
                      if (isNationalView) {
                        onSelectCity(f.districtId);
                        window.setTimeout(() => onSelectFacility(f.id), 0);
                      } else {
                        onSelectFacility(f.id);
                      }
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[var(--status-caution-bg)]'
                        : 'hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div className="font-semibold text-[var(--ink)]">{f.name}</div>
                      <div className="text-[11px] text-[var(--ink-muted)]">
                        {getFacilityTypeLabel(f.type)} · {f.wardOrArea}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[var(--ink-secondary)]">
                      {f.feederCorridor.name}
                    </td>
                    <td className="py-3 px-4">
                      <ExposureTag status={exp.directExposure} kind="direct" />
                    </td>
                    <td className="py-3 px-4">
                      <ExposureTag status={exp.routeExposure} kind="route" />
                    </td>
                    <td className="py-3 px-4 text-[var(--ink)]">
                      {isBoth ? (
                        <span className="inline-flex items-center gap-1.5 text-[var(--status-risk)] font-medium">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          Direct + Route
                        </span>
                      ) : isRouteOnly ? (
                        <span className="inline-flex items-center gap-1.5 text-[var(--status-caution)] font-medium">
                          <Route className="w-3.5 h-3.5 shrink-0" />
                          Indirect Corridor
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[var(--status-verified)] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          Clear Reference
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <ConfidenceTag level={exp.confidence} compact />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
