import { useMemo, useState } from 'react';
import { ArrowUpRight, MapPin, Search } from 'lucide-react';
import type {
  DistrictRecord,
  FacilityRecord,
  FacilityType,
  HazardType,
} from '../../types/climate';
import {
  formatCoord,
  getFacilityTypeLabel,
} from '../../data/dataProvider';
import { ConfidenceTag, ExposureTag } from '../Common/ConfidenceTag';
import { DataDisclaimer } from '../Common/DataDisclaimer';
import { useLanguage } from '../../i18n/LanguageContext';

interface InfrastructureViewProps {
  district: DistrictRecord;
  facilities: FacilityRecord[];
  activeHazard: HazardType;
  onInspectOnMap: (facilityId: string) => void;
  onOpenSources: () => void;
}

type ExposureFilter = 'all' | 'direct' | 'route-only' | 'needs-gis';

export function InfrastructureView({
  district,
  facilities,
  activeHazard,
  onInspectOnMap,
  onOpenSources,
}: InfrastructureViewProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<FacilityType | 'all'>('all');
  const [exposureFilter, setExposureFilter] = useState<ExposureFilter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return facilities.filter((f) => {
      const exp = f.exposure[activeHazard];
      if (typeFilter !== 'all' && f.type !== typeFilter) return false;
      if (exposureFilter === 'direct' && exp.directExposure === 'outside') return false;
      if (
        exposureFilter === 'route-only' &&
        !(exp.directExposure === 'outside' && exp.routeExposure !== 'outside')
      ) {
        return false;
      }
      if (
        exposureFilter === 'needs-gis' &&
        f.verificationStatus === 'HIGH CONFIDENCE'
      ) {
        return false;
      }
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.wardOrArea.toLowerCase().includes(q) ||
        f.feederCorridor.name.toLowerCase().includes(q)
      );
    });
  }, [facilities, query, typeFilter, exposureFilter, activeHazard]);

  const clearFilters = () => {
    setQuery('');
    setTypeFilter('all');
    setExposureFilter('all');
  };

  return (
    <div className="space-y-6 animate-ecovia-in">
      <header className="pb-5 border-b border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
            {t.views.infrastructureKicker} · {district.regionLabel}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] mt-1 tracking-[-0.015em]">
            {t.views.infrastructureTitle}
          </h1>
          <p className="text-sm text-[var(--ink-secondary)] mt-1.5 max-w-2xl leading-relaxed">
            Browse critical public assets, associated feeder corridors, coordinate provenance, and verification status under the active {t.hazards[activeHazard]} reference layer.
          </p>
        </div>

        <div className="font-mono-tech text-xs text-[var(--ink-muted)] shrink-0">
          Showing <strong className="text-[var(--ink)]">{filtered.length}</strong> of {facilities.length} facilities
        </div>
      </header>

      <DataDisclaimer
        notice="Major civic landmarks use approximate coordinates; secondary clinics, schools, shelters, and utility nodes use illustrative demonstration coordinates pending municipal GIS verification."
        onInspectSources={onOpenSources}
      />

      {/* Search & filter bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 py-3 border-y border-[var(--border-hairline)]">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search facility, ward, or corridor..."
            aria-label="Search facilities"
            className="w-full h-9 pl-9 pr-3 text-xs bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[2px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by facility type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as FacilityType | 'all')}
            className="h-9 px-2.5 text-xs bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[2px] text-[var(--ink)] cursor-pointer"
          >
            <option value="all">All types</option>
            <option value="hospital">Health Facilities</option>
            <option value="school">Schools / Campuses</option>
            <option value="water">Water Infrastructure</option>
            <option value="shelter">Relief / Community Halls</option>
            <option value="transit">Transit Hubs</option>
            <option value="civic">Civic Offices</option>
          </select>

          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Exposure filter">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'direct', label: 'Direct Exposure' },
                { id: 'route-only', label: 'Route Only' },
                { id: 'needs-gis', label: 'Pending GIS' },
              ] as { id: ExposureFilter; label: string }[]
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setExposureFilter(btn.id)}
                className={`h-9 px-2.5 text-[11px] font-medium border rounded-[2px] whitespace-nowrap cursor-pointer ${
                  exposureFilter === btn.id
                    ? 'bg-[var(--forest)] text-[#F3F0E7] border-[var(--forest)]'
                    : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Registry table or empty state */}
      {filtered.length === 0 ? (
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center space-y-3">
          <h2 className="font-display text-base font-semibold text-[var(--ink)]">
            No matching facilities
          </h2>
          <p className="text-xs text-[var(--ink-secondary)] max-w-md mx-auto">
            No monitored facilities in {district.name} match the current search or exposure filter under the {t.hazards[activeHazard]} layer.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="px-4 py-2 text-xs font-medium bg-[var(--forest)] text-[#F3F0E7] rounded-[2px] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((f) => {
            const exp = f.exposure[activeHazard];
            return (
              <article
                key={f.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                        {getFacilityTypeLabel(f.type)} · {f.wardOrArea}
                      </div>
                      <h2 className="font-display text-base font-bold text-[var(--ink)] mt-0.5 leading-snug">
                        {f.name}
                      </h2>
                    </div>
                    <ConfidenceTag level={f.verificationStatus} compact />
                  </div>

                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {f.servingNote}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 border-t border-[var(--border-hairline)] text-[11px] font-mono-tech text-[var(--ink-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                      {formatCoord(f.coordinates.lat, 'lat')},{' '}
                      {formatCoord(f.coordinates.lng, 'lng')}
                    </span>
                    <span>{f.coordinateSource}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <ExposureTag status={exp.directExposure} kind="direct" />
                    <ExposureTag status={exp.routeExposure} kind="route" />
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[var(--ink-muted)] truncate max-w-[260px]">
                    Feeder: <strong className="text-[var(--ink-secondary)] font-medium">{f.feederCorridor.name}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectOnMap(f.id)}
                    className="inline-flex items-center gap-1 font-medium text-[var(--forest)] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Inspect on map
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
