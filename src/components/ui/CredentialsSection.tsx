import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { CREDENTIAL_GROUPS, EDUCATION, PUBLICATION } from '../../data/profile';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="relative w-full bg-transparent px-6 py-28 sm:px-10 lg:px-14"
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
              04 / Research &amp; Recognition
            </span>
          </div>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-white sm:text-6xl">
            Credentials
          </h2>
        </motion.div>

        {/* Featured peer-reviewed publication */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.7 }}
          className="relative mt-12 overflow-hidden rounded-3xl border border-white/14 bg-[#070709] p-7 sm:p-10"
        >
          <div className="absolute inset-x-0 top-0 h-[2px] bg-[#ff3b1d]" />

          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[10px] uppercase tracking-[0.2em]">
            <span className="inline-flex items-center gap-1.5 text-[#ff3b1d]">
              <BookOpen className="h-3.5 w-3.5" />
              Peer-Reviewed Publication · {PUBLICATION.year}
            </span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-300">{PUBLICATION.issn}</span>
          </div>

          <h3 className="mt-5 max-w-4xl font-display text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
            &ldquo;{PUBLICATION.title}&rdquo;
          </h3>
          <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-zinc-400">
            {PUBLICATION.journal}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {PUBLICATION.summary}
          </p>

          <div className="mt-8 grid gap-px border border-white/12 bg-white/12 sm:grid-cols-3">
            {PUBLICATION.metrics.map((m) => (
              <div key={m.label} className="bg-black px-6 py-5">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#ff3b1d]">
                  {m.label}
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-white">
                  {m.value}
                </div>
                {m.note && (
                  <div className="mt-1 text-xs text-zinc-500">{m.note}</div>
                )}
              </div>
            ))}
          </div>
        </motion.article>

        {/* Education ledger */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.65 }}
          className="mt-14"
        >
          <div className="mb-5 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-zinc-400">
            <GraduationCap className="h-4 w-4 text-[#ff3b1d]" />
            <span>Education</span>
          </div>

          <div className="grid gap-px border border-white/12 bg-white/12 md:grid-cols-3">
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="flex flex-col justify-between bg-[#060608] p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px]">
                    <span className="text-zinc-500">{edu.period}</span>
                    <span className="font-semibold text-[#ff3b1d]">{edu.score}</span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-1.5 text-sm text-zinc-300">{edu.institution}</p>
                </div>
                {edu.location && (
                  <p className="mt-4 font-mono-tech text-[10px] uppercase tracking-widest text-zinc-600">
                    {edu.location}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Honors, Certs & Volunteering */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CREDENTIAL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="rounded-3xl border border-white/12 bg-[#070709] p-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-display text-lg font-bold uppercase tracking-tight text-white">
                  {group.label}
                </h3>
                <span className="h-2 w-2 rounded-full bg-[#ff3b1d]" />
              </div>

              <div className="mt-4 divide-y divide-white/[0.07]">
                {group.items.map((item) => (
                  <div key={item.title} className="py-3.5 first:pt-1 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-medium text-white">{item.title}</span>
                      {item.meta && (
                        <span className="shrink-0 font-mono-tech text-[10px] text-[#ff3b1d]">
                          {item.meta}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {item.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
