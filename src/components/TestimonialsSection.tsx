import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Star } from 'lucide-react';
import { PROJECTS, TESTIMONIALS } from '../data/portfolioData';
import { ProjectItem, TestimonialItem } from '../types/portfolio';
import { EyebrowBadge } from './EyebrowBadge';
import { Reveal } from './Reveal';

interface TestimonialsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenProject }) => {
  const total = TESTIMONIALS.length;
  // Cloned-edge track: [lastClone, ...realSlides, firstClone]
  // Real slides occupy track indices 1..total so Prev & Next always slide cleanly even on wrap-around
  const trackSlides: Array<{ item: TestimonialItem; key: string; isClone: boolean }> = [
    { item: TESTIMONIALS[total - 1], key: 'clone-start', isClone: true },
    ...TESTIMONIALS.map((item) => ({ item, key: item.id, isClone: false })),
    { item: TESTIMONIALS[0], key: 'clone-end', isClone: true },
  ];

  const [trackIndex, setTrackIndex] = useState(1);
  const [animateTrack, setAnimateTrack] = useState(true);
  const snapTimerRef = useRef<number | null>(null);

  const activeIndex = ((trackIndex - 1) % total + total) % total;

  const clearSnapTimer = () => {
    if (snapTimerRef.current !== null) {
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }
  };

  const snapIfClone = (idx: number) => {
    if (idx === 0) {
      setAnimateTrack(false);
      setTrackIndex(total);
    } else if (idx === total + 1) {
      setAnimateTrack(false);
      setTrackIndex(1);
    }
  };

  // Re-enable transitions on the frame after an instant clone-to-real snap
  useEffect(() => {
    if (!animateTrack) {
      const raf1 = window.requestAnimationFrame(() => {
        const raf2 = window.requestAnimationFrame(() => {
          setAnimateTrack(true);
        });
        return () => window.cancelAnimationFrame(raf2);
      });
      return () => window.cancelAnimationFrame(raf1);
    }
  }, [animateTrack]);

  useEffect(() => {
    return () => clearSnapTimer();
  }, []);

  const scheduleFallbackSnap = (targetIndex: number) => {
    clearSnapTimer();
    if (targetIndex === 0 || targetIndex === total + 1) {
      snapTimerRef.current = window.setTimeout(() => {
        snapIfClone(targetIndex);
        snapTimerRef.current = null;
      }, 460);
    }
  };

  const handlePrev = () => {
    clearSnapTimer();
    // If clicked rapidly while resting on a clone, normalize first
    if (trackIndex <= 0) {
      setAnimateTrack(false);
      setTrackIndex(total);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setAnimateTrack(true);
          setTrackIndex(total - 1);
        });
      });
      return;
    }
    const nextTrack = trackIndex - 1;
    setAnimateTrack(true);
    setTrackIndex(nextTrack);
    scheduleFallbackSnap(nextTrack);
  };

  const handleNext = () => {
    clearSnapTimer();
    if (trackIndex >= total + 1) {
      setAnimateTrack(false);
      setTrackIndex(1);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setAnimateTrack(true);
          setTrackIndex(2);
        });
      });
      return;
    }
    const nextTrack = trackIndex + 1;
    setAnimateTrack(true);
    setTrackIndex(nextTrack);
    scheduleFallbackSnap(nextTrack);
  };

  const handleGoToSlide = (logicalIndex: number) => {
    clearSnapTimer();
    setAnimateTrack(true);
    setTrackIndex(logicalIndex + 1);
  };

  const handleTrackTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
    clearSnapTimer();
    snapIfClone(trackIndex);
  };

  const handleOpenProjectPage = (projectId?: string) => {
    if (!projectId) return;
    const match = PROJECTS.find((p) => p.id === projectId);
    if (match) {
      onOpenProject(match);
    }
  };

  return (
    <section id="testimonials" className="scroll-mt-32 py-20 lg:py-24">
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
        {/* Equal-height sliding carousel card (no fade blink, zero layout shift) */}
        <div className="bento-card rounded-[28px] overflow-hidden">
          <div
            data-testid="testimonials-track"
            onTransitionEnd={handleTrackTransitionEnd}
            className={`flex items-stretch ${
              animateTrack ? 'transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]' : ''
            }`}
            style={{
              transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
            }}
          >
            {trackSlides.map(({ item, key, isClone }, idx) => {
              const isVisibleSlide = idx === trackIndex;
              return (
                <div
                  key={key}
                  aria-hidden={!isVisibleSlide || isClone}
                  data-active={isVisibleSlide && !isClone ? 'true' : 'false'}
                  className="w-full shrink-0 p-6 sm:p-10 flex flex-col justify-between"
                >
                  <div>
                    {/* Header Row: Avatar, Name/Role */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <div
                          aria-hidden="true"
                          className="w-14 h-14 rounded-full flex items-center justify-center font-display-syne font-bold text-base text-[#002B4C] border border-[#C0EBFF]/40 shrink-0"
                          style={{ backgroundColor: 'var(--portrait-bg)' }}
                        >
                          {item.initials}
                        </div>

                        <div>
                          <h3 className="text-base sm:text-lg font-semibold text-[#F4F4F5]">
                            {item.clientName}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#C0EBFF]/70">
                            {item.clientRole}
                          </p>
                        </div>
                      </div>

                      {item.placeholderLabel && (
                        <span className="px-3 py-1 rounded-full text-xs font-medium border border-[#C0EBFF]/18 bg-[#002B4C]/45 text-[#C0EBFF]">
                          {item.placeholderLabel}
                        </span>
                      )}
                    </div>

                    {/* 5-Star Rating Icons */}
                    <div
                      className="flex items-center gap-1 mb-5"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-[#F59E71] text-[#F59E71]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    {/* Quote Text */}
                    <blockquote
                      className={`text-base sm:text-lg text-[#F4F4F5] leading-relaxed max-w-3xl ${
                        item.projectId && item.projectLabel ? 'mb-7' : ''
                      }`}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  {/* Optional Interactive Project Page -> Link */}
                  {item.projectId && item.projectLabel && (
                    <button
                      type="button"
                      tabIndex={isVisibleSlide ? 0 : -1}
                      onClick={() => handleOpenProjectPage(item.projectId)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#F59E71] hover:text-[#C0EBFF] transition-colors cursor-pointer self-start"
                    >
                      <span>Project Page ({item.projectLabel})</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Fixed-position Navigation Row: Prev/Next Arrows, Indicator Dots, and Counter */}
        <div
          data-testid="testimonials-controls"
          className="mt-6 flex items-center justify-between gap-4"
        >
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

          {/* Manual Slide Indicator Dots */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
            {TESTIMONIALS.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View testimonial ${idx + 1}: ${item.clientName}`}
                  onClick={() => handleGoToSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'w-7 bg-[#F59E71]'
                      : 'w-2.5 bg-[#C0EBFF]/25 hover:bg-[#C0EBFF]/50'
                  }`}
                />
              );
            })}
          </div>

          <span className="text-xs font-semibold text-[#F59E71] tabular-nums">
            0{activeIndex + 1} / 0{total}
          </span>
        </div>
      </Reveal>
    </section>
  );
};
