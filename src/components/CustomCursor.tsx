import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px) and (pointer: fine)');
    const update = () => {
      setActive(mq.matches);
      document.body.classList.toggle('custom-cursor-active', mq.matches);
    };
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!active) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, summary'),
      );
      setHoveringInteractive(interactive);
    };

    const onLeave = () => setPos({ x: -100, y: -100 });

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [active]);

  if (!active || pos.x < 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9998] transition-transform duration-75"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${hoveringInteractive ? 1.25 : 1})`,
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        className="-translate-x-1 -translate-y-1 drop-shadow-[0_0_4px_var(--glow)]"
      >
        <path
          d="M2 2 L2 14 L5.5 10.5 L8.5 16 L10.5 15 L7.5 9.5 L12.5 9.5 Z"
          fill={hoveringInteractive ? 'var(--grey)' : 'var(--fg)'}
          stroke="var(--bg)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
