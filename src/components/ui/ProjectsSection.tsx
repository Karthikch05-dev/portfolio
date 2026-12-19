import { useState } from 'react';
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

function ProjectMockup({ project }: { project: ProjectItem }) {
  // Bespoke pure-dark UI device/dashboard mockups per project
  switch (project.id) {
    case 'convetr-fish-growth':
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-6">
          <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            <span>ConvETR // Deep-Ensemble</span>
            <span className="text-[#ff3b1d]">ISSN 3068-272X</span>
          </div>
          <div className="my-5 grid grid-cols-3 gap-3">
            <div className="border border-white/10 bg-black/70 p-3">
              <div className="font-mono-tech text-[9px] text-zinc-500">LENGTH R²</div>
              <div className="mt-1 font-display text-2xl font-bold text-white">0.9975</div>
              <div className="mt-2 h-1 w-full bg-white/10">
                <div className="h-full w-[99%] bg-[#ff3b1d]" />
              </div>
            </div>
            <div className="border border-white/10 bg-black/70 p-3">
              <div className="font-mono-tech text-[9px] text-zinc-500">WEIGHT R²</div>
              <div className="mt-1 font-display text-2xl font-bold text-white">0.9957</div>
              <div className="mt-2 h-1 w-full bg-white/10">
                <div className="h-full w-[98%] bg-white" />
              </div>
            </div>
            <div className="border border-[#ff3b1d]/40 bg-[#ff3b1d]/10 p-3">
              <div className="font-mono-tech text-[9px] text-[#ff7a5c]">RMSE DROP</div>
              <div className="mt-1 font-display text-2xl font-bold text-white">-89%</div>
              <div className="mt-2 font-mono-tech text-[9px] text-zinc-300">27.9 → 2.97</div>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-400">
            <span className="border border-white/15 px-2 py-1">1D-CNN</span>
            <span className="text-[#ff3b1d]">+</span>
            <span className="border border-white/15 px-2 py-1">Extra Trees</span>
            <span className="text-[#ff3b1d]">→</span>
            <span className="border border-white/15 px-2 py-1">Redis RBAC</span>
          </div>
        </div>
      );

    case 'soltejo':
      return (
        <div className="relative flex h-full w-full items-center justify-center p-6">
          <div className="w-full max-w-[260px] rounded-[2rem] border border-white/20 bg-black p-4 shadow-2xl">
            <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-white/15" />
            <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-widest">
              <span className="text-zinc-400">Soltejo</span>
              <span className="text-[#ff3b1d]">● GPS Verified</span>
            </div>
            <div className="mt-4 border border-white/10 bg-zinc-950 p-3.5">
              <div className="font-mono-tech text-[9px] uppercase text-zinc-500">Current Streak</div>
              <div className="mt-1 font-display text-3xl font-bold text-white">28 Days</div>
              <div className="mt-3 flex gap-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2 flex-1 ${i < 10 ? 'bg-[#ff3b1d]' : 'bg-white/10'}`}
                  />
                ))}
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 font-mono-tech text-[9px]">
              <div className="border border-white/10 bg-zinc-950 p-2.5 text-zinc-300">
                PUSH / PULL
                <div className="mt-1 text-white">OVERLOAD ↑</div>
              </div>
              <div className="border border-white/10 bg-zinc-950 p-2.5 text-zinc-300">
                CHECK-IN
                <div className="mt-1 text-[#ff3b1d]">POSTGIS OK</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'aegis-integrated-systems':
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-display text-xs font-bold tracking-[0.24em] text-white">
              AEGIS <span className="text-[#ff3b1d]">SYSTEMS</span>
            </span>
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-[#ff3b1d]" />
            </div>
          </div>
          <div className="my-5 space-y-2.5">
            <div className="font-mono-tech text-[9px] uppercase tracking-[0.24em] text-[#ff3b1d]">
              Defence · Aerospace · Space
            </div>
            <div className="font-display text-2xl font-bold leading-tight text-white">
              Precision Engineering Platform
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 font-mono-tech text-[9px] text-zinc-300">
              <div className="border border-white/10 bg-black/70 p-2">NEXT.JS 16</div>
              <div className="border border-white/10 bg-black/70 p-2">PG 17 + FTS</div>
              <div className="border border-white/10 bg-black/70 p-2">RBAC AUDIT</div>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-widest text-zinc-500">
            <span>Drizzle ORM · Zod · Vitest</span>
            <span>R3F 3D</span>
          </div>
        </div>
      );

    case 'pair-agentathon':
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-6">
          <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em]">
            <span className="text-white">pAIr // Orchestrator</span>
            <span className="text-[#ff3b1d]">Agentathon 2025</span>
          </div>
          <div className="my-5 grid grid-cols-3 gap-2.5 font-mono-tech text-[10px]">
            {['01 INGEST', '02 REASON', '03 PLAN', '04 EXECUTE', '05 VERIFY', '06 EXPLAIN'].map(
              (node, i) => (
                <div
                  key={node}
                  className={`border px-3 py-3 text-center ${
                    i === 1
                      ? 'border-[#ff3b1d] bg-[#ff3b1d]/15 text-white'
                      : 'border-white/12 bg-black/80 text-zinc-300'
                  }`}
                >
                  {node}
                </div>
              )
            )}
          </div>
          <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-widest text-zinc-500">
            <span>Gemini 2.5 Flash</span>
            <span>CGTMSE · PMEGP · MUDRA</span>
          </div>
        </div>
      );

    case 'entityforge-ber':
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-6">
          <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em]">
            <span className="text-zinc-300">EntityForge-BER</span>
            <span className="text-[#ff3b1d]">F0.5 Optimized</span>
          </div>
          <div className="my-4 space-y-2 font-mono-tech text-[10px]">
            {[
              { name: 'SOURCE 1 REF', score: 'CANONICAL', hi: false },
              { name: 'SOURCE 2 MATCH', score: '0.94 SCORE', hi: true },
              { name: 'SOURCE 3 MATCH', score: '0.89 SCORE', hi: false },
            ].map((row) => (
              <div
                key={row.name}
                className={`flex items-center justify-between border px-3.5 py-2.5 ${
                  row.hi
                    ? 'border-[#ff3b1d]/60 bg-[#ff3b1d]/10 text-white'
                    : 'border-white/10 bg-black/75 text-zinc-400'
                }`}
              >
                <span>{row.name}</span>
                <span className={row.hi ? 'text-[#ff3b1d]' : 'text-zinc-300'}>{row.score}</span>
              </div>
            ))}
          </div>
          <div className="font-mono-tech text-[9px] uppercase tracking-widest text-zinc-500">
            FastAPI · TF-IDF Top-15 · RapidFuzz · LightGBM
          </div>
        </div>
      );

    case 'prisma-ppg':
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-6">
          <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em]">
            <span className="text-zinc-300">Prisma // Live PPG</span>
            <span className="text-[#ff3b1d]">72 BPM</span>
          </div>
          <svg viewBox="0 0 320 100" className="my-4 w-full">
            <polyline
              fill="none"
              stroke="#ff3b1d"
              strokeWidth="2.5"
              points="0,55 45,55 62,55 74,28 86,82 98,12 112,72 126,55 170,55 186,28 198,82 210,12 224,72 238,55 320,55"
            />
          </svg>
          <div className="font-mono-tech text-[9px] uppercase tracking-widest text-zinc-500">
            Camera Red-Channel Signal Estimation · Vercel
          </div>
        </div>
      );

    default:
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-6">
          <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            <span>{project.categories[0]}</span>
            <span>{project.year}</span>
          </div>
          <div className="my-5">
            <div className="font-display text-3xl font-bold tracking-tight text-white">
              {project.title.split(' ')[0]}
              <span className="text-[#ff3b1d]">.</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="border border-white/12 bg-black/80 px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="h-[1px] w-full bg-gradient-to-r from-[#ff3b1d] via-white/20 to-transparent" />
        </div>
      );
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
      className="relative w-full bg-transparent px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        {/* Header + minimal underline filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-8 border-b border-white/12 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#ff3b1d]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#ff3b1d]">
                03 / Selected Builds
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-white sm:text-6xl">
              Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-5">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative pb-1.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] transition ${
                    active ? 'text-[#ff3b1d]' : 'text-zinc-500 hover:text-white'
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="projectFilterLine"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#ff3b1d]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Alternating zig-zag showcase rows matching the Reel */}
        <div className="mt-16 space-y-20 lg:space-y-24">
          {visibleProjects.map((project, index) => {
            const reverse = index % 2 === 1;
            const num = String(index + 1).padStart(2, '0');

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Visual device / UI mockup card */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`relative min-h-[260px] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#070709] text-left transition duration-500 hover:border-[#ff3b1d]/60 lg:col-span-6 lg:min-h-[300px] ${
                    reverse ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#ff3b1d]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <ProjectMockup project={project} />
                </button>

                {/* Editorial text column */}
                <div
                  className={`lg:col-span-6 ${
                    reverse ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.2em]">
                    <span className="font-semibold text-[#ff3b1d]">{num}</span>
                    <span className="text-zinc-600">/</span>
                    <span className="text-zinc-400">{project.year}</span>
                    <span className="text-zinc-600">·</span>
                    <span className="text-zinc-400">{project.role}</span>
                    {project.visibility === 'private' && (
                      <span className="inline-flex items-center gap-1 text-zinc-500">
                        <Lock className="h-3 w-3" /> Private
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-white transition group-hover:text-[#ff3b1d] sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-zinc-300">
                    {project.tagline}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.slice(0, 6).map((t) => (
                      <span
                        key={t}
                        className="border border-white/10 bg-zinc-950 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 border-b border-[#ff3b1d] pb-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:text-[#ff3b1d]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#ff3b1d]" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-400 transition hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-400 transition hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Source</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
