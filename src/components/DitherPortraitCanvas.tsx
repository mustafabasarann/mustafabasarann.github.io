import { useEffect, useRef, useState } from 'react';
import type { Lang, ThemeMode } from '../data/portfolioData';
import { UI_COPY } from '../data/portfolioData';

export type PortraitMode = 'dither' | 'ascii' | 'halftone';

interface DitherPortraitCanvasProps {
  lang: Lang;
  theme: ThemeMode;
  compact?: boolean;
}

const ASCII_RAMP = ' .:-=+*#%@';

export function DitherPortraitCanvas({
  lang,
  theme,
  compact = false,
}: DitherPortraitCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
  const [mode, setMode] = useState<PortraitMode>('dither');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = '/images/mustafa-portrait.jpg';
    img.onload = () => {
      imgRef.current = img;
      setLoaded(true);
    };
  }, []);

  useEffect(() => {
    if (!loaded || !imgRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imgRef.current;
    const styles = getComputedStyle(document.documentElement);
    const fgColor = styles.getPropertyValue('--fg').trim() || '#e4e4e4';
    const bgColor = styles.getPropertyValue('--bg').trim() || '#16160e';

    const W = compact ? 280 : 380;
    const H = Math.round((img.height / img.width) * W);
    canvas.width = W;
    canvas.height = H;

    // Offscreen sample canvas
    const off = document.createElement('canvas');
    const offCtx = off.getContext('2d');
    if (!offCtx) return;

    let raf = 0;

    const render = (time: number) => {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, W, H);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const isHover = mouseRef.current.active;

      if (mode === 'dither') {
        const scale = 2; // crisp pixel-block dithering
        const sw = Math.floor(W / scale);
        const sh = Math.floor(H / scale);
        off.width = sw;
        off.height = sh;
        offCtx.drawImage(img, 0, 0, sw, sh);
        const data = offCtx.getImageData(0, 0, sw, sh).data;
        const lum = new Float32Array(sw * sh);

        for (let y = 0; y < sh; y++) {
          for (let x = 0; x < sw; x++) {
            const i = (y * sw + x) * 4;
            let v = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
            // Contrast curve tailored for warm dark editorial look
            v = Math.min(1, Math.max(0, (v - 0.14) * 1.28));
            if (isHover) {
              const dx = x * scale - mx;
              const dy = y * scale - my;
              const dist = Math.hypot(dx, dy);
              if (dist < 64) {
                v += Math.sin(dist * 0.25 - time * 0.012) * 0.18 * (1 - dist / 64);
              }
            }
            lum[y * sw + x] = v;
          }
        }

        // Floyd-Steinberg error diffusion
        ctx.fillStyle = fgColor;
        for (let y = 0; y < sh; y++) {
          for (let x = 0; x < sw; x++) {
            const idx = y * sw + x;
            const oldP = lum[idx];
            const newP = oldP >= 0.5 ? 1 : 0;
            const err = oldP - newP;
            if (newP === 1) {
              ctx.fillRect(x * scale, y * scale, scale, scale);
            }
            if (x + 1 < sw) lum[idx + 1] += (err * 7) / 16;
            if (y + 1 < sh) {
              if (x - 1 >= 0) lum[idx + sw - 1] += (err * 3) / 16;
              lum[idx + sw] += (err * 5) / 16;
              if (x + 1 < sw) lum[idx + sw + 1] += err / 16;
            }
          }
        }
      } else if (mode === 'ascii') {
        const cellW = 7;
        const cellH = 10;
        const cols = Math.floor(W / cellW);
        const rows = Math.floor(H / cellH);
        off.width = cols;
        off.height = rows;
        offCtx.drawImage(img, 0, 0, cols, rows);
        const data = offCtx.getImageData(0, 0, cols, rows).data;

        ctx.fillStyle = fgColor;
        ctx.font = 'bold 10px "Sometype Mono", monospace';
        ctx.textBaseline = 'top';

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const i = (r * cols + c) * 4;
            let v = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
            v = Math.min(1, Math.max(0, (v - 0.12) * 1.25));
            let charIdx = Math.floor(v * (ASCII_RAMP.length - 1));
            if (isHover) {
              const dist = Math.hypot(c * cellW - mx, r * cellH - my);
              if (dist < 60) {
                charIdx = Math.min(
                  ASCII_RAMP.length - 1,
                  Math.max(1, Math.floor((charIdx + Math.sin(time * 0.015 + c + r) * 3))),
                );
              }
            }
            const ch = ASCII_RAMP[charIdx];
            if (ch !== ' ') {
              ctx.fillText(ch, c * cellW, r * cellH);
            }
          }
        }
      } else {
        // Halftone dot matrix
        const step = 6;
        const cols = Math.floor(W / step);
        const rows = Math.floor(H / step);
        off.width = cols;
        off.height = rows;
        offCtx.drawImage(img, 0, 0, cols, rows);
        const data = offCtx.getImageData(0, 0, cols, rows).data;

        ctx.fillStyle = fgColor;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const i = (r * cols + c) * 4;
            let v = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
            v = Math.min(1, Math.max(0, (v - 0.1) * 1.2));
            let radius = v * (step * 0.48);
            if (isHover) {
              const dist = Math.hypot(c * step - mx, r * step - my);
              if (dist < 70) {
                radius = Math.min(step * 0.5, radius + (1 - dist / 70) * 1.1);
              }
            }
            if (radius > 0.35) {
              ctx.beginPath();
              ctx.arc(c * step + step / 2, r * step + step / 2, radius, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      if (mouseRef.current.active) {
        raf = requestAnimationFrame(render);
      }
    };

    render(0);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: ((e.clientX - rect.left) / rect.width) * W,
        y: ((e.clientY - rect.top) / rect.height) * H,
        active: true,
      };
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(render);
    };

    const onLeave = () => {
      mouseRef.current.active = false;
      cancelAnimationFrame(raf);
      render(0);
    };

    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, [loaded, mode, theme, compact]);

  const labels = UI_COPY[lang].about.portraitModes;

  return (
    <div className="relative border-2 border-[var(--fg)] bg-[var(--bg)] p-2 spine-glow">
      <div className="mb-2 flex items-center justify-between gap-2 border-b border-[var(--fg)]/30 pb-1.5 text-[11px] uppercase tracking-wider">
        <span className="text-[var(--grey)]">CAM_01 // MUSTAFA.RAW</span>
        <div className="flex items-center gap-1">
          {(['dither', 'ascii', 'halftone'] as PortraitMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-1.5 py-0.5 transition-colors ${
                mode === m
                  ? 'bg-[var(--fg)] text-[var(--bg)] font-bold'
                  : 'text-[var(--fg-dim)] hover:bg-[var(--grey)] hover:text-[var(--bg)]'
              }`}
            >
              [{labels[m]}]
            </button>
          ))}
        </div>
      </div>
      <canvas
        ref={canvasRef}
        aria-label="Interactive dithered and ASCII portrait of Mustafa Başaran"
        className="block w-full h-auto"
      />
      <div className="mt-1.5 flex items-center justify-between text-[10px] text-[var(--grey)] uppercase">
        <span>MODE: {mode.toUpperCase()}</span>
        <span>HOVER TO PERTURB FIELD</span>
      </div>
    </div>
  );
}
