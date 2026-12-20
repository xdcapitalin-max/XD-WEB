import { useEffect, useRef } from 'react';

export function MatrixMosaicCanvas({ className = '' }: { className?: string }) {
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
        if (time - lastDraw < 42) return;
      }
      lastDraw = time;

      const t = prefersReduced ? 0.5 : time * 0.0009;
      ctx.clearRect(0, 0, width, height);

      const cell = width < 640 ? 32 : 40;
      const cols = Math.ceil(width / cell) + 1;
      const rows = Math.ceil(height / cell) + 1;
      const gap = 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / cols - 0.5;
          const ny = r / rows - 0.5;
          const dist = Math.hypot(nx * 1.4, ny * 1.6);
          const hash = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
          const frac = hash - Math.floor(hash);
          const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + frac * 6.28 + dist * 4.5);

          const centerDim = Math.max(0.18, Math.min(1, Math.abs(ny) * 2.5 + Math.abs(nx) * 0.5));
          const alpha = (0.18 + pulse * 0.62) * (dist < 0.36 ? 0.42 : 0.85) * centerDim;

          let fill = `rgba(18, 48, 178, ${alpha.toFixed(2)})`;
          if (pulse > 0.86 && dist > 0.25) {
            fill = `rgba(218, 240, 255, ${(alpha * 0.82).toFixed(2)})`;
          } else if (pulse > 0.64) {
            fill = `rgba(48, 114, 255, ${(alpha * 0.88).toFixed(2)})`;
          }

          ctx.fillStyle = fill;
          ctx.fillRect(c * cell + gap * 0.5, r * cell + gap * 0.5, cell - gap, cell - gap);
        }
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
