import { useState } from 'react';
import type { Lang, ProjectCategory } from '../data/portfolioData';
import { ARCHIVE_ITEMS, PROFILE, UI_COPY } from '../data/portfolioData';
import { ScrambleText } from './ScrambleText';
import { TypewriterHeading } from './TypewriterHeading';

interface ArchiveSectionProps {
  lang: Lang;
  onSelectProject: (slug: string) => void;
}

const CATEGORIES: { id: ProjectCategory; en: string; tr: string }[] = [
  { id: 'all', en: 'ALL', tr: 'TÜMÜ' },
  { id: 'systems-c', en: 'SYSTEMS / C / C++', tr: 'SİSTEM / C / C++' },
  { id: 'coursework', en: 'DSL & COURSEWORK', tr: 'DSL & DERSLER' },
];

export function ArchiveSection({ lang, onSelectProject }: ArchiveSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const copy = UI_COPY[lang].archive;

  const visibleItems = ARCHIVE_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter,
  );

  return (
    <section
      id="archive"
      className="relative mx-auto w-full max-w-[1600px] px-4 md:px-6 py-20"
    >
      <div className="ascii-rule-double mb-12 opacity-60" />

      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <TypewriterHeading
          text={copy.typeHeader}
          className="text-2xl md:text-4xl font-bold tracking-tight"
        />

        <div className="flex flex-wrap gap-2 text-xs uppercase">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              className={`border px-2.5 py-1 transition-colors ${
                filter === c.id
                  ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)] font-bold'
                  : 'border-[var(--fg)]/45 text-[var(--fg)] hover:bg-[var(--grey)] hover:text-[var(--bg)]'
              }`}
            >
              [{lang === 'en' ? c.en : c.tr}]
            </button>
          ))}
        </div>
      </div>

      {/* Square-style ASCII-bordered cards matching thenicholasong.com miniblog-card */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="ascii-card group flex flex-col justify-between p-6 min-h-[280px] transition-transform duration-200 hover:-translate-y-1"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs text-[var(--grey)] uppercase tracking-wider">
                <span>{item.course}</span>
                <span>{item.date}</span>
              </div>

              <h3 className="text-base md:text-lg font-bold uppercase leading-snug">
                <span className="highlight-title">{item.title[lang]}</span>
              </h3>

              <p className="text-sm text-[var(--fg-dim)] leading-relaxed">
                {item.excerpt[lang]}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-2 pt-2">
              <div className="flex flex-wrap gap-1.5 text-[10px] uppercase text-[var(--grey)]">
                {item.tags.map((t) => (
                  <span key={t} className="border border-[var(--fg)]/25 px-1.5 py-0.5">
                    {t}
                  </span>
                ))}
              </div>

              {/* [↗] cutout overlapping the bottom ==== ASCII border */}
              <div className="relative z-10 flex items-center gap-2 bg-[var(--bg)] pl-2">
                {item.dossierSlug && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(item.dossierSlug!)}
                    className="border border-[var(--fg)]/60 px-2 py-0.5 text-xs uppercase hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors"
                  >
                    [INFO]
                  </button>
                )}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${item.title[lang]} on GitHub`}
                  className="bg-[var(--bg)] px-1.5 py-0.5 text-sm font-bold hover:bg-[var(--grey)] hover:text-[var(--bg)] transition-colors"
                >
                  [↗]
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <a
          href={`${PROFILE.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-block px-3 py-1.5 text-base md:text-lg font-bold uppercase hover:bg-[var(--grey)] hover:text-[var(--bg)] transition-colors"
        >
          <ScrambleText text={copy.viewAll} />
        </a>
      </div>
    </section>
  );
}
