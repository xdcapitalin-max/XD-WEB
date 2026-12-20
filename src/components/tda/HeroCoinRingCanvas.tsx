import { useEffect, useRef } from 'react';

type CoinEmblem =
  | 'dollar'
  | 'gold'
  | 'euro'
  | 'rupee'
  | 'oil'
  | 'pound'
  | 'diamond'
  | 'yen'
  | 'wheat'
  | 'trend';

const COINS: CoinEmblem[] = [
  'dollar',
  'gold',
  'euro',
  'rupee',
  'oil',
  'pound',
  'diamond',
  'yen',
  'wheat',
  'trend',
];

const ENTRY_TOTAL_SEC = 1.72;
const EXIT_TOTAL_SEC = 1.48;
const PAUSE_BEFORE_REPLAY_SEC = 0.20;

type RingPhase = 'entering' | 'locked' | 'exiting' | 'replaying-pause';

function easeOutQuart(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 4);
}

function easeInCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * c;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function drawEmblem(
  ctx: CanvasRenderingContext2D,
  kind: CoinEmblem,
  r: number,
  color: string,
  highlight: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (kind === 'dollar' || kind === 'euro' || kind === 'rupee' || kind === 'pound' || kind === 'yen') {
    const ch =
      kind === 'dollar'
        ? '$'
        : kind === 'euro'
        ? '€'
        : kind === 'rupee'
        ? '₹'
        : kind === 'pound'
        ? '£'
        : '¥';
    ctx.font = `800 ${Math.round(r * 0.96)}px "Plus Jakarta Sans", "DM Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
    ctx.fillText(ch, r * 0.04, r * 0.09);
    ctx.restore();

    ctx.fillStyle = color;
    ctx.fillText(ch, 0, r * 0.04);

    ctx.save();
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = Math.max(0.7, r * 0.032);
    ctx.strokeStyle = highlight;
    ctx.strokeText(ch, 0, r * 0.04);
    ctx.restore();

    ctx.restore();
    return;
  }

  ctx.lineWidth = Math.max(1.6, r * 0.11);

  if (kind === 'gold') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.44, r * 0.25);
    ctx.lineTo(r * 0.44, r * 0.25);
    ctx.lineTo(r * 0.30, -r * 0.14);
    ctx.lineTo(-r * 0.30, -r * 0.14);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = highlight;
    ctx.beginPath();
    ctx.moveTo(-r * 0.23, -r * 0.14);
    ctx.lineTo(r * 0.23, -r * 0.14);
    ctx.lineTo(r * 0.14, -r * 0.32);
    ctx.lineTo(-r * 0.14, -r * 0.32);
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'oil') {
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.42);
    ctx.bezierCurveTo(r * 0.36, -r * 0.02, r * 0.36, r * 0.38, 0, r * 0.38);
    ctx.bezierCurveTo(-r * 0.36, r * 0.38, -r * 0.36, -r * 0.02, 0, -r * 0.42);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = highlight;
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.ellipse(-r * 0.10, r * 0.10, r * 0.07, r * 0.13, -0.35, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'diamond') {
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.42);
    ctx.lineTo(r * 0.38, -r * 0.08);
    ctx.lineTo(0, r * 0.42);
    ctx.lineTo(-r * 0.38, -r * 0.08);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-r * 0.38, -r * 0.08);
    ctx.lineTo(r * 0.38, -r * 0.08);
    ctx.moveTo(0, -r * 0.42);
    ctx.lineTo(0, r * 0.42);
    ctx.strokeStyle = highlight;
    ctx.lineWidth = Math.max(1.2, r * 0.075);
    ctx.stroke();
  } else if (kind === 'wheat') {
    ctx.beginPath();
    ctx.moveTo(0, r * 0.38);
    ctx.lineTo(0, -r * 0.34);
    ctx.stroke();

    for (let i = 0; i < 3; i++) {
      const y = r * (0.14 - i * 0.19);
      ctx.beginPath();
      ctx.ellipse(-r * 0.18, y, r * 0.15, r * 0.078, -0.58, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(r * 0.18, y, r * 0.15, r * 0.078, 0.58, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const barW = r * 0.16;
    ctx.fillRect(-r * 0.31, r * 0.08, barW, r * 0.28);
    ctx.fillRect(-r * 0.08, -r * 0.08, barW, r * 0.44);
    ctx.fillStyle = highlight;
    ctx.fillRect(r * 0.15, -r * 0.28, barW, r * 0.64);
  }

  ctx.restore();
}

/**
 * Pre-renders a single high-resolution glossy obsidian-metallic coin face onto
 * an offscreen canvas so every animation frame draws via ultra-fast GPU/CPU blit
 * (`drawImage`) — zero per-frame gradient allocation or font rasterization!
 */
function buildCoinSprite(kind: CoinEmblem, r: number, dpr: number): HTMLCanvasElement {
  const pad = 4;
  const logicalSize = Math.ceil((r + pad) * 2);
  const sprite = document.createElement('canvas');
  sprite.width = Math.round(logicalSize * dpr);
  sprite.height = Math.round(logicalSize * dpr);
  const sctx = sprite.getContext('2d');
  if (!sctx) return sprite;

  sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const c = logicalSize * 0.5;
  sctx.translate(c, c);

  // Outer sculpted glossy obsidian-chrome bezel rim
  const rimGrad = sctx.createLinearGradient(-r, -r, r, r);
  rimGrad.addColorStop(0, '#7AA6DE');
  rimGrad.addColorStop(0.24, '#242B38');
  rimGrad.addColorStop(0.50, '#090C12');
  rimGrad.addColorStop(0.78, '#2B364A');
  rimGrad.addColorStop(1, '#8CC0FA');

  sctx.beginPath();
  sctx.arc(0, 0, r, 0, Math.PI * 2);
  sctx.fillStyle = rimGrad;
  sctx.fill();
  sctx.strokeStyle = 'rgba(188, 222, 255, 0.38)';
  sctx.lineWidth = Math.max(0.8, r * 0.032);
  sctx.stroke();

  // Inner dark recessed obsidian dish
  const dishR = r * 0.77;
  const dishGrad = sctx.createRadialGradient(-dishR * 0.25, -dishR * 0.28, dishR * 0.05, 0, 0, dishR);
  dishGrad.addColorStop(0, '#1D273B');
  dishGrad.addColorStop(0.55, '#0A0E18');
  dishGrad.addColorStop(1, '#020408');

  sctx.beginPath();
  sctx.arc(0, 0, dishR, 0, Math.PI * 2);
  sctx.fillStyle = dishGrad;
  sctx.fill();
  sctx.strokeStyle = 'rgba(148, 198, 255, 0.25)';
  sctx.lineWidth = Math.max(0.7, r * 0.028);
  sctx.stroke();

  // Luminous sapphire-cyan embossed symbol
  drawEmblem(sctx, kind, r, '#46A4FF', '#E6F7FF');

  // Glossy curved specular highlight on top-left bezel edge
  sctx.beginPath();
  sctx.arc(0, 0, r * 0.89, -Math.PI * 0.82, -Math.PI * 0.25);
  sctx.strokeStyle = 'rgba(235, 246, 255, 0.38)';
  sctx.lineWidth = Math.max(0.9, r * 0.048);
  sctx.lineCap = 'round';
  sctx.stroke();

  return sprite;
}

/**
 * Compact 10-coin 3D ring animation matching the reference video:
 * - Plays silky 60fps clockwise 3D swoop-in ONCE on arrival and stays locked.
 * - Rollback (peel-out + replay) triggers ONLY when the user scrolls down past
 *   the hero and then scrolls back up to the top — never automatically beforehand.
 * - Pre-rendered offscreen coin sprites eliminate all startup stutter/jitter.
 */
export function HeroCoinRingCanvas({ className = '' }: { className?: string }) {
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
    let dpr = 1;
    let ringR = 120;
    let coinR = 34;
    let sprites: HTMLCanvasElement[] = [];

    let lastNow = 0;
    let globalTime = 0;
    let phase: RingPhase = prefersReduced ? 'locked' : 'entering';
    let phaseTime = 0;
    let hasScrolledDown = false;
    let needsLockedRedraw = true;

    const rebuildSprites = () => {
      sprites = COINS.map((kind) => buildCoinSprite(kind, coinR, dpr));
      needsLockedRedraw = true;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const maxDim = Math.min(width, height);
      ringR = Math.max(82, Math.min(maxDim * 0.37, 134));
      coinR = ringR * 0.284;
      rebuildSprites();
    };

    const onScroll = () => {
      if (prefersReduced) return;
      const vh = window.innerHeight || 800;
      const downThreshold = Math.max(240, vh * 0.42);
      const backUpThreshold = Math.max(140, vh * 0.22);

      if (window.scrollY > downThreshold) {
        hasScrolledDown = true;
      } else if (hasScrolledDown && window.scrollY <= backUpThreshold) {
        // Trigger smooth rollback ONLY after user scrolled down and returned to top
        hasScrolledDown = false;
        if (phase === 'locked' || phase === 'entering') {
          phase = 'exiting';
          phaseTime = 0;
          needsLockedRedraw = true;
        }
      }
    };

    resize();

    // Re-rasterize crisp typography sprites once webfont finishes loading
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        rebuildSprites();
      });
    }

    const drawFrame = (now: number) => {
      if (!prefersReduced && visible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }

      if (!lastNow) lastNow = now;
      const dt = Math.min(0.032, Math.max(0, (now - lastNow) * 0.001));
      lastNow = now;

      globalTime += dt;
      phaseTime += dt;

      if (!prefersReduced) {
        if (phase === 'entering' && phaseTime >= ENTRY_TOTAL_SEC) {
          phase = 'locked';
          phaseTime = 0;
          needsLockedRedraw = true;
        } else if (phase === 'exiting' && phaseTime >= EXIT_TOTAL_SEC) {
          phase = 'replaying-pause';
          phaseTime = 0;
          needsLockedRedraw = true;
        } else if (phase === 'replaying-pause' && phaseTime >= PAUSE_BEFORE_REPLAY_SEC) {
          phase = 'entering';
          phaseTime = 0;
          needsLockedRedraw = true;
        }
      }

      // Skip needless work during reduced-motion steady state
      if (prefersReduced && !needsLockedRedraw) return;
      needsLockedRedraw = false;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const count = COINS.length;
      const startBaseAngle = Math.PI * 0.72;

      for (let i = 0; i < count; i++) {
        let alpha = 1;
        let scale = 1;
        let flipAngle = 0;
        let radialOffset = 0;

        if (phase === 'replaying-pause') {
          continue;
        } else if (phase === 'entering') {
          const entryStart = i * 0.10;
          const entryDur = 0.70;
          if (phaseTime < entryStart) continue;
          if (phaseTime < entryStart + entryDur) {
            const p = easeOutQuart((phaseTime - entryStart) / entryDur);
            alpha = Math.min(1, p * 1.45);
            scale = 0.44 + p * 0.56;
            flipAngle = (1 - p) * -1.42;
            radialOffset = (1 - p) * -ringR * 0.14;
          }
        } else if (phase === 'exiting') {
          const exitStart = i * 0.088;
          const exitDur = 0.60;
          if (phaseTime >= exitStart + exitDur) continue;
          if (phaseTime >= exitStart) {
            const p = easeInCubic((phaseTime - exitStart) / exitDur);
            alpha = 1 - p;
            scale = 1 - p * 0.52;
            flipAngle = p * 1.44;
            radialOffset = p * ringR * 0.12;
          }
        }

        const angle = startBaseAngle + (i / count) * Math.PI * 2;
        const rHere = ringR + radialOffset;
        const x = cx + Math.cos(angle) * rHere;
        const y = cy + Math.sin(angle) * rHere;
        const rDraw = coinR * scale;

        const holdBreath = prefersReduced ? 0 : Math.sin(globalTime * 1.15 + i * 0.42) * 0.03;
        const totalFlip = flipAngle + holdBreath;
        const cosF = Math.cos(totalFlip);
        const sinF = Math.sin(totalFlip);
        const faceScaleX = Math.max(0.08, Math.abs(cosF));

        const localTilt =
          Math.sin(angle) * 0.08 +
          (1 - Math.abs(cosF)) * (sinF > 0 ? -0.15 : 0.15);

        ctx.save();
        ctx.globalAlpha = clamp01(alpha);
        ctx.translate(x, y);
        ctx.rotate(localTilt);

        // Extruded thick metallic cylinder side edge (visible during flip-in/rollback!)
        const thickness = rDraw * 0.38;
        const edgeDx = sinF * thickness;
        const sideOffsetX = Math.abs(edgeDx) > 0.35 ? -edgeDx : -Math.cos(angle) * rDraw * 0.06;
        const sideOffsetY = -Math.sin(angle) * rDraw * 0.05;

        const slices = 4;
        for (let s = slices; s >= 1; s--) {
          const f = s / slices;
          ctx.beginPath();
          ctx.ellipse(sideOffsetX * f, sideOffsetY * f, rDraw * faceScaleX, rDraw, 0, 0, Math.PI * 2);
          const luma = 20 + Math.round((1 - f) * 58);
          ctx.fillStyle = `rgb(${luma}, ${luma + 8}, ${luma + 22})`;
          ctx.fill();
        }

        // Ultra-fast blit of pre-rendered glossy obsidian coin face!
        const sprite = sprites[i];
        const drawSize = (rDraw + 4 * scale) * 2;
        ctx.save();
        ctx.scale(faceScaleX, 1);
        ctx.drawImage(sprite, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
        ctx.restore();

        // Subtle clockwise sheen gleam sweeping softly over the locked ring
        if (phase === 'locked' && !prefersReduced) {
          const gleam = Math.max(0, Math.sin(globalTime * 1.8 - i * 0.62) - 0.65) / 0.35;
          if (gleam > 0.05) {
            ctx.beginPath();
            ctx.ellipse(0, 0, rDraw * 0.90 * faceScaleX, rDraw * 0.90, 0, -Math.PI * 0.85, -Math.PI * 0.2);
            ctx.strokeStyle = `rgba(215, 245, 255, ${(gleam * 0.42).toFixed(2)})`;
            ctx.lineWidth = Math.max(1, rDraw * 0.055);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        }

        ctx.restore();
      }

      // Centered "Diversified portfolio" text fades in as ring forms and stays visible until rollback
      let textAlpha = 1;
      if (!prefersReduced) {
        if (phase === 'replaying-pause') {
          textAlpha = 0;
        } else if (phase === 'entering') {
          textAlpha = phaseTime < 1.05 ? 0 : easeOutQuart((phaseTime - 1.05) / 0.60);
        } else if (phase === 'exiting') {
          textAlpha = 1 - easeInCubic(Math.min(1, phaseTime / 0.55));
        }
      }

      if (textAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = textAlpha;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const fontSize = Math.max(11, Math.round(ringR * 0.145));
        ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", "DM Sans", sans-serif`;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText('Diversified', cx, cy - fontSize * 0.62);
        ctx.fillStyle = '#8CD8FF';
        ctx.fillText('portfolio', cx, cy + fontSize * 0.62);
        ctx.restore();
      }
    };

    const startLoop = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      lastNow = 0;
      rafId = window.requestAnimationFrame(drawFrame);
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
    window.addEventListener('scroll', onScroll, { passive: true });
    startLoop();

    return () => {
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Rotating 3D ring of currency and commodity coins surrounding Diversified portfolio"
      role="img"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
