import Lenis from 'lenis';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArchiveSection } from './components/ArchiveSection';
import { CRTOverlay } from './components/CRTOverlay';
import { CursorGlow } from './components/CursorGlow';
import { ExperienceSection } from './components/ExperienceSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { ProjectsSection } from './components/ProjectsSection';
import { TerminalOverlay } from './components/TerminalOverlay';
import type { Lang } from './data/portfolioData';
import { PROJECTS } from './data/portfolioData';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [cliOpen, setCliOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const spineProjects = PROJECTS.filter((p) => p.featuredOnSpine);
  const selectedProject =
    PROJECTS.find((p) => p.slug === selectedSlug) ?? null;

  // Lenis smooth scrolling
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Freeze background Lenis + body scroll while Project Dossier or CLI Terminal is open
  useEffect(() => {
    const modalOpen = Boolean(selectedSlug || cliOpen);
    if (modalOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedSlug, cliOpen]);

  // Sync URL hash for direct project dossier deep links (#project/slug)
  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash;
      if (h.startsWith('#project/')) {
        const slug = h.replace('#project/', '');
        if (PROJECTS.some((p) => p.slug === slug)) {
          setSelectedSlug(slug);
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleSelectProject = useCallback((slug: string) => {
    setSelectedSlug(slug);
    window.history.replaceState(null, '', `#project/${slug}`);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedSlug(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', '#projects');
    }
  }, []);

  // Global CLI shortcut (` or Ctrl+K)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCliOpen((v) => !v);
      } else if (!inInput && e.key === '`') {
        e.preventDefault();
        setCliOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <CRTOverlay enabled={crtEnabled} />
      <CursorGlow />

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'tr' : 'en'))}
        onOpenCli={() => setCliOpen(true)}
      />

      <main>
        <HeroSection
          lang={lang}
          spineProjects={spineProjects}
          onSelectProject={handleSelectProject}
          onOpenCli={() => setCliOpen(true)}
        />

        <AboutSection
          lang={lang}
          activeSkill={activeSkill}
          onSelectSkill={setActiveSkill}
        />

        <ExperienceSection lang={lang} activeSkill={activeSkill} />

        <ProjectsSection
          lang={lang}
          projects={PROJECTS}
          activeSkill={activeSkill}
          onSelectProject={handleSelectProject}
        />

        <ArchiveSection lang={lang} />
      </main>

      <FooterSection lang={lang} onOpenCli={() => setCliOpen(true)} />

      <ProjectDossierModal
        project={selectedProject}
        projects={PROJECTS}
        lang={lang}
        onClose={handleCloseProject}
        onSelect={handleSelectProject}
      />

      <TerminalOverlay
        open={cliOpen}
        onClose={() => setCliOpen(false)}
        lang={lang}
        onSetLang={setLang}
        crtEnabled={crtEnabled}
        onSetCrt={setCrtEnabled}
        onOpenProject={handleSelectProject}
      />
    </div>
  );
}

export default App;
