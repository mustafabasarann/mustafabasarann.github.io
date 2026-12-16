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
      className="scroll-mt-16 mx-auto w-full max-w-[1160px] px-4 md:px-6 pt-8 pb-6 overflow-hidden"
    >
      <div className="ascii-rule-double mb-6 opacity-50" />

      {/* 5 overlapping pixel-pill buttons fitting cleanly on 1 desktop row */}
      <div className="relative z-10 flex flex-wrap items-center gap-y-3">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="footer-pill text-2xl sm:text-3xl lg:text-[2.45rem] bg-[var(--bg)]"
        >
          GITHUB
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="footer-pill text-2xl sm:text-3xl lg:text-[2.45rem] bg-[var(--bg)] sm:-ml-3"
        >
          LINKEDIN
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          className="footer-pill text-2xl sm:text-3xl lg:text-[2.45rem] bg-[var(--bg)] sm:-ml-3"
        >
          EMAIL
        </a>
        <button
          type="button"
          onClick={onOpenCli}
          className="footer-pill text-2xl sm:text-3xl lg:text-[2.45rem] bg-[var(--bg)] sm:-ml-3"
        >
          {copy.cli}
        </button>
        <a
          href="#top"
          className="footer-pill text-2xl sm:text-3xl lg:text-[2.45rem] bg-[var(--bg)] sm:-ml-3"
        >
          {copy.top}
        </a>
      </div>

      {/* Subtle compact halftone BASARAN watermark */}
      <div aria-hidden="true" className="relative mt-6 select-none overflow-hidden">
        <div className="font-pixel font-bold uppercase text-[clamp(3.2rem,13vw,9.5rem)] leading-[0.8] tracking-tight text-[var(--fg)] opacity-15">
          BASARAN
        </div>
        <div className="halftone-dots absolute inset-0 pointer-events-none" />
      </div>

      {/* Copyright, CV downloads & terminal hint bar */}
      <div className="mt-4 border-t border-[var(--fg)]/20 pt-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[var(--grey)] uppercase tracking-wider">
        <span>{copy.rights}</span>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/cv/Mustafa_Basaran_CV_EN.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
          >
            [CV EN ↗]
          </a>
          <a
            href="/cv/Mustafa_Basaran_CV_TR.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
          >
            [CV TR ↗]
          </a>
          <span className="hidden md:inline">{copy.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}
