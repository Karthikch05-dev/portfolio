import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { SceneCanvas } from './components/three/SceneCanvas';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/ui/Hero';
import { AboutSection } from './components/ui/AboutSection';
import { ExperienceSection } from './components/ui/ExperienceSection';
import { ProjectsSection } from './components/ui/ProjectsSection';
import { SkillsSection } from './components/ui/SkillsSection';
import { CredentialsSection } from './components/ui/CredentialsSection';
import { ContactSection } from './components/ui/ContactSection';
import { ProjectModal } from './components/ui/ProjectModal';
import { CommandPalette } from './components/ui/CommandPalette';
import { TerminalMode } from './components/ui/TerminalMode';
import { Toast } from './components/ui/Toast';
import { NAV_ITEMS } from './data/profile';
import type { ProjectItem, SceneQuality, SkillDomainId } from './types';

export default function App() {
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const lenisRef = useRef<Lenis | null>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [activeDomain, setActiveDomain] = useState<SkillDomainId | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [exploreMode, setExploreMode] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [quality, setQuality] = useState<SceneQuality>('high');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) setQuality('eco');

    const lenis = new Lenis({
      duration: prefersReduced ? 0 : 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const updateScrollMetrics = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollRef.current = progress;
      setScrollProgress(progress);

      const pivot = window.scrollY + window.innerHeight * 0.35;
      let current = '';
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= pivot) {
          current = NAV_ITEMS[i].id;
          break;
        }
      }
      setActiveSection(current);
    };

    lenis.on('scroll', updateScrollMetrics);
    updateScrollMetrics();

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    window.addEventListener('resize', updateScrollMetrics, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateScrollMetrics);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (exploreMode || paletteOpen || terminalOpen) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [exploreMode, paletteOpen, terminalOpen]);

  const navigateTo = useCallback((id: string) => {
    setTerminalOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -24, duration: 0.9 });
    else el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.0 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopy = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setToast(label);
    window.setTimeout(() => setToast(null), 2400);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#0a0a0b] text-[#f4f4f5]">
      <SceneCanvas
        scrollRef={scrollRef}
        mouseRef={mouseRef}
        activeDomain={activeDomain}
        exploreMode={exploreMode}
        quality={quality}
      />

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        exploreMode={exploreMode}
        onToggleExplore={() => setExploreMode((prev) => !prev)}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        quality={quality}
        onToggleQuality={() => setQuality((q) => (q === 'high' ? 'eco' : 'high'))}
        onNavigate={navigateTo}
      />

      {exploreMode && (
        <div className="pointer-events-none fixed bottom-8 left-1/2 z-40 -translate-x-1/2">
          <div className="pointer-events-auto flex items-center gap-3 rounded-lg border border-white/15 bg-[#111113]/95 px-4 py-2 text-xs text-zinc-300 backdrop-blur-md">
            <span>Drag to orbit · Scroll to zoom</span>
            <button
              type="button"
              onClick={() => setExploreMode(false)}
              className="rounded-md bg-zinc-100 px-2.5 py-1 font-medium text-zinc-950 transition hover:bg-white"
            >
              Done
            </button>
          </div>
        </div>
      )}

      <main
        className={`relative z-10 transition-opacity duration-300 ${
          exploreMode ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <Hero
          onNavigate={navigateTo}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsSection activeDomain={activeDomain} onChangeDomain={setActiveDomain} />
        <CredentialsSection />
        <ContactSection onCopy={handleCopy} onScrollTop={scrollToTop} />
      </main>

      {terminalOpen && (
        <TerminalMode
          onExit={() => setTerminalOpen(false)}
          onSelectProject={setSelectedProject}
          onCopy={handleCopy}
        />
      )}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigateTo}
        onSelectProject={setSelectedProject}
        onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
        onToggleExplore={() => setExploreMode((prev) => !prev)}
        onCopy={handleCopy}
      />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <Toast message={toast} />
    </div>
  );
}
