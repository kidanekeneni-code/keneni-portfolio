import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Star } from 'lucide-react';
import { PROJECTS, TESTIMONIALS } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';
import { EyebrowBadge } from './EyebrowBadge';
import { Reveal } from './Reveal';

interface TestimonialsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenProject }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const current = TESTIMONIALS[activeIndex];

  const changeSlide = (nextIndex: number) => {
    setTransitioning(true);
    setTimeout(() => {
      setActiveIndex(nextIndex);
      setTransitioning(false);
    }, 170);
  };

  const handlePrev = () => {
    const next = (activeIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    changeSlide(next);
  };

  const handleNext = () => {
    const next = (activeIndex + 1) % TESTIMONIALS.length;
    changeSlide(next);
  };

  const handleOpenProjectPage = () => {
    const match = PROJECTS.find((p) => p.id === current.projectId);
    if (match) {
      onOpenProject(match);
    }
  };

  return (
    <section id="testimonials" className="scroll-mt-28 py-20 lg:py-24">
      <Reveal>
        <EyebrowBadge label="Testimonials" />
        <h2
          className="font-display-syne font-bold text-gradient-display leading-[1.12] tracking-[-0.02em] max-w-2xl mb-10"
          style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}
        >
          Clients say about me
        </h2>
      </Reveal>

      <Reveal delayMs={80}>
        <div className="bento-card rounded-[28px] p-6 sm:p-10">
          <div
            className="transition-all duration-300 ease-out"
            style={{
              opacity: transitioning ? 0 : 1,
              transform: transitioning ? 'translateX(12px)' : 'translateX(0)',
            }}
          >
            {/* Header Row: Avatar, Name/Role */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="w-14 h-14 rounded-full flex items-center justify-center font-display-syne font-bold text-base text-[#002B4C] border border-[#C0EBFF]/40 shrink-0"
                  style={{ backgroundColor: 'var(--portrait-bg)' }}
                >
                  {current.initials}
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#F4F4F5]">
                    {current.clientName}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C0EBFF]/70">
                    {current.clientRole}
                  </p>
                </div>
              </div>

              {current.placeholderLabel && (
                <span className="px-3 py-1 rounded-full text-xs font-medium border border-[#C0EBFF]/18 bg-[#002B4C]/45 text-[#C0EBFF]">
                  {current.placeholderLabel}
                </span>
              )}
            </div>

            {/* 5-Star Rating Icons */}
            <div
              className="flex items-center gap-1 mb-5"
              aria-label={`${current.rating} out of 5 stars`}
            >
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-4 h-4 fill-[#F59E71] text-[#F59E71]"
                  aria-hidden="true"
                />
              ))}
            </div>

            {/* Quote Text */}
            <blockquote
              className={`text-base sm:text-lg text-[#F4F4F5] leading-relaxed max-w-3xl ${
                current.projectId && current.projectLabel ? 'mb-7' : ''
              }`}
            >
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            {/* Optional Interactive Project Page -> Link */}
            {current.projectId && current.projectLabel && (
              <button
                type="button"
                onClick={handleOpenProjectPage}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F59E71] hover:text-[#C0EBFF] transition-colors cursor-pointer"
              >
                <span>Project Page ({current.projectLabel})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Bottom-Left Circular Outline Navigation Arrows (< and >) */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-[#C0EBFF]/20 bg-[#002B4C]/40 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-[#C0EBFF]/20 bg-[#002B4C]/40 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <span className="text-xs font-semibold text-[#F59E71] tabular-nums">
            0{activeIndex + 1} / 0{TESTIMONIALS.length}
          </span>
        </div>
      </Reveal>
    </section>
  );
};
