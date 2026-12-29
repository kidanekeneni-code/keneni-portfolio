import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ProfileCard } from './components/ProfileCard';
import { GlassNavbar } from './components/GlassNavbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { ProjectLightbox } from './components/ProjectLightbox';
import { IntroOverlay } from './components/IntroOverlay';
import { ProjectItem } from './types/portfolio';

const OBSERVED_SECTION_IDS = [
  'home',
  'portfolio',
  'about',
  'services',
  'resume',
  'contact',
];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvNoticeVisible, setCvNoticeVisible] = useState(false);
  // Page entrance starts as the intro begins to dissolve (see index.css).
  const [revealed, setRevealed] = useState(false);
  const handleReveal = useCallback(() => setRevealed(true), []);
  const clickLockUntilRef = useRef<number>(0);

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Deterministic scroll-spy across all 7 sections (including Services & Testimonials)
  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      if (Date.now() < clickLockUntilRef.current) return;

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom <= 24) {
        setActiveSection('contact');
        return;
      }

      const anchorLine = 175;
      let currentId = OBSERVED_SECTION_IDS[0];

      for (const id of OBSERVED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorLine) {
          currentId = id;
        }
      }

      setActiveSection(currentId);
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleSelectSection = (id: string) => {
    clickLockUntilRef.current = Date.now() + 650;
    setActiveSection(id);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleDownloadCv = () => {
    setCvNoticeVisible(true);
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-clip ${revealed ? 'page-revealed' : 'page-waiting'}`}
    >
      <IntroOverlay onReveal={handleReveal} />
      {/* Fixed Blurry Moving Backdrop — Dark Ocean Blue #002B4C, Ice #C0EBFF, Summer Orange #F59E71 over #050505 */}
      <div
        aria-hidden="true"
        className="enter-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
      >
        <div className="ambient-orb-ocean absolute -top-32 -right-16 w-[560px] h-[560px] sm:w-[820px] sm:h-[820px] rounded-full" />
        <div className="ambient-orb-ice absolute top-[20%] -left-24 w-[420px] h-[420px] sm:w-[640px] sm:h-[640px] rounded-full" />
        <div className="ambient-orb-orange absolute -bottom-32 right-[6%] w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] rounded-full" />
        {/* Lightened dark ocean-black readability veil so orbs drift visibly while keeping text crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/24 via-[#071522]/16 to-[#0A0A0A]/38" />
      </div>

      {/* Centered Split-Screen Container (max-width 1380px, 24px-32px padding) */}
      <div className="page-columns relative z-10 max-w-[1380px] mx-auto px-6 lg:px-8 py-6 lg:py-8 flex flex-col lg:flex-row items-start gap-8 lg:gap-10 xl:gap-12">
        {/* Left Sticky Profile Card (348px-360px on desktop, stacks on mobile) */}
        <ProfileCard />

        {/* Right Scrollable Main Column */}
        <div className="flex-1 min-w-0 w-full">
          <GlassNavbar
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <main>
            {/* 1. Hero Section */}
            <HeroSection />

            {/* 2. Portfolio Bento Grid */}
            <PortfolioSection onOpenProject={setSelectedProject} />

            {/* 3. About Me Section */}
            <AboutSection
              onDownloadCv={handleDownloadCv}
              cvNoticeVisible={cvNoticeVisible}
            />

            {/* 4. Services 2x2 Bento Grid */}
            <ServicesSection />

            {/* 5. Resume & Tools Section */}
            <ResumeSection />

            {/* 6. Minimalist Contact Form & Footer */}
            <ContactSection />
          </main>
        </div>
      </div>

      {/* Portfolio Project Lightbox Modal */}
      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
