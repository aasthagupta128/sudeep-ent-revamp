import { useState } from 'react';
import { Cross, Globe, Menu, Phone, X } from 'lucide-react';
import { HOSPITAL_CONTACT, PageId } from '../data/hospitalData';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  TRANSLATIONS,
} from '../data/translations';

interface NavbarProps {
  activePage: PageId;
  language: LanguageCode;
  onNavigate: (page: PageId, hash?: string) => void;
  onSelectLanguage: (lang: LanguageCode) => void;
}

export default function Navbar({
  activePage,
  language,
  onNavigate,
  onSelectLanguage,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const navItems: Array<{ label: string; page: PageId; hash?: string }> = [
    { label: t.nav.home, page: 'home' },
    { label: t.nav.about, page: 'about' },
    { label: t.nav.facilities, page: 'facilities' },
    { label: t.nav.mentions, page: 'mentions' },
    { label: t.nav.locations, page: 'about', hash: 'locations' },
  ];

  const handleLinkClick = (page: PageId, hash?: string) => {
    setMobileOpen(false);
    onNavigate(page, hash);
  };

  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-sky-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1220px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Medical cross emblem + single-line wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-navy whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-wash text-medical"
          >
            <Cross className="h-4 w-4 fill-current" />
          </span>
          <span>{t.brandShort}</span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = !item.hash && activePage === item.page;
            return (
              <button
                key={item.page + (item.hash ?? '')}
                type="button"
                onClick={() => handleLinkClick(item.page, item.hash)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-medical font-bold'
                    : 'text-slate-600 hover:text-medical'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2.5px] rounded-full bg-medical"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Universally clear healing green Call button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={HOSPITAL_CONTACT.phoneHref}
            className="hidden md:inline-flex items-center gap-2 rounded-xl bg-healing px-4 py-2 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-healing-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.bookCall}</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-border bg-sky-tint text-medical transition-colors duration-150 hover:bg-sky-wash md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-sky-border bg-white px-6 py-5 shadow-lg md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = !item.hash && activePage === item.page;
              return (
                <button
                  key={item.page + (item.hash ?? '')}
                  type="button"
                  onClick={() => handleLinkClick(item.page, item.hash)}
                  className={`flex min-h-[48px] items-center justify-between border-b border-sky-wash py-2.5 text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'text-medical font-bold'
                      : 'text-slate-700'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Mobile Language Switcher */}
            <div className="flex items-center justify-between gap-2 border-b border-sky-wash py-3.5">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600">
                <Globe className="h-4 w-4 text-medical" aria-hidden="true" />
                <span>{t.languagePrompt.changeLanguage}</span>
              </span>
              <div className="inline-flex items-center gap-1 rounded-xl bg-sky-wash p-1">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onSelectLanguage(opt.code);
                      setMobileOpen(false);
                    }}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      language === opt.code
                        ? 'bg-white text-medical shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={HOSPITAL_CONTACT.phoneHref}
              className="mt-4 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-healing px-5 py-3.5 text-base font-bold text-white transition-colors hover:bg-healing-hover tabular-nums"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              <span>
                {t.nav.callPrefix} {HOSPITAL_CONTACT.phoneDisplay}
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
