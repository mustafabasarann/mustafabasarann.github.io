import { useEffect, useRef, useState } from 'react';

const BG_COLOR = '#16160e';
const FG_COLOR = '#e4e4e4';

/**
 * Suppresses the bright uniform studio wall around the centered tight crop
 * so Mustafa's face, hair, and torso emerge crisply against the dark CRT background.
 */
function shapePortraitLuminance(rawLum: number, nx: number, ny: number): number {
  const dx = (nx - 0.5) / 0.42;
  const dy = (ny - 0.54) / 0.52;
  const radial = Math.hypot(dx, dy);

  const isOuterWall = rawLum > 0.56 && radial > 0.62;
  const isTopWall = rawLum > 0.58 && ny < 0.24 && Math.abs(nx - 0.5) > 0.2;

  let v = (rawLum - 0.1) * 1.24;
  v = Math.min(1, Math.max(0, v));

  if (isOuterWall || isTopWall) {
    const fade = Math.min(1, Math.max(0, (radial - 0.58) * 2.1));
    v = v * (1 - fade * 0.9);
  }

  const edgeDist = Math.hypot((nx - 0.5) * 1.35, (ny - 0.52) * 1.32);
  if (edgeDist > 0.68) {
    const vig = Math.max(0.06, 1 - (edgeDist - 0.68) * 1.5);
    v *= vig;
  }

  return Math.min(1, Math.max(0, v));
}

export function DitherPortraitCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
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
    const W = 320;
    const H = Math.round((img.height / img.width) * W);
    canvas.width = W;
    canvas.height = H;

    const off = document.createElement('canvas');
    const offCtx = off.getContext('2d');
    if (!offCtx) return;

    let raf = 0;

    const render = (time: number) => {
      ctx.fillStyle = BG_COLOR;
      ctx.fillRect(0, 0, W, H);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const isHover = mouseRef.current.active;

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

      // Floyd-Steinberg error-diffusion dithering
      ctx.fillStyle = FG_COLOR;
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
  }, [loaded]);

  return (
    <div className="mx-auto lg:ml-auto lg:mr-0 w-full max-w-[320px] border border-[var(--fg)]/35 bg-[var(--bg)] overflow-hidden">
      <canvas
        ref={canvasRef}
        aria-label="Interactive Floyd-Steinberg dithered portrait of Mustafa Başaran"
        className="block w-full h-auto"
      />
    </div>
  );
}
