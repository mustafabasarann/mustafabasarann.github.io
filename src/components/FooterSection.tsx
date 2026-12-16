import type { Lang } from '../data/portfolioData';
import { PROFILE, UI_COPY } from '../data/portfolioData';

interface FooterSectionProps {
  lang: Lang;
  onOpenCli: () => void;
}

export function FooterSection({ lang, onOpenCli }: FooterSectionProps) {
  const copy = UI_COPY[lang].footer;

  return (
    <footer
      id="contact"
      className="relative mx-auto w-full max-w-[1600px] px-4 md:px-6 pt-24 pb-10 overflow-hidden"
    >
      <div className="ascii-rule-double mb-14 opacity-60" />

      {/* 5 giant wrapping overlapping pixel-pill buttons (thenicholasong.com homage) */}
      <div className="relative z-10 flex flex-wrap items-center gap-y-4">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="footer-pill text-3xl sm:text-5xl lg:text-6xl bg-[var(--bg)]"
        >
          GITHUB
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="footer-pill text-3xl sm:text-5xl lg:text-6xl bg-[var(--bg)] sm:-ml-4"
        >
          LINKEDIN
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          className="footer-pill text-3xl sm:text-5xl lg:text-6xl bg-[var(--bg)] sm:-ml-4"
        >
          EMAIL
        </a>
        <button
          type="button"
          onClick={onOpenCli}
          className="footer-pill text-3xl sm:text-5xl lg:text-6xl bg-[var(--bg)] sm:-ml-4"
        >
          {copy.cli}
        </button>
        <a
          href="#top"
          className="footer-pill text-3xl sm:text-5xl lg:text-6xl bg-[var(--bg)] sm:-ml-4"
        >
          {copy.top}
        </a>
      </div>

      {/* Giant halftone BASARAN backdrop */}
      <div
        aria-hidden="true"
        className="relative mt-10 select-none overflow-hidden"
      >
        <div className="font-pixel font-bold uppercase text-[clamp(4.4rem,20vw,18rem)] leading-[0.76] tracking-tight text-[var(--fg)] opacity-25">
          BASARAN
        </div>
        <div className="halftone-dots absolute inset-0 pointer-events-none" />
      </div>

      {/* Copyright & terminal hint bar */}
      <div className="mt-6 border-t border-[var(--fg)]/25 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--grey)] uppercase tracking-wider">
        <span>{copy.rights}</span>
        <span>{copy.builtWith}</span>
      </div>
    </footer>
  );
}
