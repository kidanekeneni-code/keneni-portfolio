import React from 'react';
import { LayoutGrid, User, ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EyebrowBadge } from './EyebrowBadge';
import { Reveal } from './Reveal';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="scroll-mt-28 min-h-[calc(100vh-116px)] flex flex-col justify-between pt-4 pb-16 lg:pb-20"
    >
      <Reveal className="my-auto pt-4 lg:pt-8">
        <EyebrowBadge label="Let's meet" />

        <h1
          className="font-display-syne font-bold text-gradient-display leading-[1.1] tracking-[-0.03em] max-w-3xl mb-6"
          style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4rem)' }}
        >
          I&apos;m {PROFILE.name}
          <span className="block mt-1">{PROFILE.specialization}.</span>
        </h1>

        <p className="text-base sm:text-lg text-[#C0EBFF]/75 leading-relaxed max-w-2xl mb-9">
          {PROFILE.heroIntro}
        </p>

        {/* Hero Action Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#portfolio"
            className="btn-accent-gradient inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap"
          >
            <span>View My Work</span>
            <LayoutGrid className="w-4 h-4" />
          </a>

          <a
            href="#about"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[#C0EBFF]/22 bg-[#002B4C]/35 hover:border-[#F59E71] text-[#C0EBFF] hover:text-[#F4F4F5] text-sm font-medium transition-colors duration-250 whitespace-nowrap"
          >
            <span>About Me</span>
            <User className="w-4 h-4 text-[#F59E71]" />
          </a>
        </div>
      </Reveal>

      {/* Bottom Row: Subtle placeholder note on left + Rotating Circular SVG Scroll Badge on bottom-right */}
      <div className="pt-10 flex items-end justify-between gap-6">
        <p className="text-xs text-[#C0EBFF]/60">
          {PROFILE.school} · {PROFILE.location} (Placeholder draft)
        </p>

        <a
          href="#portfolio"
          aria-label="Scroll for more projects"
          className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center group shrink-0"
        >
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full animate-spin-12s text-[#C0EBFF]/75 group-hover:text-[#F59E71] transition-colors"
            aria-hidden="true"
          >
            <defs>
              <path
                id="scrollCirclePath"
                d="M 60, 60 m -46, 0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
              />
            </defs>
            <text
              fill="currentColor"
              fontSize="8.2"
              fontWeight="600"
              letterSpacing="2.0"
            >
              <textPath href="#scrollCirclePath" startOffset="0%">
                SCROLL FOR MORE • SCROLL FOR MORE •
              </textPath>
            </text>
          </svg>

          <span className="absolute w-10 h-10 rounded-full border border-[#C0EBFF]/25 bg-[#002B4C]/70 flex items-center justify-center text-[#F59E71] group-hover:border-[#F59E71] transition-colors">
            <ArrowDown className="w-4 h-4" />
          </span>
        </a>
      </div>
    </section>
  );
};
