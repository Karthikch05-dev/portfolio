import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  onCopy: (text: string, label: string) => void;
  onScrollTop: () => void;
}

export function ContactSection({ onCopy, onScrollTop }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative flex min-h-[88vh] w-full flex-col justify-between px-6 pb-12 pt-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-sky-400"
        >
          06 / Contact
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl"
        >
          Let&apos;s build something{' '}
          <span className="text-gradient">extraordinary.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mt-6 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
        >
          Whether it&apos;s a full-stack product, an applied AI/ML build, an internship opportunity,
          or a sharp hackathon idea — I&apos;d love to hear from you.
        </motion.p>

        {/* Primary email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.14 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_14px_44px_-10px_rgba(56,189,248,0.65)] transition hover:shadow-[0_18px_52px_-8px_rgba(56,189,248,0.85)]"
          >
            <Mail className="h-4 w-4" />
            <span>Email Me</span>
          </MagneticButton>

          <MagneticButton
            onClick={() => onCopy(PROFILE.email, 'Email copied to clipboard')}
            className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-white transition hover:border-sky-400/45"
          >
            <Copy className="h-4 w-4 text-sky-400" />
            <span>{PROFILE.email}</span>
          </MagneticButton>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-12 grid w-full max-w-3xl gap-4 sm:grid-cols-3"
        >
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-panel group flex flex-col items-center rounded-3xl p-6 transition hover:border-sky-400/45"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-400/12 text-sky-300">
              <Linkedin className="h-5 w-5" />
            </span>
            <span className="mt-3 font-display text-base font-semibold text-white">
              LinkedIn
            </span>
            <span className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400 group-hover:text-sky-300">
              {PROFILE.connections} · {PROFILE.followers} followers <ArrowUpRight className="h-3 w-3" />
            </span>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-panel group flex flex-col items-center rounded-3xl p-6 transition hover:border-indigo-400/45"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-400/12 text-indigo-300">
              <Github className="h-5 w-5" />
            </span>
            <span className="mt-3 font-display text-base font-semibold text-white">
              GitHub
            </span>
            <span className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400 group-hover:text-indigo-300">
              {PROFILE.handle} <ArrowUpRight className="h-3 w-3" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => onCopy(PROFILE.phoneDisplay, 'Phone number copied')}
            className="glass-panel group flex flex-col items-center rounded-3xl p-6 transition hover:border-emerald-400/45"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/12 text-emerald-300">
              <Phone className="h-5 w-5" />
            </span>
            <span className="mt-3 font-display text-base font-semibold text-white">
              Phone
            </span>
            <span className="mt-1 text-xs text-slate-400 group-hover:text-emerald-300">
              {PROFILE.phoneDisplay}
            </span>
          </button>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="mx-auto mt-20 flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-slate-400 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="font-display font-semibold text-slate-200">
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span className="text-slate-600">·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3 text-sky-400" />
            {PROFILE.location}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden font-mono-tech text-[10px] uppercase tracking-widest text-slate-500 sm:inline">
            React 19 · Three.js · Framer Motion
          </span>
          <button
            type="button"
            onClick={onScrollTop}
            aria-label="Back to top"
            className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs text-slate-300 transition hover:border-sky-400/45 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </button>
        </div>
      </footer>
    </section>
  );
}
