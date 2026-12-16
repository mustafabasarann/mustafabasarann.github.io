import { useState } from 'react';
import type { Lang } from '../data/portfolioData';
import { EXPERIENCES, UI_COPY } from '../data/portfolioData';
import { TypewriterHeading } from './TypewriterHeading';

interface ExperienceSectionProps {
  lang: Lang;
  activeSkill: string | null;
}

export function ExperienceSection({ lang, activeSkill }: ExperienceSectionProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    intertech: true,
    kiray: true,
  });
  const copy = UI_COPY[lang].experience;

  const toggle = (id: string) =>
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section
      id="experience"
      className="relative mx-auto w-full max-w-[1600px] px-4 md:px-6 py-20"
    >
      <div className="ascii-rule-double mb-12 opacity-60" />

      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-[var(--grey)]">
            [02 // {copy.sectionTitle}]
          </span>
          <TypewriterHeading
            text={copy.typeHeader}
            className="mt-2 text-2xl md:text-4xl font-bold tracking-tight"
          />
        </div>
        {activeSkill && (
          <div className="border border-[var(--fg)] bg-[var(--grey)] px-3 py-1 text-xs font-bold text-[var(--bg)] uppercase">
            {copy.matchingFilter}: {activeSkill}
          </div>
        )}
      </div>

      <div className="space-y-5">
        {EXPERIENCES.map((exp, idx) => {
          const isOpen = Boolean(openIds[exp.id]);
          const matchesSkill =
            !activeSkill ||
            exp.stack.some((s) => s.toLowerCase() === activeSkill.toLowerCase());

          return (
            <article
              key={exp.id}
              className={`border-2 transition-all ${
                matchesSkill
                  ? 'border-[var(--fg)] bg-[var(--bg)] spine-glow opacity-100'
                  : 'border-[var(--fg)]/25 bg-[var(--bg)] opacity-45'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(exp.id)}
                className="w-full p-5 md:p-6 text-left flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[var(--bg-elevated)] transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[var(--grey)]">
                    <span>LOG_0{idx + 1}</span>
                    <span>//</span>
                    <span>{exp.period[lang]}</span>
                    <span>//</span>
                    <span>{exp.location[lang]}</span>
                  </div>
                  <h3 className="text-lg md:text-2xl font-bold uppercase">
                    <span className="highlight-title">{exp.company}</span>{' '}
                    <span className="text-[var(--fg)]">— {exp.role[lang]}</span>
                  </h3>
                  <p className="text-sm text-[var(--fg-dim)] max-w-3xl">
                    {exp.summary[lang]}
                  </p>
                </div>

                <span className="shrink-0 self-start md:self-center text-xs font-bold uppercase tracking-wider border border-[var(--fg)]/50 px-2.5 py-1">
                  {isOpen ? copy.collapse : copy.expand}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[var(--fg)]/25 px-5 md:px-6 py-5 space-y-4 bg-[var(--bg-elevated)]/40">
                  <ul className="space-y-2 text-sm md:text-base leading-relaxed">
                    {exp.bullets[lang].map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-[var(--grey)] select-none">&gt;</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--fg)]/15">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`border px-2 py-0.5 text-[11px] uppercase ${
                            activeSkill &&
                            tech.toLowerCase() === activeSkill.toLowerCase()
                              ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)] font-bold'
                              : 'border-[var(--fg)]/35 text-[var(--fg-dim)]'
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
                        className="text-xs font-bold uppercase bg-[var(--fg)] text-[var(--bg)] px-2.5 py-1 hover:bg-[var(--grey)] transition-colors"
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
