import {
  Building2,
  Compass,
  Database,
  GitBranch,
  LineChart,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { NavSection } from '../../types/climate';
import { useLanguage } from '../../i18n/LanguageContext';

interface NavRailProps {
  activeSection: NavSection;
  onSelect: (section: NavSection) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: NavSection;
  index: string;
  icon: typeof Compass;
}> = [
  { id: 'overview', index: '01', icon: Compass },
  { id: 'explorer', index: '02', icon: LineChart },
  { id: 'infrastructure', index: '03', icon: Building2 },
  { id: 'exposure', index: '04', icon: GitBranch },
  { id: 'preparedness', index: '05', icon: ShieldCheck },
  { id: 'sources', index: '06', icon: Database },
];

export function EcoviaBrandMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="20" height="20" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
      <path d="M2 15.5C6.5 13 9.5 11.5 12 12C14.5 12.5 17.5 10 22 7.5" stroke="#D6A34D" strokeWidth="1.6" />
      <path d="M2 18.5C7 16 10.5 15 13.5 15.5C16.5 16 19 14.2 22 12" stroke="#A8B6A0" strokeWidth="1.2" opacity="0.8" />
      <circle cx="12" cy="12" r="2.2" fill="#C76D4D" />
    </svg>
  );
}

export function NavRail({
  activeSection,
  onSelect,
  mobileOpen,
  onCloseMobile,
}: NavRailProps) {
  const { t } = useLanguage();
  const handlePick = (section: NavSection) => {
    onSelect(section);
    onCloseMobile();
  };

  return (
    <>
      {/* Desktop persistent left rail */}
      <aside className="hidden lg:flex flex-col w-[224px] shrink-0 bg-[var(--bg-rail)] text-[var(--ink-rail)] border-r border-[rgba(255,255,255,0.08)] min-h-screen sticky top-0 h-screen select-none">
        <div className="px-5 pt-6 pb-5 border-b border-[rgba(255,255,255,0.1)]">
          <div className="flex items-center gap-2.5">
            <EcoviaBrandMark />
            <span className="font-display text-lg font-bold tracking-[0.06em] whitespace-nowrap">
              ECOVIA
            </span>
          </div>
          <p className="mt-2 text-[11px] leading-snug text-[var(--ink-rail-muted)]">
            {t.brandTagline}
          </p>
        </div>

        <nav aria-label="Primary navigation" className="flex-1 py-4 px-2.5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors rounded-[2px] cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-rail-hover)] text-[var(--ink-rail)] border border-[rgba(214,163,77,0.45)]'
                    : 'text-[var(--ink-rail-muted)] border border-transparent hover:bg-[var(--bg-rail-hover)] hover:text-[var(--ink-rail)]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${active ? 'text-[#D6A34D]' : 'opacity-80'}`}
                  aria-hidden="true"
                />
                <span className="text-[13px] font-medium whitespace-nowrap truncate flex-1">
                  {t.nav[item.id]}
                </span>
                <span
                  className={`font-mono-tech text-[10px] ${
                    active ? 'text-[#D6A34D]' : 'opacity-50'
                  }`}
                >
                  {item.index}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="px-5 py-4 border-t border-[rgba(255,255,255,0.1)] text-[11px] text-[var(--ink-rail-muted)] space-y-1.5">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#D6A34D]">
            {t.atlasScopeTitle}
          </div>
          <p className="leading-snug opacity-90">
            {t.atlasScopeDesc}
          </p>
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[1200] lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[264px] max-w-[82vw] bg-[var(--bg-rail)] text-[var(--ink-rail)] flex flex-col h-full border-r border-[rgba(255,255,255,0.12)]">
            <div className="px-5 py-4 flex items-center justify-between border-b border-[rgba(255,255,255,0.1)]">
              <div className="flex items-center gap-2.5">
                <EcoviaBrandMark />
                <span className="font-display text-base font-bold tracking-[0.06em]">
                  ECOVIA
                </span>
              </div>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label={t.ui.overviewExtra.closeNavMenuAria}
                className="p-2 text-[var(--ink-rail-muted)] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handlePick(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-3 text-left rounded-[2px] cursor-pointer ${
                      active
                        ? 'bg-[var(--bg-rail-hover)] text-[var(--ink-rail)] border border-[rgba(214,163,77,0.45)]'
                        : 'text-[var(--ink-rail-muted)] border border-transparent hover:bg-[var(--bg-rail-hover)]'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${active ? 'text-[#D6A34D]' : ''}`}
                    />
                    <span className="text-sm font-medium">{t.nav[item.id]}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
