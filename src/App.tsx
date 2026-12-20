import { useCallback, useEffect, useState } from 'react';
import Footer from './components/Footer';
import GoToTop from './components/GoToTop';
import LanguageSelectorModal from './components/LanguageSelectorModal';
import Navbar from './components/Navbar';
import { PageId, SpecialtyCategory } from './data/hospitalData';
import {
  LANGUAGE_STORAGE_KEY,
  LanguageCode,
} from './data/translations';
import AboutPage from './pages/AboutPage';
import FacilitiesPage from './pages/FacilitiesPage';
import HomePage from './pages/HomePage';
import MentionsPage from './pages/MentionsPage';

function readStoredLanguage(): LanguageCode | null {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'hi' || saved === 'gu') {
      return saved;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [storedLang, setStoredLang] = useState<LanguageCode | null>(
    readStoredLanguage,
  );
  // Always ask user to choose language on every fresh landing/page load
  const [languageModalOpen, setLanguageModalOpen] = useState<boolean>(true);
  const [hasChosenThisVisit, setHasChosenThisVisit] = useState<boolean>(false);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [facilityFilter, setFacilityFilter] =
    useState<SpecialtyCategory>('all');

  const activeLanguage: LanguageCode = storedLang ?? 'en';

  useEffect(() => {
    document.documentElement.lang = activeLanguage;
  }, [activeLanguage]);

  const handleSelectLanguage = useCallback((lang: LanguageCode) => {
    setStoredLang(lang);
    setHasChosenThisVisit(true);
    setLanguageModalOpen(false);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const handleNavigate = useCallback(
    (page: PageId, hash?: string, filter?: SpecialtyCategory) => {
      if (filter) {
        setFacilityFilter(filter);
      } else if (page === 'facilities' && activePage !== 'facilities') {
        setFacilityFilter('all');
      }

      setActivePage(page);

      if (hash) {
        window.setTimeout(() => {
          const target = document.getElementById(hash);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activePage],
  );

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-slate-900">
      <Navbar
        activePage={activePage}
        language={activeLanguage}
        onNavigate={handleNavigate}
        onSelectLanguage={handleSelectLanguage}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            language={activeLanguage}
            onNavigate={handleNavigate}
            onSelectLanguage={handleSelectLanguage}
            canAnimate={!languageModalOpen}
          />
        )}
        {activePage === 'about' && <AboutPage language={activeLanguage} />}
        {activePage === 'facilities' && (
          <FacilitiesPage
            language={activeLanguage}
            initialFilter={facilityFilter}
          />
        )}
        {activePage === 'mentions' && (
          <MentionsPage language={activeLanguage} />
        )}
      </main>

      <Footer
        language={activeLanguage}
        onNavigate={handleNavigate}
        onSelectLanguage={handleSelectLanguage}
      />
      <GoToTop />

      <LanguageSelectorModal
        isOpen={languageModalOpen}
        currentLanguage={storedLang}
        onSelect={handleSelectLanguage}
        onClose={
          hasChosenThisVisit ? () => setLanguageModalOpen(false) : undefined
        }
      />
    </div>
  );
}
