import { Bot, Globe, Menu, Moon, ShieldAlert, Sun } from 'lucide-react';
import type { DistrictRecord, HazardType, NavSection } from '../../types/climate';
import {
  LANGUAGE_OPTIONS,
  useLanguage,
  type LanguageCode,
} from '../../i18n/LanguageContext';
import {
  localizeCity,
  localizeRegionLabel,
  localizeState,
} from '../../i18n/placeTranslations';
import { EcoviaBrandMark } from './NavRail';

interface TopBarProps {
  districts: DistrictRecord[];
  activeDistrict: DistrictRecord;
  activeHazard: HazardType;
  activeSection: NavSection;
  isDark: boolean;
  onDistrictChange: (districtId: string) => void;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onOpenEmergency: () => void;
  onOpenAssistant: () => void;
}

export function TopBar({
  districts,
  activeDistrict,
  activeHazard,
  activeSection,
  isDark,
  onDistrictChange,
  onToggleTheme,
  onOpenMobileMenu,
  onOpenEmergency,
  onOpenAssistant,
}: TopBarProps) {
  const { lang, setLang, t } = useLanguage();

  const hazardColorVar =
    activeHazard === 'heat'
      ? 'var(--hazard-heat)'
      : activeHazard === 'flood'
      ? 'var(--hazard-flood)'
      : activeHazard === 'cyclone'
      ? 'var(--hazard-cyclone)'
      : 'var(--hazard-drought)';

  return (
    <header className="sticky top-0 z-[500] bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]">
      <div className="flex items-center justify-between gap-3 px-4 lg:px-6 h-14">
        {/* Left: Mobile trigger + structured location breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label={t.ui.overviewExtra.openNavMenuAria}
            className="lg:hidden p-2 -ml-2 text-[var(--ink)] hover:bg-[var(--bg-subtle)] rounded-[2px] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex lg:hidden items-center gap-2 shrink-0 pr-2 border-r border-[var(--border-hairline)]">
            <EcoviaBrandMark />
            <span className="font-display text-sm font-bold tracking-[0.06em] text-[var(--ink)]">
              ECOVIA
            </span>
          </div>

          <div className="min-w-0 flex items-center gap-2 text-xs">
            <span className="hidden sm:inline font-mono-tech text-[11px] text-[var(--ink-muted)] whitespace-nowrap">
              {t.nav[activeSection]}
            </span>
            <span className="hidden sm:inline text-[var(--border-strong)]">/</span>
            <span className="font-medium text-[var(--ink)] truncate">
              {localizeRegionLabel(activeDistrict, t)}
            </span>
          </div>
        </div>

        {/* Center/Right metadata & controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden 2xl:flex items-center gap-4 text-[11px] font-mono-tech text-[var(--ink-muted)] whitespace-nowrap mr-1">
            <span>
              {t.topbar.layerLabel}:{' '}
              <strong style={{ color: hazardColorVar }} className="font-semibold">
                {t.hazards[activeHazard]}
              </strong>
            </span>
            <span className="text-[var(--border-strong)]">·</span>
            <span>
              {t.topbar.updatedLabel} {activeDistrict.lastUpdated}
            </span>
          </div>

          {/* Compact Language Selector */}
          <div className="relative flex items-center">
            <Globe
              className="w-3.5 h-3.5 text-[var(--ink-muted)] absolute left-2 pointer-events-none"
              aria-hidden="true"
            />
            <label className="sr-only" htmlFor="language-select">
              {t.topbar.languageLabel}
            </label>
            <select
              id="language-select"
              value={lang}
              onChange={(e) => setLang(e.target.value as LanguageCode)}
              aria-label={t.topbar.languageLabel}
              title={t.topbar.languageLabel}
              className="h-8 pl-7 pr-2 text-xs font-medium bg-[var(--bg-elevated)] text-[var(--ink)] border border-[var(--border-strong)] rounded-[2px] cursor-pointer focus:border-[var(--forest)]"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          <label className="sr-only" htmlFor="district-select">
            {t.ui.overviewExtra.selectDistrictLabel}
          </label>
          <select
            id="district-select"
            value={activeDistrict.id}
            onChange={(e) => onDistrictChange(e.target.value)}
            className="h-8 px-2.5 max-w-[170px] sm:max-w-none text-xs font-medium bg-[var(--bg-elevated)] text-[var(--ink)] border border-[var(--border-strong)] rounded-[2px] cursor-pointer focus:border-[var(--forest)]"
          >
            <option value="all-india">{t.topbar.allIndiaOption}</option>
            {districts.map((d) => (
              <option key={d.id} value={d.id}>
                {localizeCity(d.id, d.name, t)}, {localizeState(d.state, t)}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onOpenAssistant}
            aria-label={t.assistant.headerBtn}
            title={t.assistant.drawerTitle}
            className="h-8 px-2.5 inline-flex items-center gap-1.5 bg-[var(--forest)] hover:opacity-90 text-[#F3F0E7] border border-[var(--forest)] rounded-[2px] text-xs font-semibold transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            <Bot className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">{t.assistant.headerBtn}</span>
          </button>

          <button
            type="button"
            onClick={onOpenEmergency}
            aria-label={t.emergency.buttonAria}
            title={t.emergency.buttonAria}
            className="h-8 px-2.5 sm:px-3 inline-flex items-center gap-1.5 bg-[#C05633] hover:bg-[#A64728] text-[#FAF8F2] border border-[#8D3B20] rounded-[2px] text-xs font-semibold tracking-[0.01em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t.emergency.buttonLabel}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.topbar.switchLight : t.topbar.switchDark}
            title={isDark ? t.topbar.switchLight : t.topbar.switchDark}
            className="h-8 w-8 flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] hover:bg-[var(--bg-subtle)] rounded-[2px] transition-colors cursor-pointer shrink-0"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
