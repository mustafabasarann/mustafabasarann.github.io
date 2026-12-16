import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { Lang, ThemeMode } from '../data/portfolioData';
import { UI_COPY } from '../data/portfolioData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  crtEnabled: boolean;
  onToggleCrt: () => void;
  theme: ThemeMode;
  onCycleTheme: () => void;
  onOpenCli: () => void;
}

export function Navbar({
  lang,
  onToggleLang,
  crtEnabled,
  onToggleCrt,
  theme,
  onCycleTheme,
  onOpenCli,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[lang].nav;

  const links = [
    { href: '#about', label: copy.about },
    { href: '#experience', label: copy.experience },
    { href: '#projects', label: copy.projects },
    { href: '#archive', label: copy.archive },
    { href: '#contact', label: copy.contact },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] border-b border-[var(--fg)]/15 bg-[var(--bg)]/90 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-4 md:px-6 text-sm md:text-base">
        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-9" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative inline-block px-1 py-0.5 text-[var(--fg)] transition-colors"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[var(--grey)] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
              />
              <span className="group-hover:text-[var(--bg)] transition-colors">
                {l.label}
              </span>
            </a>
          ))}
        </nav>

        {/* Mobile brand / menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="border border-[var(--fg)]/60 p-1.5 text-[var(--fg)] hover:bg-[var(--grey)] hover:text-[var(--bg)]"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
          <a href="#top" className="text-xs font-bold tracking-widest uppercase">
            MB // GTU
          </a>
        </div>

        {/* Right utility controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs uppercase tracking-wider">
          <button
            type="button"
            onClick={onToggleLang}
            title="Switch language EN / TR"
            className="border border-[var(--fg)]/45 px-2 py-1 hover:bg-[var(--grey)] hover:text-[var(--bg)] transition-colors"
          >
            [{lang === 'en' ? 'EN|tr' : 'en|TR'}]
          </button>
          <button
            type="button"
            onClick={onCycleTheme}
            title="Cycle CRT phosphor theme"
            className="hidden sm:inline-block border border-[var(--fg)]/45 px-2 py-1 hover:bg-[var(--grey)] hover:text-[var(--bg)] transition-colors"
          >
            [{theme.toUpperCase()}]
          </button>
          <button
            type="button"
            onClick={onToggleCrt}
            title="Toggle CRT scanlines"
            className="hidden sm:inline-block border border-[var(--fg)]/45 px-2 py-1 hover:bg-[var(--grey)] hover:text-[var(--bg)] transition-colors"
          >
            [CRT:{crtEnabled ? 'ON' : 'OFF'}]
          </button>
          <button
            type="button"
            onClick={onOpenCli}
            title="Open Interactive Terminal (` or Ctrl+K)"
            className="border border-[var(--fg)] bg-[var(--fg)] px-2.5 py-1 font-bold text-[var(--bg)] hover:bg-[var(--grey)] transition-colors"
          >
            [&gt;_ CLI]
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-[var(--fg)]/20 bg-[var(--bg)] px-4 py-3 flex flex-col gap-2 text-sm uppercase">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-[var(--fg)]/10 py-1.5 hover:text-[var(--grey)]"
            >
              &gt; {l.label}
            </a>
          ))}
          <div className="flex items-center gap-2 pt-1 text-xs">
            <button
              type="button"
              onClick={onCycleTheme}
              className="border border-[var(--fg)]/45 px-2 py-1"
            >
              [THEME: {theme.toUpperCase()}]
            </button>
            <button
              type="button"
              onClick={onToggleCrt}
              className="border border-[var(--fg)]/45 px-2 py-1"
            >
              [CRT: {crtEnabled ? 'ON' : 'OFF'}]
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
