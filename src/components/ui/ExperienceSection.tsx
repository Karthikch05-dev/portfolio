import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EXPERIENCES } from '../../data/profile';

export function ExperienceSection() {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set(['aegis', 'matrixo']));

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      id="experience"
      className="relative w-full border-t border-white/[0.07] bg-[#0a0a0b]/90 px-6 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-12 flex items-baseline justify-between gap-4">
          <h2 className="text-sm font-medium text-zinc-400">Experience</h2>
          <span className="font-mono-tech text-xs text-zinc-500">
            Click any role to expand
          </span>
        </div>

        <div className="divide-y divide-white/[0.07]">
          {EXPERIENCES.map((item) => {
            const isOpen = openIds.has(item.id);
            return (
              <article key={item.id} className="py-6 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="grid w-full gap-3 text-left md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-3">
                    <div className="font-mono-tech text-xs text-zinc-400">
                      {item.period}
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-500">{item.location}</div>
                  </div>

                  <div className="flex items-start justify-between gap-4 md:col-span-9">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-100">
                        {item.role}
                        <span className="font-normal text-zinc-500">
                          {' '}· {item.organization}
                        </span>
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        {item.summary}
                      </p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-zinc-200' : ''
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid pt-4 md:grid-cols-12 md:gap-8">
                      <div className="hidden md:col-span-3 md:block" />
                      <div className="md:col-span-9">
                        <ul className="space-y-1.5">
                          {item.highlights.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 text-[11px] text-zinc-400"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
