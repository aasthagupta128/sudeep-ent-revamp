import { Globe, HeartPulse, X } from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
} from '../data/translations';

interface LanguageSelectorModalProps {
  isOpen: boolean;
  currentLanguage: LanguageCode | null;
  onSelect: (lang: LanguageCode) => void;
  onClose?: () => void;
}

export default function LanguageSelectorModal({
  isOpen,
  currentLanguage,
  onSelect,
  onClose,
}: LanguageSelectorModalProps) {
  if (!isOpen) return null;

  const canDismiss = Boolean(onClose);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/75 p-4 backdrop-blur-md"
      onClick={() => {
        if (canDismiss && onClose) onClose();
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="bg-slate-50 px-7 pb-6 pt-7 border-b border-slate-200 sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-slate-200 text-teal-clinical shadow-sm">
              <HeartPulse className="h-6 w-6" aria-hidden="true" />
            </div>
            {canDismiss && onClose && (
              <button
                type="button"
                aria-label="Close language selector"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:text-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="mt-4 text-xs font-semibold tracking-wide text-teal-clinical">
            Sudeep ENT Hospital · સુદીપ ENT · सुदीप ENT
          </p>

          <h2
            id="language-modal-title"
            className="mt-1.5 font-display text-2xl font-bold leading-snug tracking-tight text-navy"
          >
            Choose your language
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            अपनी भाषा चुनें · તમારી ભાષા પસંદ કરો
          </p>
        </div>

        <div className="space-y-3 p-6 sm:p-7">
          {LANGUAGE_OPTIONS.map((option) => {
            const isCurrent = currentLanguage === option.code;
            return (
              <button
                key={option.code}
                type="button"
                onClick={() => onSelect(option.code)}
                className={`flex min-h-[68px] w-full items-center justify-between rounded-2xl border px-5 py-3.5 text-left transition-colors duration-150 ${
                  isCurrent
                    ? 'border-teal-clinical bg-slate-50 text-navy'
                    : 'border-slate-200 bg-white text-navy hover:border-navy hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-teal-clinical shrink-0">
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-display text-lg font-bold leading-tight text-navy">
                      {option.nativeLabel}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-slate-500">
                      {option.promptCta}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-teal-clinical">
                  {option.englishLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
