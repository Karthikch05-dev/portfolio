import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Terminal } from 'lucide-react';
import {
  CREDENTIAL_GROUPS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  PUBLICATION,
  SKILL_DOMAINS,
} from '../../data/profile';
import type { ProjectItem } from '../../types';

interface TerminalLine {
  id: number;
  kind: 'cmd' | 'out' | 'muted' | 'heading';
  text: string;
}

interface TerminalModeProps {
  onExit: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopy: (text: string, label: string) => void;
}

const KNOWN_COMMANDS = [
  'help',
  'whoami',
  'experience',
  'projects',
  'research',
  'education',
  'skills',
  'honors',
  'contact',
  'copy email',
  'open convetr',
  'open soltejo',
  'open aegis',
  'open pair',
  'open entityforge',
  'clear',
  'gui',
];

const QUICK_CHIPS = ['whoami', 'experience', 'projects', 'research', 'skills', 'contact'];

function buildIntro(): TerminalLine[] {
  return [
    { id: 1, kind: 'heading', text: 'karthik.sh — Interactive Engineering Shell' },
    {
      id: 2,
      kind: 'muted',
      text: 'Type "help" to list commands, use Tab to autocomplete, or "gui" to return.',
    },
  ];
}

export function TerminalMode({ onExit, onSelectProject, onCopy }: TerminalModeProps) {
  const [lines, setLines] = useState<TerminalLine[]>(buildIntro);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const idCounter = useRef(10);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const pushLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l) => ({ ...l, id: idCounter.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();

    if (!trimmed) return;
    setHistory((h) => [trimmed, ...h.slice(0, 30)]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setLines(buildIntro());
      return;
    }

    pushLines([{ kind: 'cmd', text: trimmed }]);

    if (cmd === 'gui' || cmd === 'exit') {
      onExit();
      return;
    }

    if (cmd === 'help') {
      pushLines([
        { kind: 'heading', text: 'Available commands:' },
        { kind: 'out', text: '  whoami          Short summary & current role' },
        { kind: 'out', text: '  experience      Career ledger (7 roles)' },
        { kind: 'out', text: '  projects        List all 10 shipped builds' },
        { kind: 'out', text: '  open <name>     Open project modal (e.g. open soltejo)' },
        { kind: 'out', text: '  research        2026 peer-reviewed publication' },
        { kind: 'out', text: '  education       Academic history' },
        { kind: 'out', text: '  skills          Technical stack by domain' },
        { kind: 'out', text: '  honors          Awards, certs & volunteering' },
        { kind: 'out', text: '  contact         Email, phone & profiles' },
        { kind: 'out', text: '  copy email      Copy email to clipboard' },
        { kind: 'out', text: '  clear           Clear terminal output' },
        { kind: 'out', text: '  gui             Return to portfolio view' },
      ]);
      return;
    }

    if (cmd === 'whoami') {
      pushLines([
        { kind: 'heading', text: `${PROFILE.name} (${PROFILE.handle})` },
        { kind: 'out', text: `Location: ${PROFILE.location}` },
        { kind: 'out', text: 'Role:     Backend Python Developer @ AEGIS Integrated Systems' },
        { kind: 'out', text: 'Prev:     Full-Stack Web Developer @ matriXO (10 mos)' },
        { kind: 'out', text: 'Founder:  Soltejo (fitness consistency app)' },
        { kind: 'out', text: 'Research: ConvETR — ISSN 3068-272X (R² 0.9975 / 0.9957)' },
        { kind: 'muted', text: `Network:  ${PROFILE.connections} connections · ${PROFILE.followers} LinkedIn followers` },
      ]);
      return;
    }

    if (cmd === 'experience') {
      pushLines(
        EXPERIENCES.flatMap((exp) => [
          { kind: 'heading' as const, text: `${exp.role} — ${exp.organization}` },
          { kind: 'muted' as const, text: `  ${exp.period} · ${exp.location} (${exp.type})` },
          { kind: 'out' as const, text: `  ${exp.summary}` },
        ])
      );
      return;
    }

    if (cmd === 'projects') {
      pushLines([
        { kind: 'heading', text: `Shipped projects (${PROJECTS.length}) — run "open <name>" for details:` },
        ...PROJECTS.map((p, i) => ({
          kind: 'out' as const,
          text: `  ${String(i + 1).padStart(2, '0')}  ${p.title.padEnd(34, ' ')} ${p.year}  [${p.categories[0]}]`,
        })),
      ]);
      return;
    }

    if (cmd.startsWith('open ')) {
      const needle = cmd.slice(5).trim();
      const match = PROJECTS.find(
        (p) =>
          p.id.toLowerCase().includes(needle) ||
          p.title.toLowerCase().includes(needle)
      );
      if (match) {
        pushLines([{ kind: 'muted', text: `Opening case study: ${match.title}…` }]);
        onSelectProject(match);
      } else {
        pushLines([
          { kind: 'muted', text: `Project "${needle}" not found. Try "projects" to list all.` },
        ]);
      }
      return;
    }

    if (cmd === 'research') {
      pushLines([
        { kind: 'heading', text: `"${PUBLICATION.title}"` },
        { kind: 'out', text: `Journal: ${PUBLICATION.journal}` },
        { kind: 'out', text: `ISSN:    ${PUBLICATION.issn} (${PUBLICATION.year})` },
        ...PUBLICATION.metrics.map((m) => ({
          kind: 'out' as const,
          text: `  ${m.label.padEnd(14, ' ')} ${m.value}${m.note ? `  (${m.note})` : ''}`,
        })),
      ]);
      return;
    }

    if (cmd === 'education') {
      pushLines(
        EDUCATION.map((e) => ({
          kind: 'out' as const,
          text: `  ${e.period.padEnd(12, ' ')} ${e.degree} — ${e.institution} (${e.score})`,
        }))
      );
      return;
    }

    if (cmd === 'skills') {
      pushLines(
        SKILL_DOMAINS.flatMap((d) => [
          { kind: 'heading' as const, text: d.shortLabel },
          { kind: 'out' as const, text: `  ${d.skills.map((s) => s.name).join(' · ')}` },
        ])
      );
      return;
    }

    if (cmd === 'honors') {
      pushLines(
        CREDENTIAL_GROUPS.flatMap((g) => [
          { kind: 'heading' as const, text: g.label },
          ...g.items.map((it) => ({
            kind: 'out' as const,
            text: `  - ${it.title}${it.meta ? ` (${it.meta})` : ''} — ${it.subtitle}`,
          })),
        ])
      );
      return;
    }

    if (cmd === 'contact') {
      pushLines([
        { kind: 'out', text: `Email:    ${PROFILE.email}` },
        { kind: 'out', text: `Phone:    ${PROFILE.phoneDisplay}` },
        { kind: 'out', text: `GitHub:   ${PROFILE.githubUrl}` },
        { kind: 'out', text: `LinkedIn: ${PROFILE.linkedinUrl}` },
        { kind: 'muted', text: 'Tip: run "copy email" to copy directly.' },
      ]);
      return;
    }

    if (cmd === 'copy email') {
      onCopy(PROFILE.email, 'Email copied');
      pushLines([{ kind: 'muted', text: `Copied ${PROFILE.email} to clipboard.` }]);
      return;
    }

    pushLines([
      { kind: 'muted', text: `command not found: ${trimmed}. Type "help" for available commands.` },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
        return;
      }
      const next = historyIdx - 1;
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    } else if (e.key === 'Escape') {
      onExit();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex flex-col bg-[#0a0a0b] font-mono-tech text-zinc-200"
      data-lenis-prevent
      onClick={() => inputRef.current?.focus()}
    >
      {/* Top chrome bar */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.08] px-5 sm:px-8">
        <div className="flex items-center gap-2.5 text-xs text-zinc-400">
          <Terminal className="h-4 w-4 text-zinc-300" />
          <span>karthik@hyderabad:~</span>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/12 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-white/25 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to GUI</span>
        </button>
      </div>

      {/* Scrollable terminal output */}
      <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
        <div className="mx-auto w-full max-w-4xl space-y-1.5 text-[13px] leading-relaxed">
          {lines.map((line) => {
            if (line.kind === 'cmd') {
              return (
                <div key={line.id} className="pt-3 text-zinc-100 first:pt-0">
                  <span className="text-zinc-500">karthik@hyd:~$ </span>
                  <span>{line.text}</span>
                </div>
              );
            }
            if (line.kind === 'heading') {
              return (
                <div key={line.id} className="pt-2 font-semibold text-white">
                  {line.text}
                </div>
              );
            }
            if (line.kind === 'muted') {
              return (
                <div key={line.id} className="text-zinc-500">
                  {line.text}
                </div>
              );
            }
            return (
              <pre key={line.id} className="whitespace-pre-wrap break-words font-mono-tech text-zinc-300">
                {line.text}
              </pre>
            );
          })}

          {/* Active prompt */}
          <div className="flex items-center gap-2 pt-3">
            <span className="shrink-0 text-zinc-500">karthik@hyd:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-label="Terminal command input"
              className="w-full bg-transparent text-zinc-100 caret-zinc-100 focus:outline-none"
            />
          </div>
          <div ref={endRef} />
        </div>
      </div>

      {/* Quick clickable command chips */}
      <div className="shrink-0 border-t border-white/[0.08] px-5 py-3 sm:px-8">
        <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center gap-2">
          <span className="mr-1 text-[10px] uppercase tracking-widest text-zinc-600">
            Quick:
          </span>
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => runCommand(chip)}
              className="rounded border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] text-zinc-400 transition hover:border-white/20 hover:text-zinc-100"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
