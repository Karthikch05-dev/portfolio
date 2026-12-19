import { useEffect } from 'react';
import { ExternalLink, Github, Lock, X } from 'lucide-react';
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

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      data-lenis-prevent
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111113] p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition hover:border-white/25 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span className="font-mono-tech">{project.year}</span>
            <span>·</span>
            <span>{project.role}</span>
            <span>·</span>
            <span>{project.categories.join(', ')}</span>
          </div>

          <h3 id="modal-title" className="mt-2 text-2xl font-semibold text-zinc-100">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-zinc-400">{project.tagline}</p>
        </div>

        <div className="my-6 h-[1px] bg-white/[0.08]" />

        <div className="space-y-5 text-sm leading-relaxed text-zinc-300">
          <div>
            <h4 className="text-xs font-medium text-zinc-500">Problem</h4>
            <p className="mt-1.5 text-zinc-300">{project.problem}</p>
          </div>

          <div>
            <h4 className="text-xs font-medium text-zinc-500">Architecture</h4>
            <ul className="mt-2 space-y-2">
              {project.architecture.map((line, i) => (
                <li key={i} className="flex items-start gap-2.5 text-zinc-300">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium text-zinc-500">Highlights</h4>
            <ul className="mt-2 space-y-1.5">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-zinc-300">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium text-zinc-500">Stack</h4>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
          <div className="flex items-center gap-1.5 text-xs text-zinc-500">
            {project.visibility === 'private' && <Lock className="h-3.5 w-3.5" />}
            <span>{project.status}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:text-white"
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
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 transition hover:bg-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Visit live</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
