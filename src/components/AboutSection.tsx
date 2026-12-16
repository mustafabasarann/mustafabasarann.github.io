import type { Lang, ThemeMode } from '../data/portfolioData';
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  UI_COPY,
} from '../data/portfolioData';
import { DitherPortraitCanvas } from './DitherPortraitCanvas';

interface AboutSectionProps {
  lang: Lang;
  theme: ThemeMode;
  activeSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export function AboutSection({
  lang,
  theme,
  activeSkill,
  onSelectSkill,
}: AboutSectionProps) {
  const copy = UI_COPY[lang].about;

  const matchingExpCount = activeSkill
    ? EXPERIENCES.filter((e) =>
        e.stack.some((s) => s.toLowerCase() === activeSkill.toLowerCase()),
      ).length
    : 0;
  const matchingProjCount = activeSkill
    ? PROJECTS.filter((p) =>
        p.stack.some((s) => s.toLowerCase() === activeSkill.toLowerCase()),
      ).length
    : 0;

  return (
    <section
      id="about"
      className="scroll-mt-16 mx-auto w-full max-w-[1160px] px-4 md:px-6 py-10 md:py-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left editorial column */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <span className="inline-block text-xs uppercase tracking-[0.18em] text-[var(--grey)]">
              [01 // {copy.sectionTitle}]
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              {copy.typeHeader}
            </h2>
          </div>

          <p className="text-sm md:text-base leading-relaxed text-[var(--fg)] max-w-2xl">
            {PROFILE.bio[lang]}
          </p>

          {/* Clean hairline 3-col metadata strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[var(--fg)]/20 py-4 text-sm">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-[var(--grey)]">
                {PROFILE.university[lang]}
              </div>
              <div className="mt-0.5 font-bold text-xs md:text-sm">
                {PROFILE.degree[lang]}
              </div>
              <div className="text-xs text-[var(--fg-dim)]">{PROFILE.period}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-widest text-[var(--grey)]">
                {copy.gpaLabel}
              </div>
              <div className="mt-0.5 font-bold text-xs md:text-sm">{PROFILE.gpa}</div>
              <div className="text-xs text-[var(--fg-dim)]">
                {PROFILE.location[lang]}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-widest text-[var(--grey)]">
                {copy.langLabel}
              </div>
              <div className="mt-0.5 font-bold text-xs md:text-sm">
                {PROFILE.languages[lang]}
              </div>
            </div>
          </div>

          {/* Simplified Hairline Skill Matrix */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  {copy.skillsHeading}
                </h3>
                <p className="text-xs text-[var(--grey)]">{copy.skillsHint}</p>
              </div>
              {activeSkill && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[var(--fg-dim)]">
                    {matchingExpCount} exp / {matchingProjCount} proj
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectSkill(null)}
                    className="min-h-[34px] bg-[var(--accent)] px-2.5 py-0.5 font-bold text-[var(--bg)] hover:bg-[var(--accent-hover)] accent-glow transition-colors"
                  >
                    {activeSkill} ×
                  </button>
                </div>
              )}
            </div>

            <div className="divide-y divide-[var(--fg)]/15 border-y border-[var(--fg)]/15">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="py-1.5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3"
                >
                  <span className="w-40 shrink-0 text-[11px] font-bold uppercase tracking-wider text-[var(--grey)]">
                    {group.label[lang]}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => {
                      const isActive = activeSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => onSelectSkill(isActive ? null : skill)}
                          className={`min-h-[36px] sm:min-h-0 px-2 py-0.5 text-xs transition-colors border ${
                            isActive
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)] font-bold accent-glow'
                              : 'border-[var(--accent-border)] bg-[var(--accent-dim)] text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)]'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sticky compact dithered/ASCII portrait */}
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <DitherPortraitCanvas lang={lang} theme={theme} />
        </div>
      </div>
    </section>
  );
}
