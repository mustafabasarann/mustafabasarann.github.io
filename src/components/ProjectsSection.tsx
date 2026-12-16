import type { Lang, ProjectDossier } from '../data/portfolioData';
import { UI_COPY } from '../data/portfolioData';

interface ProjectsSectionProps {
  lang: Lang;
  projects: ProjectDossier[];
  activeSkill: string | null;
  onSelectProject: (slug: string) => void;
}

export function ProjectsSection({
  lang,
  projects,
  activeSkill,
  onSelectProject,
}: ProjectsSectionProps) {
  const copy = UI_COPY[lang].projects;

  return (
    <section
      id="projects"
      className="scroll-mt-16 mx-auto w-full max-w-[1160px] px-4 md:px-6 py-8 md:py-10 overflow-hidden"
    >
      <div className="ascii-rule-double mb-6 opacity-50" />

      {/* Compact Halftone PROJECTS Backdrop */}
      <div className="relative mb-5">
        <div
          aria-hidden="true"
          className="relative select-none overflow-hidden py-0.5"
        >
          <div className="font-pixel font-bold uppercase text-[clamp(2.8rem,8.5vw,6.8rem)] leading-[0.8] tracking-tight text-[var(--fg)] opacity-15">
            {copy.backdropWord}
          </div>
          <div className="halftone-dots absolute inset-0 pointer-events-none" />
        </div>

        <div className="relative z-10 -mt-4 md:-mt-7 flex flex-col md:flex-row md:items-end justify-between gap-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            {copy.typeHeader}
          </h2>
          <p className="text-xs text-[var(--grey)] max-w-md">{copy.subtitle}</p>
        </div>
      </div>

      {/* Compact 2-column grid on desktop, single column on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {projects.map((proj) => {
          const matchesSkill =
            !activeSkill ||
            proj.stack.some((s) => s.toLowerCase() === activeSkill.toLowerCase());

          return (
            <button
              key={proj.slug}
              type="button"
              onClick={() => onSelectProject(proj.slug)}
              className={`group w-full border border-[var(--fg)]/40 bg-[var(--bg)] p-3.5 md:p-4 text-left flex flex-col justify-between gap-3 transition-all duration-200 hover:border-[var(--fg)] hover:bg-[var(--bg-elevated)] ${
                matchesSkill ? 'opacity-100' : 'opacity-35'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-widest text-[var(--grey)]">
                  <span>
                    {proj.code} // {proj.categoryLabel[lang]}
                  </span>
                  <span>{proj.year}</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight text-[var(--fg)]">
                  {proj.title[lang]}
                </h3>
                <p className="text-xs text-[var(--fg-dim)] leading-relaxed line-clamp-2">
                  {proj.subtitle[lang]}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--fg)]/15">
                <div className="flex flex-wrap gap-1 text-[10px] uppercase">
                  {proj.stack.slice(0, 4).map((t) => (
                    <span key={t} className="tech-badge px-1.5 py-0.5">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="shrink-0 border border-[var(--accent-border)] bg-[var(--accent-dim)] text-[var(--accent)] text-xs font-bold uppercase px-2 py-1 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--bg)] group-hover:shadow-[0_0_12px_rgba(0,240,255,0.28)] transition-colors">
                  {copy.openDossier}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
