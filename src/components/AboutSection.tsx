import React from 'react';
import { Download } from 'lucide-react';
import { ABOUT_STATS, PROFILE } from '../data/portfolioData';
import { EyebrowBadge } from './EyebrowBadge';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  onDownloadCv: () => void;
  cvNoticeVisible: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onDownloadCv,
  cvNoticeVisible,
}) => {
  return (
    <section id="about" className="scroll-mt-32 py-20 lg:py-24">
      <Reveal>
        <EyebrowBadge label="About Me" />
        <h2
          className="font-display-syne font-bold text-gradient-display leading-[1.12] tracking-[-0.02em] max-w-2xl mb-10"
          style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}
        >
          Turning complex problems into simple design
        </h2>
      </Reveal>

      {/* Top Row: 3-Column Bento Stat Cards (40+, 2+, 50+ clearly labelled as placeholders) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
        {ABOUT_STATS.map((stat, idx) => (
          <Reveal key={stat.id} delayMs={idx * 70}>
            <div className="bento-card rounded-[24px] p-6 sm:p-7 flex flex-col items-center text-center">
              <span className="font-display-syne text-4xl sm:text-5xl font-bold text-[#F59E71] tabular-nums leading-none mb-2.5">
                {stat.value}
              </span>
              <p className="text-sm font-semibold text-[#F4F4F5]">
                {stat.label}
              </p>
              {stat.placeholderNote && (
                <p className="text-xs text-[#C0EBFF]/60 mt-1">
                  {stat.placeholderNote}
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Bottom Row: 2-Column Split (Bio + Summer Orange Download CV left, Stacked Contact Details right) */}
      <Reveal delayMs={120}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[#C0EBFF]/78 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-2">
              <button
                type="button"
                onClick={onDownloadCv}
                className="btn-accent-gradient inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                <span>Download CV</span>
                <Download className="w-4 h-4" />
              </button>

              {cvNoticeVisible && (
                <p role="status" className="mt-3 text-xs text-[#C0EBFF]/75">
                  My CV is being prepared. Please contact me on WhatsApp and I will send it to you.
                </p>
              )}
            </div>
          </div>

          <dl className="lg:col-span-5 space-y-5 lg:pl-4">
            <div>
              <dt className="text-xs text-[#C0EBFF]/60 mb-1">Name</dt>
              <dd className="text-sm sm:text-base font-semibold text-[#F4F4F5]">
                {PROFILE.name}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-[#C0EBFF]/60 mb-1">Phone</dt>
              <dd>
                <a
                  href={PROFILE.phoneHref}
                  className="text-sm sm:text-base font-semibold text-[#C0EBFF] hover:text-[#F59E71] transition-colors"
                >
                  {PROFILE.phone}
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs text-[#C0EBFF]/60 mb-1">Email</dt>
              <dd>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm sm:text-base font-semibold text-[#C0EBFF] hover:text-[#F59E71] transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs text-[#C0EBFF]/60 mb-1">Location</dt>
              <dd className="text-sm sm:text-base font-semibold text-[#F4F4F5]">
                {PROFILE.location}
              </dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </section>
  );
};
