/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { Navbar, type AppRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { BookingPage } from './pages/BookingPage';
import type { ServiceId } from './data/siteData';

function resolveRoute(pathname: string): AppRoute {
  if (pathname.startsWith('/book')) {
    return '/book-appointment';
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    resolveRoute(window.location.pathname)
  );
  const [preselectedService, setPreselectedService] = useState<ServiceId | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (
      nextRoute: AppRoute,
      options?: { sectionId?: string; serviceId?: string }
    ) => {
      if (options?.serviceId) {
        setPreselectedService(options.serviceId as ServiceId);
      } else if (nextRoute === '/book-appointment' && route !== '/book-appointment') {
        setPreselectedService(null);
      }

      if (window.location.pathname !== nextRoute) {
        window.history.pushState({}, '', nextRoute);
      }

      setRoute(nextRoute);

      if (nextRoute === '/' && options?.sectionId) {
        // Wait for HomePage mount if coming from /book-appointment
        window.setTimeout(() => {
          const target = document.getElementById(options.sectionId!);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [route]
  );

  const handleBookAppointment = useCallback(
    (serviceId?: ServiceId) => {
      navigate('/book-appointment', { serviceId });
    },
    [navigate]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FBF8F1] text-[#111110]">
        <Navbar currentRoute={route} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {route === '/book-appointment' ? (
              <motion.div
                key="booking-page"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <BookingPage
                  initialServiceId={preselectedService}
                  onBackHome={() => navigate('/')}
                />
              </motion.div>
            ) : (
              <motion.div
                key="home-page"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <HomePage onBookAppointment={handleBookAppointment} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
