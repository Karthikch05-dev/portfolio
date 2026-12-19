import { motion } from 'framer-motion';
import { EXPERIENCES } from '../../data/profile';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full bg-black/55 px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="border-b border-white/12 pb-8"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#ff3b1d]" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#ff3b1d]">
              02 / Journey &amp; Experience
            </span>
          </div>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-white sm:text-6xl">
            Experience
          </h2>
        </motion.div>

        {/* Stark editorial hairline ledger rows */}
        <div className="divide-y divide-white/10">
          {EXPERIENCES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.04, 0.2) }}
              className="group grid gap-6 py-10 transition-colors hover:bg-white/[0.015] lg:grid-cols-12 lg:px-3"
            >
              <div className="lg:col-span-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#ff3b1d]">
                  {item.type}
                </span>
                <div className="mt-2 font-mono-tech text-xs text-zinc-400">
                  {item.period}
                </div>
                <div className="mt-1 font-mono-tech text-[11px] text-zinc-600">
                  {item.location}
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl font-bold tracking-tight text-white transition group-hover:text-[#ff3b1d]">
                  {item.role}
                </h3>
                <p className="mt-1 font-mono-tech text-xs uppercase tracking-[0.14em] text-zinc-400">
                  {item.organization}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {item.summary}
                </p>
              </div>

              <div className="lg:col-span-4">
                <ul className="space-y-2.5">
                  {item.highlights.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-400"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#ff3b1d]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-white/10 bg-black px-2 py-0.5 font-mono-tech text-[10px] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
