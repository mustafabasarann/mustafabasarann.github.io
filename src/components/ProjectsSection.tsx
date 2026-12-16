import type { Lang, ProjectDossier } from '../data/portfolioData';
import { UI_COPY } from '../data/portfolioData';
import { TypewriterHeading } from './TypewriterHeading';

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
      className="relative mx-auto w-full max-w-[1600px] px-4 md:px-6 py-24 overflow-hidden"
    >
      <div className="ascii-rule-double mb-12 opacity-60" />

      {/* Giant Halftone PROJECTS Backdrop (Nicholas Ong BOOKS section homage) */}
      <div className="relative mb-12">
        <div
          aria-hidden="true"
          className="relative select-none overflow-hidden py-2"
        >
          <div className="font-pixel font-bold uppercase text-[clamp(4rem,17vw,15rem)] leading-[0.78] tracking-tight text-[var(--fg)] opacity-20">
            {copy.backdropWord}
          </div>
          <div className="halftone-dots absolute inset-0 pointer-events-none" />
        </div>

        <div className="relative z-10 -mt-8 md:-mt-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <TypewriterHeading
            text={copy.typeHeader}
            className="text-2xl md:text-4xl font-bold tracking-tight"
          />
          <p className="text-xs md:text-sm text-[var(--grey)] max-w-md">
            {copy.subtitle}
          </p>
        </div>
      </div>

      {/* Stacked full-width horizontal outlined project bars */}
      <div className="space-y-4">
        {projects.map((proj, idx) => {
          const matchesSkill =
            !activeSkill ||
            proj.stack.some((s) => s.toLowerCase() === activeSkill.toLowerCase());
          const tilt =
            idx === 0 ? '-rotate-[1deg] md:ml-8' : idx === 1 ? 'rotate-[0.6deg] md:mr-8' : '';

          return (
            <button
              key={proj.slug}
              type="button"
              onClick={() => onSelectProject(proj.slug)}
              className={`group w-full border-2 border-[var(--fg)] bg-[var(--bg)]/95 p-5 md:p-7 text-left spine-glow transition-all duration-300 hover:rotate-0 hover:bg-[var(--fg)] hover:text-[var(--bg)] ${tilt} ${
                matchesSkill ? 'opacity-100' : 'opacity-40'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest opacity-75">
                    <span>{proj.code}</span>
                    <span>//</span>
                    <span>{proj.categoryLabel[lang]}</span>
                    <span>//</span>
                    <span>{proj.year}</span>
                    {proj.visibility === 'PRIVATE' && (
                      <span className="border border-current px-1.5 py-0.2 text-[10px]">
                        {copy.privateTag}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl md:text-3xl font-bold uppercase tracking-tight">
                    {proj.title[lang]}
                  </h3>
                  <p className="text-xs md:text-sm opacity-80 max-w-3xl">
                    {proj.subtitle[lang]}
                  </p>
                </div>

                <div className="flex flex-wrap lg:flex-col lg:items-end justify-between gap-2 shrink-0">
                  <span className="text-xs md:text-sm font-bold uppercase tracking-wider bg-[var(--grey)] text-[var(--bg)] px-2.5 py-1 group-hover:bg-[var(--bg)] group-hover:text-[var(--fg)] transition-colors">
                    {copy.openDossier}
                  </span>
                  <div className="flex flex-wrap gap-1 text-[10px] uppercase opacity-75">
                    {proj.stack.slice(0, 4).map((t) => (
                      <span key={t} className="border border-current/40 px-1.5 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
