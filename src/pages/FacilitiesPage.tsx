import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  AudioLines,
  Camera,
  CreditCard,
  Ear,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Stethoscope,
  Wind,
} from 'lucide-react';
import AppointmentBanner from '../components/AppointmentBanner';
import {
  IMAGES,
  SPECIAL_FACILITIES,
  SpecialtyCategory,
} from '../data/hospitalData';
import { LanguageCode, TRANSLATIONS } from '../data/translations';

interface FacilitiesPageProps {
  language: LanguageCode;
  initialFilter?: SpecialtyCategory;
}

const GENERAL_ICONS = [
  ShieldCheck,
  Microscope,
  Camera,
  Activity,
  Ear,
  AudioLines,
  HeartPulse,
  CreditCard,
];

const CATEGORY_ICONS: Record<SpecialtyCategory, typeof Stethoscope> = {
  all: Stethoscope,
  ear: Ear,
  nose: Wind,
  throat: AudioLines,
};

export default function FacilitiesPage({
  language,
  initialFilter = 'all',
}: FacilitiesPageProps) {
  const [filter, setFilter] = useState<SpecialtyCategory>(initialFilter);
  const t = TRANSLATIONS[language];
  const f = t.facilities;

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);

  const filterTabs: Array<{ id: SpecialtyCategory; label: string }> = [
    { id: 'all', label: f.filterAll },
    { id: 'ear', label: f.filterEar },
    { id: 'nose', label: f.filterNose },
    { id: 'throat', label: f.filterThroat },
  ];

  const visibleFacilities =
    filter === 'all'
      ? SPECIAL_FACILITIES
      : SPECIAL_FACILITIES.filter((item) => item.category === filter);

  const jumpToProcedure = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* HEADER & OVERVIEW */}
      <section className="border-b border-slate-200 bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-medical">
              <Stethoscope className="h-4 w-4" aria-hidden="true" />
              <span>{f.kicker}</span>
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,3.8vw,3.2rem)] font-extrabold leading-[1.15] tracking-tight text-navy">
              {f.heading}
            </h1>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-700 sm:text-lg">
              {f.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-3xl border border-sky-border bg-white shadow-sm lg:grid-cols-12">
            <div className="min-h-[280px] bg-sky-wash lg:col-span-6">
              <img
                src={IMAGES.otSurgery}
                alt={f.heading}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 text-base leading-relaxed text-slate-700 lg:col-span-6 lg:p-10">
              <p>{f.overviewP1}</p>
              <p>{f.overviewP2}</p>
            </div>
          </div>

          <div className="mt-12">
            <AppointmentBanner language={language} />
          </div>
        </div>
      </section>

      {/* GENERAL FACILITIES */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-medical">
                {f.generalKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {f.generalHeading}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-sky-border bg-sky-wash shadow-sm">
                <img
                  src={IMAGES.modularOT}
                  alt={f.generalHeading}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {f.generalItems.map((item, idx) => {
              const Icon = GENERAL_ICONS[idx % GENERAL_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-sky-border bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-wash text-medical">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPECIAL FACILITIES & SURGERIES */}
      <section className="border-t border-sky-border bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-medical">
                {f.specialKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {f.specialHeading}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={f.specialHeading}
              className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-sky-wash p-1.5"
            >
              {filterTabs.map((tab) => {
                const Icon = CATEGORY_ICONS[tab.id];
                const count =
                  tab.id === 'all'
                    ? SPECIAL_FACILITIES.length
                    : SPECIAL_FACILITIES.filter((item) => item.category === tab.id)
                        .length;
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150 sm:text-sm ${
                      active
                        ? 'bg-white text-medical shadow-sm'
                        : 'text-slate-600 hover:text-medical'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {tab.label} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Jump Directory */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-y border-sky-wash py-4 text-sm">
            {visibleFacilities.map((fac) => {
              const info = f.items[fac.id];
              return (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => jumpToProcedure(fac.id)}
                  className="font-semibold text-slate-600 transition-colors hover:text-medical whitespace-nowrap"
                >
                  <span className="mr-1.5 text-xs text-medical/70 tabular-nums">
                    {fac.index}
                  </span>
                  {info.title}
                </button>
              );
            })}
          </div>

          {/* Procedure Cards */}
          <div className="mt-10 space-y-6">
            {visibleFacilities.map((fac) => {
              const info = f.items[fac.id];
              const Icon = CATEGORY_ICONS[fac.category];
              return (
                <article
                  key={fac.id}
                  id={fac.id}
                  className="scroll-mt-24 grid grid-cols-1 gap-6 rounded-3xl border border-sky-border bg-white p-7 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-wash text-medical">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-xs font-semibold text-medical">
                      <span className="tabular-nums">{fac.index}</span> ·{' '}
                      {info.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-navy">
                      {info.title}
                    </h3>
                    <a
                      href={fac.referenceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-medical transition-colors hover:text-navy"
                    >
                      <span>{info.referenceLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="text-base leading-relaxed text-slate-700">
                      {info.description}
                    </p>
                    <div className="mt-6 rounded-2xl border border-sky-border bg-sky-tint p-6">
                      <h4 className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-navy">
                        <HeartPulse className="h-4 w-4 text-healing" aria-hidden="true" />
                        <span>{f.postCareLabel}</span>
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {info.afterCare}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
