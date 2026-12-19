import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Github, Linkedin, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  onNavigate: (id: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.roleLines.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center px-6 pb-20 pt-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-emerald-200">
              {PROFILE.statusBadge}
            </span>
          </motion.div>

          {/* Monumental display name */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl lg:text-[5.25rem]"
          >
            Karthik
            <br />
            <span className="text-gradient">Chinthakindi</span>
          </motion.h1>

          {/* Dynamic role ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.96 }}
            className="mt-6 flex h-8 items-center gap-3 overflow-hidden"
          >
            <span className="h-[1px] w-8 bg-sky-400/70" />
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIdx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono-tech text-sm tracking-wide text-sky-300 sm:text-base"
              >
                {PROFILE.roleLines[roleIdx]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/95 sm:text-lg"
          >
            {PROFILE.heroSummary}
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.15 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_12px_40px_-10px_rgba(56,189,248,0.6)] transition hover:shadow-[0_16px_48px_-8px_rgba(56,189,248,0.85)]"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('contact')}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition hover:border-sky-400/45 hover:bg-white/[0.08]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="h-4 w-4 text-sky-400" />
            </MagneticButton>

            <div className="ml-1 flex items-center gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-slate-300 transition hover:border-sky-400/45 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-slate-300 transition hover:border-sky-400/45 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Compact telemetry metrics strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.25 }}
            className="mt-14 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {PROFILE.heroStats.map((stat) => (
              <div
                key={stat.label}
                className="glass-panel rounded-2xl px-4 py-3.5 transition hover:border-white/20"
              >
                <div className="font-display text-2xl font-bold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom hero bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-slate-400"
        >
          <div className="flex items-center gap-2 font-mono-tech">
            <MapPin className="h-3.5 w-3.5 text-sky-400" />
            <span>{PROFILE.location}</span>
            <span className="text-slate-600">·</span>
            <span>{PROFILE.timezone}</span>
          </div>
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em]">
            <span className="animate-pulse-slow inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span>Scroll to navigate 3D scene</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
