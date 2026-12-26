import { useLayoutEffect } from 'react'
import { LanguageContext } from './language'
import './styles/arabic.css'

import { lazy, Suspense } from 'react';
import PageMotion from './components/PageMotion'
import PageLoader from "./components/PageLoader"
import { localizedPath, pagePath } from "./paths"
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';
import RouteSEO from './components/RouteSEO';

const Portfolio = lazy(() => import('./pages/Portfolio'))
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const PrivacyPolicy = lazy(() => import('./components/LegalPage').then(({ default: LegalPage }) => ({ default: () => <LegalPage type="privacy" /> })));
const Terms = lazy(() => import('./components/LegalPage').then(({ default: LegalPage }) => ({ default: () => <LegalPage type="terms" /> })));

function getInitialLanguage() {
  try {
    return window.localStorage.getItem('site-language') === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

export default function App() {
  const { pathname, search, hash } = useLocation()
  const prefix = pathname.split('/')[1]
  const localized = prefix === 'ar' || prefix === 'en'
  const language = localized ? prefix : getInitialLanguage()
  const arabic = language === 'ar'
  useLayoutEffect(() => {
    document.documentElement.lang = arabic ? 'ar-SA' : 'en'
    document.documentElement.dir = arabic ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('site-language', language)
    } catch { /* Keep the in-memory preference when storage is blocked. */ }
  }, [language, arabic])

  if (!localized) {
    return <Navigate replace to={{ pathname: localizedPath(language, pathname), search, hash }} />
  }

  return (
    <LanguageContext.Provider value={language}>
      <RouteSEO />
      <Navbar />

      <main>
        <Suspense key={pagePath(pathname)} fallback={<PageLoader />}>
          <PageLoader ready />
          <PageMotion />
          <Routes>
            <Route path="/:language" element={<Home />} />
            <Route path="/:language/about" element={<About />} />
            <Route path="/:language/portfolio" element={<Portfolio />} />
            <Route path="/:language/services" element={<Services />} />
            <Route path="/:language/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/:language/terms" element={<Terms />} />
            <Route path="/:language/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <ScrollToTop />
    </LanguageContext.Provider>
  );
}
