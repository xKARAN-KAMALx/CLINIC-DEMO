import { useEffect, useState } from 'react';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AppointmentPage } from './pages/AppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { HomePage } from './pages/HomePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { WardsPage } from './pages/WardsPage';
import type { Lang, PageRoute } from './types/clinic';

const VALID_PAGES: PageRoute[] = [
  'home',
  'treatments',
  'doctors',
  'wards',
  'appointments',
  'contact',
];

const LANG_STORAGE_KEY = 'karan_clinic_lang_v1';

function getInitialPage(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'hi' ? 'hi' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [preselectedDoctor, setPreselectedDoctor] = useState<string>('');
  const [preselectedDepartment, setPreselectedDepartment] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase() as PageRoute;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleLangChange = (nextLang: Lang) => {
    setLang(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
  };

  const handleNavigate = (
    page: PageRoute,
    options?: { doctor?: string; department?: string }
  ) => {
    if (options?.doctor) {
      setPreselectedDoctor(options.doctor);
    }
    if (options?.department) {
      setPreselectedDepartment(options.department);
    }

    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = `#${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-900">
      <Navbar
        currentPage={currentPage}
        lang={lang}
        onLangChange={handleLangChange}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage lang={lang} onNavigate={handleNavigate} />}
        {currentPage === 'treatments' && (
          <TreatmentsPage lang={lang} onNavigate={handleNavigate} />
        )}
        {currentPage === 'doctors' && <DoctorsPage lang={lang} onNavigate={handleNavigate} />}
        {currentPage === 'wards' && <WardsPage lang={lang} onNavigate={handleNavigate} />}
        {currentPage === 'appointments' && (
          <AppointmentPage
            lang={lang}
            preselectedDoctor={preselectedDoctor}
            preselectedDepartment={preselectedDepartment}
          />
        )}
        {currentPage === 'contact' && <ContactPage lang={lang} />}
      </main>

      <FloatingActions lang={lang} />
      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
}
