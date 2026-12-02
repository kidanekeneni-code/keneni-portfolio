import React, { useEffect, useState } from 'react';
import { ProfileCard } from './components/ProfileCard';
import { GlassNavbar } from './components/GlassNavbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ResumeSection } from './components/ResumeSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { ProjectLightbox } from './components/ProjectLightbox';
import { ProjectItem } from './types/portfolio';

const OBSERVED_SECTION_IDS = ['home', 'portfolio', 'about', 'resume', 'contact'];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvNoticeVisible, setCvNoticeVisible] = useState(false);

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Automatically track active section via IntersectionObserver for glassmorphic navbar pill
  useEffect(() => {
    const elements = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleDownloadCv = () => {
    setCvNoticeVisible(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Fixed Blurry Moving Backdrop — Dark Ocean Blue #002B4C, Ice #C0EBFF, Summer Orange #F59E71 over #050505 */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
      >
        <div className="ambient-orb-ocean absolute -top-40 -right-24 w-[620px] h-[620px] sm:w-[820px] sm:h-[820px] rounded-full" />
        <div className="ambient-orb-ice absolute top-[22%] -left-40 w-[480px] h-[480px] sm:w-[660px] sm:h-[660px] rounded-full" />
        <div className="ambient-orb-orange absolute -bottom-44 right-[12%] w-[440px] h-[440px] sm:w-[600px] sm:h-[600px] rounded-full" />
        {/* Dark ocean-black readability veil so all typography remains crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/45 via-[#071522]/30 to-[#0A0A0A]/65" />
      </div>

      {/* Centered Split-Screen Container (max-width 1380px, 24px-32px padding) */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-8 py-6 lg:py-8 flex flex-col lg:flex-row items-start gap-8 lg:gap-10 xl:gap-12">
        {/* Left Sticky Profile Card (348px-360px on desktop, stacks on mobile) */}
        <ProfileCard />

        {/* Right Scrollable Main Column */}
        <div className="flex-1 min-w-0 w-full">
          <GlassNavbar
            activeSection={activeSection}
            onSelectSection={setActiveSection}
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

            {/* 6. Testimonials Carousel */}
            <TestimonialsSection onOpenProject={setSelectedProject} />

            {/* 7. Minimalist Contact Form & Footer */}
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
