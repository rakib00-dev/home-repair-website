import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  Check,
  Star,
  Plus,
  Minus,
  MapPin,
  Calendar,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  PORTFOLIO_PROJECTS,
  CLIENT_REVIEWS,
  PROCESS_STEPS,
  type PortfolioCategory,
  type PortfolioProject,
  type ServiceId,
} from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectModal } from '../components/ProjectModal';
import { BrandLogo } from '../components/BrandLogo';

interface HomePageProps {
  onBookAppointment: (serviceId?: ServiceId) => void;
}

const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Roofing & Storm',
  'Siding & Windows',
  'Pole Barns & Garages',
  'Additions & Interior',
];

const SERVICE_IMAGES: Record<ServiceId, { primary: string; secondary: string }> = {
  roofing: {
    primary: '/src/assets/images/portfolio_roof_restoration_1795202665762.jpg',
    secondary: '/src/assets/images/hero_custom_exterior_1795202665324.jpg',
  },
  'storm-damage': {
    primary: '/src/assets/images/portfolio_roof_restoration_1795202665762.jpg',
    secondary: '/src/assets/images/portfolio_siding_windows_1795202665573.jpg',
  },
  siding: {
    primary: '/src/assets/images/portfolio_siding_windows_1795202665573.jpg',
    secondary: '/src/assets/images/hero_custom_exterior_1795202665324.jpg',
  },
  'windows-doors': {
    primary: '/src/assets/images/portfolio_siding_windows_1795202665573.jpg',
    secondary: '/src/assets/images/portfolio_addition_interior_1795202665571.jpg',
  },
  'pole-barns-garages': {
    primary: '/src/assets/images/portfolio_pole_barn_garage_1795202664773.jpg',
    secondary: '/src/assets/images/portfolio_roof_restoration_1795202665762.jpg',
  },
  additions: {
    primary: '/src/assets/images/portfolio_addition_interior_1795202665571.jpg',
    secondary: '/src/assets/images/hero_custom_exterior_1795202665324.jpg',
  },
  'decks-painting': {
    primary: '/src/assets/images/portfolio_addition_interior_1795202665571.jpg',
    secondary: '/src/assets/images/portfolio_siding_windows_1795202665573.jpg',
  },
  'home-repairs': {
    primary: '/src/assets/images/hero_custom_exterior_1795202665324.jpg',
    secondary: '/src/assets/images/portfolio_addition_interior_1795202665571.jpg',
  },
};

const REVEAL_VIEWPORT = { once: true, amount: 0.12 as const };
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HomePage({ onBookAppointment }: HomePageProps) {
  const [activeServiceIndex, setActiveServiceIndex] = useState<number>(0);
  const [selectedPortfolioCategory, setSelectedPortfolioCategory] =
    useState<PortfolioCategory>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string>(
    PORTFOLIO_PROJECTS[0].id
  );
  const [selectedReviewCategory, setSelectedReviewCategory] =
    useState<PortfolioCategory>('All');
  const [activeModalProject, setActiveModalProject] =
    useState<PortfolioProject | null>(null);

  // Subtle compositor-only scroll parallax on hero photo
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroProgress, [0, 1], ['0%', '10%']);

  const filteredProjects =
    selectedPortfolioCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedPortfolioCategory);

  useEffect(() => {
    if (
      filteredProjects.length > 0 &&
      !filteredProjects.some((p) => p.id === expandedProjectId)
    ) {
      setExpandedProjectId(filteredProjects[0].id);
    }
  }, [filteredProjects, expandedProjectId]);

  const filteredReviews =
    selectedReviewCategory === 'All'
      ? CLIENT_REVIEWS
      : CLIENT_REVIEWS.filter((r) => r.serviceCategory === selectedReviewCategory);

  const activeService = SERVICES[activeServiceIndex] ?? SERVICES[0];
  const activeServiceMedia = SERVICE_IMAGES[activeService.id];

  return (
    <div className="bg-[#FBF8F1] text-[#111110]">
      {/* 1. ARKONEX-INSPIRED SPLIT BENTO HERO */}
      <section
        id="overview"
        ref={heroRef}
        className="px-3 sm:px-6 pt-2 pb-16 sm:pb-24"
      >
        <div className="max-w-7xl mx-auto relative grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* LEFT COLUMN: Stacked Warm Gold Bento Cards */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Top Gold Card: Preview Thumbnail + Bold Display Headline */}
            <div className="bg-[#F2C94C] rounded-[28px] p-6 sm:p-9 flex-1 flex flex-col justify-between gap-10">
              <div className="flex items-start justify-between gap-4">
                <a
                  href="/#portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('portfolio')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group relative w-44 sm:w-56 aspect-[16/10] rounded-2xl overflow-hidden border border-[#111110]/10 shadow-xs shrink-0"
                >
                  <ResilientImage
                    src="/src/assets/images/portfolio_roof_restoration_1795202665762.jpg"
                    alt="Roof restoration craftsmanship preview"
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-[#111110]/85 text-[#F2C94C] flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>

                <BrandLogo
                  variant="emblem"
                  tone="dark"
                  className="h-20 sm:h-24 w-auto shrink-0"
                />
              </div>

              <div className="space-y-2.5 pt-2">
                <p className="text-xs sm:text-sm font-medium text-[#111110]/75">
                  {BUSINESS_INFO.tagline} · {BUSINESS_INFO.location}
                </p>
                <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.85rem)] font-semibold leading-[1.03] tracking-tight text-[#111110]">
                  Building Homes for Every Season
                </h1>
              </div>
            </div>

            {/* Bottom Gold Card: Concrete Description + Dual Action Pills */}
            <div className="bg-[#F2C94C] rounded-[28px] p-6 sm:p-9 space-y-6">
              <p className="text-sm sm:text-[15px] text-[#111110]/85 leading-relaxed max-w-xl">
                Over 32 years of hands-on experience in roof installation, storm damage
                repairs, siding, windows, doors, building additions, pole barns, garages,
                decks, and all interior and exterior home repairs.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookAppointment()}
                  className="inline-flex items-center gap-3 pl-5 pr-1.5 py-2 text-sm font-medium text-[#FAF8F2] bg-[#111110] hover:bg-[#262624] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
                >
                  <span>Book Free Estimate</span>
                  <span className="w-8 h-8 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-medium text-[#111110] border border-[#111110]/75 hover:bg-[#111110] hover:text-[#FAF8F2] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 font-mono tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* CENTER OVERLAPPING ROTATING CIRCULAR STAMP (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 z-20 w-32 h-32 rounded-full bg-[#FBF8F1] p-2.5 items-center justify-center"
          >
            <div className="w-full h-full rounded-full bg-[#F2C94C] flex items-center justify-center relative">
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full animate-slow-spin"
              >
                <defs>
                  <path
                    id="sealCirclePath"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <text
                  fill="#111110"
                  fontSize="9.2"
                  fontWeight="600"
                  letterSpacing="2.1"
                >
                  <textPath href="#sealCirclePath">
                    FOUR SEASONS EXTERIORS · 32+ YEARS ·
                  </textPath>
                </text>
              </svg>
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-[#111110] absolute"
                fill="currentColor"
              >
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
              </svg>
            </div>
          </div>

          {/* RIGHT COLUMN: Tall Architectural Hero Photo + Bottom Metrics Overlay */}
          <div className="lg:col-span-6 relative rounded-[28px] overflow-hidden min-h-[420px] lg:min-h-[610px] bg-[#111110]">
            <motion.div
              style={{ y: heroImageY }}
              className="absolute inset-0 -top-6 -bottom-6"
            >
              <ResilientImage
                src={BUSINESS_INFO.heroImage}
                alt="Custom residential exterior renovation by Four Seasons Exteriors LLC"
                fallbackTitle={BUSINESS_INFO.name}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#111110]/88 via-[#111110]/20 to-transparent pointer-events-none" />

            {/* Bottom 3-Metric Strip matching reference */}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:pl-14">
              <div className="grid grid-cols-3 gap-4 sm:gap-6 text-white">
                <div>
                  <p className="font-display text-2xl sm:text-4xl font-semibold tracking-tight tabular-nums">
                    32+
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                    Years Experience
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-4xl font-semibold tracking-tight tabular-nums">
                    100%
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                    Licensed & Insured
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-4xl font-semibold tracking-tight tabular-nums">
                    4.9★
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                    Happy Homeowners
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL ABOUT US SECTION (Arkonex Style) */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
        >
          <div className="lg:col-span-3 pt-1">
            <p className="text-xs font-medium tracking-[0.14em] text-[#78716C]">
              — ABOUT US —
            </p>
          </div>

          <div className="lg:col-span-9 space-y-6 max-w-4xl">
            <h2 className="font-display text-2xl sm:text-4xl font-medium leading-[1.2] tracking-tight text-[#111110]">
              Protect. Enhance. Add Value. We turn aging roofs, drafty exteriors, and
              ambitious build plans into durable, weather-tight homes — guided by over 32
              years of experience and a relentless commitment to precision.
            </h2>

            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-2xl">
              Based in Vanceburg, KY, Four Seasons Exteriors LLC combines seasoned general
              contracting with straightforward local accountability. Whether you need rapid
              storm damage roof restoration, new siding and thermal windows, a custom pole
              barn or detached garage, or interior and exterior home repairs, we deliver
              free estimates and financing options with zero shortcuts.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onBookAppointment()}
                className="inline-flex items-center gap-3 pl-5 pr-1.5 py-2 text-sm font-medium text-[#FAF8F2] bg-[#111110] hover:bg-[#262624] rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
              >
                <span>Schedule Free Estimate</span>
                <span className="w-8 h-8 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. DARK OBSIDIAN "WHAT WE DO" + KONSTRA FEATURED SERVICE & CREDENTIAL CARDS */}
      <section id="services" className="px-3 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto rounded-[36px] bg-[#111110] text-[#FAF8F2] px-5 sm:px-10 lg:px-14 py-16 sm:py-24 space-y-20 overflow-hidden">
          {/* Part A: Arkonex Interactive Centered "What We Do" Hover Typography */}
          <div className="relative space-y-10">
            <p className="text-center text-xs font-medium tracking-[0.16em] text-[#A8A29E]">
              — WHAT WE DO —
            </p>

            <div className="relative py-4">
              {/* Floating Left Tilted Preview Image (Desktop) */}
              <div className="hidden xl:block absolute left-0 top-1/2 -translate-y-1/2 w-56 aspect-[4/3] pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`left-${activeService.id}`}
                    initial={{ opacity: 0, y: 12, rotate: -6 }}
                    animate={{ opacity: 1, y: 0, rotate: -4 }}
                    exit={{ opacity: 0, y: -12, rotate: -6 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="w-full h-full rounded-2xl overflow-hidden border border-white/12 shadow-2xl"
                  >
                    <ResilientImage
                      src={activeServiceMedia.secondary}
                      alt={activeService.shortTitle}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Floating Right Tilted Preview Image (Desktop) */}
              <div className="hidden xl:block absolute right-0 top-1/2 -translate-y-1/2 w-60 aspect-[4/3] pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`right-${activeService.id}`}
                    initial={{ opacity: 0, y: 12, rotate: 6 }}
                    animate={{ opacity: 1, y: 0, rotate: 4 }}
                    exit={{ opacity: 0, y: -12, rotate: 6 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="w-full h-full rounded-2xl overflow-hidden border border-white/12 shadow-2xl"
                  >
                    <ResilientImage
                      src={activeServiceMedia.primary}
                      alt={activeService.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Centered Service List */}
              <div className="relative z-10 flex flex-col items-center space-y-2 sm:space-y-3">
                {SERVICES.map((service, idx) => {
                  const isActive = idx === activeServiceIndex;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onMouseEnter={() => setActiveServiceIndex(idx)}
                      onFocus={() => setActiveServiceIndex(idx)}
                      onClick={() => setActiveServiceIndex(idx)}
                      className={`group inline-flex items-baseline gap-2.5 text-center transition-colors duration-200 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2C94C] rounded-md ${
                        isActive
                          ? 'text-[#FAF8F2]'
                          : 'text-white/32 hover:text-white/75'
                      }`}
                    >
                      <span className="font-display text-2xl sm:text-4xl lg:text-[42px] font-medium tracking-tight leading-tight">
                        {service.shortTitle}
                      </span>
                      <span
                        className={`font-mono text-xs sm:text-sm tabular-nums transition-colors ${
                          isActive ? 'text-[#F2C94C]' : 'text-white/30'
                        }`}
                      >
                        ({service.number})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Part B: Konstra-Style Dark Featured Service Detail Card */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#F2C94C]">
                  Selected Service · {activeService.number} of 06
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F2] mt-1">
                  Building the future, intentionally crafted.
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onBookAppointment(activeService.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FAF8F2] border border-white/20 hover:border-[#F2C94C] hover:text-[#F2C94C] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              >
                <span>Request estimate</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="bg-[#1A1A18] border border-white/10 rounded-[24px] p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
              >
                <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden bg-[#111110]">
                  <ResilientImage
                    src={activeServiceMedia.primary}
                    alt={activeService.title}
                    fallbackTitle={activeService.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h4 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF8F2]">
                      {activeService.title}
                    </h4>
                    <p className="text-sm sm:text-[15px] text-[#A8A29E] leading-relaxed">
                      {activeService.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-white/10">
                    <p className="text-xs font-medium text-[#A8A29E]">Project scope:</p>
                    <ul className="space-y-2.5">
                      {activeService.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#E7E5E4]"
                        >
                          <span className="w-4 h-4 rounded-full bg-[#F2C94C]/18 text-[#F2C94C] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5" aria-hidden="true" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
                    <span className="font-mono text-xs text-[#A8A29E] tabular-nums">
                      Typical timeline: {activeService.typicalTimeline}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookAppointment(activeService.id)}
                      className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 text-xs sm:text-sm font-medium text-[#111110] bg-[#F2C94C] hover:bg-[#E5B935] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Book this service</span>
                      <span className="w-6 h-6 rounded-full bg-[#111110] text-[#F2C94C] flex items-center justify-center">
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Part C: Konstra-Style 3 Dark Operational Credential Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-white/10">
            <div className="bg-[#1A1A18] border border-white/8 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[195px]">
              <p className="text-xs font-medium text-[#A8A29E]">Experience & coverage</p>
              <div className="space-y-1.5 mt-8">
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F2] tabular-nums">
                  32+ Years
                </p>
                <p className="text-xs sm:text-sm text-[#A8A29E] leading-relaxed">
                  Licensed & insured across residential roofing, siding, pole barns, and
                  general contracting.
                </p>
              </div>
            </div>

            <div className="bg-[#1A1A18] border border-white/8 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[195px]">
              <p className="text-xs font-medium text-[#A8A29E]">Where we operate</p>
              <div className="space-y-1.5 mt-8">
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F2]">
                  Vanceburg, KY
                </p>
                <p className="text-xs sm:text-sm text-[#A8A29E] leading-relaxed">
                  Serving Lewis County, Maysville, Tollesboro, Garrison, Flemingsburg, and
                  surrounding communities.
                </p>
              </div>
            </div>

            <div className="bg-[#1A1A18] border border-white/8 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[195px]">
              <p className="text-xs font-medium text-[#A8A29E]">Estimates & financing</p>
              <div className="space-y-1.5 mt-8">
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F2]">
                  Free Estimates
                </p>
                <p className="text-xs sm:text-sm text-[#A8A29E] leading-relaxed">
                  No-obligation on-site walkthroughs, transparent pricing, and flexible
                  financing available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KONSTRA-STYLE EXPANDABLE ACCORDION PORTFOLIO */}
      <section
        id="portfolio"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#78716C]">
              — PROJECTS —
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111110] tracking-tight">
              Spaces built around real homes and every season.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onBookAppointment()}
            className="inline-flex items-center gap-2.5 pl-5 pr-1.5 py-2 text-sm font-medium text-[#FAF8F2] bg-[#111110] hover:bg-[#262624] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>Book an estimate</span>
            <span className="w-7 h-7 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Category Filter Segmented Control */}
        <div
          role="tablist"
          aria-label="Filter portfolio projects"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3EEE1] rounded-full self-start w-fit border border-[#111110]/8"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedPortfolioCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedPortfolioCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#111110] text-[#FAF8F2]'
                    : 'text-[#57534E] hover:text-[#111110]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Accordion Project List */}
        <div className="border-t border-[#111110]/12 divide-y divide-[#111110]/12">
          {filteredProjects.map((project, idx) => {
            const isExpanded = expandedProjectId === project.id;
            const indexLabel = String(idx + 1).padStart(2, '0');

            return (
              <div key={project.id} className="py-3">
                <div
                  className={`rounded-2xl transition-colors duration-200 ${
                    isExpanded ? 'bg-[#F3EEE1] px-5 sm:px-7 py-6' : 'px-2 sm:px-3 py-4 hover:bg-[#F3EEE1]/55'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedProjectId(isExpanded ? '' : project.id)
                    }
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7 min-w-0">
                      <span className="font-mono text-xs sm:text-sm text-[#78716C] tabular-nums shrink-0">
                        {indexLabel}
                      </span>
                      <span className="font-display text-lg sm:text-2xl font-medium text-[#111110] tracking-tight truncate">
                        {project.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                      <span className="hidden sm:inline font-mono text-xs sm:text-sm text-[#57534E] tabular-nums">
                        {project.year}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                          isExpanded
                            ? 'bg-[#F2C94C] text-[#111110]'
                            : 'bg-transparent text-[#111110] border border-[#111110]/20'
                        }`}
                      >
                        {isExpanded ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                        className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center lg:pl-11"
                      >
                        <div className="lg:col-span-6 space-y-4">
                          <p className="text-sm sm:text-[15px] text-[#44403C] leading-relaxed">
                            {project.summary}
                          </p>
                          <p className="text-xs font-mono text-[#78716C] tabular-nums">
                            {project.location} · {project.category} · {project.duration}
                          </p>
                          <p className="text-sm font-medium text-[#111110]">
                            {project.outcomeMetric}
                          </p>
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => setActiveModalProject(project)}
                              className="inline-flex items-center gap-3 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#111110] bg-white hover:bg-[#111110] hover:text-[#FAF8F2] border border-[#111110]/15 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <span>View the project</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div
                          onClick={() => setActiveModalProject(project)}
                          className="lg:col-span-6 aspect-[16/10] rounded-xl overflow-hidden bg-[#111110] cursor-pointer group"
                        >
                          <ResilientImage
                            src={project.image}
                            alt={project.alt}
                            fallbackTitle={project.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. KONSTRA-STYLE "WHY US" ASYMMETRIC BENTO GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="text-center max-w-2xl mx-auto space-y-2.5"
        >
          <p className="text-xs font-medium tracking-[0.14em] text-[#78716C]">
            — WHY HOMEOWNERS CHOOSE US —
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111110] tracking-tight">
            What separates 32-year craftsmanship from shortcuts.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 8 Columns: Top wide photo + 2 warm sand benefit cards */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="aspect-[16/8.5] rounded-[24px] overflow-hidden bg-[#111110]"
            >
              <ResilientImage
                src="/src/assets/images/portfolio_addition_interior_1795202665571.jpg"
                alt="Vaulted timber-beam sunroom addition and cedar deck craftsmanship"
                fallbackTitle="Four Seasons Exteriors Craftsmanship"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.4, delay: 0.05, ease: EASE_OUT }}
                className="bg-[#F3EEE1] border border-[#111110]/8 rounded-[24px] p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#57534E] pb-2 border-b border-[#111110]/10">
                    <span>Envelope seal</span>
                    <span className="font-mono text-[#111110] font-medium">4-Season Rated</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#57534E] pb-2 border-b border-[#111110]/10">
                    <span>Thermal windows & siding</span>
                    <span className="font-mono text-[#111110] font-medium">Lower Energy Costs</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold text-[#111110]">
                    Lower energy costs & comfort
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    Tightly flashed roofs, insulated siding, and modern thermal windows
                    eliminate drafts and improve indoor comfort through every season.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
                className="bg-[#F3EEE1] border border-[#111110]/8 rounded-[24px] p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#57534E] pb-2 border-b border-[#111110]/10">
                    <span>On-site inspection</span>
                    <span className="font-mono text-[#111110] font-medium">Free Estimate</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#57534E] pb-2 border-b border-[#111110]/10">
                    <span>Major exterior builds</span>
                    <span className="font-mono text-[#111110] font-medium">Financing Ready</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold text-[#111110]">
                    Increased property value
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    Architectural exteriors, custom additions, and post-frame pole barns
                    boost curb appeal and resale value with honest, no-obligation pricing.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right 4 Columns: Tall Dark Vertical Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-4 relative rounded-[24px] overflow-hidden min-h-[380px] bg-[#111110] flex flex-col justify-end"
          >
            <ResilientImage
              src="/src/assets/images/portfolio_pole_barn_garage_1795202664773.jpg"
              alt="Custom post-frame pole barn and three-bay detached garage"
              fallbackTitle="Single-Crew Accountability"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111110]/95 via-[#111110]/40 to-transparent" />
            <div className="relative z-10 p-7 space-y-2.5 text-[#FAF8F2]">
              <p className="font-mono text-xs text-[#F2C94C]">Single-Crew Accountability</p>
              <h3 className="font-display text-2xl font-semibold tracking-tight">
                Controlled timelines, zero handoff chaos.
              </h3>
              <p className="text-sm text-[#D6D3CD] leading-relaxed">
                One experienced general contracting crew manages tear-off, framing,
                flashing, finish carpentry, and final nail sweep from start to finish.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. KONSTRA-STYLE 4-STEP BUILD PROCESS SPLIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12 border-t border-[#111110]/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#78716C]">
              — BUILD STAGES —
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111110] tracking-tight">
              Know exactly what happens before starting.
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-sm leading-relaxed">
            Our 32-year process replaces renovation stress with clear scopes, straight
            communication, and dependable job-site discipline.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 divide-y divide-[#111110]/12 border-y border-[#111110]/12 flex flex-col justify-between">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_OUT }}
                className="py-6 flex items-start gap-6"
              >
                <span className="font-mono text-xs sm:text-sm font-medium text-[#78716C] tabular-nums pt-1 shrink-0">
                  {step.number}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#111110]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-6 rounded-[24px] overflow-hidden min-h-[340px] bg-[#111110]">
            <ResilientImage
              src="/src/assets/images/portfolio_siding_windows_1795202665573.jpg"
              alt="Fresh navy lap siding, thermal windows, and solid mahogany entry door installation"
              fallbackTitle="Craftsmanship in Every Detail"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 7. CLIENT REVIEWS SECTION */}
      <section
        id="reviews"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-t border-[#111110]/10 space-y-12"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#78716C]">
              — CLIENT REVIEWS —
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111110] tracking-tight">
              Trusted by homeowners across Lewis County and the Ohio Valley.
            </h2>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-sm text-[#57534E]">
              <div
                className="flex items-center gap-0.5 text-[#D49B1A]"
                aria-label="4.9 out of 5 stars"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="font-mono font-semibold text-[#111110] tabular-nums">
                4.9 / 5.0
              </span>
              <span aria-hidden="true" className="text-[#111110]/25">
                ·
              </span>
              <span>32+ years of repeat customers and neighbor referrals</span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter reviews by service"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3EEE1] rounded-full self-start lg:self-auto border border-[#111110]/8"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = selectedReviewCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedReviewCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#111110] text-[#FAF8F2]'
                      : 'text-[#57534E] hover:text-[#111110]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredReviews.map((review) => (
              <motion.figure
                key={review.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="flex flex-col justify-between bg-[#F3EEE1] border border-[#111110]/8 rounded-[24px] p-7 space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-0.5 text-[#D49B1A]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-mono text-[#78716C] tabular-nums">
                      {review.date}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-[#57534E]">
                    {review.projectPerformed}
                  </p>

                  <blockquote className="text-sm sm:text-[15px] text-[#292524] leading-relaxed">
                    “{review.quote}”
                  </blockquote>
                </div>

                <figcaption className="pt-5 border-t border-[#111110]/10 space-y-2">
                  <p className="text-xs font-semibold text-[#111110]">{review.outcome}</p>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-[#111110]">{review.author}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#57534E]">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {review.location}
                    </span>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 8. GOLD ACCENT CONVERSION CALLOUT BAND */}
      <section className="px-3 sm:px-6 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="max-w-7xl mx-auto rounded-[32px] bg-[#F2C94C] text-[#111110] p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10"
        >
          <div className="max-w-2xl space-y-3.5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#111110]/70">
              — FREE, NO-OBLIGATION ESTIMATES —
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111110]">
              Ready to protect and upgrade your property for every season?
            </h2>
            <p className="text-sm sm:text-base text-[#111110]/80 leading-relaxed">
              Choose your project needs and pick a preferred arrival window on our dedicated
              booking page, or call us directly for urgent storm damage repairs.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onBookAppointment()}
              className="inline-flex items-center justify-between gap-4 pl-6 pr-2 py-2.5 text-sm sm:text-base font-medium text-[#FAF8F2] bg-[#111110] hover:bg-[#262624] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#F2C94C]" aria-hidden="true" />
                <span>Book Appointment</span>
              </span>
              <span className="w-9 h-9 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#111110] border border-[#111110]/70 hover:bg-[#111110] hover:text-[#FAF8F2] rounded-full transition-colors whitespace-nowrap shrink-0 font-mono tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onBookSimilar={(serviceId) => onBookAppointment(serviceId)}
      />
    </div>
  );
}
