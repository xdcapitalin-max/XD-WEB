import { useEffect, useRef } from 'react';

interface WarpRay {
  angle: number;
  dist: number;
  speed: number;
  len: number;
  hasNode: boolean;
  bright: boolean;
}

const RAYS: WarpRay[] = Array.from({ length: 42 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const r = seed / 233280;
  return {
    angle: (i / 42) * Math.PI * 2 + (r - 0.5) * 0.22,
    dist: 0.06 + (i % 9) * 0.11,
    speed: 0.008 + (r * 0.014),
    len: 0.09 + (r * 0.16),
    hasNode: i % 6 === 0,
    bright: i % 4 === 0,
  };
});

export function WarpTunnelCanvas({ className = '' }: { className?: string }) {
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
    const localRays = RAYS.map((ray) => ({ ...ray }));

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

    const draw = (time = 0) => {
      if (!prefersReduced && visible) {
        rafId = window.requestAnimationFrame(draw);
        if (time - lastDraw < 34) return;
      }
      lastDraw = time;

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxR = Math.hypot(width, height) * 0.58;

      for (const ray of localRays) {
        if (!prefersReduced) {
          ray.dist += ray.speed * (0.45 + ray.dist * 1.45);
          if (ray.dist > 1.18) ray.dist = 0.04;
        }
        const inner = ray.dist * maxR;
        const outer = Math.min(1.3, ray.dist + ray.len * (0.45 + ray.dist)) * maxR;
        const x1 = cx + Math.cos(ray.angle) * inner;
        const y1 = cy + Math.sin(ray.angle) * inner;
        const x2 = cx + Math.cos(ray.angle) * outer;
        const y2 = cy + Math.sin(ray.angle) * outer;

        const alpha = Math.min(0.92, ray.dist * 1.15);
        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, 'rgba(20, 64, 210, 0)');
        grad.addColorStop(
          1,
          ray.bright
            ? `rgba(210, 244, 255, ${alpha.toFixed(2)})`
            : `rgba(48, 122, 255, ${(alpha * 0.72).toFixed(2)})`
        );

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = grad;
        ctx.lineWidth = ray.bright ? 2.4 + ray.dist * 2.2 : 1.4 + ray.dist * 3.2;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (ray.hasNode) {
          const s = 4 + ray.dist * 11;
          ctx.save();
          ctx.translate(x2, y2);
          ctx.rotate(ray.angle + Math.PI / 4);
          ctx.fillStyle = `rgba(220, 245, 255, ${Math.min(0.95, ray.dist * 1.3).toFixed(2)})`;
          ctx.fillRect(-s * 0.5, -s * 0.5, s, s);
          ctx.restore();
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
