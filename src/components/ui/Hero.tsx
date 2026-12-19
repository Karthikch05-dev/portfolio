import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface HeroProps {
  onNavigate: (id: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-transparent px-6 pb-10 pt-20 sm:px-10 lg:px-14"
    >
      {/* Subtle top atmospheric vermilion + silver spotlight behind centered portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[12%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,rgba(255,59,29,0.09)_38%,transparent_72%)] blur-2xl"
      />

      {/* Centered high-contrast monochrome portrait emerging from pure black */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.15, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-12 flex items-end justify-center overflow-hidden"
      >
        <div
          className="relative h-full max-h-[88vh] w-full max-w-[680px]"
          style={{
            maskImage:
              'radial-gradient(ellipse 68% 78% at 50% 42%, #000 38%, rgba(0,0,0,0.65) 62%, transparent 92%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 78% at 50% 42%, #000 38%, rgba(0,0,0,0.65) 62%, transparent 92%)',
          }}
        >
          <img
            src="/karthik-portrait.jpg"
            alt="Karthik Chinthakindi — monochrome studio portrait"
            className="h-full w-full select-none object-cover object-top mix-blend-lighten contrast-115 brightness-105"
          />
          {/* Seamless pure-black bottom fade so monumental PORTFOLIO pops crisply */}
          <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-black via-black/75 to-transparent" />
        </div>
      </motion.div>

      {/* Foreground monumental Reel-style typography */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="select-none text-center font-display text-[14vw] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-white sm:text-[13.2vw] lg:text-[12.2vw]"
        >
          PORTFOLIO
        </motion.h1>

        {/* Bottom editorial bar matching the Reel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.05 }}
          className="mt-6 flex flex-col items-start justify-between gap-5 border-t border-white/12 pt-5 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#ff3b1d]" />
            <span className="font-display text-sm font-medium text-white sm:text-base">
              Backend Python &amp; AI/ML Engineer
            </span>
            <span className="hidden text-zinc-600 sm:inline">/</span>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              @ AEGIS · Founder @ Soltejo
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-2 bg-[#ff3b1d] px-5 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-white"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('playground')}
              className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-zinc-200 transition hover:border-[#ff3b1d] hover:text-[#ff3b1d]"
            >
              <span>Play Game</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>

        <div className="mt-3 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.22em] text-zinc-500">
          <span>{PROFILE.location}</span>
          <span>Scroll to explore ↓</span>
        </div>
      </div>
    </section>
  );
}
