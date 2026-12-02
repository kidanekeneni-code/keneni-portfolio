import React, { useState } from 'react';
import { Github, Mail, Globe, Linkedin, MessageSquare } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ProfileCard: React.FC = () => {
  const [linkedinTip, setLinkedinTip] = useState(false);

  const handleLinkedinPlaceholder = () => {
    setLinkedinTip(true);
    setTimeout(() => setLinkedinTip(false), 3200);
  };

  return (
    <aside
      aria-label="Keneni Kidane profile card"
      className="w-full lg:w-[348px] xl:w-[360px] shrink-0 lg:sticky lg:top-6 lg:self-start z-20"
    >
      <div className="bento-card rounded-[28px] p-6 sm:p-7 flex flex-col gap-6">
        {/* Top Header Row: Minimal geometric logo icon + bold brand name */}
        <a href="#home" className="flex items-center gap-3 group">
          <span
            aria-hidden="true"
            className="w-10 h-10 rounded-xl border border-[#C0EBFF]/20 bg-[#002B4C]/65 flex items-center justify-center shrink-0 transition-colors group-hover:border-[#F59E71]"
          >
            <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
              <rect
                x="4"
                y="4"
                width="8"
                height="20"
                rx="2.5"
                className="fill-[#C0EBFF]"
              />
              <path
                d="M15 4L24 14L15 24"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-[#F59E71]"
              />
            </svg>
          </span>
          <span className="font-display-syne text-xl font-bold tracking-tight text-[#F4F4F5] leading-tight">
            {PROFILE.name}
          </span>
        </a>

        {/* Square Rounded (24px) Portrait Placeholder Container with Ice Effect backdrop */}
        <figure
          aria-label="Generic portrait placeholder for Keneni Kidane"
          className="w-full"
        >
          <div
            className="w-full aspect-square rounded-[24px] relative overflow-hidden flex items-center justify-center border border-[#C0EBFF]/25"
            style={{ backgroundColor: 'var(--portrait-bg)' }}
          >
            {/* Subtle Ice-to-Ocean geometric backdrop behind neutral silhouette */}
            <svg
              viewBox="0 0 240 240"
              aria-hidden="true"
              className="w-full h-full"
              fill="none"
            >
              <defs>
                <radialGradient id="portraitShade" cx="32%" cy="22%" r="78%">
                  <stop offset="0%" stopColor="#E6F7FF" stopOpacity="0.92" />
                  <stop offset="60%" stopColor="#C0EBFF" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#002B4C" stopOpacity="0.34" />
                </radialGradient>
              </defs>
              <rect width="240" height="240" fill="url(#portraitShade)" />
              <circle cx="120" cy="88" r="36" fill="#002B4C" fillOpacity="0.24" />
              <path
                d="M52 218C52 174 82 146 120 146C158 146 188 174 188 218"
                fill="#002B4C"
                fillOpacity="0.24"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <span className="font-display-syne text-5xl font-bold text-[#002B4C] tracking-tight select-none">
                {PROFILE.initials}
              </span>
              <span className="mt-2 px-3 py-1 rounded-full bg-[#002B4C]/90 text-[#C0EBFF] text-xs font-semibold border border-[#C0EBFF]/30 backdrop-blur-sm">
                Your photo here
              </span>
            </div>
          </div>
          <figcaption className="sr-only">
            Generic placeholder portrait for Keneni Kidane — Your photo here
          </figcaption>
        </figure>

        {/* Stacked Metadata Pairs */}
        <div className="space-y-4">
          <div>
            <p className="text-xs text-[#C0EBFF]/65 mb-1">Specialization:</p>
            <p className="text-sm font-semibold text-[#F4F4F5] leading-snug">
              {PROFILE.specialization}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#C0EBFF]/65 mb-1">Based in:</p>
            <p className="text-sm font-semibold text-[#F4F4F5]">
              {PROFILE.location}
            </p>
          </div>
        </div>

        {/* Row of 5 Circular Outline Social Buttons (42px x 42px) */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title={`GitHub: ${PROFILE.githubHandle}`}
              className="w-[42px] h-[42px] rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Keneni Kidane"
              title={PROFILE.email}
              className="w-[42px] h-[42px] rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href="https://forgeplate-psi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ForgePlate live project"
              title="ForgePlate — 3D Hardware Design Studio"
              className="w-[42px] h-[42px] rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
            >
              <Globe className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleLinkedinPlaceholder}
              aria-label="LinkedIn placeholder"
              title={PROFILE.linkedinPlaceholder}
              className="w-[42px] h-[42px] rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250 cursor-pointer"
            >
              <Linkedin className="w-4 h-4" />
            </button>

            <a
              href="#contact"
              aria-label="Jump to contact form"
              title="Send a message"
              className="w-[42px] h-[42px] rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>

          {linkedinTip && (
            <p role="status" className="mt-2.5 text-[11px] text-[#C0EBFF]/75">
              LinkedIn: {PROFILE.linkedinPlaceholder}
            </p>
          )}
        </div>

        {/* Full-Width Pill-Shaped Primary Summer Orange CTA Button */}
        <a
          href="#contact"
          className="btn-accent-gradient w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap"
        >
          Let&apos;s Work Together!
        </a>
      </div>
    </aside>
  );
};
