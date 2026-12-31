import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Lenis from 'lenis';
import type { Language } from './types/showroom';
import { getDictionary } from './utils/catalog';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { PageLoader } from './components/PageLoader';
import { HomePage } from './pages/HomePage';
import { BrandsPage } from './pages/BrandsPage';
import { BrandDetailPage } from './pages/BrandDetailPage';
import { AllCarsPage } from './pages/AllCarsPage';
import { CarDetailPage } from './pages/CarDetailPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('hatten_lang');
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'en';
}

function LanguageShell() {
  const { lang: rawLang } = useParams();
  const location = useLocation();
  const lang: Language = rawLang === 'ar' ? 'ar' : 'en';
  const dict = getDictionary(lang);
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('hatten_lang', lang);
    } catch {
      // ignore
    }
  }, [lang, isRtl]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || coarse) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  if (rawLang !== 'en' && rawLang !== 'ar') {
    return <Navigate to={`/${getInitialLanguage()}`} replace />;
  }

  return (
    <div className="relative min-h-screen bg-[#0B0B0C] text-[#F3EBDD]">
      <Navbar lang={lang} dict={dict} />

      {/* Subtle red sweep transition on route change */}
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 1, opacity: 0.7 }}
            animate={{ scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: isRtl ? 'left center' : 'right center' }}
            className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-[#C8102E]"
          />

          <main>
            <Routes>
              <Route index element={<HomePage lang={lang} dict={dict} />} />
              <Route path="brands" element={<BrandsPage lang={lang} dict={dict} />} />
              <Route
                path="brands/:brandSlug"
                element={<BrandDetailPage lang={lang} dict={dict} />}
              />
              <Route path="cars" element={<AllCarsPage lang={lang} dict={dict} />} />
              <Route path="cars/:carId" element={<CarDetailPage lang={lang} dict={dict} />} />
              <Route path="how-it-works" element={<HowItWorksPage lang={lang} dict={dict} />} />
              <Route path="about" element={<AboutPage lang={lang} dict={dict} />} />
              <Route path="contact" element={<ContactPage lang={lang} dict={dict} />} />
              <Route path="*" element={<Navigate to={`/${lang}`} replace />} />
            </Routes>
          </main>
        </motion.div>
      </AnimatePresence>

      <Footer lang={lang} dict={dict} />
      <MobileBottomBar lang={lang} dict={dict} />
    </div>
  );
}

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-[100] border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <PageLoader />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to={`/${getInitialLanguage()}`} replace />} />
          <Route path="/:lang/*" element={<LanguageShell />} />
          <Route path="*" element={<Navigate to={`/${getInitialLanguage()}`} replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
