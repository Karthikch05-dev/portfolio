import { useEffect, useState } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import { Box, Eye, Menu, Sparkles, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import type { SceneQuality } from '../../types';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  exploreMode: boolean;
  onToggleExplore: () => void;
  quality: SceneQuality;
  onToggleQuality: () => void;
  onNavigate: (id: string) => void;
}

export function Navbar({
  activeSection,
  scrollProgress,
  exploreMode,
  onToggleExplore,
  quality,
  onToggleQuality,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    if (exploreMode) onToggleExplore();
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6">
        <div
          className={`relative flex w-full max-w-6xl items-center justify-between overflow-hidden rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled
              ? 'glass-panel-strong'
              : 'border border-white/[0.06] bg-[#04060b]/45 backdrop-blur-md'
          }`}
        >
          {/* Thin top scroll progress indicator */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-sky-400 via-indigo-400 to-amber-300 transition-[width] duration-150"
            style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
          />

          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNav('hero')}
            className="group flex items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-400/35 bg-sky-400/10 font-display text-xs font-bold tracking-wider text-sky-300 transition group-hover:border-sky-300 group-hover:bg-sky-400/20">
              {PROFILE.monogram}
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-white sm:block">
              {PROFILE.name}
            </span>
          </button>

          {/* Desktop links */}
          <LayoutGroup id="primary-nav-links">
            <nav className="relative hidden items-center gap-1 md:flex" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`relative isolate rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.1]"
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Scene controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleQuality}
              title={`3D Quality: ${quality === 'high' ? 'High' : 'Eco'}`}
              className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-slate-300 transition hover:border-sky-400/40 hover:text-white sm:flex"
            >
              <Sparkles className="h-3 w-3 text-sky-400" />
              {quality === 'high' ? 'HQ' : 'Eco'}
            </button>

            <button
              type="button"
              onClick={onToggleExplore}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                exploreMode
                  ? 'border-sky-400/60 bg-sky-400/20 text-sky-100 shadow-[0_0_24px_rgba(56,189,248,0.3)]'
                  : 'border-white/10 bg-white/[0.05] text-slate-200 hover:border-sky-400/40 hover:text-white'
              }`}
            >
              {exploreMode ? <Eye className="h-3.5 w-3.5" /> : <Box className="h-3.5 w-3.5 text-sky-400" />}
              <span className="hidden sm:inline">{exploreMode ? 'Exit 3D' : 'Inspect 3D'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="glass-panel-strong fixed inset-x-4 top-20 z-40 rounded-3xl p-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                  activeSection === item.id
                    ? 'bg-sky-400/15 text-sky-200'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
}
