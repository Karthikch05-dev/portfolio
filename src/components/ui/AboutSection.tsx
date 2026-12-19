import { motion } from 'framer-motion';
import { PROFILE } from '../../data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-[90vh] w-full items-center bg-transparent px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="mx-auto grid w-full max-w-[1360px] items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left monumental gradient Intro heading matching the Reel */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#ff3b1d]" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#ff3b1d]">
              01 / Profile
            </span>
          </div>

          <h2 className="text-gradient-intro mt-5 font-display text-6xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[6.2rem]">
            Intro
          </h2>

          {/* Sharp monochrome telemetry grid */}
          <div className="mt-10 grid max-w-sm grid-cols-2 gap-px border border-white/12 bg-white/12">
            {PROFILE.heroStats.map((stat) => (
              <div key={stat.label} className="bg-black/90 px-5 py-4">
                <div className="font-display text-2xl font-bold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right stark bordered bio card matching the Reel */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="rounded-3xl border border-white/12 bg-[#08080a]/90 p-7 sm:p-10">
            <div className="space-y-5 text-base leading-[1.78] text-zinc-300 sm:text-lg">
              {PROFILE.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="my-8 h-[1px] w-full bg-white/10" />

            <div className="grid gap-5 sm:grid-cols-3">
              {PROFILE.pillars.map((pillar) => (
                <div key={pillar.index}>
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#ff3b1d]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 font-display text-sm font-semibold uppercase tracking-wide text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
