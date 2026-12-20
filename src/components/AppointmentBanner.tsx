import { PhoneCall } from 'lucide-react';
import { HOSPITAL_CONTACT } from '../data/hospitalData';
import { LanguageCode, TRANSLATIONS } from '../data/translations';

interface AppointmentBannerProps {
  language: LanguageCode;
  title?: string;
  subtitle?: string;
}

export default function AppointmentBanner({
  language,
  title,
  subtitle,
}: AppointmentBannerProps) {
  const b = TRANSLATIONS[language].banner;

  return (
    <div className="rounded-3xl bg-crimson px-7 py-8 text-white sm:px-10 sm:py-10">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-start gap-4 max-w-xl">
          <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white sm:inline-flex">
            <PhoneCall className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide text-red-100">
              {b.kicker}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">
              {title ?? b.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-red-100 sm:text-base">
              {subtitle ?? b.subtitle}
            </p>
          </div>
        </div>

        <a
          href={HOSPITAL_CONTACT.phoneHref}
          className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-white px-7 py-3.5 text-base font-bold text-crimson whitespace-nowrap shrink-0 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-red-50 tabular-nums md:w-auto"
        >
          <PhoneCall className="h-5 w-5" aria-hidden="true" />
          <span>{HOSPITAL_CONTACT.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
