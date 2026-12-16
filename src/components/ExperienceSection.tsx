import { useState } from 'react';
import type { Lang } from '../data/portfolioData';
import { EXPERIENCES, UI_COPY } from '../data/portfolioData';

interface ExperienceSectionProps {
  lang: Lang;
  activeSkill: string | null;
}

export function ExperienceSection({ lang, activeSkill }: ExperienceSectionProps) {
  // Collapsed by default for a clean, compact editorial rhythm
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[lang].experience;

  const toggle = (id: string) =>
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section
      id="experience"
      className="scroll-mt-16 mx-auto w-full max-w-[1160px] px-4 md:px-6 py-8 md:py-10"
    >
      <div className="ascii-rule-double mb-6 opacity-50" />

      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-block text-xs uppercase tracking-[0.18em] text-[var(--grey)]">
            [02 // {copy.sectionTitle}]
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            {copy.typeHeader}
          </h2>
        </div>
        {activeSkill && (
          <div className="border border-[var(--accent-border)] bg-[var(--accent-dim)] px-2.5 py-1 text-xs font-bold text-[var(--accent)] uppercase accent-text-glow">
            {copy.matchingFilter}: {activeSkill}
          </div>
        )}
      </div>

      <div className="divide-y divide-[var(--fg)]/20 border-y border-[var(--fg)]/20">
        {EXPERIENCES.map((exp, idx) => {
          const isOpen = Boolean(openIds[exp.id]);
          const matchesSkill =
            !activeSkill ||
            exp.stack.some((s) => s.toLowerCase() === activeSkill.toLowerCase());

          return (
            <article
              key={exp.id}
              className={`transition-opacity ${
                matchesSkill ? 'opacity-100' : 'opacity-35'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(exp.id)}
                className="w-full min-h-[44px] py-3 md:py-3.5 px-2 text-left flex flex-col md:flex-row md:items-center justify-between gap-2.5 hover:bg-[var(--bg-elevated)]/70 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest text-[var(--grey)]">
                    <span>0{idx + 1}</span>
                    <span>//</span>
                    <span>{exp.period[lang]}</span>
                    <span>//</span>
                    <span>{exp.location[lang]}</span>
                  </div>
                  <h3 className="text-base md:text-xl font-bold uppercase">
                    <span className="highlight-title">{exp.company}</span>{' '}
                    <span className="text-[var(--fg)]">— {exp.role[lang]}</span>
                  </h3>
                  <p className="text-xs md:text-sm text-[var(--fg-dim)] max-w-3xl">
                    {exp.summary[lang]}
                  </p>
                </div>

                <span className="shrink-0 self-start md:self-center text-xs font-bold uppercase tracking-wider border border-[var(--fg)]/40 px-2.5 py-1">
                  {isOpen ? copy.collapse : copy.expand}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[var(--fg)]/15 px-3 md:px-4 py-4 space-y-3.5 bg-[var(--bg-elevated)]/35">
                  <ul className="space-y-1.5 text-xs md:text-sm leading-relaxed">
                    {exp.bullets[lang].map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-[var(--grey)] select-none">&gt;</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--fg)]/10">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`border px-1.5 py-0.5 text-[11px] uppercase ${
                            activeSkill &&
                            tech.toLowerCase() === activeSkill.toLowerCase()
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)] font-bold accent-glow'
                              : 'border-[var(--accent-border)] bg-[var(--accent-dim)] text-[var(--accent)]'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {exp.link && (
                      <a
                        href={exp.link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[36px] items-center text-xs font-bold uppercase bg-[var(--accent)] text-[var(--bg)] px-2.5 py-1 hover:bg-[var(--accent-hover)] accent-glow transition-colors"
                      >
                        [{exp.link.label} ↗]
                      </a>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
