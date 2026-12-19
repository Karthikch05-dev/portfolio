import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Lock } from 'lucide-react';
import { PROJECTS } from '../../data/profile';
import type { ProjectCategory, ProjectItem } from '../../types';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: ('All' | ProjectCategory)[] = [
  'All',
  'AI & ML',
  'Research',
  'Full-Stack',
  'Systems',
  'Hackathon',
];

// Subtle, strictly monochrome architectural micro-visuals — zero neon/AI slop
function ProjectMicroVisual({ id }: { id: string }) {
  switch (id) {
    case 'convetr-fish-growth':
      return (
        <div className="mb-4 flex items-end gap-1.5 h-8" aria-hidden="true">
          <div className="h-full w-3 rounded-[2px] bg-zinc-700/60" title="Linear Reg RMSE 27.94" />
          <div className="h-[14%] w-3 rounded-[2px] bg-zinc-200 transition-all duration-500 group-hover:h-[18%]" title="ConvETR RMSE 2.97" />
          <span className="ml-2 self-center font-mono-tech text-[10px] text-zinc-500">
            RMSE 27.94 → 2.97
          </span>
        </div>
      );
    case 'soltejo':
      return (
        <div className="mb-4 flex items-center gap-2.5 h-8" aria-hidden="true">
          <div className="relative flex h-5 w-5 items-center justify-center">
            <span className="absolute h-5 w-5 animate-ping rounded-full border border-zinc-500/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-200" />
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className={`h-3 w-1 rounded-[1px] ${i < 8 ? 'bg-zinc-300' : 'bg-zinc-700'}`}
              />
            ))}
          </div>
          <span className="font-mono-tech text-[10px] text-zinc-500">GPS lock</span>
        </div>
      );
    case 'pair-agentathon':
      return (
        <div className="mb-4 flex items-center gap-1 h-8" aria-hidden="true">
          {['I', 'R', 'P', 'E', 'V', 'X'].map((ch, idx) => (
            <div key={ch} className="flex items-center">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded border font-mono-tech text-[9px] transition ${
                  idx === 1
                    ? 'border-zinc-300 text-zinc-100'
                    : 'border-white/10 text-zinc-500 group-hover:border-white/25 group-hover:text-zinc-300'
                }`}
              >
                {ch}
              </span>
              {idx < 5 && <span className="h-[1px] w-1.5 bg-zinc-700" />}
            </div>
          ))}
          <span className="ml-2 font-mono-tech text-[10px] text-zinc-500">6-agent</span>
        </div>
      );
    case 'prisma-ppg':
      return (
        <div className="mb-4 flex items-center gap-3 h-8" aria-hidden="true">
          <svg viewBox="0 0 120 28" className="h-6 w-28 text-zinc-400 group-hover:text-zinc-200 transition-colors">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinejoin="round"
              points="0,15 24,15 32,15 38,8 44,23 50,3 56,20 62,15 88,15 94,10 100,21 106,6 112,15 120,15"
            />
          </svg>
          <span className="font-mono-tech text-[10px] text-zinc-500">PPG waveform</span>
        </div>
      );
    case 'entityforge-ber':
      return (
        <div className="mb-4 flex items-center gap-1.5 h-8" aria-hidden="true">
          <span className="h-1 w-14 overflow-hidden rounded-full bg-zinc-800">
            <span className="block h-full w-[92%] bg-zinc-300" />
          </span>
          <span className="font-mono-tech text-[10px] text-zinc-500">1-to-N · F0.5</span>
        </div>
      );
    default:
      return null;
  }
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <section
      id="projects"
      className="relative w-full border-t border-white/[0.07] bg-[#0a0a0b]/92 px-6 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-sm font-medium text-zinc-400">Projects</h2>
            <p className="mt-1 text-xs text-zinc-500">
              Selected engineering, full-stack, and machine learning work.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`pb-1 text-xs transition ${
                    active
                      ? 'border-b border-zinc-100 font-medium text-zinc-100'
                      : 'text-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="minimal-card group flex cursor-pointer flex-col justify-between rounded-xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                  <span className="font-mono-tech">{project.year}</span>
                  <div className="flex items-center gap-2">
                    <span>{project.categories[0]}</span>
                    {project.visibility === 'private' && (
                      <Lock className="h-3 w-3 text-zinc-600" aria-label="Private repository" />
                    )}
                  </div>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-zinc-100 transition group-hover:text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{project.tagline}</p>

                <div className="mt-4">
                  <ProjectMicroVisual id={project.id} />
                </div>

                <p className="text-sm leading-relaxed text-zinc-400">
                  {project.summary}
                </p>

                {project.metrics && (
                  <div className="mt-4 flex flex-wrap gap-5 border-t border-white/[0.06] pt-4">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-mono-tech text-xs font-medium text-zinc-200">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-zinc-500">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(project);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition hover:text-white"
                >
                  <span>Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>

                <div
                  className="flex items-center gap-4 text-xs text-zinc-500"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition hover:text-zinc-200"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition hover:text-zinc-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
