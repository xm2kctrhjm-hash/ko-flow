import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Nav } from './components/layout/Nav';
import { Footer } from './components/layout/Footer';
import { PageTransition } from './components/layout/PageTransition';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { CursorGlow } from './components/layout/CursorGlow';
import { BackgroundOrbs } from './components/layout/BackgroundOrbs';
import { LocaleProvider } from './context/LocaleContext';

const Home = lazy(() => import('./pages/Home'));
const Platform = lazy(() => import('./pages/Platform'));
const HowItWorks = lazy(() => import('./pages/HowItWorks'));
const Pricing = lazy(() => import('./pages/Pricing'));
const About = lazy(() => import('./pages/About'));

function PageLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: '#09090b' }}
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-10 h-10 rounded-full border-2 animate-spin"
          style={{ borderColor: '#6366f1 transparent transparent transparent' }}
        />
        <span className="font-dm text-sm" style={{ color: '#475569' }}>Loading...</span>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Suspense fallback={<PageLoader />}>
                <Home />
              </Suspense>
            </PageTransition>
          }
        />
        <Route
          path="/platform"
          element={
            <PageTransition>
              <Suspense fallback={<PageLoader />}>
                <Platform />
              </Suspense>
            </PageTransition>
          }
        />
        <Route
          path="/how-it-works"
          element={
            <PageTransition>
              <Suspense fallback={<PageLoader />}>
                <HowItWorks />
              </Suspense>
            </PageTransition>
          }
        />
        <Route
          path="/pricing"
          element={
            <PageTransition>
              <Suspense fallback={<PageLoader />}>
                <Pricing />
              </Suspense>
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <Suspense fallback={<PageLoader />}>
                <About />
              </Suspense>
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LocaleProvider>
        <CursorGlow />
        <BackgroundOrbs />
        <ScrollToTop />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Nav />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </LocaleProvider>
    </BrowserRouter>
  );
}
