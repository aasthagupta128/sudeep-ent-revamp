import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Award,
  Clock,
  Ear,
  Globe,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
  Wind,
} from 'lucide-react';
import AppointmentBanner from '../components/AppointmentBanner';
import CountUpNumber from '../components/CountUpNumber';
import { CARE_SHORTCUT_META, CareShortcutItem } from '../data/careShortcuts';
import {
  CENTER_LOCATIONS,
  DOCTOR_PROFILES,
  HOSPITAL_CONTACT,
  HOSPITAL_STATS,
  IMAGES,
  PATIENT_REVIEWS,
  PageId,
  SpecialtyCategory,
} from '../data/hospitalData';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  TRANSLATIONS,
} from '../data/translations';

interface HomePageProps {
  language: LanguageCode;
  onNavigate: (page: PageId, hash?: string, filter?: SpecialtyCategory) => void;
  onSelectLanguage: (lang: LanguageCode) => void;
  canAnimate?: boolean;
}

const SHORTCUT_ICONS: Record<CareShortcutItem['id'], typeof Ear> = {
  ear: Ear,
  nose: Wind,
  throat: AudioLines,
  vertigo: Activity,
};

const STAT_ICONS = [Award, HeartHandshake, MapPin, ShieldCheck];
const WHY_ICONS = [Stethoscope, Award, Users, ShieldCheck];

export default function HomePage({
  language,
  onNavigate,
  onSelectLanguage,
  canAnimate = true,
}: HomePageProps) {
  const t = TRANSLATIONS[language];
  const h = t.home;
  const quick = CARE_SHORTCUT_META[language];

  return (
    <div>
      {/* HERO SPLIT */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1220px] px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-medical">
                <Stethoscope className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{h.heroKicker}</span>
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold leading-[1.16] tracking-tight text-navy">
                {h.heroTitle}
              </h1>

              <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-slate-700 sm:text-[1.08rem]">
                {h.heroDesc}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href={HOSPITAL_CONTACT.phoneHref}
                  className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-healing px-6 py-3.5 text-base font-bold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors duration-150 hover:bg-healing-hover tabular-nums"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>
                    {quick.callNow} · {HOSPITAL_CONTACT.phoneDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('facilities')}
                  className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-navy whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-medical hover:bg-sky-tint"
                >
                  <span>{h.heroSecondaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Subtle inline language switch */}
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <Globe className="h-4 w-4 text-medical" aria-hidden="true" />
                {LANGUAGE_OPTIONS.map((opt, idx) => (
                  <span key={opt.code} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <button
                      type="button"
                      onClick={() => onSelectLanguage(opt.code)}
                      className={`transition-colors ${
                        language === opt.code
                          ? 'font-bold text-medical underline underline-offset-4'
                          : 'font-medium text-slate-600 hover:text-medical'
                      }`}
                    >
                      {opt.nativeLabel}
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-3xl border border-white bg-sky-wash shadow-md">
                <img
                  src={IMAGES.heroSuite}
                  alt={h.heroImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top lg:aspect-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH MILESTONE STRIP (KPI) */}
      <section
        aria-label="Hospital milestones"
        className="bg-navy text-white"
      >
        <div className="mx-auto max-w-[1220px] px-6 py-10 lg:py-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Highlighted Surgery Count-Up Feature */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-5 rounded-2xl border border-teal-bright/30 bg-white/10 p-6 shadow-sm">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-clinical text-white shadow-sm">
                  <Award className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-display text-4xl font-extrabold leading-none tracking-tight text-white sm:text-5xl">
                    <CountUpNumber
                      target={12684}
                      durationMs={2000}
                      enabled={canAnimate}
                    />
                  </div>
                  <div className="mt-1.5 text-sm font-semibold tracking-wide text-teal-bright sm:text-base">
                    {h.statsLabels[0]}
                  </div>
                </div>
              </div>
            </div>

            {/* Remaining 3 Milestones */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7 lg:gap-8">
              {HOSPITAL_STATS.slice(1).map((stat, idx) => {
                const Icon = STAT_ICONS[idx + 1];
                return (
                  <div key={stat.value} className="flex items-start gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-bright">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-xl font-extrabold tracking-tight text-white tabular-nums sm:text-2xl">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-xs leading-snug text-slate-300 sm:text-sm">
                        {h.statsLabels[idx + 1]}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* DOCTORS FIRST — WARM, REASSURING PORTRAITS */}
      <section className="border-b border-sky-border bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-medical">
                {h.doctorsKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {h.doctorsHeading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-medical transition-colors hover:text-navy whitespace-nowrap shrink-0"
            >
              <span>{h.fullDoctorProfiles}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {DOCTOR_PROFILES.map((doc) => {
              const info = t.doctors[doc.id];
              return (
                <article
                  key={doc.id}
                  className="grid grid-cols-1 overflow-hidden rounded-3xl border border-sky-border bg-sky-tint sm:grid-cols-12"
                >
                  <div className="aspect-[4/5] bg-sky-wash sm:col-span-5 sm:aspect-auto">
                    <img
                      src={doc.image}
                      alt={info.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-7 sm:col-span-7">
                    <p className="text-xs font-semibold text-medical">
                      {info.experience}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-navy">
                      {info.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {info.role}
                    </p>
                    <div className="my-4 h-px bg-sky-border" />
                    <ul className="space-y-1.5 text-sm font-medium text-slate-700">
                      {info.qualifications.map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs text-slate-600">
                      {info.specialisations.join(' · ')}
                    </p>
                    <a
                      href={HOSPITAL_CONTACT.phoneHref}
                      className="mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-xl bg-healing px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-healing-hover tabular-nums"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>{quick.callNow}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COCHLEAR IMPLANT SPOTLIGHT */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="overflow-hidden rounded-3xl bg-navy text-white">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-teal-bright">
                  <Ear className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold tracking-wide text-teal-bright">
                  {h.cochlearKicker}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-[2.2rem]">
                  {h.cochlearHeading}
                </h2>
                <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-slate-300">
                  {h.cochlearDesc}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={HOSPITAL_CONTACT.phoneHref}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-navy whitespace-nowrap shrink-0 shadow-sm transition-colors hover:bg-slate-100 tabular-nums"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {h.cochlearCall} {HOSPITAL_CONTACT.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={HOSPITAL_CONTACT.cochlearReferenceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-2xl border border-white/25 px-5 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/10"
                  >
                    <span>{h.cochlearOverview}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="flex min-h-[280px] items-center justify-center bg-white p-5 sm:p-7 lg:col-span-5">
                <img
                  src={IMAGES.cochlearCare}
                  alt={h.cochlearHeading}
                  referrerPolicy="no-referrer"
                  className="h-full max-h-[380px] w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CENTERS & TIMINGS (BRANCHES) */}
      <section className="border-y border-sky-border bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-medical">
              {h.centersKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {h.centersHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CENTER_LOCATIONS.map((center) => {
              const loc = t.centers[center.id];
              return (
                <article
                  key={center.id}
                  className="flex flex-col rounded-3xl border border-sky-border bg-sky-tint p-7 shadow-sm transition-colors duration-150 hover:border-medical"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-medical shadow-sm">
                      <MapPin className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-navy">
                        {loc.city}
                      </h3>
                      <p className="text-xs font-medium text-slate-600">
                        {loc.area} · {loc.established}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2 rounded-xl border border-sky-border bg-white px-4 py-3 text-sm font-bold text-navy tabular-nums">
                    <Clock className="h-4 w-4 text-medical shrink-0" aria-hidden="true" />
                    <span>
                      {h.days} · {center.timings}
                    </span>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                    {loc.address}
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href={HOSPITAL_CONTACT.phoneHref}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-healing px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-healing-hover"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>{quick.callNow}</span>
                    </a>
                    <a
                      href={center.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-sky-border bg-white px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:border-medical"
                    >
                      <span>{h.openMaps.split(' ')[0]}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISUAL "WHAT BRINGS YOU HERE?" SHORTCUTS (Easy for all patients!) */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-medical">
              {quick.kicker}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {quick.heading}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quick.items.map((item) => {
              const Icon = SHORTCUT_ICONS[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    onNavigate('facilities', item.anchorId, item.category)
                  }
                  className="group flex flex-col items-start rounded-2xl border border-sky-border bg-white p-6 text-left shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-medical hover:bg-sky-tint"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-wash text-medical transition-colors group-hover:bg-medical group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{item.hint}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-medical">
                    <span>{quick.tapToSee}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-y border-sky-border bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-3xl border border-sky-border bg-sky-wash shadow-sm">
                <img
                  src={IMAGES.mentionTeam}
                  alt={h.whyHeading}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-medical">
                {h.whyKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {h.whyHeading}
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-4">
                {h.whyPoints.map((item, idx) => {
                  const Icon = WHY_ICONS[idx];
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl border border-sky-border bg-sky-tint p-5"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-medical shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-navy">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-700">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-16">
            <AppointmentBanner language={language} />
          </div>
        </div>
      </section>

      {/* PATIENT REVIEWS */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-medical">
              {h.reviewsKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {h.reviewsHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PATIENT_REVIEWS.map((review) => {
              const localized = t.reviews[review.id];
              return (
                <figure
                  key={review.id}
                  className="flex flex-col rounded-3xl border border-sky-border bg-white p-7 shadow-sm"
                >
                  <div
                    className="flex items-center gap-1 text-amber-500"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-[0.96rem] leading-relaxed text-slate-700">
                    “{localized.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-sky-wash pt-4">
                    <div className="text-sm font-bold text-navy">
                      {localized.author}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      {localized.treatment} · {localized.location}
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={HOSPITAL_CONTACT.reviewSubmitUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-soft"
            >
              {h.leaveReview}
            </a>
            <a
              href={HOSPITAL_CONTACT.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-navy transition-colors hover:border-navy"
            >
              <span>{h.readMoreReviews}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
