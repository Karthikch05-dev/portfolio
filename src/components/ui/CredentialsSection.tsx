import { CREDENTIAL_GROUPS, EDUCATION, PUBLICATION } from '../../data/profile';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="relative w-full border-t border-white/[0.07] bg-[#0a0a0b]/92 px-6 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl space-y-20">
        {/* Publication */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-medium text-zinc-400">Publication</h2>
            <p className="mt-1 font-mono-tech text-xs text-zinc-500">
              {PUBLICATION.year} · {PUBLICATION.issn}
            </p>
          </div>

          <div className="lg:col-span-8">
            <h3 className="text-lg font-semibold leading-snug text-zinc-100">
              {PUBLICATION.title}
            </h3>
            <p className="mt-1.5 text-sm text-zinc-400">{PUBLICATION.journal}</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {PUBLICATION.summary}
            </p>

            <div className="mt-6 grid gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
              {PUBLICATION.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-mono-tech text-base font-medium text-zinc-100">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="grid gap-8 border-t border-white/[0.07] pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-medium text-zinc-400">Education</h2>
          </div>

          <div className="divide-y divide-white/[0.07] lg:col-span-8">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline"
              >
                <div>
                  <h3 className="text-sm font-medium text-zinc-100">{edu.degree}</h3>
                  <p className="mt-0.5 text-xs text-zinc-400">{edu.institution}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3 font-mono-tech text-xs text-zinc-500">
                  <span>{edu.score}</span>
                  <span>·</span>
                  <span>{edu.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Honors, Certifications, Volunteering */}
        <div className="grid gap-10 border-t border-white/[0.07] pt-16 md:grid-cols-3">
          {CREDENTIAL_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="text-sm font-medium text-zinc-400">{group.label}</h3>
              <ul className="mt-5 space-y-4">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-zinc-200">
                        {item.title}
                      </span>
                      {item.meta && (
                        <span className="shrink-0 font-mono-tech text-[11px] text-zinc-500">
                          {item.meta}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                      {item.subtitle}
                    </p>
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
