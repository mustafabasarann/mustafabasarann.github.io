import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Lang, ThemeMode } from '../data/portfolioData';
import { UI_COPY } from '../data/portfolioData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  theme: ThemeMode;
  onCycleTheme: () => void;
  onOpenCli: () => void;
}

const SECTION_IDS = ['about', 'experience', 'projects', 'archive', 'contact'];

export function Navbar({
  lang,
  onToggleLang,
  theme,
  onCycleTheme,
  onOpenCli,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const copy = UI_COPY[lang].nav;

  const links = [
    { href: '#about', label: copy.about },
    { href: '#experience', label: copy.experience },
    { href: '#projects', label: copy.projects },
    { href: '#archive', label: copy.archive },
    { href: '#contact', label: copy.contact },
  ];

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    els.forEach((el) => obs.observe(el));

    const onScroll = () => {
      if (window.scrollY < 180) setActiveHref('');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 left-0 right-0 z-[1000] border-b border-[var(--fg)]/15 bg-[var(--bg)]/92 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between px-4 md:px-6 text-sm">
        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          {links.map((l) => {
            const isActive = activeHref === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setActiveHref(l.href)}
                className={`relative inline-block px-2 py-1 border-b transition-colors ${
                  isActive
                    ? 'border-[var(--accent)] text-[var(--accent)] accent-text-glow'
                    : 'border-transparent text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--accent-dim)] hover:text-[var(--accent)]'
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile brand / menu trigger */}
        <div className="flex md:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--fg)]/45 text-[var(--fg)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <a
            href="#top"
            className="text-xs font-bold tracking-widest uppercase hover:text-[var(--accent)] transition-colors"
          >
            MB // GTU
          </a>
        </div>

        {/* Streamlined 3 utility controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs uppercase tracking-wider">
          <button
            type="button"
            onClick={onToggleLang}
            title="Switch language EN / TR"
            className="min-h-[40px] sm:min-h-[30px] border border-[var(--fg)]/40 px-2.5 py-1 hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
          >
            [{lang === 'en' ? 'EN|tr' : 'en|TR'}]
          </button>
          <button
            type="button"
            onClick={onCycleTheme}
            title="Cycle CRT phosphor theme"
            className="hidden sm:inline-flex min-h-[30px] items-center border border-[var(--fg)]/40 px-2.5 py-1 hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
          >
            [{theme.toUpperCase()}]
          </button>
          <button
            type="button"
            onClick={onOpenCli}
            title="Open Interactive Terminal (Ctrl+K)"
            className="min-h-[40px] sm:min-h-[30px] border border-[var(--accent)] bg-[var(--accent)] px-2.5 py-1 font-bold text-[var(--bg)] hover:bg-[var(--accent-hover)] accent-glow transition-colors"
          >
            [&gt;_ CLI]
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-[var(--fg)]/20 bg-[var(--bg)] px-4 py-3 flex flex-col gap-1 text-sm uppercase">
          {links.map((l) => {
            const isActive = activeHref === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={() => {
                  setActiveHref(l.href);
                  setMobileOpen(false);
                }}
                className={`flex min-h-[44px] items-center border-b border-[var(--fg)]/10 transition-colors ${
                  isActive
                    ? 'text-[var(--accent)] accent-text-glow'
                    : 'hover:text-[var(--accent)]'
                }`}
              >
                &gt; {l.label}
              </a>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={onCycleTheme}
              className="min-h-[44px] border border-[var(--fg)]/45 px-3 text-xs uppercase hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              [THEME: {theme.toUpperCase()}]
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
