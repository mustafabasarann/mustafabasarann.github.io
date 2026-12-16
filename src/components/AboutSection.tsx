import type { Lang, ThemeMode } from '../data/portfolioData';
import { PROFILE, SKILL_GROUPS, UI_COPY } from '../data/portfolioData';
import { DitherPortraitCanvas } from './DitherPortraitCanvas';
import { TypewriterHeading } from './TypewriterHeading';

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

  return (
    <section
      id="about"
      className="relative mx-auto w-full max-w-[1600px] px-4 md:px-6 py-20 md:py-28"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left editorial column */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-3">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[var(--grey)]">
              [01 // {copy.sectionTitle}]
            </span>
            <TypewriterHeading
              text={copy.typeHeader}
              className="text-2xl md:text-4xl font-bold tracking-tight"
            />
          </div>

          <p className="text-base md:text-lg leading-relaxed text-[var(--fg)] max-w-2xl">
            {PROFILE.bio[lang]}
          </p>

          {/* Academic & Personal metadata grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y-2 border-[var(--fg)]/35 py-5 text-sm">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-[var(--grey)]">
                {PROFILE.university[lang]}
              </div>
              <div className="mt-1 font-bold">{PROFILE.degree[lang]}</div>
              <div className="text-xs text-[var(--fg-dim)]">{PROFILE.period}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-widest text-[var(--grey)]">
                {copy.gpaLabel}
              </div>
              <div className="mt-1 font-bold">{PROFILE.gpa}</div>
              <div className="text-xs text-[var(--fg-dim)]">{PROFILE.location[lang]}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-widest text-[var(--grey)]">
                {copy.langLabel}
              </div>
              <div className="mt-1 font-bold text-xs md:text-sm">
                {PROFILE.languages[lang]}
              </div>
            </div>
          </div>

          {/* Interactive Clickable Skill Matrix */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm md:text-base font-bold uppercase tracking-wider">
                  {copy.skillsHeading}
                </h3>
                <p className="text-xs text-[var(--grey)]">{copy.skillsHint}</p>
              </div>
              {activeSkill && (
                <button
                  type="button"
                  onClick={() => onSelectSkill(null)}
                  className="bg-[var(--fg)] px-2.5 py-1 text-xs font-bold text-[var(--bg)] hover:bg-[var(--grey)]"
                >
                  [{activeSkill}] × {copy.clearFilter}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="border border-[var(--fg)]/35 bg-[var(--bg-elevated)]/60 p-3.5"
                >
                  <div className="mb-2 text-xs font-bold uppercase tracking-widest text-[var(--grey)]">
                    // {group.label[lang]}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => {
                      const isActive = activeSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => onSelectSkill(isActive ? null : skill)}
                          className={`border px-2 py-0.5 text-xs transition-colors ${
                            isActive
                              ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)] font-bold'
                              : 'border-[var(--fg)]/35 text-[var(--fg)] hover:bg-[var(--grey)] hover:text-[var(--bg)]'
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

        {/* Right sticky live dithered / ASCII portrait */}
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <DitherPortraitCanvas lang={lang} theme={theme} />
        </div>
      </div>
    </section>
  );
}
