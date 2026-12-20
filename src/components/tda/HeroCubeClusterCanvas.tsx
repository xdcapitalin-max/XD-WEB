import { useEffect, useRef, type RefObject } from 'react';

interface CubeNode {
  gx: number;
  gy: number;
  gz: number;
  /** Initial scattered offset vector for video 00:00 -> 00:01 assembly */
  sx: number;
  sy: number;
  sz: number;
  /** Secondary explode offset for organic layered reveal */
  ex: number;
  ey: number;
  ez: number;
  size: number;
  phase: number;
  tone: 'bright' | 'cobalt' | 'glass' | 'ice';
}

const CLUSTER_NODES: CubeNode[] = (() => {
  const nodes: CubeNode[] = [];
  const tones: CubeNode['tone'][] = ['cobalt', 'glass', 'bright', 'ice'];
  let idx = 0;

  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        idx++;
        const hash = Math.sin(idx * 12.9898 + x * 4.1 + y * 7.2 + z * 9.3) * 43758.5453;
        const r = hash - Math.floor(hash);
        const hash2 = Math.sin(idx * 78.233 + y * 3.7) * 43758.5453;
        const r2 = hash2 - Math.floor(hash2);

        const isCore = x === 0 && y === 0 && z === 0;
        const isFrontTop = x + z >= 1 && y <= 0;
        const tone: CubeNode['tone'] = isCore
          ? 'ice'
          : isFrontTop && r > 0.35
          ? 'bright'
          : tones[Math.floor(r * tones.length)];

        // Radial direction vector away from center
        const len = Math.max(0.5, Math.hypot(x, y, z));
        const dx = x / len;
        const dy = y / len;
        const dz = z / len;

        nodes.push({
          gx: x,
          gy: y,
          gz: z,
          // Wide scattered positions echoing video frame 00:00
          sx: dx * (2.6 + r * 2.8) + (r2 - 0.5) * 1.8,
          sy: dy * (1.8 + r2 * 2.2) + (r - 0.5) * 1.4,
          sz: dz * (2.2 + r * 2.4),
          // Gentle mid-frame layered gap echoing video frame 00:01
          ex: dx * (0.28 + r * 0.42),
          ey: dy * (0.22 + r2 * 0.35),
          ez: dz * (0.28 + r * 0.4),
          size: isCore ? 1.02 : 0.94,
          phase: r * Math.PI * 2,
          tone,
        });
      }
    }
  }
  return nodes;
})();

function drawIsoCube(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  tone: CubeNode['tone'],
  alpha: number,
  glowBoost: number
) {
  const dx = r * 0.866;
  const dy = r * 0.5;

  const top = [
    [cx, cy - r],
    [cx + dx, cy - dy],
    [cx, cy],
    [cx - dx, cy - dy],
  ];
  const left = [
    [cx - dx, cy - dy],
    [cx, cy],
    [cx, cy + r],
    [cx - dx, cy + dy],
  ];
  const right = [
    [cx + dx, cy - dy],
    [cx, cy],
    [cx, cy + r],
    [cx + dx, cy + dy],
  ];

  const boost = 1 + glowBoost * 0.25;
  const palette =
    tone === 'ice'
      ? {
          top: `rgba(232, 249, 255, ${Math.min(1, 0.96 * alpha).toFixed(2)})`,
          left: `rgba(${Math.min(255, Math.round(92 * boost))}, ${Math.min(255, Math.round(186 * boost))}, 255, ${(0.88 * alpha).toFixed(2)})`,
          right: `rgba(26, 86, 242, ${(0.92 * alpha).toFixed(2)})`,
          stroke: `rgba(220, 246, 255, ${(0.72 * alpha).toFixed(2)})`,
        }
      : tone === 'bright'
      ? {
          top: `rgba(162, 228, 255, ${(0.92 * alpha).toFixed(2)})`,
          left: `rgba(42, 118, 255, ${(0.84 * alpha).toFixed(2)})`,
          right: `rgba(14, 52, 200, ${(0.9 * alpha).toFixed(2)})`,
          stroke: `rgba(165, 228, 255, ${(0.62 * alpha).toFixed(2)})`,
        }
      : tone === 'glass'
      ? {
          top: `rgba(116, 178, 255, ${(0.52 * alpha).toFixed(2)})`,
          left: `rgba(38, 86, 232, ${(0.44 * alpha).toFixed(2)})`,
          right: `rgba(16, 38, 138, ${(0.52 * alpha).toFixed(2)})`,
          stroke: `rgba(168, 214, 255, ${(0.48 * alpha).toFixed(2)})`,
        }
      : {
          top: `rgba(58, 114, 255, ${(0.82 * alpha).toFixed(2)})`,
          left: `rgba(22, 56, 196, ${(0.82 * alpha).toFixed(2)})`,
          right: `rgba(8, 24, 108, ${(0.92 * alpha).toFixed(2)})`,
          stroke: `rgba(118, 172, 255, ${(0.44 * alpha).toFixed(2)})`,
        };

  const fillFace = (pts: number[][], fill: string) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = palette.stroke;
    ctx.lineWidth = 0.85;
    ctx.stroke();
  };

  fillFace(left, palette.left);
  fillFace(right, palette.right);
  fillFace(top, palette.top);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

interface HeroCubeClusterCanvasProps {
  sectionRef?: RefObject<HTMLElement | null>;
  className?: string;
}

/**
 * Scroll-choreographed 3D isometric sapphire cube cluster reproducing the exact
 * animation sequence of the reference video (`00:00–00:05`):
 * - Intro (`0 → 1.3s`): Scattered glass cubes sweep inward into a luminous layered cluster.
 * - Scroll `0 → 0.42`: Exploded glass layers snap tightly into a crisp glowing Rubik prism.
 * - Scroll `0.42 → 1.0`: Solid crystal rotates smoothly and glides downward to tuck behind
 *   the top edge of the center Investment Management glass card.
 */
export function HeroCubeClusterCanvas({
  sectionRef,
  className = '',
}: HeroCubeClusterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let visible = true;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastDraw = 0;
    let startTime = 0;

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

    const getScrollProgress = () => {
      const host = sectionRef?.current;
      if (!host) {
        return Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight * 0.85)));
      }
      const rect = host.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight * 0.55);
      return Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const renderFrame = (time: number) => {
      if (!prefersReduced && visible) {
        rafId = window.requestAnimationFrame(renderFrame);
        if (time - lastDraw < 34) return;
      }
      lastDraw = time;
      if (!startTime) startTime = time;

      const elapsed = prefersReduced ? 10 : (time - startTime) * 0.001;
      const intro = prefersReduced ? 1 : easeOutCubic(elapsed / 0.95);
      const scrollP = prefersReduced ? 0.3 : getScrollProgress();
      const snapP = easeInOutCubic(Math.min(1, scrollP / 0.46));
      const descendP = easeInOutCubic(Math.max(0, (scrollP - 0.42) / 0.58));

      ctx.clearRect(0, 0, width, height);

      const baseUnit = Math.min(width, height) * (width < 640 ? 0.095 : 0.078);
      const cx = width * 0.5;
      // Clear "game with us" cleanly on scroll 0, then glide downward toward center glass card
      const cy = height * (0.65 + descendP * 0.27);

      const rot = (prefersReduced ? 0.48 : elapsed * 0.2) + snapP * 0.95 + descendP * 0.55;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const pitchY = 0.46 + snapP * 0.06;

      const scatterAmt = 1 - intro;
      const explodeAmt = (1 - snapP) * 0.68;
      const unitScale = 1.0 - descendP * 0.14;
      const step = baseUnit * (1.02 + explodeAmt * 0.22) * unitScale;

      const projected = CLUSTER_NODES.map((n) => {
        const hover = prefersReduced ? 0 : Math.sin(elapsed * 1.35 + n.phase) * 0.045 * (0.35 + explodeAmt);
        const lx = n.gx + n.ex * explodeAmt + n.sx * scatterAmt;
        const ly = n.gy + n.ey * explodeAmt + n.sy * scatterAmt + hover;
        const lz = n.gz + n.ez * explodeAmt + n.sz * scatterAmt;

        const rx = lx * cosR - lz * sinR;
        const rz = lx * sinR + lz * cosR;
        const sx = cx + (rx - rz) * step * 0.866;
        const sy = cy + ((rx + rz) * pitchY + ly * 0.88) * step;
        const depth = rx + rz - ly * 0.45;
        return { n, sx, sy, depth };
      }).sort((a, b) => a.depth - b.depth);

      const globalAlpha = Math.max(0.18, (0.4 + intro * 0.6) * (1 - descendP * 0.35));
      for (const item of projected) {
        const cubeR = baseUnit * 0.57 * item.n.size * unitScale;
        drawIsoCube(ctx, item.sx, item.sy, cubeR, item.n.tone, globalAlpha, snapP);
      }
    };

    const startLoop = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) startLoop();
        else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    window.addEventListener('resize', resize, { passive: true });
    startLoop();

    return () => {
      io.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sectionRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
