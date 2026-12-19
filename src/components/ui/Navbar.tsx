import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Box, Eye, Menu, X } from 'lucide-react';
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
    const onScroll = () => setScrolled(window.scrollY > 32);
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
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-black/85 backdrop-blur-md'
            : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Bold uppercase wordmark matching the Reel */}
          <button
            type="button"
            onClick={() => handleNav('hero')}
            className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:text-[#ff3b1d] sm:text-[15px]"
          >
            {PROFILE.name}
          </button>

          {/* Clean horizontal uppercase navigation */}
          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`relative font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                      isActive ? 'text-[#ff3b1d]' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="navUnderline"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        className="absolute -bottom-1.5 inset-x-0 h-[1.5px] bg-[#ff3b1d]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={onToggleExplore}
              title="Toggle free 3D camera orbit"
              className={`hidden items-center gap-1.5 border px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] transition sm:flex ${
                exploreMode
                  ? 'border-[#ff3b1d] bg-[#ff3b1d] text-black font-semibold'
                  : 'border-white/15 bg-black/50 text-zinc-300 hover:border-[#ff3b1d] hover:text-white'
              }`}
            >
              {exploreMode ? <Eye className="h-3 w-3" /> : <Box className="h-3 w-3 text-[#ff3b1d]" />}
              <span>{exploreMode ? 'Exit 3D' : '3D'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center border border-white/15 bg-black/60 text-white md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Razor-thin vermilion scroll progress hairline */}
        <div
          className="h-[1.5px] bg-[#ff3b1d] transition-[width] duration-150"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-0 top-16 z-40 border-b border-white/15 bg-black/95 px-6 py-5 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-3 text-left font-mono-tech text-xs uppercase tracking-[0.2em] transition ${
                  activeSection === item.id
                    ? 'text-[#ff3b1d]'
                    : 'text-zinc-300 hover:text-white'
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
