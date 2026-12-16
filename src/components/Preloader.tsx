import { useEffect, useState } from 'react';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(false);
      onDone();
      return;
    }

    const start = performance.now();
    const duration = 880;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone();
        }, 120);
      }
    };

    raf = requestAnimationFrame(tick);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        cancelAnimationFrame(raf);
        setVisible(false);
        onDone();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onDone]);

  if (!visible) return null;

  return (
    <div
      onClick={() => {
        setVisible(false);
        onDone();
      }}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--bg)] px-6 text-[var(--fg)] cursor-pointer select-none"
    >
      <div className="w-full max-w-md space-y-3 font-mono-ui text-xs uppercase tracking-[0.14em]">
        <div className="flex items-center justify-between text-[var(--fg-dim)]">
          <span>MUSTAFA.SYS // GTU-CSE</span>
          <span>{progress}%</span>
        </div>
        <div className="h-[3px] w-full bg-[var(--fg-dim)]/25 overflow-hidden">
          <div
            className="h-full bg-[var(--fg)] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-[var(--grey)]">
          <span>
            {progress < 40
              ? '> MOUNTING ASCII_UI...'
              : progress < 80
                ? '> LINKING PROJECTS & REPOS...'
                : '> CRT READY [OK]'}
          </span>
          <span>[CLICK / ESC]</span>
        </div>
      </div>
    </div>
  );
}
