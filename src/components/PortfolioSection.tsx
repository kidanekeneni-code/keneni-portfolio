import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';
import { EyebrowBadge } from './EyebrowBadge';
import { Reveal } from './Reveal';

export const ProjectArtwork: React.FC<{ variant: ProjectItem['artworkVariant'] }> = ({
  variant,
}) => {
  switch (variant) {
    case 'forgeplate':
      return (
        <div
          className="w-full h-full flex items-center justify-center relative"
          style={{
            background:
              'radial-gradient(circle at 25% 20%, #002B4C 0%, #071929 55%, #050505 100%)',
          }}
        >
          {/* Isometric 3D-style hardware plate vector illustration */}
          <svg viewBox="0 0 360 300" className="w-4/5 h-4/5" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="fpPlate" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C0EBFF" />
                <stop offset="100%" stopColor="#F59E71" />
              </linearGradient>
            </defs>
            <path
              d="M180 48L304 116L180 184L56 116L180 48Z"
              fill="#C0EBFF"
              fillOpacity="0.14"
              stroke="url(#fpPlate)"
              strokeWidth="2"
            />
            <path
              d="M56 116V146L180 214L304 146V116"
              stroke="#C0EBFF"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M180 86L248 123L180 160L112 123L180 86Z"
              fill="#002B4C"
              fillOpacity="0.55"
              stroke="#C0EBFF"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            <circle cx="180" cy="123" r="18" fill="#F59E71" fillOpacity="0.92" />
            <circle cx="114" cy="116" r="4" fill="#C0EBFF" />
            <circle cx="246" cy="116" r="4" fill="#F59E71" />
            <path
              d="M72 224L180 282L288 224"
              stroke="#C0EBFF"
              strokeOpacity="0.2"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
          </svg>
        </div>
      );

    case 'oromo-lyrics':
      return (
        <div
          className="w-full h-full flex items-center justify-center relative"
          style={{
            background:
              'linear-gradient(145deg, #D8F3FF 0%, #C0EBFF 55%, #9ED8F5 100%)',
          }}
        >
          {/* Ice-effect light card acoustic spheres & lyric sheet illustration */}
          <svg viewBox="0 0 360 300" className="w-4/5 h-4/5" fill="none" aria-hidden="true">
            <rect
              x="76"
              y="44"
              width="208"
              height="196"
              rx="24"
              fill="#050505"
              fillOpacity="0.88"
              stroke="#002B4C"
              strokeWidth="1.5"
            />
            <circle cx="132" cy="108" r="28" fill="#002B4C" />
            <circle cx="144" cy="108" r="14" fill="#F59E71" />
            <rect x="176" y="92" width="82" height="10" rx="5" fill="#C0EBFF" fillOpacity="0.9" />
            <rect x="176" y="112" width="58" height="8" rx="4" fill="#C0EBFF" fillOpacity="0.45" />
            <path
              d="M104 176C124 156 140 198 160 176C180 154 196 196 216 176C232 160 244 178 256 172"
              stroke="#C0EBFF"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect x="104" y="206" width="152" height="6" rx="3" fill="#002B4C" />
            <rect x="104" y="206" width="88" height="6" rx="3" fill="#F59E71" />
          </svg>
        </div>
      );

    case 'focus':
      return (
        <div
          className="w-full h-full flex items-center justify-center relative"
          style={{
            background:
              'linear-gradient(145deg, #E2F6FF 0%, #C0EBFF 55%, #A6DCF6 100%)',
          }}
        >
          {/* Ice-effect academic focus timer & task cards illustration */}
          <svg viewBox="0 0 360 300" className="w-4/5 h-4/5" fill="none" aria-hidden="true">
            <rect
              x="58"
              y="52"
              width="124"
              height="180"
              rx="22"
              fill="#050505"
              fillOpacity="0.9"
              stroke="#002B4C"
              strokeWidth="1.5"
            />
            <circle cx="120" cy="126" r="36" stroke="#002B4C" strokeWidth="8" />
            <circle
              cx="120"
              cy="126"
              r="36"
              stroke="#F59E71"
              strokeWidth="8"
              strokeDasharray="165 70"
              strokeLinecap="round"
            />
            <path
              d="M120 108V126L134 134"
              stroke="#C0EBFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="90" y="188" width="60" height="10" rx="5" fill="#C0EBFF" fillOpacity="0.82" />
            <rect
              x="198"
              y="52"
              width="104"
              height="82"
              rx="18"
              fill="#002B4C"
              fillOpacity="0.92"
              stroke="#050505"
              strokeWidth="1.2"
            />
            <rect x="216" y="76" width="52" height="8" rx="4" fill="#F59E71" />
            <rect x="216" y="96" width="68" height="7" rx="3.5" fill="#C0EBFF" fillOpacity="0.55" />
            <rect
              x="198"
              y="150"
              width="104"
              height="82"
              rx="18"
              fill="#0A0A0A"
              fillOpacity="0.94"
            />
            <rect x="216" y="176" width="46" height="8" rx="4" fill="#C0EBFF" />
            <rect x="216" y="196" width="64" height="7" rx="3.5" fill="#F59E71" fillOpacity="0.7" />
          </svg>
        </div>
      );

    case 'biftu':
      return (
        <div
          className="w-full h-full flex items-center justify-center relative"
          style={{
            background:
              'radial-gradient(circle at 75% 25%, #002B4C 0%, #071A2B 54%, #050505 100%)',
          }}
        >
          {/* Sculptural concentric sound arches illustration */}
          <svg viewBox="0 0 360 300" className="w-4/5 h-4/5" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="biftuGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C0EBFF" />
                <stop offset="100%" stopColor="#F59E71" />
              </linearGradient>
            </defs>
            <path
              d="M52 216C78 112 126 68 180 68C234 68 282 112 308 216"
              stroke="url(#biftuGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M84 216C106 136 142 102 180 102C218 102 254 136 276 216"
              stroke="#C0EBFF"
              strokeOpacity="0.65"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M118 216C134 162 156 138 180 138C204 138 226 162 242 216"
              stroke="#F59E71"
              strokeOpacity="0.6"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="180" cy="182" r="22" fill="#F59E71" fillOpacity="0.92" />
            <line
              x1="52"
              y1="216"
              x2="308"
              y2="216"
              stroke="#C0EBFF"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      );
    default:
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#002B4C]">
          <div className="absolute inset-0 opacity-25" style={{ background: 'radial-gradient(circle at 30% 20%, #C0EBFF 0%, transparent 45%), radial-gradient(circle at 80% 85%, #F59E71 0%, transparent 45%)' }} />
          <div className="absolute left-6 top-6 h-10 w-10 rounded-2xl bg-[#C0EBFF]" />
          <div className="absolute right-6 top-10 h-16 w-16 rounded-full border-2 border-[#F59E71]" />
          <div className="absolute bottom-6 left-6 right-6 space-y-2">
            <div className="h-3 w-3/4 rounded-full bg-[#C0EBFF]" />
            <div className="h-3 w-1/2 rounded-full bg-[#F59E71]" />
            <div className="h-3 w-2/3 rounded-full bg-white/70" />
          </div>
        </div>
      );
  }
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
                  <ProjectArtwork variant={project.artworkVariant} />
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
