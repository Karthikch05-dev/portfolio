import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SKILL_DOMAINS } from '../../data/profile';
import type { SkillDomainId } from '../../types';

interface SkillsSectionProps {
  activeDomain: SkillDomainId | null;
  onChangeDomain: (domain: SkillDomainId | null) => void;
}

export function SkillsSection({ activeDomain, onChangeDomain }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="relative w-full px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-amber-300">
              03 / Technical Constellation
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Interactive stack across{' '}
              <span className="text-gradient-gold">four core domains.</span>
            </h2>
          </div>

          <div className="glass-panel inline-flex items-center gap-2 self-start rounded-full px-4 py-2 font-mono-tech text-[11px] text-slate-300 md:self-auto">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Hover a domain to light up its 3D cluster</span>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SKILL_DOMAINS.map((domain, idx) => {
            const isActive = activeDomain === domain.id;
            const isDimmed = activeDomain !== null && !isActive;

            return (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                onMouseEnter={() => onChangeDomain(domain.id)}
                onMouseLeave={() => onChangeDomain(null)}
                onClick={() =>
                  onChangeDomain(isActive ? null : domain.id)
                }
                className={`glass-panel group relative cursor-pointer overflow-hidden rounded-3xl p-6 transition-all duration-300 sm:p-7 ${
                  isDimmed ? 'opacity-65' : 'opacity-100'
                }`}
                style={{
                  borderColor: isActive ? `${domain.accent}75` : undefined,
                  boxShadow: isActive
                    ? `0 24px 64px -24px ${domain.accent}45, inset 0 1px 0 rgba(255,255,255,0.12)`
                    : undefined,
                }}
              >
                {/* Ambient corner glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
                  style={{ background: domain.accent }}
                />

                <div className="relative flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{
                        backgroundColor: domain.accent,
                        boxShadow: `0 0 14px ${domain.accent}`,
                      }}
                    />
                    <h3 className="font-display text-xl font-semibold text-white">
                      {domain.label}
                    </h3>
                  </div>
                  <span className="font-mono-tech text-[11px] text-slate-400">
                    {domain.skills.length} tools
                  </span>
                </div>

                <p className="relative mt-3 text-sm leading-relaxed text-slate-400">
                  {domain.description}
                </p>

                <div className="relative mt-5 flex flex-wrap gap-2">
                  {domain.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={skill.focus}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
