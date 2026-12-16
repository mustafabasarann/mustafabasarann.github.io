import { useEffect, useRef, useState } from 'react';
import type { Lang, ThemeMode } from '../data/portfolioData';
import { UI_COPY } from '../data/portfolioData';

export type PortraitMode = 'dither' | 'ascii' | 'halftone';

interface DitherPortraitCanvasProps {
  lang: Lang;
  theme: ThemeMode;
}

const THEME_PALETTE: Record<ThemeMode, { bg: string; fg: string }> = {
  classic: { bg: '#16160e', fg: '#e4e4e4' },
  amber: { bg: '#141008', fg: '#ffb84d' },
  green: { bg: '#0b140d', fg: '#a8ff9e' },
};

const ASCII_RAMP = ' .:-=+*#%@';

/**
 * Suppresses the bright uniform studio wall behind the subject so the portrait
 * emerges cleanly out of the dark CRT canvas without white-wall glare.
 */
function shapePortraitLuminance(rawLum: number, nx: number, ny: number): number {
  // Subject center sits roughly at (0.48, 0.56) in the cropped 840x1074 frame
  const dx = (nx - 0.48) / 0.38;
  const dy = (ny - 0.58) / 0.52;
  const radial = Math.hypot(dx, dy);

  // Detect bright uniform wall pixels outside the core face/shirt region
  const isOuterWall = rawLum > 0.56 && radial > 0.58;
  const isTopWall = rawLum > 0.58 && ny < 0.27 && Math.abs(nx - 0.46) > 0.17;

  let v = (rawLum - 0.1) * 1.24;
  v = Math.min(1, Math.max(0, v));

  if (isOuterWall || isTopWall) {
    const fade = Math.min(1, Math.max(0, (radial - 0.54) * 2.1));
    // Fade bright wall down to subtle dark CRT texture rather than bright glare
    v = v * (1 - fade * 0.88);
  }

  // Gentle vignette around outer canvas edges
  const edgeDist = Math.hypot((nx - 0.5) * 1.4, (ny - 0.52) * 1.35);
  if (edgeDist > 0.65) {
    const vig = Math.max(0.08, 1 - (edgeDist - 0.65) * 1.45);
    v *= vig;
  }

  return Math.min(1, Math.max(0, v));
}

export function DitherPortraitCanvas({ lang, theme }: DitherPortraitCanvasProps) {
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
    const { bg: bgColor, fg: fgColor } = THEME_PALETTE[theme];

    const W = 320;
    const H = Math.round((img.height / img.width) * W);
    canvas.width = W;
    canvas.height = H;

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
        const scale = 2;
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
            const raw = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
            let v = shapePortraitLuminance(raw, x / sw, y / sh);
            if (isHover) {
              const dist = Math.hypot(x * scale - mx, y * scale - my);
              if (dist < 56) {
                v += Math.sin(dist * 0.25 - time * 0.012) * 0.18 * (1 - dist / 56);
              }
            }
            lum[y * sw + x] = v;
          }
        }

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
            const raw = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
            const v = shapePortraitLuminance(raw, c / cols, r / rows);
            let charIdx = Math.floor(v * (ASCII_RAMP.length - 1));
            if (isHover) {
              const dist = Math.hypot(c * cellW - mx, r * cellH - my);
              if (dist < 56) {
                charIdx = Math.min(
                  ASCII_RAMP.length - 1,
                  Math.max(1, Math.floor(charIdx + Math.sin(time * 0.015 + c + r) * 3)),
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
            const raw = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
            const v = shapePortraitLuminance(raw, c / cols, r / rows);
            let radius = v * (step * 0.46);
            if (isHover) {
              const dist = Math.hypot(c * step - mx, r * step - my);
              if (dist < 64) {
                radius = Math.min(step * 0.5, radius + (1 - dist / 64) * 1.1);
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
  }, [loaded, mode, theme]);

  const labels = UI_COPY[lang].about.portraitModes;

  return (
    <div className="mx-auto lg:ml-auto lg:mr-0 w-full max-w-[320px] border border-[var(--fg)]/45 bg-[var(--bg)] p-2">
      <div className="mb-2 flex items-center justify-between gap-1.5 border-b border-[var(--fg)]/20 pb-1.5 text-[11px] uppercase tracking-wider">
        <span className="text-[var(--grey)]">CAM_01</span>
        <div className="flex items-center gap-1">
          {(['dither', 'ascii', 'halftone'] as PortraitMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`min-h-[38px] sm:min-h-[26px] px-2 py-0.5 transition-colors ${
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
        <span>HOVER TO PERTURB</span>
      </div>
    </div>
  );
}
