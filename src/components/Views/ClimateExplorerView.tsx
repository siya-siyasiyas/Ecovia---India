import { useMemo, useState } from 'react';
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ExternalLink } from 'lucide-react';
import type { DistrictRecord, HazardType } from '../../types/climate';
import { getHazardColor } from '../../data/dataProvider';
import { ConfidenceTag } from '../Common/ConfidenceTag';
import { DataDisclaimer } from '../Common/DataDisclaimer';
import { useLanguage } from '../../i18n/LanguageContext';

interface ClimateExplorerViewProps {
  district: DistrictRecord;
  activeHazard: HazardType;
  isDark: boolean;
  onHazardChange: (h: HazardType) => void;
  onOpenSources: () => void;
}

type SeasonFilter = 'all' | 'Summer' | 'Monsoon' | 'Winter' | 'Post-Monsoon';

export function ClimateExplorerView({
  district,
  activeHazard,
  isDark,
  onHazardChange,
  onOpenSources,
}: ClimateExplorerViewProps) {
  const { t } = useLanguage();
  const [seasonFilter, setSeasonFilter] = useState<SeasonFilter>('all');
  const hazardMeta = district.hazards[activeHazard];
  const hazardColor = getHazardColor(activeHazard, isDark);

  const filteredSeries = useMemo(() => {
    if (seasonFilter === 'all') return district.monthlySeries;
    return district.monthlySeries.filter((p) => p.season === seasonFilter);
  }, [district.monthlySeries, seasonFilter]);

  const peakTemp = useMemo(
    () => Math.max(...filteredSeries.map((p) => p.avgMaxTempC)),
    [filteredSeries]
  );
  const totalRain = useMemo(
    () => filteredSeries.reduce((acc, p) => acc + p.rainfallMm, 0),
    [filteredSeries]
  );
  const totalHeatDays = useMemo(
    () => filteredSeries.reduce((acc, p) => acc + p.heatAlertDays, 0),
    [filteredSeries]
  );
  const minMoisture = useMemo(
    () => Math.min(...filteredSeries.map((p) => p.moistureIndex)),
    [filteredSeries]
  );

  return (
    <div className="space-y-6 animate-ecovia-in">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
            <span>{t.views.explorerKicker} · {district.regionLabel}</span>
            <span className="inline-flex items-center px-1.5 py-0.5 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] text-[9.5px] font-semibold whitespace-nowrap">
              {t.overview.baselineBadge}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] mt-1 tracking-[-0.015em]">
            {t.views.explorerTitle}
          </h1>
          <p className="text-sm text-[var(--ink-secondary)] mt-1.5 max-w-2xl leading-relaxed">
            {hazardMeta.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <ConfidenceTag level={hazardMeta.confidence} />
          <a
            href={hazardMeta.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono-tech text-[var(--forest)] hover:underline px-2 py-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[2px]"
          >
            Reference agency
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </header>

      <DataDisclaimer
        notice="All charts below display clearly labelled illustrative demonstration series structured on typical regional seasonal cycles. No live weather station API or future-event prediction is presented."
        onInspectSources={onOpenSources}
      />

      {/* Interactive Hazard & Season Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-[var(--border-hairline)]">
        <div className="flex items-center gap-1" role="group" aria-label="Select hazard indicator">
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
                  aria-hidden="true"
                />
                {t.hazards[h]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter season">
          {(
            [
              { id: 'all', label: 'Full Year' },
              { id: 'Summer', label: 'Summer' },
              { id: 'Monsoon', label: 'Monsoon' },
              { id: 'Post-Monsoon', label: 'Post-Monsoon' },
              { id: 'Winter', label: 'Winter' },
            ] as { id: SeasonFilter; label: string }[]
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSeasonFilter(s.id)}
              className={`px-2.5 py-1.5 text-[11px] font-medium border rounded-[2px] cursor-pointer whitespace-nowrap ${
                seasonFilter === s.id
                  ? 'bg-[var(--bg-elevated)] text-[var(--ink)] border-[var(--border-strong)] font-semibold'
                  : 'bg-transparent text-[var(--ink-muted)] border-transparent hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary metric row derived from filtered series */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
        <div className="p-4">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
            Peak Mean Max Temp
          </div>
          <div className="font-mono-tech text-2xl font-semibold text-[var(--hazard-heat)] mt-1 tabular-nums">
            {peakTemp.toFixed(1)} <span className="text-xs font-normal text-[var(--ink-muted)]">°C</span>
          </div>
        </div>
        <div className="p-4">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
            Window Rainfall Total
          </div>
          <div className="font-mono-tech text-2xl font-semibold text-[var(--hazard-flood)] mt-1 tabular-nums">
            {totalRain} <span className="text-xs font-normal text-[var(--ink-muted)]">mm</span>
          </div>
        </div>
        <div className="p-4">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
            Sample Heat Alert Days
          </div>
          <div className="font-mono-tech text-2xl font-semibold text-[var(--ink)] mt-1 tabular-nums">
            {totalHeatDays} <span className="text-xs font-normal text-[var(--ink-muted)]">days</span>
          </div>
        </div>
        <div className="p-4">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
            Lowest Moisture Index
          </div>
          <div className="font-mono-tech text-2xl font-semibold text-[var(--hazard-drought)] mt-1 tabular-nums">
            {minMoisture.toFixed(1)} <span className="text-xs font-normal text-[var(--ink-muted)]">idx</span>
          </div>
        </div>
      </section>

      {/* Primary Charts Grid */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Temperature Line Chart */}
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
          <div className="flex items-start justify-between gap-2 mb-4">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                Thermal Profile · °C
              </div>
              <h2 className="font-display text-base font-semibold text-[var(--ink)] mt-0.5">
                Mean Maximum Temperature vs. Reference Baseline
              </h2>
            </div>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">Illustrative</span>
          </div>
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={filteredSeries} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: '2px',
                    fontSize: '11px',
                    color: 'var(--ink)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="baselineMaxTempC"
                  name="1991–2020 Ref (°C)"
                  stroke="var(--sage)"
                  strokeWidth={2}
                  strokeDasharray="5 4"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="avgMaxTempC"
                  name="Demo Series (°C)"
                  stroke="var(--hazard-heat)"
                  strokeWidth={2.4}
                  dot={{ r: 3, fill: 'var(--hazard-heat)' }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Rainfall Comparative Bar Chart */}
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
          <div className="flex items-start justify-between gap-2 mb-4">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                Precipitation · mm / month
              </div>
              <h2 className="font-display text-base font-semibold text-[var(--ink)] mt-0.5">
                Monthly Rainfall vs. Seasonal Normal
              </h2>
            </div>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">Illustrative</span>
          </div>
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filteredSeries} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: '2px',
                    fontSize: '11px',
                    color: 'var(--ink)',
                  }}
                />
                <Bar dataKey="baselineRainfallMm" name="Baseline (mm)" fill="var(--sage)" radius={[1, 1, 0, 0]} />
                <Bar dataKey="rainfallMm" name="Demo Series (mm)" fill="var(--hazard-flood)" radius={[1, 1, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Moisture Balance & Heat Alert Days */}
      <section className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
              Drought &amp; Extreme Heat Context · Illustrative
            </div>
            <h2 className="font-display text-base font-semibold text-[var(--ink)] mt-0.5">
              Moisture Balance Index &amp; Sample Heat-Advisory Days
            </h2>
          </div>
          <div className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
            Source: {hazardMeta.sourceName}
          </div>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={filteredSeries} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} domain={[-2, 2]} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: '2px',
                  fontSize: '11px',
                  color: 'var(--ink)',
                }}
              />
              <ReferenceLine yAxisId="left" y={0} stroke="var(--border-strong)" strokeDasharray="3 3" />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="moistureIndex"
                name="Moisture Balance (idx)"
                stroke="var(--hazard-drought)"
                fill="var(--hazard-drought)"
                fillOpacity={0.18}
                strokeWidth={2}
              />
              <Bar
                yAxisId="right"
                dataKey="heatAlertDays"
                name="Heat Advisory Days"
                fill={hazardColor}
                opacity={0.72}
                barSize={16}
                radius={[1, 1, 0, 0]}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-[var(--ink-secondary)] mt-3 leading-relaxed">
          Note: Values below 0.0 on the moisture balance index represent drier-than-neutral months in this illustrative demonstration series. Local drinking-water supply availability depends on multi-reservoir transfers not represented by meteorological rainfall alone.
        </p>
      </section>

      {/* Compact Data Table */}
      <section className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
        <div className="px-5 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-sm font-semibold text-[var(--ink)]">
              Monthly Reference Data Matrix
            </h2>
            <p className="text-[11px] text-[var(--ink-muted)] font-mono-tech mt-0.5">
              Period: {hazardMeta.referencePeriod} · Updated {hazardMeta.lastUpdated}
            </p>
          </div>
          <ConfidenceTag level="ILLUSTRATIVE DATA" compact />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono-tech text-[10.5px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                <th className="py-2.5 px-4 font-medium">Month</th>
                <th className="py-2.5 px-4 font-medium">Season</th>
                <th className="py-2.5 px-4 font-medium text-right">Demo Max (°C)</th>
                <th className="py-2.5 px-4 font-medium text-right">Ref Max (°C)</th>
                <th className="py-2.5 px-4 font-medium text-right">Rainfall (mm)</th>
                <th className="py-2.5 px-4 font-medium text-right">Ref Rain (mm)</th>
                <th className="py-2.5 px-4 font-medium text-right">Moisture Idx</th>
                <th className="py-2.5 px-4 font-medium text-right">Heat Days</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)] text-xs">
              {filteredSeries.map((row) => (
                <tr key={row.month} className="hover:bg-[var(--bg-surface)] transition-colors">
                  <td className="py-2.5 px-4 font-medium text-[var(--ink)]">{row.month}</td>
                  <td className="py-2.5 px-4 text-[var(--ink-secondary)]">{row.season}</td>
                  <td className="py-2.5 px-4 text-right font-mono-tech tabular-nums text-[var(--ink)]">
                    {row.avgMaxTempC.toFixed(1)}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono-tech tabular-nums text-[var(--ink-muted)]">
                    {row.baselineMaxTempC.toFixed(1)}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono-tech tabular-nums text-[var(--ink)]">
                    {row.rainfallMm}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono-tech tabular-nums text-[var(--ink-muted)]">
                    {row.baselineRainfallMm}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono-tech tabular-nums text-[var(--ink)]">
                    {row.moistureIndex > 0 ? `+${row.moistureIndex.toFixed(1)}` : row.moistureIndex.toFixed(1)}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono-tech tabular-nums text-[var(--ink)]">
                    {row.heatAlertDays}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
