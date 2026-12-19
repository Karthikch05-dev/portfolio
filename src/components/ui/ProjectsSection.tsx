import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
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

function TiltProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.25) }}
      className={project.featured && index < 2 ? 'lg:col-span-6' : 'lg:col-span-4'}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onSelect}
        className="glass-panel perspective-card group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-6 transition-transform duration-200 ease-out hover:border-white/25 sm:p-7"
        style={{
          transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Specular cursor-following sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, ${project.accent}22, transparent 58%)`,
          }}
        />

        {/* Top hairline accent */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity group-hover:opacity-100"
          style={{
            background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
          }}
        />

        <div className="relative">
          {/* Header metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider"
                style={{
                  color: project.accent,
                  backgroundColor: `${project.accent}18`,
                  border: `1px solid ${project.accent}40`,
                }}
              >
                {project.categories[0]}
              </span>
              <span className="font-mono-tech text-[11px] text-slate-400">
                {project.year}
              </span>
            </div>

            {project.visibility === 'private' ? (
              <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
                <Lock className="h-3 w-3" />
                Private
              </span>
            ) : (
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-emerald-300/85">
                Open Source
              </span>
            )}
          </div>

          <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white transition group-hover:text-sky-100 sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-slate-300/90">
            {project.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {project.summary}
          </p>

          {/* Optional quick metrics */}
          {project.metrics && (
            <div className="mt-5 grid grid-cols-3 gap-2">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-2 text-center"
                >
                  <div className="font-display text-sm font-bold text-white">{m.value}</div>
                  <div className="font-mono-tech text-[9px] uppercase tracking-wider text-slate-500">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer tech + links */}
        <div className="relative mt-6 pt-5 border-t border-white/[0.06]">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[10px] text-slate-300"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 5 && (
              <span className="rounded-full px-2 py-0.5 font-mono-tech text-[10px] text-slate-500">
                +{project.tech.length - 5}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 transition group-hover:translate-x-0.5 focus:outline-none focus-visible:underline"
            >
              Case study
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <div
              className="flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-sky-400/45 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-sky-400/45 hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  );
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
      className="relative w-full px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-sky-400">
              04 / Selected Work
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Ten builds across{' '}
              <span className="text-gradient">AI, research & systems.</span>
            </h2>
          </div>

          {/* Interactive filter pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition ${
                    active ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-sky-400 to-indigo-300"
                    />
                  )}
                  {!active && (
                    <span className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.04]" />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {visibleProjects.map((project, index) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={() => onSelectProject(project)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
