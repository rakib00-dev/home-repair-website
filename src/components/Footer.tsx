import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';
import { BrandLogo } from './BrandLogo';
import type { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: AppRoute, options?: { sectionId?: string; serviceId?: string }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="px-3 sm:px-6 pb-6 bg-[#FBF8F1]">
      <div className="max-w-7xl mx-auto rounded-[32px] bg-[#111110] text-[#D6D3CD] border border-white/8 overflow-hidden">
        <div className="px-6 sm:px-10 lg:px-14 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="inline-flex items-center gap-4 group"
              >
                <BrandLogo
                  variant="emblem"
                  tone="light"
                  className="h-20 w-auto shrink-0"
                />
                <div>
                  <p className="font-display text-lg font-semibold text-[#FAF8F2] tracking-tight">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="text-sm text-[#F2C94C] font-medium mt-0.5">
                    {BUSINESS_INFO.tagline}
                  </p>
                </div>
              </a>
              <p className="text-sm text-[#A8A29E] leading-relaxed max-w-sm">
                Over {BUSINESS_INFO.experienceYears} years of hands-on residential construction,
                roofing, storm restoration, siding, windows, doors, pole barns, garages, and
                complete interior and exterior home repairs.
              </p>
              <div className="text-xs text-[#A8A29E] flex flex-wrap items-center gap-2">
                <span>Licensed & Insured</span>
                <span aria-hidden="true">·</span>
                <span>Free Estimates</span>
                <span aria-hidden="true">·</span>
                <span>Financing Available</span>
              </div>
            </div>

            {/* Services Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display text-sm font-semibold text-[#FAF8F2] tracking-tight">
                Core Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('/book-appointment', { serviceId: service.id })
                      }
                      className="text-[#A8A29E] hover:text-[#F2C94C] transition-colors text-left cursor-pointer"
                    >
                      {service.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links Column */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-display text-sm font-semibold text-[#FAF8F2] tracking-tight">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="/#overview"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/', { sectionId: 'overview' });
                    }}
                    className="text-[#A8A29E] hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/#about"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/', { sectionId: 'about' });
                    }}
                    className="text-[#A8A29E] hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/', { sectionId: 'services' });
                    }}
                    className="text-[#A8A29E] hover:text-white transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="/#portfolio"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/', { sectionId: 'portfolio' });
                    }}
                    className="text-[#A8A29E] hover:text-white transition-colors"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="/#reviews"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/', { sectionId: 'reviews' });
                    }}
                    className="text-[#A8A29E] hover:text-white transition-colors"
                  >
                    Reviews
                  </a>
                </li>
                <li>
                  <a
                    href="/book-appointment"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/book-appointment');
                    }}
                    className="inline-flex items-center gap-1 text-[#F2C94C] hover:text-white font-medium transition-colors"
                  >
                    <span>Book Estimate</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display text-sm font-semibold text-[#FAF8F2] tracking-tight">
                Direct Contact
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex items-center gap-2.5 text-[#FAF8F2] hover:text-[#F2C94C] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#F2C94C] shrink-0" aria-hidden="true" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="flex items-center gap-2.5 text-[#A8A29E] hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#F2C94C] shrink-0" aria-hidden="true" />
                    <span>{BUSINESS_INFO.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-[#A8A29E]">
                  <MapPin className="w-4 h-4 text-[#F2C94C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {BUSINESS_INFO.location}
                    <span className="block text-xs text-[#78716C] mt-1">
                      Serving Lewis County & surrounding Kentucky communities
                    </span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#78716C]">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
            </p>
            <p>
              {BUSINESS_INFO.pillars} · {BUSINESS_INFO.location}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
