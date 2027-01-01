import React from 'react';
import { EDUCATION_ROWS, EXPERIENCE_ROWS, TOOLS_GRID } from '../data/portfolioData';
import { EyebrowBadge } from './EyebrowBadge';
import { Reveal } from './Reveal';

const ToolIcon: React.FC<{ id: string }> = ({ id }) => {
  const strokeClass = 'stroke-[#C0EBFF]';
  const accentFill = 'fill-[#F59E71]';

  switch (id) {
    case 'html':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M7 5L9.5 28L18 31L26.5 28L29 5H7Z" className={strokeClass} strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 12H24L23.2 18H13L13.5 23L18 24.5L22.5 23" className={strokeClass} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="24" height="24" rx="6" className={strokeClass} strokeWidth="2" />
          <path d="M14 13L10.5 18L14 23M22 13L25.5 18L22 23" className={strokeClass} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18" cy="18" r="2" className={accentFill} />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="24" height="24" rx="6" className={strokeClass} strokeWidth="2" />
          <path d="M15 14V22C15 23.5 13.8 24.5 12.2 24.5" className={strokeClass} strokeWidth="2" strokeLinecap="round" />
          <path d="M24 15.5C23.5 14.5 22.3 14 21 14C19.5 14 18.5 14.8 18.5 16C18.5 18.2 24 17.8 24 21C24 22.8 22.6 24 20.8 24C19.2 24 18.2 23.2 17.8 22.2" className={strokeClass} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="2.8" className={accentFill} />
          <ellipse cx="18" cy="18" rx="13" ry="5.5" className={strokeClass} strokeWidth="1.8" />
          <ellipse cx="18" cy="18" rx="13" ry="5.5" transform="rotate(60 18 18)" className={strokeClass} strokeWidth="1.8" />
          <ellipse cx="18" cy="18" rx="13" ry="5.5" transform="rotate(120 18 18)" className={strokeClass} strokeWidth="1.8" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M8 16C9.5 11.5 13 10 17 12C20 13.5 21.5 15.5 25 14C27 13.2 28 11.8 28.5 10.5" className={strokeClass} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M7.5 24C9 19.5 12.5 18 16.5 20C19.5 21.5 21 23.5 24.5 22C26.5 21.2 27.5 19.8 28 18.5" className={strokeClass} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <rect x="11" y="6" width="7" height="8" rx="3.5" className={strokeClass} strokeWidth="1.8" />
          <rect x="18" y="6" width="7" height="8" rx="3.5" className={strokeClass} strokeWidth="1.8" />
          <rect x="11" y="14" width="7" height="8" rx="3.5" className={strokeClass} strokeWidth="1.8" />
          <circle cx="21.5" cy="18" r="3.5" className={accentFill} />
          <path d="M11 25.5C11 23.5 12.6 22 14.5 22H18V25.5C18 27.4 16.4 29 14.5 29C12.6 29 11 27.4 11 25.5Z" className={strokeClass} strokeWidth="1.8" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M18 5L29 11.5V24.5L18 31L7 24.5V11.5L18 5Z" className={strokeClass} strokeWidth="2" strokeLinejoin="round" />
          <path d="M17.5 14C15.2 14 13.5 15.7 13.5 18C13.5 20.3 15.2 22 17.5 22" className={strokeClass} strokeWidth="2" strokeLinecap="round" />
          <path d="M21 16V20M19 18H23M25 16V20M23 18H27" className="stroke-[#F59E71]" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M10 17H23V22C23 25.3 20.3 28 17 28H16C12.7 28 10 25.3 10 22V17Z" className={strokeClass} strokeWidth="2" strokeLinejoin="round" />
          <path d="M23 18.5H25.5C27 18.5 28 19.6 28 21C28 22.4 27 23.5 25.5 23.5H23" className={strokeClass} strokeWidth="2" strokeLinecap="round" />
          <path d="M14 13C14 11.5 15.5 11.5 15.5 10M18.5 13C18.5 11.5 20 11.5 20 10" className="stroke-[#F59E71]" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="9" y1="30.5" x2="25" y2="30.5" className={strokeClass} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'javafx':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <rect x="5.5" y="7" width="25" height="22" rx="4.5" className={strokeClass} strokeWidth="2" />
          <line x1="5.5" y1="13" x2="30.5" y2="13" className={strokeClass} strokeWidth="1.8" />
          <circle cx="9.5" cy="10" r="1.1" className={accentFill} />
          <circle cx="13" cy="10" r="1.1" className="fill-[#C0EBFF]/70" />
          <path d="M15.5 16.8L22.5 21L15.5 25.2V16.8Z" className={accentFill} />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <ellipse cx="18" cy="18" rx="14" ry="9" className={strokeClass} strokeWidth="2" />
          <text x="18" y="21.5" textAnchor="middle" fontSize="8.5" fontWeight="700" className="fill-[#F59E71]">php</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
          <circle cx="12" cy="10" r="3" className={accentFill} />
          <circle cx="24" cy="10" r="3" className={strokeClass} strokeWidth="2" />
          <circle cx="12" cy="26" r="3" className={strokeClass} strokeWidth="2" />
          <path d="M12 13V23M24 13C24 18 18 18 12 20" className={strokeClass} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

export const ResumeSection: React.FC = () => {
  return (
    <section id="resume" className="scroll-mt-32 py-20 lg:py-24">
      <Reveal>
        <EyebrowBadge label="Resume" />
        <h2
          className="font-display-syne font-bold text-gradient-display leading-[1.12] tracking-[-0.02em] max-w-2xl mb-12"
          style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}
        >
          Education and practical experience
        </h2>
      </Reveal>

      {/* Education Table */}
      <Reveal delayMs={60}>
        <div className="mb-14">
          <h3 className="font-display-syne text-xl sm:text-2xl font-bold text-[#F4F4F5] mb-5">
            My education
          </h3>

          <div className="border-t accent-gold-divider">
            {EDUCATION_ROWS.map((row) => (
              <div
                key={row.id}
                className="py-7 border-b border-[#242426] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
              >
                <div className="md:col-span-3">
                  <p className="text-sm font-medium text-[#F59E71]">
                    {row.period}
                  </p>
                  {row.placeholderLabel && (
                    <p className="text-xs text-[#C0EBFF]/55 mt-1">
                      {row.placeholderLabel}
                    </p>
                  )}
                </div>

                <div className="md:col-span-4">
                  <h4 className="text-base sm:text-lg font-semibold text-[#F4F4F5]">
                    {row.roleOrDegree}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#C0EBFF]/72 mt-1">
                    {row.institution}
                  </p>
                </div>

                <p className="md:col-span-5 text-sm text-[#C0EBFF]/75 leading-relaxed">
                  {row.description}{row.links ? (<span className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{row.links.map((link) => (<a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="font-semibold text-[#F59E71] underline underline-offset-4 hover:opacity-80">{link.label}</a>))}</span>) : null}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Work Experience Table */}
      <Reveal delayMs={110}>
        <div className="mb-16">
          <h3 className="font-display-syne text-xl sm:text-2xl font-bold text-[#F4F4F5] mb-5">
            Work experience
          </h3>

          <div className="border-t border-[#C0EBFF]/18">
            {EXPERIENCE_ROWS.map((row) => (
              <div
                key={row.id}
                className="py-7 border-b border-[#242426] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
              >
                <div className="md:col-span-3">
                  <p className="text-sm font-medium text-[#F59E71]">
                    {row.period}
                  </p>
                  {row.placeholderLabel && (
                    <p className="text-xs text-[#C0EBFF]/55 mt-1">
                      {row.placeholderLabel}
                    </p>
                  )}
                </div>

                <div className="md:col-span-4">
                  <h4 className="text-base sm:text-lg font-semibold text-[#F4F4F5]">
                    {row.roleOrDegree}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#C0EBFF]/72 mt-1">
                    {row.institution}
                  </p>
                </div>

                <p className="md:col-span-5 text-sm text-[#C0EBFF]/75 leading-relaxed">
                  {row.description}{row.links ? (<span className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{row.links.map((link) => (<a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="font-semibold text-[#F59E71] underline underline-offset-4 hover:opacity-80">{link.label}</a>))}</span>) : null}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* 5-Column Responsive Tools Grid */}
      <Reveal delayMs={150}>
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <h3 className="font-display-syne text-xl sm:text-2xl font-bold text-[#F4F4F5]">
              My favourite tools
            </h3>
            <p className="text-xs text-[#C0EBFF]/60">
              Skills &amp; tools I use every day
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {TOOLS_GRID.map((tool) => (
              <div
                key={tool.id}
                className="bento-card rounded-[20px] aspect-square p-5 flex flex-col items-center justify-center gap-3 text-center hover:-translate-y-0.5"
              >
                <ToolIcon id={tool.id} />
                <div>
                  <p className="text-sm font-semibold text-[#F4F4F5]">
                    {tool.name}
                  </p>
                  <p className="text-[11px] text-[#C0EBFF]/60 mt-0.5">
                    {tool.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};
