import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';
import { EyebrowBadge } from './EyebrowBadge';
import { Reveal } from './Reveal';

export const ProjectArtwork: React.FC<{
  imageSrc: string;
  imageAlt: string;
  eager?: boolean;
}> = ({ imageSrc, imageAlt, eager = false }) => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#050505]">
      <img
        src={imageSrc}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="w-full h-full object-cover object-center block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-[#050505]/35"
      />
    </div>
  );
};

interface PortfolioSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onOpenProject }) => {
  return (
    <section id="portfolio" className="scroll-mt-32 py-20 lg:py-24">
      <Reveal>
        <EyebrowBadge label="Portfolio" />
        <h2
          className="font-display-syne font-bold text-gradient-display leading-[1.12] tracking-[-0.02em] max-w-2xl mb-10"
          style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}
        >
          Check out my featured projects
        </h2>
      </Reveal>

      {/* 2-Column Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, index) => {
          const isLightCard = project.pillTone === 'light';
          return (
            <Reveal key={project.id} delayMs={index * 80}>
              <button
                type="button"
                onClick={() => onOpenProject(project)}
                aria-label={`Open ${project.title} project details`}
                className="bento-card bento-card-lift group relative w-full text-left rounded-[28px] overflow-hidden border border-[#C0EBFF]/18 hover:border-[#F59E71]/70 aspect-[4/3.6] bg-[#0A0A0A] cursor-pointer block"
              >
                {/* Artwork with smooth hover zoom */}
                <div className="w-full h-full portfolio-zoom">
                  <ProjectArtwork
                    imageSrc={project.imageSrc}
                    imageAlt={project.imageAlt}
                  />
                </div>

                {/* Top-right expand cue + title bar */}
                <div className="absolute top-4 left-5 right-4 flex items-center justify-between gap-3">
                  <div
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md ${
                      isLightCard
                        ? 'bg-[#002B4C]/90 text-[#C0EBFF] border border-[#002B4C]'
                        : 'bg-[#050505]/70 text-[#F4F4F5] border border-[#C0EBFF]/20'
                    }`}
                  >
                    {project.title}
                  </div>

                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isLightCard
                        ? 'bg-[#002B4C]/90 text-[#F59E71] border border-[#002B4C]'
                        : 'bg-[#050505]/70 text-[#F59E71] border border-[#C0EBFF]/20'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Overlaid bottom-left glassmorphic pill tags (dark ocean vs crisp ice based on card brightness) */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.pills.map((pill) => (
                      <span
                        key={pill}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium backdrop-blur-[12px] ${
                          isLightCard
                            ? 'bg-[#002B4C]/88 text-[#C0EBFF] border border-[#002B4C]/40'
                            : 'bg-[#C0EBFF]/92 text-[#002B4C] border border-[#C0EBFF]/50'
                        }`}
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  <span
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold backdrop-blur-[12px] ${
                      project.status === 'Live'
                        ? 'bg-[#F59E71] text-[#050505]'
                        : isLightCard
                          ? 'bg-[#050505]/82 text-[#C0EBFF] border border-[#C0EBFF]/20'
                          : 'bg-[#050505]/72 text-[#C0EBFF] border border-[#C0EBFF]/20'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </button>

              {project.plannedUrlNote && (
                <p className="mt-2.5 px-2 text-xs leading-relaxed text-[#C0EBFF]/72 break-words">
                  {project.plannedUrlNote}
                </p>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};
