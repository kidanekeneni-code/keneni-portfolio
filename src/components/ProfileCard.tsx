import React from 'react';
import { Github, Mail, Globe, Linkedin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { WhatsAppIcon, TelegramIcon } from './SocialIcons';

export const ProfileCard: React.FC = () => {
  return (
    <aside
      aria-label="Keneni Kidane profile card"
      className="w-full lg:w-[348px] xl:w-[360px] shrink-0 lg:sticky lg:top-6 lg:self-start z-20"
    >
      <div className="bento-card rounded-[28px] p-6 sm:p-7 flex flex-col gap-5">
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

        {/* Square Rounded (24px) Profile Portrait Container */}
        <figure
          aria-label="Portrait of Keneni Kidane"
          className="w-full"
        >
          <div className="w-full aspect-square rounded-[24px] relative overflow-hidden border border-[#C0EBFF]/25 bg-[#0A0A0A]">
            <img
              src={PROFILE.profilePhoto}
              alt={`${PROFILE.name} — ${PROFILE.specialization}`}
              className="w-full h-full object-cover object-[50%_18%] block"
              loading="eager"
              decoding="async"
            />
          </div>
          <figcaption className="sr-only">
            Portrait of {PROFILE.name}
          </figcaption>
        </figure>

        {/* Stacked Metadata Pairs */}
        <div className="space-y-3">
          <div>
            <p className="text-xs text-[#C0EBFF]/65 mb-0.5">Specialization:</p>
            <p className="text-sm font-semibold text-[#F4F4F5] leading-snug">
              {PROFILE.specialization}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#C0EBFF]/65 mb-0.5">Based in:</p>
            <p className="text-sm font-semibold text-[#F4F4F5]">
              {PROFILE.location}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#C0EBFF]/65 mb-0.5">Phone:</p>
            <a
              href={PROFILE.phoneHref}
              className="text-sm font-semibold text-[#C0EBFF] hover:text-[#F59E71] transition-colors"
            >
              {PROFILE.phone}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-0.5">
            <div>
              <p className="text-xs text-[#C0EBFF]/65 mb-0.5">WhatsApp:</p>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Keneni Kidane on WhatsApp"
                className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#C0EBFF] hover:text-[#F59E71] transition-colors group"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0 text-[#F59E71] group-hover:text-[#F59E71]" />
                <span className="truncate">{PROFILE.whatsappNumber}</span>
              </a>
            </div>

            <div>
              <p className="text-xs text-[#C0EBFF]/65 mb-0.5">Telegram:</p>
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Keneni Kidane on Telegram"
                className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#C0EBFF] hover:text-[#F59E71] transition-colors group"
              >
                <TelegramIcon className="w-3.5 h-3.5 shrink-0 text-[#F59E71] group-hover:text-[#F59E71]" />
                <span className="truncate">{PROFILE.telegramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Row of Circular Outline Social Buttons */}
        <div className="flex items-center justify-between gap-1 sm:gap-1.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title={`GitHub: ${PROFILE.githubHandle}`}
            className="w-9 h-9 sm:w-[38px] sm:h-[38px] shrink-0 rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Keneni Kidane"
            title={PROFILE.email}
            className="w-9 h-9 sm:w-[38px] sm:h-[38px] shrink-0 rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
          >
            <Mail className="w-4 h-4" />
          </a>

          <a
            href="https://forgeplate-psi.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ForgePlate live project"
            title="ForgePlate — 3D Hardware Design Studio"
            className="w-9 h-9 sm:w-[38px] sm:h-[38px] shrink-0 rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
          >
            <Globe className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn — Keneni Kidane"
            className="w-9 h-9 sm:w-[38px] sm:h-[38px] shrink-0 rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.phoneHref}
            aria-label="Call Keneni Kidane"
            title={PROFILE.phone}
            className="w-9 h-9 sm:w-[38px] sm:h-[38px] shrink-0 rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
          >
            <Phone className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title={`WhatsApp: ${PROFILE.whatsappNumber}`}
            className="w-9 h-9 sm:w-[38px] sm:h-[38px] shrink-0 rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
          >
            <WhatsAppIcon className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            title={`Telegram: ${PROFILE.telegramHandle}`}
            className="w-9 h-9 sm:w-[38px] sm:h-[38px] shrink-0 rounded-full border border-[#C0EBFF]/18 bg-[#0A0A0A]/60 hover:border-[#F59E71] hover:text-[#F59E71] hover:-translate-y-0.5 flex items-center justify-center text-[#C0EBFF] transition-all duration-250"
          >
            <TelegramIcon className="w-4 h-4" />
          </a>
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
