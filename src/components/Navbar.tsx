import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, ArrowLeft } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export type AppRoute = '/' | '/book-appointment';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, options?: { sectionId?: string }) => void;
}

const NAV_ITEMS = [
  { label: 'Home', sectionId: 'overview' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Projects', sectionId: 'portfolio' },
  { label: 'Reviews', sectionId: 'reviews' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate('/', { sectionId });
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
        {/* Floating translucent pill navigation bar inspired by the reference */}
        <div
          className={`pointer-events-auto max-w-7xl mx-auto rounded-full transition-colors duration-200 border ${
            scrolled
              ? 'bg-[#FBF8F1]/88 backdrop-blur-xl border-[#111110]/12 shadow-sm'
              : 'bg-[#FBF8F1]/75 backdrop-blur-xl border-[#111110]/8'
          }`}
        >
          <div className="px-3.5 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single clean brand lockup */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111110] rounded-full"
            >
              <BrandLogo variant="mark" className="w-9 h-9 shrink-0" />
              <span className="font-display text-base sm:text-[17px] font-semibold tracking-tight text-[#111110] whitespace-nowrap shrink-0">
                {BUSINESS_INFO.shortName}
              </span>
            </a>

            {/* Zone 2: 5 clean single-line navigation links */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#57534E]"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.sectionId}
                  href={`/#${item.sectionId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.sectionId);
                  }}
                  className="relative py-1 text-[#44403C] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#111110] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111110]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Zone 3: Single signature obsidian pill CTA with gold circular icon */}
            <div className="flex items-center gap-2.5 shrink-0">
              {currentRoute === '/book-appointment' ? (
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 text-sm font-medium text-[#FAF8F2] bg-[#111110] hover:bg-[#262624] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
                >
                  <span>Back to Home</span>
                  <span className="w-7 h-7 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center shrink-0">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('/book-appointment')}
                  className="hidden sm:inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 text-sm font-medium text-[#FAF8F2] bg-[#111110] hover:bg-[#262624] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
                >
                  <span>Book Estimate</span>
                  <span className="w-7 h-7 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-fullscreen-menu"
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#111110] hover:bg-[#111110]/8 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Subtle scroll progress hairline clipped cleanly inside floating bar */}
          <div className="px-6 overflow-hidden">
            <motion.div
              aria-hidden="true"
              style={{ scaleX }}
              className="h-[2px] w-full origin-left bg-[#F2C94C]"
            />
          </div>
        </div>
      </header>

      {/* Full-Screen Frosted Glass Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 lg:hidden flex flex-col justify-between min-h-[100dvh] w-full bg-[#FBF8F1]/78 backdrop-blur-2xl backdrop-saturate-150 supports-[backdrop-filter]:bg-[#FBF8F1]/72 px-5 pt-4 pb-8 overflow-y-auto"
          >
            {/* Top Bar inside Full-Screen Glass Overlay */}
            <div className="flex items-center justify-between gap-4 py-1.5 px-2">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate('/');
                }}
                className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
              >
                <BrandLogo variant="mark" className="w-9 h-9 shrink-0" />
                <span className="font-display text-base font-semibold tracking-tight text-[#111110]">
                  {BUSINESS_INFO.shortName}
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#111110] text-[#FAF8F2] hover:bg-[#262624] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full-Screen Centered Editorial Navigation Links */}
            <nav
              aria-label="Mobile navigation"
              className="flex-1 flex flex-col justify-center py-8 space-y-2"
            >
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.sectionId}
                  href={`/#${item.sectionId}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.24,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.sectionId);
                  }}
                  className="group flex items-baseline justify-between py-3.5 px-3 border-b border-[#111110]/10 text-[#111110] hover:text-[#111110] transition-colors"
                >
                  <span className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#57534E] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            {/* Bottom Action & Direct Contact Area */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.24, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 pt-4"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate(
                    currentRoute === '/book-appointment' ? '/' : '/book-appointment'
                  );
                }}
                className="w-full inline-flex items-center justify-between pl-6 pr-2 py-2.5 text-base font-medium text-[#FAF8F2] bg-[#111110] hover:bg-[#262624] rounded-full transition-colors cursor-pointer"
              >
                <span>
                  {currentRoute === '/book-appointment'
                    ? 'Back to Home'
                    : 'Book Free Estimate'}
                </span>
                <span className="w-9 h-9 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center shrink-0">
                  {currentRoute === '/book-appointment' ? (
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  )}
                </span>
              </button>

              <div className="flex items-center justify-between gap-4 px-2 text-xs text-[#44403C]">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono font-medium text-[#111110] tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <span>{BUSINESS_INFO.location}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
