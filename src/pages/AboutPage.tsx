import {
  ArrowUpRight,
  Clock,
  GraduationCap,
  HeartHandshake,
  Hospital,
  MapPin,
  Phone,
  Stethoscope,
} from 'lucide-react';
import AppointmentBanner from '../components/AppointmentBanner';
import { CARE_SHORTCUT_META } from '../data/careShortcuts';
import {
  CENTER_LOCATIONS,
  DOCTOR_PROFILES,
  HOSPITAL_CONTACT,
  IMAGES,
} from '../data/hospitalData';
import { LanguageCode, TRANSLATIONS } from '../data/translations';

interface AboutPageProps {
  language: LanguageCode;
}

const PILLAR_ICONS = [HeartHandshake, Stethoscope, Hospital];

export default function AboutPage({ language }: AboutPageProps) {
  const t = TRANSLATIONS[language];
  const a = t.about;
  const quick = CARE_SHORTCUT_META[language];

  return (
    <div>
      {/* EDITORIAL HEADER */}
      <section className="border-b border-slate-200 bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-medical">
              <Hospital className="h-4 w-4" aria-hidden="true" />
              <span>{a.kicker}</span>
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,3.8vw,3.2rem)] font-extrabold leading-[1.15] tracking-tight text-navy">
              {a.heading}
            </h1>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-700 sm:text-lg">
              {a.subtitle}
            </p>
          </div>

          <div className="mt-10 aspect-[16/8] w-full overflow-hidden rounded-3xl border border-white bg-sky-wash shadow-md">
            <img
              src={IMAGES.hospitalLobby}
              alt={t.brandFull}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CORE PILLARS */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {a.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-sky-border bg-white p-7 shadow-sm"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-wash text-medical">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-xl font-bold text-navy">
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPECIALIST BIOGRAPHIES */}
      <section className="border-y border-sky-border bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-medical">
              {a.specialistsKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {a.specialistsHeading}
            </h2>
          </div>

          <div className="mt-12 space-y-8">
            {DOCTOR_PROFILES.map((doc) => {
              const info = t.doctors[doc.id];
              return (
                <article
                  key={doc.id}
                  className="grid grid-cols-1 overflow-hidden rounded-3xl border border-sky-border bg-sky-tint lg:grid-cols-12"
                >
                  <div className="aspect-[4/5] bg-sky-wash lg:col-span-4 lg:aspect-auto">
                    <img
                      src={doc.image}
                      alt={info.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-8 lg:col-span-8 lg:p-12">
                    <p className="text-xs font-semibold text-medical">
                      {info.experience}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-navy">
                      {info.name}
                    </h3>
                    <p className="mt-1 text-base font-medium text-slate-700">
                      {info.role}
                    </p>
                    <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-600">
                      {info.summary}
                    </p>

                    <div className="mt-7 grid grid-cols-1 gap-6 border-t border-sky-border pt-6 sm:grid-cols-2">
                      <div>
                        <h4 className="inline-flex items-center gap-1.5 text-xs font-bold text-medical">
                          <GraduationCap className="h-4 w-4" aria-hidden="true" />
                          <span>{a.educationLabel}</span>
                        </h4>
                        <ul className="mt-2.5 space-y-1.5 text-sm font-medium text-navy">
                          {info.qualifications.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="inline-flex items-center gap-1.5 text-xs font-bold text-medical">
                          <Stethoscope className="h-4 w-4" aria-hidden="true" />
                          <span>{a.specialisationsLabel}</span>
                        </h4>
                        <ul className="mt-2.5 space-y-1.5 text-sm font-medium text-navy">
                          {info.specialisations.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <a
                      href={HOSPITAL_CONTACT.phoneHref}
                      className="mt-7 inline-flex min-h-[48px] w-fit items-center gap-2 rounded-2xl bg-healing px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-healing-hover tabular-nums"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {quick.callNow} · {HOSPITAL_CONTACT.phoneDisplay}
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-16">
            <AppointmentBanner language={language} />
          </div>
        </div>
      </section>

      {/* LOCATIONS & CONTACT */}
      <section id="locations" className="scroll-mt-20 py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-medical">
              {a.locationsKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {a.locationsHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CENTER_LOCATIONS.map((center) => {
              const loc = t.centers[center.id];
              return (
                <article
                  key={center.id}
                  className="flex flex-col rounded-3xl border border-sky-border bg-white p-7 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-wash text-medical">
                      <MapPin className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-navy">
                        {t.brandFull}, {loc.city}
                      </h3>
                      <p className="text-xs font-medium text-slate-600">
                        {loc.established} · {loc.area}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 space-y-4 text-sm">
                    <div className="rounded-xl bg-sky-tint p-3.5">
                      <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-medical">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{a.hoursLabel}</span>
                      </dt>
                      <dd className="mt-1 font-bold text-navy tabular-nums">
                        {t.home.days} · {center.timings}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        {a.addressLabel}
                      </dt>
                      <dd className="mt-1 leading-relaxed text-slate-600">
                        {loc.address}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-auto flex items-center gap-3 pt-6">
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
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-sky-border bg-sky-tint px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:border-medical"
                    >
                      <span>{a.directionsCta.split(' ')[0]}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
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
