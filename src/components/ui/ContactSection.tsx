import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface ContactSectionProps {
  onCopy: (text: string, label: string) => void;
  onScrollTop: () => void;
}

export function ContactSection({ onCopy, onScrollTop }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative flex min-h-[82vh] w-full flex-col justify-between bg-transparent px-6 pb-10 pt-28 sm:px-10 lg:px-14"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#ff3b1d]" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#ff3b1d]">
              06 / Contact
            </span>
          </div>

          <h2 className="mt-5 font-display text-5xl font-bold uppercase leading-[0.94] tracking-[-0.04em] text-white sm:text-7xl lg:text-[6.2rem]">
            Let&apos;s build
            <br />
            <span className="text-[#ff3b1d]">something real.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Open to backend, full-stack, and AI/ML engineering collaborations, product builds,
            and ambitious ideas.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2.5 bg-[#ff3b1d] px-7 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-white"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={() => onCopy(PROFILE.email, 'Email copied to clipboard')}
              className="inline-flex items-center gap-2.5 border border-white/20 bg-black/80 px-6 py-3.5 font-mono-tech text-xs text-zinc-200 transition hover:border-[#ff3b1d] hover:text-white"
            >
              <Copy className="h-3.5 w-3.5 text-[#ff3b1d]" />
              <span>{PROFILE.email}</span>
            </button>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-px border border-white/12 bg-white/12 sm:grid-cols-3">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between bg-[#060608] p-6 transition hover:bg-[#ff3b1d]/[0.07]"
          >
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                <Linkedin className="h-3.5 w-3.5 text-[#ff3b1d]" />
                LinkedIn
              </div>
              <div className="mt-2 font-display text-lg font-bold text-white">
                {PROFILE.connections} · {PROFILE.followers}
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-zinc-600 transition group-hover:text-[#ff3b1d]" />
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between bg-[#060608] p-6 transition hover:bg-[#ff3b1d]/[0.07]"
          >
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                <Github className="h-3.5 w-3.5 text-[#ff3b1d]" />
                GitHub
              </div>
              <div className="mt-2 font-display text-lg font-bold text-white">
                {PROFILE.handle}
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-zinc-600 transition group-hover:text-[#ff3b1d]" />
          </a>

          <button
            type="button"
            onClick={() => onCopy(PROFILE.phoneDisplay, 'Phone number copied')}
            className="group flex items-center justify-between bg-[#060608] p-6 text-left transition hover:bg-[#ff3b1d]/[0.07]"
          >
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                <Phone className="h-3.5 w-3.5 text-[#ff3b1d]" />
                Phone
              </div>
              <div className="mt-2 font-display text-lg font-bold text-white">
                {PROFILE.phoneDisplay}
              </div>
            </div>
            <Copy className="h-4 w-4 text-zinc-600 transition group-hover:text-[#ff3b1d]" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mx-auto mt-20 flex w-full max-w-[1360px] flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
        <span className="font-mono-tech uppercase tracking-[0.16em]">
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </span>

        <button
          type="button"
          onClick={onScrollTop}
          className="inline-flex items-center gap-2 border border-white/15 px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-300 transition hover:border-[#ff3b1d] hover:text-[#ff3b1d]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Top</span>
        </button>
      </footer>
    </section>
  );
}
