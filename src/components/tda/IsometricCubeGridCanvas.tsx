import { useEffect, useRef } from 'react';

interface IsometricCubeGridCanvasProps {
  className?: string;
}

function drawGridCube(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  glow: number
) {
  const dx = r * 0.866;
  const dy = r * 0.5;
  const lift = r * (0.25 + glow * 0.9);
  const y = cy - lift;

  const topR = Math.round(14 + glow * 228);
  const topG = Math.round(32 + glow * 220);
  const topB = Math.round(98 + glow * 157);

  const lR = Math.round(8 + glow * 78);
  const lG = Math.round(18 + glow * 138);
  const lB = Math.round(62 + glow * 193);

  const rR = Math.round(5 + glow * 42);
  const rG = Math.round(11 + glow * 88);
  const rB = Math.round(44 + glow * 188);

  // Left face
  ctx.beginPath();
  ctx.moveTo(cx - dx, y - dy);
  ctx.lineTo(cx, y);
  ctx.lineTo(cx, y + r * 1.15);
  ctx.lineTo(cx - dx, y + dy + r * 0.15);
  ctx.closePath();
  ctx.fillStyle = `rgb(${lR},${lG},${lB})`;
  ctx.fill();

  // Right face
  ctx.beginPath();
  ctx.moveTo(cx + dx, y - dy);
  ctx.lineTo(cx, y);
  ctx.lineTo(cx, y + r * 1.15);
  ctx.lineTo(cx + dx, y + dy + r * 0.15);
  ctx.closePath();
  ctx.fillStyle = `rgb(${rR},${rG},${rB})`;
  ctx.fill();

  // Top face
  ctx.beginPath();
  ctx.moveTo(cx, y - r);
  ctx.lineTo(cx + dx, y - dy);
  ctx.lineTo(cx, y);
  ctx.lineTo(cx - dx, y - dy);
  ctx.closePath();
  ctx.fillStyle = `rgb(${topR},${topG},${topB})`;
  ctx.fill();

  if (glow > 0.4) {
    ctx.strokeStyle = `rgba(210, 245, 255, ${(glow * 0.65).toFixed(2)})`;
    ctx.lineWidth = 0.85;
    ctx.stroke();
  }
}

export function IsometricCubeGridCanvas({ className = '' }: IsometricCubeGridCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let visible = false;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastDraw = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const draw = (time: number) => {
      if (!prefersReduced && visible) {
        rafId = window.requestAnimationFrame(draw);
        if (time - lastDraw < 34) return;
      }
      lastDraw = time;

      const t = prefersReduced ? 1.2 : time * 0.0012;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.55;
      const gridN = width < 640 ? 3 : 4;
      const tileR = Math.min(width, height) * (width < 640 ? 0.105 : 0.095);
      const spacing = tileR * 1.18;

      const cubes: Array<{ gx: number; gy: number; dist: number; order: number }> = [];
      for (let gx = -gridN; gx <= gridN; gx++) {
        for (let gy = -gridN; gy <= gridN; gy++) {
          const dist = Math.hypot(gx, gy);
          if (dist > gridN + 0.65) continue;
          cubes.push({ gx, gy, dist, order: gx + gy });
        }
      }
      cubes.sort((a, b) => a.order - b.order);

      for (const c of cubes) {
        const sx = cx + (c.gx - c.gy) * spacing * 0.866;
        const sy = cy + (c.gx + c.gy) * spacing * 0.5;
        const isCenter = c.gx === 0 && c.gy === 0;
        const wave = 0.5 + 0.5 * Math.sin(t * 2.1 - c.dist * 1.35);
        const intensity = isCenter ? 1 : Math.pow(wave, 2.4) * (c.dist <= 2.4 ? 0.92 : 0.56);
        drawGridCube(ctx, sx, sy, tileR * 0.82, intensity);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible && !rafId) rafId = window.requestAnimationFrame(draw);
        if (!visible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    draw(0);

    return () => {
      io.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
