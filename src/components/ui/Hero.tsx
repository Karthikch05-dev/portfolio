import { useEffect, useState } from 'react';
import { ArrowDownRight, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface HeroProps {
  onNavigate: (id: string) => void;
  onOpenPalette: () => void;
  onOpenTerminal: () => void;
}

function useHyderabadTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = () => {
      try {
        return new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
      } catch {
        return '';
      }
    };
    setTime(fmt());
    const id = window.setInterval(() => setTime(fmt()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function Hero({ onNavigate, onOpenPalette, onOpenTerminal }: HeroProps) {
  const localTime = useHyderabadTime();

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] w-full items-center px-6 pb-16 pt-28 sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="max-w-2xl">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Backend Python Developer at AEGIS Integrated Systems</span>
            </span>
            {localTime && (
              <span className="font-mono-tech text-[11px] text-zinc-500">
                · HYD {localTime} IST
              </span>
            )}
          </div>

          <h1 className="text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-zinc-100 sm:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-4 text-lg font-normal leading-relaxed text-zinc-400 sm:text-xl">
            Software engineer building backend systems, full-stack web products, and applied
            machine learning tools.
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-500 sm:text-[15px]">
            Former Web Developer at matriXO (10 months). Founder of Soltejo. B.Tech CSE (AI &amp; ML)
            graduate with a peer-reviewed publication on deep-ensemble prediction.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
            >
              <span>View projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] px-4 py-2.5 font-mono-tech text-xs text-zinc-200 transition hover:border-white/25 hover:text-white"
            >
              <Terminal className="h-3.5 w-3.5 text-zinc-400" />
              <span>Open shell</span>
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden items-center gap-2 rounded-lg border border-white/[0.08] px-3.5 py-2.5 font-mono-tech text-xs text-zinc-400 transition hover:border-white/20 hover:text-zinc-200 sm:inline-flex"
            >
              <span>Quick jump</span>
              <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px]">
                ⌘K
              </kbd>
            </button>
          </div>

          <div className="mt-8 flex items-center gap-5 text-sm text-zinc-400">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Quiet inline key facts */}
        <div className="mt-20 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
          {PROFILE.heroStats.map((stat) => (
            <div key={stat.label}>
              <div className="font-mono-tech text-xl font-medium text-zinc-100">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
