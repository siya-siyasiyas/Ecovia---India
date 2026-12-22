import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import type {
  DistrictRecord,
  FacilityRecord,
  HazardType,
  PreparednessGuide,
  UserRole,
} from '../../types/climate';
import {
  getHazardColor,
  ROLE_OPTIONS,
} from '../../data/dataProvider';
import { ConfidenceTag } from '../Common/ConfidenceTag';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  localizeCity,
  localizeCorridorName,
  localizePriority,
  localizeRegionLabel,
  localizeTimeframe,
} from '../../i18n/placeTranslations';

interface PreparednessViewProps {
  district: DistrictRecord;
  facilities: FacilityRecord[];
  activeHazard: HazardType;
  activeRole: UserRole;
  preparedness: PreparednessGuide;
  isDark: boolean;
  onHazardChange: (h: HazardType) => void;
  onRoleChange: (r: UserRole) => void;
}

const STORAGE_KEY = 'ecovia_prep_checks_v1';

export function PreparednessView({
  district,
  facilities,
  activeHazard,
  activeRole,
  preparedness,
  isDark,
  onHazardChange,
  onRoleChange,
}: PreparednessViewProps) {
  const { lang, t } = useLanguage();
  const localizedBriefing = t.briefing.guides[activeRole][activeHazard];
  const localizedCityName = localizeCity(district.id, district.name, t);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetRoleChecks = () => {
    setCheckedIds((prev) => {
      const next = { ...prev };
      preparedness.actions.forEach((a) => {
        delete next[a.id];
      });
      return next;
    });
  };

  const routeExposedFacilities = facilities.filter(
    (f) => f.exposure[activeHazard].routeExposure !== 'outside'
  );
  const completedCount = preparedness.actions.filter((a) => checkedIds[a.id]).length;

  return (
    <div className="space-y-6 animate-ecovia-in">
      <header className="pb-5 border-b border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
            {t.views.preparednessKicker} · {localizeRegionLabel(district, t)}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] mt-1 tracking-[-0.015em]">
            {t.views.preparednessTitle}
          </h1>
          <p className="text-sm text-[var(--ink-secondary)] mt-1.5 max-w-2xl leading-relaxed">
            {t.ui.prepUi.heroDescTpl.replace('{location}', localizedCityName)}
          </p>
        </div>

        <ConfidenceTag level="HIGH CONFIDENCE" />
      </header>

      {/* Role & Hazard Selector Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 flex flex-col sm:flex-row gap-2">
          {ROLE_OPTIONS.map((role) => {
            const active = activeRole === role.id;
            const roleId = role.id as UserRole;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => onRoleChange(roleId)}
                className={`flex-1 text-left px-3.5 py-3 border rounded-[2px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--forest)] text-[#F3F0E7] border-[var(--forest)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--ink)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="font-display text-sm font-semibold">{t.roles[roleId]}</div>
                <div
                  className={`text-[11px] mt-0.5 leading-snug ${
                    active ? 'text-[#DCE5DB]' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {t.briefing.roleDescriptions[roleId] || role.description}
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 flex flex-col justify-between gap-2">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)] px-1">
            {t.ui.prepUi.activeHazardContext}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(['heat', 'flood', 'drought', 'cyclone'] as HazardType[]).map((h) => {
              const active = activeHazard === h;
              return (
                <button
                  key={h}
                  type="button"
                  onClick={() => onHazardChange(h)}
                  className={`flex-1 py-2 px-2 text-xs font-medium border rounded-[2px] flex items-center justify-center gap-1.5 cursor-pointer ${
                    active
                      ? 'bg-[var(--bg-elevated)] text-[var(--ink)] border-[var(--border-strong)] font-semibold'
                      : 'bg-transparent text-[var(--ink-muted)] border-transparent hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <span
                    className="w-2 h-2 inline-block shrink-0"
                    style={{ backgroundColor: getHazardColor(h, isDark) }}
                  />
                  {t.hazards[h]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dynamic Route-Exposure Contextual Alert */}
      {routeExposedFacilities.length > 0 && (
        <div className="border border-[color-mix(in_srgb,var(--amber)_55%,var(--border-hairline))] bg-[var(--status-caution-bg)] p-4 flex flex-col md:flex-row md:items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <AlertTriangle
              className="w-4 h-4 shrink-0 text-[var(--status-caution)] mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] font-semibold text-[var(--status-caution)]">
                {t.ui.prepUi.activeCorridorTitleTpl.replace(
                  '{count}',
                  String(routeExposedFacilities.length)
                )}
              </div>
              <p className="text-xs text-[var(--ink)] leading-relaxed">
                {localizedBriefing?.routeWarning || preparedness.routeWarningTemplate}
              </p>
              <div className="text-[11px] font-mono-tech text-[var(--ink-secondary)] pt-1">
                {t.ui.prepUi.corridorsPrefix}:{' '}
                {routeExposedFacilities
                  .map((f) =>
                    localizeCorridorName(f.feederCorridor.name, t, undefined, lang)
                  )
                  .join(' · ')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checklist & Official Sources split */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
          <div className="px-5 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                {t.roles[activeRole]} · {t.hazards[activeHazard]}
              </div>
              <h2 className="font-display text-base font-bold text-[var(--ink)] mt-0.5">
                {t.ui.prepUi.actionsHeadingTpl
                  .replace('{done}', String(completedCount))
                  .replace('{total}', String(preparedness.actions.length))}
              </h2>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetRoleChecks}
                className="text-xs font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                {t.ui.prepUi.clearMarks}
              </button>
            )}
          </div>

          <div className="px-5 py-3 border-b border-[var(--border-hairline)] text-xs text-[var(--ink-secondary)] leading-relaxed">
            {localizedBriefing?.summary || preparedness.summary}
          </div>

          <div className="divide-y divide-[var(--border-hairline)]">
            {preparedness.actions.map((action) => {
              const checked = Boolean(checkedIds[action.id]);
              const actText = localizedBriefing?.actions[action.id];
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => toggleCheck(action.id)}
                  className="w-full text-left px-5 py-4 flex items-start gap-3.5 hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
                >
                  <span
                    className={`mt-0.5 w-4.5 h-4.5 shrink-0 border rounded-[2px] flex items-center justify-center transition-colors ${
                      checked
                        ? 'bg-[var(--forest)] border-[var(--forest)] text-[#F3F0E7]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                    }`}
                    aria-hidden="true"
                  >
                    {checked && <Check className="w-3 h-3 stroke-[2.6]" />}
                  </span>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span
                        className={`text-sm font-semibold ${
                          checked ? 'line-through text-[var(--ink-muted)]' : 'text-[var(--ink)]'
                        }`}
                      >
                        {actText?.title || action.title}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                        {localizeTimeframe(action.timeframe, t)} ·{' '}
                        {localizePriority(action.priority, t)}
                      </span>
                      {action.routeDependent && (
                        <span className="font-mono-tech text-[10px] text-[var(--status-caution)]">
                          {t.ui.prepUi.routeDependent}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {actText?.detail || action.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Trusted Official Sources Panel */}
        <aside className="xl:col-span-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[var(--forest)]" aria-hidden="true" />
            <h2 className="font-display text-sm font-bold text-[var(--ink)]">
              {t.ui.prepUi.officialResourcesTitle}
            </h2>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
            {t.ui.prepUi.officialResourcesBody}
          </p>

          <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
            {preparedness.resources.map((res) => (
              <a
                key={res.url + res.name}
                href={res.url}
                target="_blank"
                rel="noreferrer"
                className="block py-3.5 group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-[var(--ink)] group-hover:text-[var(--forest)] group-hover:underline">
                      {res.name}
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--ink-muted)] mt-0.5">
                      {res.agency}
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0 mt-0.5" />
                </div>
                <p className="text-[11px] text-[var(--ink-secondary)] mt-1 leading-snug">
                  {res.note}
                </p>
              </a>
            ))}
          </div>
        </aside>
      </section>
    </div>
  );
}
