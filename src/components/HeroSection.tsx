import { useState } from 'react';
import type { Lang, ProjectDossier } from '../data/portfolioData';
import { PROFILE, UI_COPY } from '../data/portfolioData';

interface HeroSectionProps {
  lang: Lang;
  spineProjects: ProjectDossier[];
  onSelectProject: (slug: string) => void;
  onOpenCli: () => void;
}

export function HeroSection({
  lang,
  spineProjects,
  onSelectProject,
  onOpenCli,
}: HeroSectionProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const activeProject =
    spineProjects.find((p) => p.slug === hoveredSlug) ?? spineProjects[0];
  const copy = UI_COPY[lang].hero;

  return (
    <section
      id="top"
      className="relative mx-auto w-full max-w-[1160px] px-4 md:px-6 pt-8 pb-10 flex flex-col justify-between min-h-[calc(100svh-3.5rem)]"
    >
      {/* Top quiet status strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[var(--grey)]">
        <span>{copy.subtitle}</span>
        <span>
          {PROFILE.location[lang]} // GPA {PROFILE.gpa}
        </span>
      </div>

      {/* Main split: wordmark + concise intro left, 6 signature wireframe spines right */}
      <div className="my-auto py-8 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-10">
        <div className="lg:col-span-6 space-y-5">
          <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--grey)]">
            // {PROFILE.focusTag[lang]}
          </div>

          <h1 className="font-pixel font-bold uppercase leading-[0.84] tracking-tight">
            <span className="block text-[clamp(3rem,6.8vw,5.4rem)] text-[var(--fg)] drop-shadow-[3px_3px_0_var(--grey)]">
              Mustafa
            </span>
            <span className="block text-[clamp(3.3rem,7.6vw,6.2rem)] text-[var(--fg)] [text-shadow:3px_3px_0_rgba(148,148,149,0.45)]">
              Başaran
            </span>
          </h1>

          <p className="max-w-lg text-sm md:text-base text-[var(--fg-dim)] leading-relaxed">
            {PROFILE.headline[lang]}
          </p>

          {/* Compact hairline telemetry preview line */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[var(--fg)]/25 py-2.5 text-xs">
            <span className="truncate text-[var(--fg)]">
              <span className="text-[var(--grey)] mr-2">[{activeProject.code}]</span>
              <span className="font-bold">{activeProject.title[lang]}</span>
            </span>
            <button
              type="button"
              onClick={() => onSelectProject(activeProject.slug)}
              className="shrink-0 bg-[var(--accent)] px-2.5 py-0.5 font-bold uppercase text-[var(--bg)] hover:bg-[var(--accent-hover)] accent-glow transition-colors"
            >
              {copy.inspectCta} ↗
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase tracking-wider">
            <a
              href="#projects"
              className="inline-flex min-h-[40px] items-center border border-[var(--accent-border)] bg-[var(--accent-dim)] px-3.5 py-1.5 font-bold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)] accent-glow transition-colors"
            >
              [{UI_COPY[lang].nav.projects} ↓]
            </a>
            <a
              href="/cv/Mustafa_Basaran_CV_EN.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center border border-[var(--fg)]/45 px-3 py-1.5 text-[var(--fg)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
            >
              [CV: EN ↗]
            </a>
            <a
              href="/cv/Mustafa_Basaran_CV_TR.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center border border-[var(--fg)]/45 px-3 py-1.5 text-[var(--fg)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
            >
              [CV: TR ↗]
            </a>
            <button
              type="button"
              onClick={onOpenCli}
              className="inline-flex min-h-[40px] items-center border border-[var(--fg)]/35 px-3 py-1.5 text-[var(--grey)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
            >
              [&gt;_ Terminal]
            </button>
          </div>
        </div>

        {/* Right: 6 vertical wireframe project spines on desktop */}
        <div className="lg:col-span-6 flex flex-col items-end">
          <p className="mb-2.5 hidden lg:block text-[10px] uppercase tracking-[0.16em] text-[var(--grey)]">
            {copy.telemetryHint}
          </p>

          <div className="hidden lg:flex items-end justify-end gap-3 h-[54vh] max-h-[480px] w-full pr-1">
            {spineProjects.map((proj, idx) => {
              const isHovered = hoveredSlug === proj.slug;
              const baseTilt = proj.spineTiltDeg ?? 0;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  onMouseEnter={() => setHoveredSlug(proj.slug)}
                  onFocus={() => setHoveredSlug(proj.slug)}
                  onClick={() => onSelectProject(proj.slug)}
                  style={{
                    transform: isHovered
                      ? 'rotate(0deg) translateY(-8px)'
                      : `rotate(${baseTilt}deg)`,
                  }}
                  className={`relative h-full w-[54px] xl:w-[60px] border-2 bg-[var(--bg)]/95 spine-glow flex flex-col items-center justify-between py-3.5 px-1 transition-all duration-300 ${
                    isHovered
                      ? 'border-[var(--accent)] bg-[var(--fg)] text-[var(--bg)]'
                      : 'border-[var(--fg)] text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
                  }`}
                  aria-label={`Inspect ${proj.title[lang]}`}
                >
                  <span className="text-[10px] font-bold tracking-widest opacity-80">
                    0{idx + 1}
                  </span>

                  <span className="txt-sideways text-xs xl:text-sm font-bold tracking-wider whitespace-nowrap overflow-hidden text-ellipsis max-h-[68%]">
                    {proj.spineLabel}
                  </span>

                  <span className="text-[10px] font-pixel font-bold border border-current px-1 leading-tight">
                    SYS
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile/Tablet compact interactive 2-col spine grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full lg:hidden">
            {spineProjects.map((proj, idx) => (
              <button
                key={proj.slug}
                type="button"
                onClick={() => onSelectProject(proj.slug)}
                className="min-h-[64px] border border-[var(--fg)]/70 bg-[var(--bg)] p-3 text-left hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors"
              >
                <div className="flex items-center justify-between text-[10px] opacity-75">
                  <span>0{idx + 1} // {proj.code}</span>
                  <span>↗</span>
                </div>
                <div className="mt-1.5 font-bold text-xs uppercase leading-snug">
                  {proj.spineLabel}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="ascii-rule-double opacity-50" />
    </section>
  );
}
