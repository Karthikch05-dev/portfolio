import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Lock, X } from 'lucide-react';
import type { ProjectItem } from '../../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#070709] p-6 sm:p-9"
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-[#ff3b1d]" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 z-20 flex h-10 w-10 cursor-pointer items-center justify-center border border-white/15 bg-black text-zinc-300 transition hover:border-[#ff3b1d] hover:text-[#ff3b1d]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative pr-12">
              <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[10px] uppercase tracking-[0.2em]">
                <span className="text-[#ff3b1d]">{project.categories.join(' · ')}</span>
                <span className="text-zinc-600">/</span>
                <span className="text-zinc-400">
                  {project.year} · {project.role}
                </span>
              </div>

              <h3
                id="modal-title"
                className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-base text-zinc-300">{project.tagline}</p>
            </div>

            <div className="my-6 h-[1px] bg-white/10" />

            <div className="space-y-6 text-sm leading-relaxed text-zinc-300">
              <div>
                <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#ff3b1d]">
                  Problem Space
                </h4>
                <p className="mt-2">{project.problem}</p>
              </div>

              <div>
                <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#ff3b1d]">
                  Architecture &amp; Implementation
                </h4>
                <ul className="mt-2.5 space-y-2.5">
                  {project.architecture.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#ff3b1d]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#ff3b1d]">
                  Key Highlights
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff3b1d]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                  Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-white/12 bg-black px-3 py-1 font-mono-tech text-[11px] text-zinc-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-zinc-400">
                {project.visibility === 'private' && <Lock className="h-3.5 w-3.5" />}
                <span>{project.status}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white transition hover:border-[#ff3b1d] hover:text-[#ff3b1d]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Source</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#ff3b1d] px-5 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live Site</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
