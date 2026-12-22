import { ExternalLink, Layers } from 'lucide-react';
import type {
  DatasetSourceEntry,
  DistrictRecord,
  HazardType,
} from '../../types/climate';
import { ConfidenceTag } from '../Common/ConfidenceTag';
import { useLanguage } from '../../i18n/LanguageContext';

interface DataSourcesViewProps {
  district: DistrictRecord;
  sources: DatasetSourceEntry[];
}

export function DataSourcesView({ district, sources }: DataSourcesViewProps) {
  const { t } = useLanguage();
  return (
    <div className="space-y-6 animate-ecovia-in">
      <header className="pb-5 border-b border-[var(--border-hairline)]">
        <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
          {t.views.sourcesKicker} · {district.regionLabel}
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] mt-1 tracking-[-0.015em]">
          {t.views.sourcesTitle}
        </h1>
        <p className="text-sm text-[var(--ink-secondary)] mt-1.5 max-w-3xl leading-relaxed">
          ECOVIA treats uncertainty and missing local GIS layers as first-class planning information rather than hidden footnotes. Qualitative confidence labels replace arbitrary numeric scores.
        </p>
      </header>

      {/* Per-hazard confidence breakdown for active district */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {(['heat', 'flood', 'drought', 'cyclone'] as HazardType[]).map((h) => {
          const meta = district.hazards[h];
          return (
            <article
              key={h}
              className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-[var(--ink)]">
                    {t.hazards[h]}
                  </h2>
                  <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {meta.dataClass}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <ConfidenceTag level={meta.confidence} compact />
                  <ConfidenceTag level={meta.gisVerification} compact />
                </div>

                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {meta.uncertaintyNote}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-hairline)] space-y-1.5 text-[11px] font-mono-tech text-[var(--ink-muted)]">
                <div>Coverage: {meta.coverageStatus}</div>
                <div>Reference: {meta.referencePeriod}</div>
                <div>Updated: {meta.lastUpdated}</div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Coverage Gap Register */}
      <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="px-5 py-3.5 border-b border-[var(--border-hairline)] flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-sm font-bold text-[var(--ink)]">
              Documented Coverage Gaps — {district.name}
            </h2>
            <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">
              Specific reasons why exposure outputs carry limited confidence or require local GIS verification.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[var(--border-hairline)]">
          {district.dataGaps.map((gap) => (
            <div key={gap.id} className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-3 space-y-2">
                <div className="font-display text-sm font-semibold text-[var(--ink)]">
                  {gap.area}
                </div>
                <ConfidenceTag level={gap.badge} compact />
                <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)]">
                  Scope: {gap.hazard === 'all' ? 'All hazards' : t.hazards[gap.hazard]}
                </div>
              </div>
              <div className="lg:col-span-3">
                <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)] mb-1">
                  Why Limited
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{gap.reason}</p>
              </div>
              <div className="lg:col-span-3">
                <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)] mb-1">
                  Planning Impact
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{gap.impact}</p>
              </div>
              <div className="lg:col-span-3">
                <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)] mb-1">
                  Recommended Next Step
                </div>
                <p className="text-xs text-[var(--ink)] leading-relaxed">{gap.nextStep}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Complete Dataset Registry */}
      <section className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
        <div className="px-5 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center gap-2">
          <Layers className="w-4 h-4 text-[var(--forest)]" aria-hidden="true" />
          <h2 className="font-display text-sm font-bold text-[var(--ink)]">
            Dataset Registry &amp; Source Attribution
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono-tech text-[10.5px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                <th className="py-2.5 px-4 font-medium">Dataset &amp; Organization</th>
                <th className="py-2.5 px-4 font-medium">Classification</th>
                <th className="py-2.5 px-4 font-medium">Resolution</th>
                <th className="py-2.5 px-4 font-medium">Reference / Updated</th>
                <th className="py-2.5 px-4 font-medium">Confidence</th>
                <th className="py-2.5 px-4 font-medium">Known Limitation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)] text-xs">
              {sources.map((src) => (
                <tr key={src.id} className="align-top hover:bg-[var(--bg-surface)]">
                  <td className="py-3.5 px-4 min-w-[210px]">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[var(--ink)] hover:text-[var(--forest)] hover:underline inline-flex items-center gap-1"
                    >
                      {src.name}
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                    <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                      {src.organization} · {src.hazardScope}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-[var(--ink-secondary)] whitespace-nowrap">
                    {src.dataType}
                  </td>
                  <td className="py-3.5 px-4 font-mono-tech text-[11px] text-[var(--ink-secondary)] whitespace-nowrap">
                    {src.spatialResolution}
                  </td>
                  <td className="py-3.5 px-4 font-mono-tech text-[11px] text-[var(--ink-muted)] whitespace-nowrap">
                    <div>{src.referencePeriod}</div>
                    <div>Updated {src.lastUpdated}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <ConfidenceTag level={src.confidence} compact />
                  </td>
                  <td className="py-3.5 px-4 text-[var(--ink-secondary)] leading-relaxed min-w-[240px]">
                    {src.limitation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Data-provider architecture transparency */}
      <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-2">
        <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
          Integration Architecture
        </div>
        <h2 className="font-display text-sm font-bold text-[var(--ink)]">
          Modular ClimateDataProvider Interface
        </h2>
        <p className="text-xs text-[var(--ink-secondary)] leading-relaxed max-w-3xl">
          This prototype isolates all geographic, infrastructure, and preparedness records behind a typed <code className="font-mono-tech text-[11px] px-1 py-0.5 bg-[var(--bg-subtle)]">ClimateDataProvider</code> adapter (<code className="font-mono-tech text-[11px]">src/data/dataProvider.ts</code>). Official IMD weather APIs, ISRO Bhuvan / municipal SWD GeoJSON layers, CWC flood bulletins, and live reservoir telemetry can be connected without rewriting map or analytical components.
        </p>
      </section>
    </div>
  );
}
