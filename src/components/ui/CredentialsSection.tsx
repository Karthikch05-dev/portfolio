import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, HeartHandshake, ShieldCheck } from 'lucide-react';
import { CREDENTIAL_GROUPS, EDUCATION, PUBLICATION } from '../../data/profile';

const GROUP_ICONS: Record<string, typeof Award> = {
  honors: Award,
  certs: ShieldCheck,
  activities: HeartHandshake,
};

export function CredentialsSection() {
  return (
    <section
      id="credentials"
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
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-amber-300">
            05 / Research, Education & Recognition
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Published science,{' '}
            <span className="text-gradient-gold">global milestones & roots.</span>
          </h2>
        </motion.div>

        {/* Featured Peer-Reviewed Research Publication */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.7, delay: 0.06 }}
          className="glass-panel-strong relative mt-12 overflow-hidden rounded-[2rem] p-7 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-80"
          />

          <div className="relative flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-amber-200">
              <BookOpen className="h-3.5 w-3.5" />
              Peer-Reviewed Publication · {PUBLICATION.year}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] text-slate-300">
              {PUBLICATION.issn}
            </span>
          </div>

          <h3 className="relative mt-5 max-w-4xl font-display text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
            &ldquo;{PUBLICATION.title}&rdquo;
          </h3>
          <p className="relative mt-2 text-sm font-medium text-amber-200/90">
            {PUBLICATION.journal}
          </p>
          <p className="relative mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {PUBLICATION.summary}
          </p>

          <div className="relative mt-7 grid gap-3 sm:grid-cols-3">
            {PUBLICATION.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-amber-300/20 bg-white/[0.03] px-5 py-4"
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-amber-300/85">
                  {m.label}
                </div>
                <div className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                  {m.value}
                </div>
                {m.note && (
                  <div className="mt-1 text-xs text-slate-400">{m.note}</div>
                )}
              </div>
            ))}
          </div>
        </motion.article>

        {/* Education Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mt-10"
        >
          <div className="mb-5 flex items-center gap-2.5">
            <GraduationCap className="h-4 w-4 text-sky-400" />
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.22em] text-slate-300">
              Education
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="glass-panel flex flex-col justify-between rounded-3xl p-6 transition hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] text-slate-400">
                      {edu.period}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold"
                      style={{
                        color: edu.accent,
                        backgroundColor: `${edu.accent}18`,
                        border: `1px solid ${edu.accent}40`,
                      }}
                    >
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-300/90">
                    {edu.institution}
                  </p>
                </div>
                {edu.location && (
                  <p className="mt-4 font-mono-tech text-[11px] text-slate-500">
                    {edu.location}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Honors, Certificates & Volunteering Grid */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {CREDENTIAL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? Award;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="glass-panel rounded-3xl p-6 transition hover:border-white/20"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${group.accent}18`,
                      color: group.accent,
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {group.label}
                  </h3>
                </div>

                <div className="mt-5 space-y-4">
                  {group.items.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-medium text-white">
                          {item.title}
                        </div>
                        {item.meta && (
                          <span
                            className="shrink-0 font-mono-tech text-[10px]"
                            style={{ color: group.accent }}
                          >
                            {item.meta}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>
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
