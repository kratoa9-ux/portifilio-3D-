import React, { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onInquire,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-[32px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] text-[#D7E2EA] p-6 sm:p-8 my-auto"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">
                  {project.number} · {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mt-1"
                >
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="cursor-pointer p-2.5 rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed mb-4">
              {project.summary}
            </p>

            <p className="text-xs sm:text-sm text-[#BBCCD7] mb-6">
              {project.deliverables.join(' · ')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
              <div className="h-44 sm:h-52 rounded-3xl overflow-hidden bg-[#141414]">
                <ResilientImage
                  src={project.col1Images[0]}
                  alt={`${project.name} view 1`}
                  fallbackLabel={`${project.name} — 01`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-44 sm:h-52 rounded-3xl overflow-hidden bg-[#141414]">
                <ResilientImage
                  src={project.col1Images[1]}
                  alt={`${project.name} view 2`}
                  fallbackLabel={`${project.name} — 02`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-44 sm:h-52 rounded-3xl overflow-hidden bg-[#141414]">
                <ResilientImage
                  src={project.col2Image}
                  alt={`${project.name} view 3`}
                  fallbackLabel={`${project.name} — 03`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap"
              >
                <span>{project.liveLabel ?? 'Open Live Site'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => {
                  const name = project.name;
                  onClose();
                  onInquire(`Project like ${name}`);
                }}
                className="contact-pill-btn cursor-pointer rounded-full px-7 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-widest text-white whitespace-nowrap"
              >
                Request Similar Work
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
