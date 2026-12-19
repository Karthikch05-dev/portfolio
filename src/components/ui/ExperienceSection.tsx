import { EXPERIENCES } from '../../data/profile';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full border-t border-white/[0.07] bg-[#0a0a0b]/90 px-6 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-12 flex items-baseline justify-between gap-4">
          <h2 className="text-sm font-medium text-zinc-400">Experience</h2>
          <span className="font-mono-tech text-xs text-zinc-500">
            {EXPERIENCES.length} roles
          </span>
        </div>

        <div className="divide-y divide-white/[0.07]">
          {EXPERIENCES.map((item) => (
            <article
              key={item.id}
              className="grid gap-4 py-8 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <div className="font-mono-tech text-xs text-zinc-400">
                  {item.period}
                </div>
                <div className="mt-1 text-xs text-zinc-500">{item.location}</div>
              </div>

              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-zinc-100">
                    {item.role}
                    <span className="font-normal text-zinc-500"> · {item.organization}</span>
                  </h3>
                  <span className="text-xs text-zinc-500">{item.type}</span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {item.summary}
                </p>

                <ul className="mt-3 space-y-1.5">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
