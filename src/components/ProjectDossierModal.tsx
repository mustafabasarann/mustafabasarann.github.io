import { useEffect, useRef } from 'react';
import type { Lang, ProjectDossier } from '../data/portfolioData';
import { UI_COPY } from '../data/portfolioData';
import { AsciiProjectArt } from './AsciiProjectArt';

interface ProjectDossierModalProps {
  project: ProjectDossier | null;
  projects: ProjectDossier[];
  lang: Lang;
  onClose: () => void;
  onSelect: (slug: string) => void;
}

export function ProjectDossierModal({
  project,
  projects,
  lang,
  onClose,
  onSelect,
}: ProjectDossierModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    scrollContainerRef.current?.scrollTo({ top: 0 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const copy = UI_COPY[lang].dossier;
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prevProj = projects[(idx - 1 + projects.length) % projects.length];
  const nextProj = projects[(idx + 1) % projects.length];

  return (
    <div
      ref={scrollContainerRef}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={project.title[lang]}
      className="fixed inset-0 z-[5000] overflow-y-auto overscroll-contain bg-[var(--bg)]/98 backdrop-blur-sm text-[var(--fg)]"
    >
      {/* Top sticky dossier bar */}
      <div className="sticky top-0 z-20 border-b border-[var(--fg)]/35 bg-[var(--bg)] px-4 md:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] sm:min-h-[32px] bg-[var(--accent)] px-3 py-1 text-xs md:text-sm font-bold text-[var(--bg)] hover:bg-[var(--accent-hover)] accent-glow transition-colors"
        >
          {copy.back}
        </button>

        <div className="flex items-center gap-2 text-xs uppercase">
          <button
            type="button"
            onClick={() => onSelect(prevProj.slug)}
            className="min-h-[40px] sm:min-h-[32px] border border-[var(--fg)]/45 px-2.5 py-1 hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
          >
            {copy.prev}
          </button>
          <span className="text-[var(--grey)]">
            {idx + 1}/{projects.length}
          </span>
          <button
            type="button"
            onClick={() => onSelect(nextProj.slug)}
            className="min-h-[40px] sm:min-h-[32px] border border-[var(--fg)]/45 px-2.5 py-1 hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
          >
            {copy.next}
          </button>
        </div>
      </div>

      {/* Split dossier view */}
      <div className="mx-auto max-w-[1160px] px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <aside className="lg:col-span-4 lg:sticky lg:top-20 self-start">
          <div className="border-2 border-[var(--fg)] p-5 spine-glow space-y-4 bg-[var(--bg)]">
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[var(--grey)]">
              <span>{project.code}</span>
              <span>{project.year}</span>
            </div>

            <h2 className="font-pixel text-2xl md:text-3xl font-bold uppercase leading-[0.95]">
              {project.title[lang]}
            </h2>

            <p className="text-xs md:text-sm text-[var(--fg-dim)]">
              {project.subtitle[lang]}
            </p>

            <div className="border-t border-[var(--fg)]/20 pt-3.5 space-y-2">
              <div className="text-[11px] uppercase tracking-widest text-[var(--grey)]">
                {copy.metrics}
              </div>
              {project.metrics.map((m, i) => (
                <div key={i} className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-[var(--fg-dim)]">{m.label[lang]}</span>
                  <span className="font-bold text-right">{m.value}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--fg)]/20 pt-3.5">
              <div className="mb-2 text-[11px] uppercase tracking-widest text-[var(--grey)]">
                {copy.stack}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="tech-badge px-2 py-0.5 text-[11px] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-1">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[42px] items-center justify-center w-full bg-[var(--accent)] py-2 text-center text-xs md:text-sm font-bold uppercase text-[var(--bg)] hover:bg-[var(--accent-hover)] accent-glow transition-colors"
                >
                  {copy.sourceCode}
                </a>
              ) : (
                <div className="border border-[var(--fg)]/40 p-2.5 text-center text-xs uppercase text-[var(--grey)]">
                  {copy.privateNotice}
                </div>
              )}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8 space-y-7">
          <AsciiProjectArt mode={project.asciiMode} />

          <section className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--grey)]">
              {copy.overview}
            </h3>
            <p className="text-sm md:text-base leading-relaxed">
              {project.summary[lang]}
            </p>
          </section>

          <section className="space-y-2.5 border-t border-[var(--fg)]/20 pt-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--grey)]">
              {copy.architecture}
            </h3>
            <ul className="space-y-2 text-sm md:text-base leading-relaxed">
              {project.architecture[lang].map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-[var(--grey)] font-bold">
                    [{String(i + 1).padStart(2, '0')}]
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2.5 border-t border-[var(--fg)]/20 pt-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--grey)]">
              {copy.highlights}
            </h3>
            <ul className="space-y-2 text-sm md:text-base leading-relaxed">
              {project.highlights[lang].map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-[var(--grey)]">&gt;</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
