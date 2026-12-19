import { ArrowUp, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface ContactSectionProps {
  onCopy: (text: string, label: string) => void;
  onScrollTop: () => void;
}

export function ContactSection({ onCopy, onScrollTop }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative w-full border-t border-white/[0.07] bg-[#0a0a0b] px-6 pb-12 pt-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-medium text-zinc-400">Contact</h2>
          </div>

          <div className="lg:col-span-8">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
              Let&apos;s talk.
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">
              Available for backend, full-stack, and applied AI/ML engineering roles, collaborations,
              and project discussions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
              >
                <Mail className="h-4 w-4" />
                <span>Send email</span>
              </a>

              <button
                type="button"
                onClick={() => onCopy(PROFILE.email, 'Email copied')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] px-4 py-2.5 font-mono-tech text-xs text-zinc-300 transition hover:border-white/25 hover:text-white"
              >
                <Copy className="h-3.5 w-3.5 text-zinc-500" />
                <span>{PROFILE.email}</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-400">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn ({PROFILE.connections} · {PROFILE.followers} followers)</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>{PROFILE.handle}</span>
              </a>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.phoneDisplay, 'Phone number copied')}
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Phone className="h-4 w-4" />
                <span>{PROFILE.phoneDisplay}</span>
              </button>
            </div>
          </div>
        </div>

        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </span>
          <button
            type="button"
            onClick={onScrollTop}
            className="inline-flex items-center gap-1.5 transition hover:text-zinc-200"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
