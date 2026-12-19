import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Eye } from 'lucide-react';
import { SceneCanvas } from './components/three/SceneCanvas';
import { Preloader } from './components/ui/Preloader';
import { CursorGlow } from './components/ui/CursorGlow';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/ui/Hero';
import { AboutSection } from './components/ui/AboutSection';
import { ExperienceSection } from './components/ui/ExperienceSection';
import { SkillsSection } from './components/ui/SkillsSection';
import { ProjectsSection } from './components/ui/ProjectsSection';
import { CredentialsSection } from './components/ui/CredentialsSection';
import { HighlightsSection } from './components/ui/HighlightsSection';
import { BreakItSection } from './components/ui/BreakItSection';
import { ContactSection } from './components/ui/ContactSection';
import { ProjectModal } from './components/ui/ProjectModal';
import { Toast } from './components/ui/Toast';
import { NAV_ITEMS } from './data/profile';
import type { ProjectItem, SceneQuality, SkillDomainId } from './types';

export default function App() {
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const lenisRef = useRef<Lenis | null>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [activeDomain, setActiveDomain] = useState<SkillDomainId | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [exploreMode, setExploreMode] = useState(false);
  const [quality, setQuality] = useState<SceneQuality>('high');
  const [toast, setToast] = useState<string | null>(null);

  // Smooth inertial scrolling via Lenis + zero-jank progress sync
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setQuality('eco');
    }

    const lenis = new Lenis({
      duration: prefersReduced ? 0 : 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const updateScrollMetrics = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollRef.current = progress;
      setScrollProgress(progress);

      // Active nav section detection
      const pivot = window.scrollY + window.innerHeight * 0.36;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= pivot) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    lenis.on('scroll', updateScrollMetrics);
    updateScrollMetrics();

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onResize = () => updateScrollMetrics();
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Subtle mouse parallax tracking
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  // Pause Lenis scroll when inspecting 3D scene freely
  useEffect(() => {
    if (!lenisRef.current) return;
    if (exploreMode) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [exploreMode]);

  const navigateTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.25 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-black text-white">
      <Preloader />

      {/* Persistent full-viewport WebGL 3D world */}
      <SceneCanvas
        scrollRef={scrollRef}
        mouseRef={mouseRef}
        activeDomain={activeDomain}
        exploreMode={exploreMode}
        quality={quality}
      />

      <CursorGlow />

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        exploreMode={exploreMode}
        onToggleExplore={() => setExploreMode((prev) => !prev)}
        quality={quality}
        onToggleQuality={() => setQuality((q) => (q === 'high' ? 'eco' : 'high'))}
        onNavigate={navigateTo}
      />

      {/* Interactive 3D explore overlay prompt */}
      {exploreMode && (
        <div className="pointer-events-none fixed bottom-8 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-3">
          <div className="pointer-events-auto flex items-center gap-4 border border-white/15 bg-black/90 px-5 py-2.5 text-xs text-zinc-200 backdrop-blur-md">
            <span className="font-mono-tech uppercase tracking-wider text-[#ff3b1d]">
              Drag to orbit · Scroll to zoom
            </span>
            <button
              type="button"
              onClick={() => setExploreMode(false)}
              className="inline-flex items-center gap-1.5 bg-[#ff3b1d] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-black transition hover:bg-white"
            >
              <Eye className="h-3.5 w-3.5" />
              Back to site
            </button>
          </div>
        </div>
      )}

      {/* Smoothly fading content layer when user enters Inspect 3D mode */}
      <main
        className={`relative z-10 transition-opacity duration-500 ${
          exploreMode ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <Hero onNavigate={navigateTo} />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection
          activeDomain={activeDomain}
          onChangeDomain={setActiveDomain}
        />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <CredentialsSection />
        <HighlightsSection />
        <BreakItSection />
        <ContactSection onCopy={handleCopy} onScrollTop={scrollToTop} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <Toast message={toast} />
    </div>
  );
}
