import { useState, useLayoutEffect } from 'react'
import { LanguageContext } from './language'
import './styles/arabic.css'

import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';
import RouteSEO from './components/RouteSEO';

const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const PrivacyPolicy = lazy(() => import('./components/LegalPage').then(({ default: LegalPage }) => ({ default: () => <LegalPage type="privacy" /> })));
const Terms = lazy(() => import('./components/LegalPage').then(({ default: LegalPage }) => ({ default: () => <LegalPage type="terms" /> })));

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'en';

  try {
    return localStorage.getItem('site-language') === 'ar'
      ? 'ar'
      : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage)
  const arabic = language === 'ar'
  useLayoutEffect(() => {
    document.documentElement.lang = arabic ? 'ar-SA' : 'en'
    document.documentElement.dir = arabic ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('site-language', language)
    } catch { /* Keep the in-memory preference when storage is blocked. */ }
  }, [language, arabic])

  return (
    <LanguageContext.Provider value={language}>
      <RouteSEO />
      <Navbar setLanguage={setLanguage} />

      <main>
        <Suspense fallback={<div className="route-loading" aria-label={arabic ? "جارٍ تحميل الصفحة" : "Loading page"} />}>
        <Routes>
         <Route path="/" element={<Home />} />
           <Route path="/about" element={<About />} />
           <Route path="/services" element={<Services />} />
           <Route path="/privacy-policy" element={<PrivacyPolicy />} />
           <Route path="/terms" element={<Terms />} />
           <Route path="/contact" element={<Contact />} />
           <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <ScrollToTop />
    </LanguageContext.Provider>
  );
}
