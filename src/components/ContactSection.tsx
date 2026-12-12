import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EyebrowBadge } from './EyebrowBadge';
import { Reveal } from './Reveal';
import { WhatsAppIcon, TelegramIcon } from './SocialIcons';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 5) {
      setError('Please write a few words about your project.');
      return;
    }

    setError(null);
    setSubmittedName(trimmedName);
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <section id="contact" className="scroll-mt-32 pt-20 lg:pt-24 pb-12">
      <Reveal>
        <EyebrowBadge label="Contact" />
        <h2
          className="font-display-syne font-bold text-gradient-display leading-[1.12] tracking-[-0.02em] max-w-2xl mb-10"
          style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}
        >
          Let&apos;s make something awesome together!
        </h2>
      </Reveal>

      <Reveal delayMs={80}>
        {submittedName ? (
          <div
            role="status"
            aria-live="polite"
            className="bento-card rounded-[28px] p-8 sm:p-10 text-center flex flex-col items-center mb-16"
          >
            <CheckCircle2 className="w-11 h-11 text-[#F59E71] mb-4" />
            <h3 className="font-display-syne text-2xl font-bold text-[#F4F4F5] mb-2">
              Message Sent
            </h3>
            <p className="text-sm sm:text-base text-[#C0EBFF]/78 max-w-md mb-6 leading-relaxed">
              Thank you, {submittedName}. Your inquiry has been recorded in this local preview
              form. You can also reach Keneni at{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[#F59E71] underline underline-offset-4 hover:text-[#C0EBFF] transition-colors"
              >
                {PROFILE.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSubmittedName(null)}
              className="btn-accent-gradient px-6 py-3 rounded-full text-sm font-semibold cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-8 mb-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name*"
                  className="minimal-input"
                />
              </div>

              <div>
                <label htmlFor="contact-company" className="sr-only">
                  Company Name
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company Name"
                  className="minimal-input"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address*"
                  className="minimal-input"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="sr-only">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="minimal-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                A Few Words
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="A Few Words*"
                className="minimal-input resize-y"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-[#F59E71]">
                {error}
              </p>
            )}

            <div>
              <button
                type="submit"
                className="btn-accent-gradient inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </Reveal>

      {/* Clean Footer separated by subtle top border with contact strip */}
      <footer className="pt-10 border-t border-[#C0EBFF]/15">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pb-8">
          <div>
            <p className="text-xs font-medium text-[#C0EBFF]/60 mb-1.5">
              Location
            </p>
            <p className="text-sm font-semibold text-[#F4F4F5]">
              {PROFILE.location}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#C0EBFF]/60 mb-1.5">
              Phone
            </p>
            <a
              href={PROFILE.phoneHref}
              className="text-sm font-semibold text-[#C0EBFF] hover:text-[#F59E71] transition-colors"
            >
              {PROFILE.phone}
            </a>
          </div>

          <div>
            <p className="text-xs font-medium text-[#C0EBFF]/60 mb-1.5">
              Email
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-sm font-semibold text-[#C0EBFF] hover:text-[#F59E71] transition-colors break-all"
            >
              {PROFILE.email}
            </a>
          </div>

          <div>
            <p className="text-xs font-medium text-[#C0EBFF]/60 mb-1.5">
              WhatsApp
            </p>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C0EBFF] hover:text-[#F59E71] transition-colors group"
            >
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-full border border-[#C0EBFF]/20 bg-[#002B4C]/65 group-hover:border-[#F59E71] group-hover:text-[#F59E71] flex items-center justify-center text-[#F59E71] transition-colors shrink-0"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
              </span>
              <span>{PROFILE.whatsappNumber}</span>
            </a>
          </div>

          <div>
            <p className="text-xs font-medium text-[#C0EBFF]/60 mb-1.5">
              Telegram
            </p>
            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C0EBFF] hover:text-[#F59E71] transition-colors group"
            >
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-full border border-[#C0EBFF]/20 bg-[#002B4C]/65 group-hover:border-[#F59E71] group-hover:text-[#F59E71] flex items-center justify-center text-[#F59E71] transition-colors shrink-0"
              >
                <TelegramIcon className="w-3.5 h-3.5" />
              </span>
              <span>{PROFILE.telegramHandle}</span>
            </a>
          </div>
        </div>

        {/* Social & Placeholder Metadata Strip */}
        <div className="pt-6 border-t border-[#242426] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#C0EBFF]/65">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F59E71] transition-colors"
            >
              GitHub: {PROFILE.githubHandle}
            </a>
            <span aria-hidden="true" className="text-[#56565F]">·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F59E71] transition-colors"
            >
              LinkedIn: Keneni Kidane
            </a>
          </div>

          <p className="text-[#C0EBFF]/55">&copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
};
