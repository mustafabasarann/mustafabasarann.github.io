import { useState } from 'react';
import type { Lang, ProjectDossier } from '../data/portfolioData';
import { PROFILE, UI_COPY } from '../data/portfolioData';

interface HeroSectionProps {
  lang: Lang;
  spineProjects: ProjectDossier[];
  onSelectProject: (slug: string) => void;
}

export function HeroSection({
  lang,
  spineProjects,
  onSelectProject,
}: HeroSectionProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const activeProject =
    spineProjects.find((p) => p.slug === hoveredSlug) ?? spineProjects[0];
  const copy = UI_COPY[lang].hero;

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full pt-20 pb-10 px-4 md:px-6 flex flex-col justify-between overflow-hidden"
    >
      {/* Top status bar */}
      <div className="mx-auto w-full max-w-[1600px] flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.14em] text-[var(--grey)]">
        <span>{copy.subtitle}</span>
        <span>
          {PROFILE.location[lang]} // GPA {PROFILE.gpa}
        </span>
      </div>

      {/* Main split: massive pixel wordmark left + 6 wireframe project spines right */}
      <div className="mx-auto w-full max-w-[1600px] my-auto py-8 grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
        {/* Left: Massive pixel-block MUSTAFA BASARAN display typography */}
        <div className="lg:col-span-6 relative z-10 select-none">
          <div className="mb-4 inline-block border border-[var(--fg)]/40 px-2.5 py-1 text-xs uppercase tracking-widest text-[var(--fg-dim)]">
            {PROFILE.focusTag[lang]}
          </div>

          <h1 className="font-pixel font-bold uppercase leading-[0.82] tracking-tight">
            <span className="block text-[clamp(3.3rem,8.4vw,7.4rem)] text-[var(--fg)] drop-shadow-[3px_3px_0_var(--grey)]">
              Mustafa
            </span>
            <span className="block text-[clamp(3.6rem,9.5vw,8.6rem)] text-[var(--fg)] [text-shadow:4px_4px_0_rgba(148,148,149,0.45)]">
              Başaran
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm md:text-base text-[var(--fg-dim)] leading-relaxed">
            {PROFILE.headline[lang]}
          </p>

          {/* Live spine telemetry readout bar */}
          <div className="mt-6 border-2 border-[var(--fg)]/70 bg-[var(--bg)] p-3 text-xs uppercase tracking-wider spine-glow">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--grey)]">
              <span>
                [{activeProject.code}] {activeProject.categoryLabel[lang]}
              </span>
              <span>{activeProject.year}</span>
            </div>
            <div className="mt-1 flex items-center justify-between gap-3">
              <span className="font-bold text-[var(--fg)] truncate">
                {activeProject.title[lang]}
              </span>
              <button
                type="button"
                onClick={() => onSelectProject(activeProject.slug)}
                className="shrink-0 bg-[var(--grey)] px-2 py-0.5 font-bold text-[var(--bg)] hover:bg-[var(--fg)] transition-colors"
              >
                {copy.inspectCta} ↗
              </button>
            </div>
          </div>
        </div>

        {/* Right: 6 vertical 70vh wireframe book/project spines on desktop */}
        <div className="lg:col-span-6 flex flex-col items-end">
          <p className="mb-3 hidden lg:block text-[11px] uppercase tracking-[0.16em] text-[var(--grey)]">
            {copy.telemetryHint}
          </p>

          {/* Desktop vertical spines */}
          <div className="hidden lg:flex items-end justify-end gap-3 xl:gap-4 h-[66vh] max-h-[600px] w-full pr-2">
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
                      ? 'rotate(0deg) translateY(-10px)'
                      : `rotate(${baseTilt}deg)`,
                  }}
                  className={`group relative h-full w-[58px] xl:w-[68px] border-2 border-[var(--fg)] bg-[var(--bg)]/95 spine-glow flex flex-col items-center justify-between py-4 px-1.5 transition-all duration-300 ${
                    isHovered
                      ? 'bg-[var(--fg)] text-[var(--bg)] shadow-[0_0_24px_var(--glow)]'
                      : 'text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
                  }`}
                  aria-label={`Inspect ${proj.title[lang]}`}
                >
                  <span className="text-[11px] font-bold tracking-widest opacity-80">
                    0{idx + 1}
                  </span>

                  <span className="txt-sideways text-sm font-bold tracking-wider whitespace-nowrap overflow-hidden text-ellipsis max-h-[68%]">
                    {proj.spineLabel}
                  </span>

                  {/* Tiny pixel glyph badge at bottom of spine */}
                  <span className="text-xs font-pixel font-bold border border-current px-1 leading-tight">
                    {proj.visibility === 'PRIVATE' ? 'PVT' : 'SYS'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile/Tablet compact interactive spine deck */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full lg:hidden">
            {spineProjects.map((proj, idx) => (
              <button
                key={proj.slug}
                type="button"
                onClick={() => onSelectProject(proj.slug)}
                className="border-2 border-[var(--fg)] bg-[var(--bg)] p-3 text-left spine-glow hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors"
              >
                <div className="flex items-center justify-between text-[10px] opacity-75">
                  <span>0{idx + 1} // {proj.code}</span>
                  <span>↗</span>
                </div>
                <div className="mt-2 font-bold text-xs uppercase leading-snug">
                  {proj.spineLabel}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom ASCII rule */}
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="ascii-rule-double opacity-60" />
      </div>
    </section>
  );
}
