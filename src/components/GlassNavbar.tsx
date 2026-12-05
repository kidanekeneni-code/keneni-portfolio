import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Sun, Moon, Menu, X, MessageCircle } from 'lucide-react';
import { AnimatedLogo } from './AnimatedLogo';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'about', label: 'About Me' },
  { id: 'services', label: 'Services' },
  { id: 'resume', label: 'Resume' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

interface GlassNavbarProps {
  activeSection: string;
  onSelectSection: (id: string) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const GlassNavbar: React.FC<GlassNavbarProps> = ({
  activeSection,
  onSelectSection,
  theme,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const measurePill = useCallback(() => {
    const activeEl = linkRefs.current[activeSection];
    if (!activeEl || activeEl.offsetWidth === 0) return;

    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeSection]);

  useLayoutEffect(() => {
    measurePill();
  }, [measurePill]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const resizeObserver = new ResizeObserver(() => {
      measurePill();
    });
    resizeObserver.observe(navEl);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measurePill());
    }

    window.addEventListener('resize', measurePill);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', measurePill);
    };
  }, [measurePill]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onSelectSection(id);
  };

  return (
    <header className="sticky top-0 z-40 pt-4 sm:pt-5 pb-3 mb-6 lg:mb-8 -mx-2 px-2 sticky-nav-shell">
      <div className="glass-nav rounded-full px-2.5 sm:px-3.5 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {/* Animated Logo linking to Home */}
          <a
            href="#home"
            onClick={() => handleLinkClick('home')}
            aria-label="Keneni Kidane — Home"
            title="Keneni Kidane — Home"
            className="group shrink-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-[#F59E71]"
          >
            <AnimatedLogo className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl transition-colors group-hover:border-[#F59E71]" />
          </a>

          {/* Desktop Pill Nav Links with Real Sliding Pill */}
          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="relative hidden md:flex lg:hidden xl:flex items-center gap-0.5"
          >
            <span
              aria-hidden="true"
              data-testid="nav-sliding-pill"
              className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full border border-[#C0EBFF]/35 bg-[#002B4C]/90 shadow-[0_0_20px_-6px_rgba(192,235,255,0.35)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(${pillStyle.left}px)`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.ready ? 1 : 0,
              }}
            />

            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative z-10 px-2.5 xl:px-3 2xl:px-3.5 py-2 rounded-full text-xs xl:text-[13px] font-medium transition-colors duration-250 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#C0EBFF]'
                      : 'text-[#C0EBFF]/72 hover:text-[#F4F4F5]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Compact / Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden lg:inline-flex xl:hidden inline-flex items-center gap-1.5 px-3 h-10 rounded-full border border-[#C0EBFF]/20 bg-[#002B4C]/55 text-sm font-medium text-[#F4F4F5] cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-4 h-4 text-[#F59E71]" /> : <Menu className="w-4 h-4 text-[#C0EBFF]" />}
            <span>Menu</span>
          </button>
        </div>

        {/* Right Controls: Circular Theme Toggle + Pill Summer Orange "Let's Talk" */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to deep ocean mode' : 'Switch to abyssal dark mode'}
            title={theme === 'dark' ? 'Switch to deep ocean mode' : 'Switch to abyssal dark mode'}
            className="w-10 h-10 rounded-full border border-[#C0EBFF]/20 bg-[#002B4C]/55 hover:border-[#F59E71] hover:text-[#F59E71] flex items-center justify-center text-[#C0EBFF] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="btn-accent-gradient inline-flex items-center justify-center gap-2 px-4 xl:px-5 py-2.5 rounded-full text-xs xl:text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <span>Let&apos;s Talk</span>
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Mobile / Compact Dropdown Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden lg:flex xl:hidden mt-2.5 glass-nav rounded-[24px] p-3 flex flex-col gap-1 shadow-2xl"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#002B4C]/90 text-[#C0EBFF] border border-[#C0EBFF]/30'
                    : 'text-[#C0EBFF]/75 hover:text-[#F4F4F5]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
