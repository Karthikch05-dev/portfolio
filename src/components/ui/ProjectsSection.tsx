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
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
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
                  <ArrowUpRight className="h-3.5 w-3.5" />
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
