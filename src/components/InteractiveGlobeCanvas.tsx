import { useEffect, useRef } from 'react';

export interface FinancialHub {
  id: string;
  city: string;
  region: string;
  lat: number;
  lon: number;
}

export const GLOBAL_HUBS: FinancialHub[] = [
  { id: 'mumbai', city: 'Mumbai', region: 'India', lat: 19.076, lon: 72.877 },
  { id: 'london', city: 'London', region: 'Europe', lat: 51.507, lon: -0.128 },
  { id: 'new-york', city: 'New York', region: 'Americas', lat: 40.713, lon: -74.006 },
  { id: 'singapore', city: 'Singapore', region: 'Asia-Pacific', lat: 1.352, lon: 103.82 },
  { id: 'tokyo', city: 'Tokyo', region: 'East Asia', lat: 35.676, lon: 139.65 },
  { id: 'zurich', city: 'Zurich', region: 'Europe', lat: 47.377, lon: 8.542 },
  { id: 'dubai', city: 'Dubai', region: 'MENA', lat: 25.205, lon: 55.27 },
];

const HUB_LINKS: Array<[string, string]> = [
  ['mumbai', 'london'],
  ['mumbai', 'singapore'],
  ['mumbai', 'dubai'],
  ['london', 'new-york'],
  ['london', 'zurich'],
  ['dubai', 'zurich'],
  ['singapore', 'tokyo'],
  ['new-york', 'tokyo'],
];

function toVec3(latDeg: number, lonDeg: number): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return [
    Math.cos(lat) * Math.sin(lon),
    Math.sin(lat),
    Math.cos(lat) * Math.cos(lon),
  ];
}

function rotatePoint(
  p: [number, number, number],
  rotY: number,
  rotX: number
): [number, number, number] {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p[0] * cosY + p[2] * sinY;
  const z1 = -p[0] * sinY + p[2] * cosY;
  const y1 = p[1];

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = y1 * cosX - z1 * sinX;
  const z2 = y1 * sinX + z1 * cosX;
  return [x1, y2, z2];
}

interface InteractiveGlobeCanvasProps {
  activeHubId: string;
  onSelectHub: (hubId: string) => void;
}

/**
 * Lightweight high-DPI 2D-canvas spherical globe rendering metallic gold latitude/longitude
 * meridians, glowing burnt-orange Great-Circle arcs, and interactive global financial hubs.
 */
export function InteractiveGlobeCanvas({
  activeHubId,
  onSelectHub,
}: InteractiveGlobeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeHubRef = useRef(activeHubId);
  const focusHubRef = useRef<((hubId: string) => void) | null>(null);
  activeHubRef.current = activeHubId;

  useEffect(() => {
    focusHubRef.current?.(activeHubId);
  }, [activeHubId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let disposed = false;
    let isVisible = true;
    let rotY = -1.2; // Center initial view around India / Europe / Asia arc
    let rotX = 0.28;
    let targetRotY: number | null = null;
    let dragging = false;
    let lastPointerX = 0;
    let phase = 0;

    let size = 440;
    let cx = size / 2;
    let cy = size / 2;
    let R = size * 0.4;
    let outerGlow: CanvasGradient | null = null;
    let sphereGrad: CanvasGradient | null = null;

    const hubVecs = new Map<string, [number, number, number]>();
    GLOBAL_HUBS.forEach((h) => hubVecs.set(h.id, toVec3(h.lat, h.lon)));

    // Precompute latitude parallel and longitude meridian unit vectors
    const latRings: Array<{ isEquator: boolean; pts: Array<[number, number, number]> }> = [];
    for (let lat = -60; lat <= 60; lat += 30) {
      const pts: Array<[number, number, number]> = [];
      for (let lon = -180; lon <= 180; lon += 6) {
        pts.push(toVec3(lat, lon));
      }
      latRings.push({ isEquator: lat === 0, pts });
    }
    const lonRings: Array<Array<[number, number, number]>> = [];
    for (let lon = -180; lon < 180; lon += 30) {
      const pts: Array<[number, number, number]> = [];
      for (let lat = -84; lat <= 84; lat += 6) {
        pts.push(toVec3(lat, lon));
      }
      lonRings.push(pts);
    }

    const rebuildGradients = () => {
      outerGlow = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.24);
      outerGlow.addColorStop(0, 'rgba(166, 170, 198, 0.14)');
      outerGlow.addColorStop(0.55, 'rgba(200, 138, 126, 0.10)');
      outerGlow.addColorStop(1, 'rgba(5, 4, 6, 0)');

      sphereGrad = ctx.createRadialGradient(
        cx - R * 0.3,
        cy - R * 0.3,
        R * 0.1,
        cx,
        cy,
        R
      );
      sphereGrad.addColorStop(0, 'rgba(42, 30, 38, 0.94)');
      sphereGrad.addColorStop(0.68, 'rgba(16, 12, 18, 0.96)');
      sphereGrad.addColorStop(1, 'rgba(7, 5, 9, 0.98)');
    };

    const drawFrame = () => {
      if (!outerGlow || !sphereGrad) rebuildGradients();
      ctx.clearRect(0, 0, size, size);

      // Soft ambient outer atmospheric glow
      ctx.fillStyle = outerGlow!;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Obsidian sphere core
      ctx.fillStyle = sphereGrad!;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Hairline rim ring
      ctx.strokeStyle = 'rgba(166, 170, 198, 0.32)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Latitude parallels
      for (const ring of latRings) {
        ctx.beginPath();
        let started = false;
        for (const p of ring.pts) {
          const [x, y, z] = rotatePoint(p, rotY, rotX);
          if (z >= -0.05) {
            const px = cx + x * R;
            const py = cy - y * R;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = ring.isEquator
          ? 'rgba(200, 138, 126, 0.28)'
          : 'rgba(220, 214, 228, 0.07)';
        ctx.lineWidth = ring.isEquator ? 1 : 0.7;
        ctx.stroke();
      }

      // Longitude meridians
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 0.7;
      for (const pts of lonRings) {
        ctx.beginPath();
        let started = false;
        for (const p of pts) {
          const [x, y, z] = rotatePoint(p, rotY, rotX);
          if (z >= -0.05) {
            const px = cx + x * R;
            const py = cy - y * R;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Great-Circle interconnected arcs
      const curHub = activeHubRef.current;
      HUB_LINKS.forEach(([aId, bId], linkIdx) => {
        const va = hubVecs.get(aId);
        const vb = hubVecs.get(bId);
        if (!va || !vb) return;
        const isHot = aId === curHub || bId === curHub;

        ctx.beginPath();
        let started = false;
        const steps = 28;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const lx = va[0] * (1 - t) + vb[0] * t;
          const ly = va[1] * (1 - t) + vb[1] * t;
          const lz = va[2] * (1 - t) + vb[2] * t;
          const len = Math.hypot(lx, ly, lz) || 1;
          const lift = 1 + Math.sin(t * Math.PI) * (isHot ? 0.24 : 0.14);
          const [x, y, z] = rotatePoint(
            [(lx / len) * lift, (ly / len) * lift, (lz / len) * lift],
            rotY,
            rotX
          );
          if (z > -0.1) {
            const px = cx + x * R;
            const py = cy - y * R;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = isHot
          ? 'rgba(200, 138, 126, 0.92)'
          : 'rgba(166, 170, 198, 0.34)';
        ctx.lineWidth = isHot ? 1.8 : 0.9;
        ctx.stroke();

        // Subtle traveling light pulse along active arcs
        if (isHot && !prefersReduced) {
          const t = (phase * 0.35 + linkIdx * 0.27) % 1;
          const lx = va[0] * (1 - t) + vb[0] * t;
          const ly = va[1] * (1 - t) + vb[1] * t;
          const lz = va[2] * (1 - t) + vb[2] * t;
          const len = Math.hypot(lx, ly, lz) || 1;
          const lift = 1 + Math.sin(t * Math.PI) * 0.24;
          const [x, y, z] = rotatePoint(
            [(lx / len) * lift, (ly / len) * lift, (lz / len) * lift],
            rotY,
            rotX
          );
          if (z > 0) {
            ctx.fillStyle = '#F7E7E3';
            ctx.beginPath();
            ctx.arc(cx + x * R, cy - y * R, 2.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // Financial centre nodes & crisp labels
      GLOBAL_HUBS.forEach((hub) => {
        const v = hubVecs.get(hub.id);
        if (!v) return;
        const [x, y, z] = rotatePoint(v, rotY, rotX);
        if (z < 0.05) return;
        const px = cx + x * R;
        const py = cy - y * R;
        const isActive = hub.id === curHub;

        if (isActive) {
          ctx.fillStyle = 'rgba(200, 138, 126, 0.30)';
          ctx.beginPath();
          ctx.arc(px, py, 10, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = isActive ? '#E2AEA1' : '#A6AAC6';
        ctx.beginPath();
        ctx.arc(px, py, isActive ? 4 : 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = `${isActive ? 600 : 500} 11px "DM Sans", sans-serif`;
        ctx.fillStyle = isActive ? '#F7F4F6' : 'rgba(218, 212, 224, 0.72)';
        ctx.fillText(hub.city, px + 8, py + 4);
      });
    };

    const scheduleLoop = () => {
      if (disposed || prefersReduced || !isVisible || rafId) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      rafId = 0;
      if (disposed || !isVisible) return;

      if (!dragging && !prefersReduced) {
        if (targetRotY !== null) {
          const diff = targetRotY - rotY;
          rotY += diff * 0.06;
          if (Math.abs(diff) < 0.005) {
            targetRotY = null;
          }
        } else {
          rotY += 0.0022;
        }
        phase += 0.015;
      }

      drawFrame();
      scheduleLoop();
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      size = Math.min(parent.clientWidth || 440, 500);
      cx = size / 2;
      cy = size / 2;
      R = size * 0.4;
      const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildGradients();
      drawFrame();
    };

    focusHubRef.current = (hubId: string) => {
      const hub = GLOBAL_HUBS.find((h) => h.id === hubId);
      if (!hub) return;
      const desired = -(hub.lon * Math.PI) / 180;
      if (prefersReduced) {
        rotY = desired;
        drawFrame();
      } else {
        let delta = desired - rotY;
        while (delta > Math.PI) delta -= Math.PI * 2;
        while (delta < -Math.PI) delta += Math.PI * 2;
        targetRotY = rotY + delta;
        scheduleLoop();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastPointerX = e.clientX;
      targetRotY = null;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      rotY += dx * 0.008;
      if (prefersReduced || !isVisible) drawFrame();
    };
    const onPointerUp = () => {
      dragging = false;
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          isVisible = visible;
          if (visible) {
            drawFrame();
            scheduleLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    drawFrame();
    scheduleLoop();

    return () => {
      disposed = true;
      focusHubRef.current = null;
      stopLoop();
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex w-full max-w-[460px] items-center justify-center">
        <canvas
          ref={canvasRef}
          data-testid="global-markets-globe"
          role="img"
          aria-label="Interactive rotating globe connecting global financial centres including Mumbai, London, New York, Singapore, Tokyo, Zurich, and Dubai"
          className="cursor-grab active:cursor-grabbing touch-none"
        />
      </div>

      {/* Subtle hub focus selector */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {GLOBAL_HUBS.map((hub) => {
          const active = hub.id === activeHubId;
          return (
            <button
              key={hub.id}
              type="button"
              onClick={() => onSelectHub(hub.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'border border-[#C88A7E]/75 bg-[#C88A7E]/18 text-[#F7F4F6]'
                  : 'border border-white/[0.08] bg-white/[0.02] text-[#A69EAB] hover:border-white/20 hover:text-[#F7F4F6]'
              }`}
            >
              {hub.city}
            </button>
          );
        })}
      </div>
    </div>
  );
}
