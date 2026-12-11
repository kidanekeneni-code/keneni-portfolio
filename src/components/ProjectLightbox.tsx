import React, { useEffect } from 'react';
import { X, ExternalLink, Code2 } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { ProjectArtwork } from './PortfolioSection';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-[28px] bg-[#071624] border border-[#C0EBFF]/20 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Artwork Preview */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden">
          <ProjectArtwork
            imageSrc={project.imageSrc}
            imageAlt={project.imageAlt}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#050505]/75 hover:bg-[#002B4C] text-[#C0EBFF] hover:text-[#F59E71] border border-[#C0EBFF]/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Project Details Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {project.pills.map((pill) => (
              <span
                key={pill}
                className="px-3 py-1 rounded-full text-xs font-medium border border-[#C0EBFF]/20 bg-[#002B4C]/65 text-[#C0EBFF]"
              >
                {pill}
              </span>
            ))}
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                project.status === 'Live'
                  ? 'bg-[#F59E71] text-[#050505]'
                  : 'border border-[#C0EBFF]/20 text-[#C0EBFF]/80'
              }`}
            >
              {project.status}
            </span>
          </div>

          <h3
            id="lightbox-project-title"
            className="font-display-syne text-2xl sm:text-3xl font-bold text-gradient-display mb-1.5"
          >
            {project.title}
          </h3>
          <p className="text-sm font-medium text-[#C0EBFF]/75 mb-4">
            {project.subtitle}
          </p>

          <p className="text-sm sm:text-base text-[#F4F4F5]/90 leading-relaxed mb-6">
            {project.longDescription}
          </p>

          <div className="mb-6">
            <p className="text-xs text-[#C0EBFF]/60 mb-2">Tech Stack</p>
            <p className="text-sm font-medium text-[#F4F4F5]">
              {project.techStack.join(' · ')}
            </p>
          </div>

          <div className="pt-5 border-t border-[#242426] flex flex-wrap items-center justify-between gap-4">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent-gradient inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap"
              >
                <span>Open Live Project</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : project.plannedUrlNote ? (
              <p className="text-xs sm:text-sm text-[#C0EBFF]/75 max-w-md break-words">
                {project.plannedUrlNote}
              </p>
            ) : (
              <span className="text-sm text-[#C0EBFF]/75">
                Status: {project.status} {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20">
              View on GitHub <Code2 className="h-4 w-4" />
            </a>
          )}
              </span>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#C0EBFF]/20 hover:border-[#F59E71] text-sm font-medium text-[#C0EBFF] hover:text-[#F4F4F5] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
