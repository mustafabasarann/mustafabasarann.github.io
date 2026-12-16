import { useEffect, useRef, useState } from 'react';

interface TypewriterHeadingProps {
  text: string;
  className?: string;
}

export function TypewriterHeading({ text, className = '' }: TypewriterHeadingProps) {
  const [shown, setShown] = useState(text);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setShown(text);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [text]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    setShown('');
    const id = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [started, text]);

  return (
    <h2 ref={ref} className={className}>
      {shown}
      <span className="inline-block w-[0.55ch] animate-pulse bg-[var(--fg)] text-transparent ml-1 select-none">
        _
      </span>
    </h2>
  );
}
