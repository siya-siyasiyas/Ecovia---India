import { Info } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface DataDisclaimerProps {
  notice: string;
  onInspectSources?: () => void;
}

export function DataDisclaimer({ notice, onInspectSources }: DataDisclaimerProps) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs text-[var(--ink-secondary)]">
      <div className="flex items-start sm:items-center gap-2.5 min-w-0">
        <Info className="w-3.5 h-3.5 shrink-0 text-[var(--amber)] mt-0.5 sm:mt-0" aria-hidden="true" />
        <p className="leading-relaxed">
          <span className="font-semibold text-[var(--ink)]">{t.ui.disclaimer.prefix}</span>{' '}
          {notice}
        </p>
      </div>
      {onInspectSources && (
        <button
          type="button"
          onClick={onInspectSources}
          className="self-start sm:self-auto shrink-0 font-mono-tech text-[11px] underline underline-offset-4 text-[var(--forest)] hover:opacity-80 transition-opacity whitespace-nowrap cursor-pointer"
        >
          {t.ui.disclaimer.viewProvenance}
        </button>
      )}
    </div>
  );
}
