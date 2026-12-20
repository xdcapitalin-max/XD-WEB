import { useEffect, useRef } from 'react';

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
}

/**
 * Abstract institutional intelligence network visualization suggesting structured
 * information flow across connected analytical nodes — zero fake live financial data.
 */
export function IntelligenceNetworkCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = true;
    let nodes: NetworkNode[] = [];
    let phase = 0;

    const initNodes = () => {
      const count = width < 640 ? 22 : 38;
      nodes = Array.from({ length: count }, (_, i) => {
        const seed = (i + 1) * 9301 + 49297;
        const rx = ((seed * 1.13) % 1000) / 1000;
        const ry = ((seed * 2.71) % 1000) / 1000;
        const ang = (i * 2.3999) % (Math.PI * 2);
        const speed = 0.08 + (i % 5) * 0.025;
        return {
          x: rx * width,
          y: ry * height,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          r: i % 6 === 0 ? 3.2 : 1.7,
          accent: i % 6 === 0,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    resize();

    const draw = () => {
      if (!prefersReduced && visible) {
        rafId = window.requestAnimationFrame(draw);
      }

      phase += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural coordinate hairline grid
      ctx.strokeStyle = 'rgba(233, 230, 223, 0.045)';
      ctx.lineWidth = 1;
      const step = width < 640 ? 52 : 76;
      for (let gx = step; gx < width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = step; gy < height; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      const linkDist = width < 640 ? 110 : 155;

      // Move nodes calmly within bounds
      if (!prefersReduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 12 || n.x > width - 12) n.vx *= -1;
          if (n.y < 12 || n.y > height - 12) n.vy *= -1;
        }
      }

      // Draw restrained inter-node links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > linkDist) continue;
          const alpha = (1 - dist / linkDist) * 0.28;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle =
            a.accent || b.accent
              ? `rgba(197, 168, 121, ${(alpha * 1.15).toFixed(3)})`
              : `rgba(233, 230, 223, ${(alpha * 0.72).toFixed(3)})`;
          ctx.lineWidth = a.accent || b.accent ? 0.9 : 0.65;
          ctx.stroke();

          // Soft travelling light packet along champagne accent paths
          if ((a.accent && b.accent) || (i + j) % 19 === 0) {
            const p = (phase + (i * 0.17 + j * 0.09)) % 1;
            const px = a.x + (b.x - a.x) * p;
            const py = a.y + (b.y - a.y) * p;
            ctx.beginPath();
            ctx.arc(px, py, 1.8, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(197, 168, 121, ${(Math.sin(p * Math.PI) * 0.75).toFixed(3)})`;
            ctx.fill();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        if (n.accent) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 2.5, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(197, 168, 121, 0.26)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.accent ? '#C5A879' : 'rgba(233, 230, 223, 0.62)';
        ctx.fill();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !prefersReduced) {
          if (rafId) window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(draw);
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    draw();

    return () => {
      io.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Abstract interconnected analytical network visualization"
      role="img"
      className={`block h-full w-full ${className}`}
    />
  );
}
