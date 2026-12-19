import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, HeartHandshake, MapPin, Rocket, Sparkles, Trophy, Users } from 'lucide-react';
import { EXPERIENCES } from '../../data/profile';
import type { ExperienceItem } from '../../types';

const TYPE_ICON: Record<ExperienceItem['type'], typeof Briefcase> = {
  'Full-Time': Rocket,
  Internship: Briefcase,
  Founder: Sparkles,
  Hackathon: Trophy,
  Leadership: Users,
  Community: HeartHandshake,
  Education: GraduationCap,
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-indigo-300">
            02 / Journey & Experience
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            From fundamentals to{' '}
            <span className="text-gradient">shipping production systems.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Every role, hackathon sprint, and campus build has pushed my engineering across AI/ML,
            full-stack architecture, and interactive web experiences.
          </p>
        </motion.div>

        {/* Vertical luminous timeline */}
        <div className="relative mt-14 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[1px] bg-gradient-to-b from-sky-400/70 via-indigo-400/45 to-emerald-400/20 sm:left-[15px]"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((item, idx) => {
              const Icon = TYPE_ICON[item.type];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative"
                >
                  {/* Glowing milestone node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-[#04060b] sm:-left-[37px] sm:h-8 sm:w-8"
                    style={{
                      boxShadow: `0 0 18px ${item.accent}55`,
                    }}
                  >
                    <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" style={{ color: item.accent }} />
                  </span>

                  <div className="glass-panel rounded-3xl p-6 transition duration-300 hover:border-white/20 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className="rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider"
                            style={{
                              color: item.accent,
                              backgroundColor: `${item.accent}1a`,
                              border: `1px solid ${item.accent}40`,
                            }}
                          >
                            {item.type}
                          </span>
                          <span className="font-mono-tech text-xs text-slate-400">
                            {item.period}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-semibold text-white sm:text-2xl">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-sky-300/90">
                          {item.organization}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 font-mono-tech text-[11px] text-slate-400">
                        <MapPin className="h-3 w-3" />
                        <span>{item.location}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: item.accent }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
