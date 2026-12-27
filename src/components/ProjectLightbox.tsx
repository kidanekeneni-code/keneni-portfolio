import React, { useEffect } from 'react';
import { X, ExternalLink, Code2, Clock, Download } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';
import { ProjectArtwork } from './PortfolioSection';
import { WhatsAppIcon } from './SocialIcons';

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

  const isLive = Boolean(project.liveUrl) || (project.status === 'Live' && Boolean(project.downloadUrl)); const apkVersion = (() => { const m = project.downloadUrl?.match(/v(\d+\.\d+\.\d+)/); if (m) return `v${m[1]}`; const d = project.downloadUrl?.match(/(\d)(\d)(\d)\.apk$/); return d ? `v${d[1]}.${d[2]}.${d[3]}` : null; })();
  const hasDownload = Boolean(project.downloadUrl);
  const interestedMessage = `Hello Keneni, I am interested in your project ${project.title}`;
  const whatsappInterestedUrl = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(interestedMessage)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#071624] border border-[#C0EBFF]/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Artwork Preview */}
        <div className="relative h-44 sm:h-64 w-full overflow-hidden shrink-0">
          <ProjectArtwork
            imageSrc={project.imageSrc}
            imageAlt={project.imageAlt}
            eager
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
        <div className="p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {project.pills.map((pill) => (
              <span
                key={pill}
                className="px-3 py-1 rounded-full text-xs font-medium border border-[#C0EBFF]/20 bg-[#002B4C]/65 text-[#C0EBFF]"
              >
                {pill}
              </span>
            ))}
            {isLive ? (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F59E71] text-[#050505]">
                {project.status}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-[#F59E71]/45 bg-[#F59E71]/12 text-[#F59E71]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{hasDownload ? 'APK Available' + (apkVersion ? ' ' + apkVersion : '') + ' · In Development' : 'In Development · Not live yet'}</span>
              </span>
            )}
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

          <p className="text-sm sm:text-base text-[#F4F4F5]/90 leading-relaxed mb-5">
            {project.longDescription}
          </p>

          {(!isLive || hasDownload) && (
            <div className="mb-5 rounded-2xl border border-[#F59E71]/30 bg-[#002B4C]/45 px-4 py-3.5">
              <p className="text-sm text-[#C0EBFF]/90 leading-relaxed">
                {hasDownload ? (
                  <>
                    Thank you for your interest in{' '}
                    <span className="font-semibold text-[#F4F4F5]">{project.title}</span>. {'Download APK available now' + (apkVersion ? ' (' + apkVersion + ')' : '') + (isLive ? ' — the latest Android APK is ready from the button below.' : ' — you can download and try the Android app now; it is still being improved.')} Please contact me if you would like to know more.
                  </>
                ) : (
                  <>
                    Thank you for your interest in{' '}
                    <span className="font-semibold text-[#F4F4F5]">{project.title}</span>. This
                    project is not live yet — I am working on it now.
                    Please check back, or contact me if you would like to know more.
                  </>
                )}
              </p>
            </div>
          )}

          <div className="mb-6">
            <p className="text-xs text-[#C0EBFF]/60 mb-2">Tech Stack</p>
            <p className="text-sm font-medium text-[#F4F4F5]">
              {project.techStack.join(' · ')}
            </p>
          </div>

          <div className="pt-5 border-t border-[#242426]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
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
                ) : (
                  <>
                    {project.downloadUrl && (
                      <a
                        href={project.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-accent-gradient inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold whitespace-nowrap"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download APK{apkVersion ? ` ${apkVersion}` : ''}</span>
                      </a>
                    )}

                    <a
                      href={whatsappInterestedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        hasDownload
                          ? 'inline-flex items-center gap-2 rounded-full border border-[#F59E71]/45 bg-[#F59E71]/12 px-5 py-3 text-sm font-semibold text-[#F59E71] hover:bg-[#F59E71]/20 transition-colors whitespace-nowrap'
                          : 'btn-accent-gradient inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold whitespace-nowrap'
                      }
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>I&apos;m interested</span>
                    </a>
                  </>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#C0EBFF]/25 bg-[#002B4C]/55 px-5 py-3 text-sm font-semibold text-[#C0EBFF] hover:border-[#F59E71] hover:text-[#F59E71] transition-colors whitespace-nowrap"
                  >
                    <span>View on GitHub</span>
                    <Code2 className="h-4 w-4" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-[#C0EBFF]/20 hover:border-[#F59E71] text-sm font-medium text-[#C0EBFF] hover:text-[#F4F4F5] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

            {project.downloadUrl && (
              <p className="mt-3 text-xs text-[#C0EBFF]/70">
                Android app — your phone may ask you to allow installing from your browser.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
