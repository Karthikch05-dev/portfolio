import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Box,
  Copy,
  FileCode2,
  FolderOpen,
  Mail,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE, PROJECTS } from '../../data/profile';
import type { ProjectItem } from '../../types';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  icon: typeof ArrowRight;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onToggleTerminal: () => void;
  onToggleExplore: () => void;
  onCopy: (text: string, label: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onSelectProject,
  onToggleTerminal,
  onToggleExplore,
  onCopy,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const navActions: CommandAction[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigate',
      label: `Go to ${item.label}`,
      hint: `#${item.id}`,
      keywords: item.label.toLowerCase(),
      icon: ArrowRight,
      run: () => onNavigate(item.id),
    }));

    const modeActions: CommandAction[] = [
      {
        id: 'mode-terminal',
        group: 'Modes',
        label: 'Open interactive CLI terminal',
        hint: 'shell',
        keywords: 'cli terminal bash shell console',
        icon: Terminal,
        run: () => onToggleTerminal(),
      },
      {
        id: 'mode-3d',
        group: 'Modes',
        label: 'Inspect 3D geometry freely',
        hint: 'orbit',
        keywords: '3d orbit inspect scene',
        icon: Box,
        run: () => onToggleExplore(),
      },
    ];

    const contactActions: CommandAction[] = [
      {
        id: 'copy-email',
        group: 'Contact',
        label: 'Copy email address',
        hint: PROFILE.email,
        keywords: 'email mail contact copy',
        icon: Copy,
        run: () => onCopy(PROFILE.email, 'Email copied'),
      },
      {
        id: 'copy-phone',
        group: 'Contact',
        label: 'Copy phone number',
        hint: PROFILE.phoneDisplay,
        keywords: 'phone call number copy mobile',
        icon: Copy,
        run: () => onCopy(PROFILE.phoneDisplay, 'Phone number copied'),
      },
      {
        id: 'open-github',
        group: 'Contact',
        label: 'Open GitHub profile',
        hint: PROFILE.handle,
        keywords: 'github code repos',
        icon: FileCode2,
        run: () => window.open(PROFILE.githubUrl, '_blank', 'noreferrer'),
      },
      {
        id: 'open-linkedin',
        group: 'Contact',
        label: 'Open LinkedIn profile',
        hint: `${PROFILE.connections} · ${PROFILE.followers} followers`,
        keywords: 'linkedin social profile',
        icon: Mail,
        run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noreferrer'),
      },
    ];

    const projectActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: p.year,
      keywords: `${p.title} ${p.tagline} ${p.tech.join(' ')} ${p.categories.join(' ')}`.toLowerCase(),
      icon: FolderOpen,
      run: () => onSelectProject(p),
    }));

    return [...modeActions, ...navActions, ...projectActions, ...contactActions];
  }, [onCopy, onNavigate, onSelectProject, onToggleExplore, onToggleTerminal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.keywords?.includes(q) ?? false)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setSelectedIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        const action = filtered[selectedIndex];
        onClose();
        action.run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filtered, onClose, open, selectedIndex]);

  if (!open) return null;

  const grouped = filtered.reduce<Record<string, { item: CommandAction; idx: number }[]>>(
    (acc, item, idx) => {
      if (!acc[item.group]) acc[item.group] = [];
      acc[item.group].push({ item, idx });
      return acc;
    },
    {}
  );

  return (
    <div
      className="fixed inset-0 z-[95] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      data-lenis-prevent
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/12 bg-[#111113] shadow-2xl"
      >
        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 text-zinc-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, project, or section…"
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded border border-white/10 p-1 text-zinc-500 transition hover:text-zinc-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-zinc-500">
              No matching commands for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            Object.entries(grouped).map(([group, entries]) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-zinc-500">
                  {group}
                </div>
                {entries.map(({ item, idx }) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        onClose();
                        item.run();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                        active
                          ? 'bg-white/[0.08] text-white'
                          : 'text-zinc-300 hover:bg-white/[0.05]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.hint && (
                        <span className="shrink-0 font-mono-tech text-[11px] text-zinc-500">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Keyboard legend */}
        <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2 font-mono-tech text-[10px] text-zinc-500">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
