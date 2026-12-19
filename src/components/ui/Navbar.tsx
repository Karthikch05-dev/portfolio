import { useEffect, useState } from 'react';
import { Box, Menu, X } from 'lucide-react';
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
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#0a0a0b]/85 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6 sm:px-8">
          <button
            type="button"
            onClick={() => handleNav('hero')}
            className="text-sm font-semibold tracking-tight text-zinc-100 transition hover:text-white"
          >
            {PROFILE.name}
          </button>

          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`text-sm transition-colors ${
                      isActive ? 'font-medium text-white' : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={onToggleExplore}
              title="Inspect background 3D model"
              className={`hidden items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition sm:flex ${
                exploreMode
                  ? 'border-zinc-200 bg-zinc-100 font-medium text-zinc-950'
                  : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-white'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>{exploreMode ? 'Done' : '3D'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 text-zinc-300 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div
          className="h-[1px] bg-zinc-500/70 transition-[width] duration-150"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </header>

      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 z-40 border-b border-white/[0.08] bg-[#0a0a0b]/95 px-6 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-2.5 text-left text-sm transition ${
                  activeSection === item.id ? 'font-medium text-white' : 'text-zinc-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
