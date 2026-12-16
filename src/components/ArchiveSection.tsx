import { useState } from 'react';
import type { Lang, ProjectCategory } from '../data/portfolioData';
import { ARCHIVE_ITEMS, PROFILE, UI_COPY } from '../data/portfolioData';
import { ScrambleText } from './ScrambleText';

interface ArchiveSectionProps {
  lang: Lang;
}

const CATEGORIES: { id: ProjectCategory; en: string; tr: string }[] = [
  { id: 'all', en: 'ALL', tr: 'TÜMÜ' },
  { id: 'systems-c', en: 'SYSTEMS / C / C++', tr: 'SİSTEM / C / C++' },
  { id: 'coursework', en: 'DSL & COURSEWORK', tr: 'DSL & DERSLER' },
];

export function ArchiveSection({ lang }: ArchiveSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const copy = UI_COPY[lang].archive;

  const visibleItems = ARCHIVE_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter,
  );

  return (
    <section
      id="archive"
      className="scroll-mt-16 mx-auto w-full max-w-[1160px] px-4 md:px-6 py-8 md:py-10"
    >
      <div className="ascii-rule-double mb-6 opacity-50" />

      <div className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-3">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
          {copy.typeHeader}
        </h2>

        <div className="flex flex-wrap gap-2 text-xs uppercase">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              className={`min-h-[40px] sm:min-h-[30px] border px-2.5 py-1 transition-colors ${
                filter === c.id
                  ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)] font-bold'
                  : 'border-[var(--fg)]/40 text-[var(--fg)] hover:bg-[var(--grey)] hover:text-[var(--bg)]'
              }`}
            >
              [{lang === 'en' ? c.en : c.tr}]
            </button>
          ))}
        </div>
      </div>

      {/* Compact ASCII-bordered archive cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="ascii-card flex flex-col justify-between p-4 min-h-[168px] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--grey)] uppercase tracking-wider">
                <span>{item.course}</span>
                <span>{item.date}</span>
              </div>

              <h3 className="text-sm md:text-base font-bold uppercase leading-snug">
                <span className="highlight-title">{item.title[lang]}</span>
              </h3>

              <p className="text-xs md:text-sm text-[var(--fg-dim)] leading-relaxed">
                {item.excerpt[lang]}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap gap-1 text-[10px] uppercase text-[var(--grey)]">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-[var(--fg)]/20 px-1.5 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${item.title[lang]} on GitHub`}
                className="relative z-10 inline-flex min-h-[38px] min-w-[38px] items-center justify-center bg-[var(--bg)] px-2 text-sm font-bold hover:bg-[var(--grey)] hover:text-[var(--bg)] transition-colors"
              >
                [↗]
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-7 flex justify-end">
        <a
          href={`${PROFILE.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[40px] items-center px-3 py-1 text-sm md:text-base font-bold uppercase hover:bg-[var(--grey)] hover:text-[var(--bg)] transition-colors"
        >
          <ScrambleText text={copy.viewAll} />
        </a>
      </div>
    </section>
  );
}
