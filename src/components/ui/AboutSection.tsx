import { motion } from 'framer-motion';
import { Code2, Cpu, Layers } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const PILLAR_ICONS = [Layers, Code2, Cpu];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full items-center px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left breathing room letting the 3D sculpture anchor the left side */}
        <div className="hidden lg:col-span-5 lg:block" />

        {/* Right narrative panel */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-sky-400">
            01 / About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Engineering intelligent products with{' '}
            <span className="text-gradient">depth and polish.</span>
          </h2>

          <div className="glass-panel mt-7 space-y-4 rounded-3xl p-7 sm:p-8">
            {PROFILE.aboutParagraphs.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {para}
              </p>
            ))}

            <div className="hairline my-6" />

            <div className="grid gap-4 sm:grid-cols-3">
              {PROFILE.pillars.map((pillar, i) => {
                const Icon = PILLAR_ICONS[i];
                return (
                  <div
                    key={pillar.index}
                    className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition hover:border-sky-400/35 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-4 w-4 text-sky-400" />
                      <span className="font-mono-tech text-[10px] text-slate-500">
                        {pillar.index}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-sm font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
