import { SKILL_DOMAINS } from '../../data/profile';
import type { SkillDomainId } from '../../types';

interface SkillsSectionProps {
  activeDomain: SkillDomainId | null;
  onChangeDomain: (domain: SkillDomainId | null) => void;
}

export function SkillsSection({ onChangeDomain }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="relative w-full border-t border-white/[0.07] bg-[#0a0a0b]/90 px-6 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="mb-12 text-sm font-medium text-zinc-400">Technical Skills</h2>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_DOMAINS.map((domain) => (
            <div
              key={domain.id}
              onMouseEnter={() => onChangeDomain(domain.id)}
              onMouseLeave={() => onChangeDomain(null)}
            >
              <h3 className="text-sm font-medium text-zinc-100">{domain.shortLabel}</h3>
              <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
                {domain.skills.map((skill) => (
                  <li key={skill.name} className="text-sm text-zinc-400">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
