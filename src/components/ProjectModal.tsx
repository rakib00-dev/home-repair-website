import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, Check } from 'lucide-react';
import type { PortfolioProject, ServiceId } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onBookSimilar: (serviceId: ServiceId) => void;
}

export function ProjectModal({ project, onClose, onBookSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111110]/75 backdrop-blur-xs"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FBF8F1] rounded-[28px] border border-[#111110]/12 shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#111110]/85 hover:bg-[#111110] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Hero Photo */}
            <div className="aspect-[16/9] w-full bg-[#1A1A18] overflow-hidden">
              <ResilientImage
                src={project.image}
                alt={project.alt}
                fallbackTitle={project.title}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 lg:p-10 space-y-8">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] font-mono tabular-nums">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>Timeline: {project.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#111110] tracking-tight"
                >
                  {project.title}
                </h2>
                <p className="text-base text-[#57534E] leading-relaxed max-w-3xl">
                  {project.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#111110]/10">
                <div className="space-y-2">
                  <h3 className="font-display text-sm font-semibold text-[#111110]">
                    Project Challenge
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{project.challenge}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-sm font-semibold text-[#111110]">
                    Our Execution
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{project.solution}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 border-t border-[#111110]/10 items-start">
                <div className="md:col-span-7 space-y-3">
                  <h3 className="font-display text-sm font-semibold text-[#111110]">
                    Materials & Specifications
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.materials.map((material) => (
                      <li
                        key={material}
                        className="flex items-start gap-2 text-sm text-[#292524]"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" aria-hidden="true" />
                        </span>
                        <span>{material}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5 bg-[#F3EEE1] border border-[#111110]/8 rounded-2xl p-5 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#57534E]">Measured Outcome</p>
                    <p className="text-sm font-semibold text-[#111110] leading-snug">
                      {project.outcomeMetric}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const serviceId = project.serviceId;
                      onClose();
                      onBookSimilar(serviceId);
                    }}
                    className="w-full inline-flex items-center justify-between gap-2 pl-5 pr-1.5 py-2 text-sm font-medium text-[#FAF8F2] bg-[#111110] hover:bg-[#262624] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Similar Project</span>
                    <span className="w-8 h-8 rounded-full bg-[#F2C94C] text-[#111110] flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
