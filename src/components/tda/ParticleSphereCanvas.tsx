import { useEffect, useRef } from 'react';

interface SphereDot {
  x: number;
  y: number;
  z: number;
}

const SPHERE_DOTS: SphereDot[] = (() => {
  const dots: SphereDot[] = [];
  const count = 820;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    dots.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
    });
  }
  return dots;
})();

export function ParticleSphereCanvas({ className = '' }: { className?: string }) {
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
        if (time - lastDraw < 32) return;
      }
      lastDraw = time;

      const t = prefersReduced ? 0 : time * 0.00028;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const R = Math.min(width, height) * (width < 640 ? 0.44 : 0.41);

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.005, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(116, 198, 255, 0.24)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.01, t * 2 - 2.35, t * 2 - 0.8);
      ctx.strokeStyle = 'rgba(218, 246, 255, 0.92)';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.01, t * 2 + 0.9, t * 2 + 2.2);
      ctx.strokeStyle = 'rgba(72, 162, 255, 0.72)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      const cosY = Math.cos(t);
      const sinY = Math.sin(t);
      const tilt = 0.24;
      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);

      for (const dot of SPHERE_DOTS) {
        const x1 = dot.x * cosY - dot.z * sinY;
        const z1 = dot.x * sinY + dot.z * cosY;
        const y2 = dot.y * cosX - z1 * sinX;
        const z2 = dot.y * sinX + z1 * cosX;

        const px = cx + x1 * R;
        const py = cy + y2 * R;
        const depth = (z2 + 1) * 0.5;
        const centerDist = Math.hypot(x1, y2);
        const centerFade = centerDist < 0.52 ? 0.14 : centerDist < 0.72 ? 0.36 : 1;
        const alpha = (0.14 + depth * 0.76) * centerFade;
        const size = 0.8 + depth * 1.25;

        ctx.fillStyle =
          z2 > 0.35
            ? `rgba(214, 242, 255, ${alpha.toFixed(2)})`
            : `rgba(88, 152, 255, ${alpha.toFixed(2)})`;
        ctx.fillRect(px, py, size, size);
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
