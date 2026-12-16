import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label[for]';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

/**
 * Zero-lag Phosphor Cyan pointer aura and interactive hover ring.
 * Keeps the native OS pointer intact and updates position directly via DOM refs.
 */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const pointerMq = window.matchMedia('(min-width: 992px) and (pointer: fine)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnabled(pointerMq.matches && !motionMq.matches);
    sync();
    pointerMq.addEventListener('change', sync);
    motionMq.addEventListener('change', sync);
    return () => {
      pointerMq.removeEventListener('change', sync);
      motionMq.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      const root = rootRef.current;
      if (!root) return;

      const target = e.target as HTMLElement | null;
      const inTextInput = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
      if (inTextInput) {
        root.setAttribute('data-visible', 'false');
        root.setAttribute('data-hover', 'false');
        return;
      }

      root.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      root.setAttribute('data-visible', 'true');
      root.setAttribute(
        'data-hover',
        target?.closest(INTERACTIVE_SELECTOR) ? 'true' : 'false',
      );
    };

    const onDown = () => {
      rootRef.current?.setAttribute('data-down', 'true');
    };

    const onUp = () => {
      rootRef.current?.setAttribute('data-down', 'false');
    };

    const hide = () => {
      const root = rootRef.current;
      if (!root) return;
      root.setAttribute('data-visible', 'false');
      root.setAttribute('data-hover', 'false');
      root.setAttribute('data-down', 'false');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    window.addEventListener('blur', hide);
    document.addEventListener('mouseleave', hide);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('blur', hide);
      document.removeEventListener('mouseleave', hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-visible="false"
      data-hover="false"
      data-down="false"
      className="cursor-glow-root"
    >
      <div className="cursor-glow-aura" />
      <div className="cursor-glow-ring" />
    </div>
  );
}
