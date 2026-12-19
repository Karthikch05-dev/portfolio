import { motion } from 'framer-motion';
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
      className="relative w-full bg-black/60 px-6 py-24 sm:px-10 lg:px-14"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-4 border-b border-white/12 pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#ff3b1d]">
              Stack &amp; Capabilities
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-white sm:text-5xl">
              Skills
            </h2>
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            Hover a column to pulse 3D constellation
          </span>
        </motion.div>

        <div className="grid divide-y divide-white/10 border-b border-white/10 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
          {SKILL_DOMAINS.map((domain, idx) => {
            const isActive = activeDomain === domain.id;
            return (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onMouseEnter={() => onChangeDomain(domain.id)}
                onMouseLeave={() => onChangeDomain(null)}
                className={`group cursor-pointer p-7 transition-colors ${
                  isActive ? 'bg-[#ff3b1d]/[0.06]' : 'hover:bg-white/[0.02]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff3b1d]">
                    0{idx + 1}
                  </span>
                  <span className="font-mono-tech text-[10px] text-zinc-500">
                    {domain.skills.length}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold uppercase tracking-tight text-white">
                  {domain.shortLabel}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {domain.description}
                </p>

                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                  {domain.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-medium text-zinc-200">{skill.name}</span>
                      <span className="truncate font-mono-tech text-[9px] uppercase text-zinc-600">
                        {skill.focus}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
