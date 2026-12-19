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
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] p-6 sm:p-9"
          >
            {/* Accent top glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
              style={{ background: project.accent }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-slate-200 transition hover:bg-white/[0.16] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative pr-12">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider"
                    style={{
                      color: project.accent,
                      backgroundColor: `${project.accent}1d`,
                      border: `1px solid ${project.accent}45`,
                    }}
                  >
                    {cat}
                  </span>
                ))}
                <span className="font-mono-tech text-xs text-slate-400">
                  {project.year} · {project.role}
                </span>
              </div>

              <h3
                id="modal-title"
                className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-base text-slate-300">{project.tagline}</p>
            </div>

            <div className="hairline my-6" />

            <div className="space-y-6 text-sm leading-relaxed text-slate-300">
              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  Problem Space
                </h4>
                <p className="mt-2">{project.problem}</p>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  Architecture & Implementation
                </h4>
                <ul className="mt-2.5 space-y-2.5">
                  {project.architecture.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: project.accent }}
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  Key Highlights
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: project.accent }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-tech text-[11px] text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-slate-400">
                {project.visibility === 'private' && <Lock className="h-3.5 w-3.5" />}
                <span>{project.status}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-medium text-white transition hover:border-sky-400/50 hover:bg-white/[0.1]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>View Source</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:shadow-[0_12px_32px_-8px_rgba(56,189,248,0.75)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Live Site</span>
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
