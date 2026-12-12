import React from 'react';
import { SERVICES } from '../data/portfolioData';
import { ServiceBentoItem } from '../types/portfolio';
import { EyebrowBadge } from './EyebrowBadge';
import { Reveal } from './Reveal';

const ServiceArtwork: React.FC<{ variant: ServiceBentoItem['artworkVariant'] }> = ({ variant }) => {
  switch (variant) {
    case 'webapp':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36 block" fill="none" aria-hidden="true">
          <rect
            x="24"
            y="18"
            width="312"
            height="132"
            rx="16"
            className="fill-[#071B2E] stroke-[#C0EBFF]/22"
            strokeWidth="1.2"
          />
          <circle cx="44" cy="36" r="4" className="fill-[#F59E71]" />
          <circle cx="58" cy="36" r="4" className="fill-[#C0EBFF]" />
          <circle cx="72" cy="36" r="4" className="fill-[#6A6A73]" />
          <line
            x1="24"
            y1="52"
            x2="336"
            y2="52"
            className="stroke-[#C0EBFF]/16"
          />
          <rect x="42" y="68" width="124" height="66" rx="10" className="fill-[#C0EBFF]/14" />
          <rect x="180" y="68" width="138" height="28" rx="8" className="fill-[#C0EBFF]/10" />
          <rect x="180" y="106" width="96" height="28" rx="8" className="fill-[#F59E71]/22" />
        </svg>
      );

    case 'frontend':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36 block" fill="none" aria-hidden="true">
          <rect
            x="24"
            y="22"
            width="192"
            height="128"
            rx="16"
            className="fill-[#071B2E] stroke-[#C0EBFF]/22"
            strokeWidth="1.2"
          />
          <rect x="42" y="44" width="64" height="8" rx="4" className="fill-[#C0EBFF]" />
          <rect x="42" y="64" width="138" height="7" rx="3.5" className="fill-[#C0EBFF]/25" />
          <rect x="58" y="82" width="108" height="7" rx="3.5" className="fill-[#F59E71]/80" />
          <rect x="58" y="100" width="126" height="7" rx="3.5" className="fill-[#C0EBFF]/20" />
          <rect x="42" y="118" width="84" height="7" rx="3.5" className="fill-[#C0EBFF]/65" />
          <rect
            x="232"
            y="38"
            width="104"
            height="112"
            rx="16"
            className="fill-[#002B4C]/65 stroke-[#C0EBFF]/28"
            strokeWidth="1.2"
          />
          <circle cx="284" cy="86" r="22" className="stroke-[#C0EBFF]" strokeWidth="2" />
          <circle cx="284" cy="86" r="8" className="fill-[#F59E71]" />
        </svg>
      );

    case 'uiux':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36 block" fill="none" aria-hidden="true">
          <rect
            x="28"
            y="24"
            width="142"
            height="126"
            rx="16"
            className="fill-[#071B2E] stroke-[#C0EBFF]/22"
            strokeWidth="1.2"
          />
          <circle cx="66" cy="64" r="18" className="fill-[#C0EBFF]/32" />
          <circle cx="94" cy="64" r="18" className="fill-[#F59E71]/42" />
          <rect x="46" y="100" width="106" height="10" rx="5" className="fill-[#C0EBFF]/24" />
          <rect x="46" y="120" width="76" height="8" rx="4" className="fill-[#C0EBFF]/14" />
          <rect
            x="186"
            y="14"
            width="146"
            height="136"
            rx="16"
            className="fill-[#071B2E] stroke-[#C0EBFF]/22"
            strokeWidth="1.2"
          />
          <rect x="204" y="34" width="110" height="44" rx="10" className="fill-[#C0EBFF]/18" />
          <rect x="204" y="90" width="50" height="44" rx="10" className="fill-[#F59E71]/24" />
          <rect x="264" y="90" width="50" height="44" rx="10" className="fill-[#C0EBFF]/12" />
        </svg>
      );

    case 'creative3d':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36 block" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="svc3dGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C0EBFF" />
              <stop offset="100%" stopColor="#F59E71" />
            </linearGradient>
          </defs>
          <path
            d="M180 18L268 62L180 106L92 62L180 18Z"
            fill="url(#svc3dGrad)"
            fillOpacity="0.22"
            className="stroke-[#C0EBFF]"
            strokeWidth="1.6"
          />
          <path
            d="M92 62V112L180 150V106"
            className="fill-[#C0EBFF]/12 stroke-[#C0EBFF]/55"
            strokeWidth="1.4"
          />
          <path
            d="M268 62V112L180 150V106"
            className="fill-[#F59E71]/16 stroke-[#F59E71]/60"
            strokeWidth="1.4"
          />
          <circle cx="180" cy="62" r="14" className="fill-[#F59E71]/90" />
          <circle cx="72" cy="96" r="12" className="stroke-[#F59E71]/55" strokeWidth="1.4" />
          <circle cx="292" cy="48" r="10" className="stroke-[#C0EBFF]/55" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="scroll-mt-32 py-20 lg:py-24">
      <Reveal>
        <EyebrowBadge label="Services" />
        <h2
          className="font-display-syne font-bold text-gradient-display leading-[1.12] tracking-[-0.02em] max-w-2xl mb-10"
          style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}
        >
          Services &amp; creative disciplines
        </h2>
      </Reveal>

      {/* 2x2 Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((service, idx) => (
          <Reveal key={service.id} delayMs={idx * 80}>
            <article className="bento-card bento-card-lift group rounded-[28px] overflow-hidden flex flex-col justify-between h-full">
              <div className="p-6 sm:p-8 pb-4">
                <h3 className="font-display-syne text-2xl font-bold text-[#F4F4F5] mb-4">
                  {service.title}
                </h3>

                {/* 2-Pill Tag Row */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {service.pills.map((pill) => (
                    <span
                      key={pill}
                      className="px-3 py-1 rounded-full text-xs font-medium border border-[#C0EBFF]/18 bg-[#002B4C]/45 text-[#C0EBFF]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-[#C0EBFF]/75 leading-relaxed">
                  {service.description}
                </p>

                {service.placeholderNote && (
                  <p className="text-[11px] text-[#C0EBFF]/55 mt-3">
                    {service.placeholderNote}
                  </p>
                )}
              </div>

              {/* Vector / UI Mockup Artwork anchored cleanly at bottom edge */}
              <div className="pt-2 px-2 overflow-hidden">
                <div className="portfolio-zoom">
                  <ServiceArtwork variant={service.artworkVariant} />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
