import { useEffect, useRef } from 'react';

export interface RegionalPerspective {
  id: string;
  region: string;
  lat: number;
  lon: number;
  focus: string;
}

export const REGIONAL_PERSPECTIVES: readonly RegionalPerspective[] = [
  {
    id: 'south-asia',
    region: 'South Asia',
    lat: 19.07,
    lon: 72.87,
    focus: 'Structural growth dynamics, monetary cycles, and evolving domestic capital markets.',
  },
  {
    id: 'europe',
    region: 'Europe',
    lat: 51.5,
    lon: -0.12,
    focus: 'Cross-border fixed income curves, currency policy divergence, and industrial transition.',
  },
  {
    id: 'americas',
    region: 'Americas',
    lat: 40.71,
    lon: -74.0,
    focus: 'Global liquidity conditions, institutional equity breadth, and technological innovation cycles.',
  },
  {
    id: 'middle-east',
    region: 'Middle East',
    lat: 25.2,
    lon: 55.27,
    focus: 'Energy market equilibrium, sovereign capital flows, and emerging financial corridors.',
  },
  {
    id: 'east-asia',
    region: 'East Asia',
    lat: 35.67,
    lon: 139.65,
    focus: 'Global manufacturing supply chains, yield normalization, and export competitiveness.',
  },
  {
    id: 'asia-pacific',
    region: 'Southeast Asia',
    lat: 1.35,
    lon: 103.82,
    focus: 'Regional trade realignment, commodity corridors, and inter-market connectivity.',
  },
];

const CONNECTIONS: ReadonlyArray<[string, string]> = [
  ['south-asia', 'europe'],
  ['south-asia', 'middle-east'],
  ['south-asia', 'asia-pacific'],
  ['europe', 'americas'],
  ['europe', 'middle-east'],
  ['americas', 'east-asia'],
  ['east-asia', 'asia-pacific'],
  ['middle-east', 'asia-pacific'],
];

function latLonToVec(latDeg: number, lonDeg: number) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: Math.cos(lat) * Math.sin(lon),
    y: Math.sin(lat),
    z: Math.cos(lat) * Math.cos(lon),
  };
}

interface GlobalPerspectiveGlobeProps {
  activeId: string;
  onSelect: (id: string) => void;
}

/**
 * Interactive Champagne & Platinum world perspective globe illustrating global
 * market connections without implying physical offices or regulatory licensing.
 */
export function GlobalPerspectiveGlobe({ activeId, onSelect }: GlobalPerspectiveGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeIdRef = useRef(activeId);
  const onSelectRef = useRef(onSelect);
  activeIdRef.current = activeId;
  onSelectRef.current = onSelect;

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
    let yaw = -1.1;
    let pitch = 0.24;
    let targetYaw = yaw;
    let dragging = false;
    let lastX = 0;
    let tArc = 0;

    // Store projected screen coords for direct canvas dot clicks
    let projectedDots: Array<{ id: string; x: number; y: number }> = [];

    const regionMap = new Map(REGIONAL_PERSPECTIVES.map((r) => [r.id, r]));

    // Fibonacci sphere lattice points for crisp minimalist globe silhouette
    const dotCount = 520;
    const sphereDots = Array.from({ length: dotCount }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / dotCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
      };
    });

    const project = (p: { x: number; y: number; z: number }, r: number, cx: number, cy: number) => {
      const cyw = Math.cos(yaw);
      const syw = Math.sin(yaw);
      const cph = Math.cos(pitch);
      const sph = Math.sin(pitch);

      const x1 = p.x * cyw - p.z * syw;
      const z1 = p.x * syw + p.z * cyw;
      const y2 = p.y * cph - z1 * sph;
      const z2 = p.y * sph + z1 * cph;
      return { x: cx + x1 * r, y: cy - y2 * r, z: z2 };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      for (const dot of projectedDots) {
        if (Math.hypot(dot.x - px, dot.y - py) < 22) {
          onSelectRef.current(dot.id);
          return;
        }
      }
      dragging = true;
      lastX = e.clientX;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      targetYaw += dx * 0.008;
      yaw = targetYaw;
    };

    const onPointerUp = () => {
      dragging = false;
    };

    const draw = () => {
      if (!prefersReduced && visible) {
        rafId = window.requestAnimationFrame(draw);
      }

      if (!dragging && !prefersReduced) {
        targetYaw += 0.0022;
        yaw += (targetYaw - yaw) * 0.06;
        tArc = (tArc + 0.0045) % 1;
      }

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const r = Math.min(width, height) * 0.42;

      // Subtle dark obsidian sphere base
      const sphereGrad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      sphereGrad.addColorStop(0, 'rgba(20, 36, 58, 0.85)');
      sphereGrad.addColorStop(0.75, 'rgba(9, 19, 33, 0.94)');
      sphereGrad.addColorStop(1, 'rgba(6, 13, 24, 0.98)');
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(197, 168, 121, 0.24)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Subtle equatorial meridian rings
      ctx.save();
      ctx.strokeStyle = 'rgba(233, 230, 223, 0.07)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r * 0.26, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 0.45, r, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Sphere lattice dots
      for (const d of sphereDots) {
        const p = project(d, r, cx, cy);
        if (p.z < -0.15) continue;
        const alpha = Math.max(0.06, (p.z + 0.15) * 0.38);
        ctx.fillStyle = `rgba(233, 230, 223, ${alpha.toFixed(2)})`;
        ctx.fillRect(p.x - 0.8, p.y - 0.8, 1.6, 1.6);
      }

      // Great-circle perspective connection arcs in restrained champagne gold
      const currentActive = activeIdRef.current;
      for (let idx = 0; idx < CONNECTIONS.length; idx++) {
        const [aId, bId] = CONNECTIONS[idx];
        const a = regionMap.get(aId);
        const b = regionMap.get(bId);
        if (!a || !b) continue;
        const isHighlighted = aId === currentActive || bId === currentActive;
        const va = latLonToVec(a.lat, a.lon);
        const vb = latLonToVec(b.lat, b.lon);

        ctx.beginPath();
        let started = false;
        const steps = 28;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const lx = va.x + (vb.x - va.x) * u;
          const ly = va.y + (vb.y - va.y) * u;
          const lz = va.z + (vb.z - va.z) * u;
          const len = Math.hypot(lx, ly, lz) || 1;
          const lift = 1 + Math.sin(u * Math.PI) * 0.18;
          const pt = project(
            { x: (lx / len) * lift, y: (ly / len) * lift, z: (lz / len) * lift },
            r,
            cx,
            cy
          );
          if (pt.z < -0.1) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(pt.x, pt.y);
            started = true;
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.strokeStyle = isHighlighted
          ? 'rgba(197, 168, 121, 0.72)'
          : 'rgba(197, 168, 121, 0.22)';
        ctx.lineWidth = isHighlighted ? 1.4 : 0.8;
        ctx.stroke();

        // Travelling subtle spark along highlighted connection
        if (isHighlighted && !prefersReduced) {
          const u = (tArc + idx * 0.13) % 1;
          const lx = va.x + (vb.x - va.x) * u;
          const ly = va.y + (vb.y - va.y) * u;
          const lz = va.z + (vb.z - va.z) * u;
          const len = Math.hypot(lx, ly, lz) || 1;
          const lift = 1 + Math.sin(u * Math.PI) * 0.18;
          const pt = project(
            { x: (lx / len) * lift, y: (ly / len) * lift, z: (lz / len) * lift },
            r,
            cx,
            cy
          );
          if (pt.z >= -0.05) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();
          }
        }
      }

      // Interactive regional nodes
      projectedDots = [];
      for (const reg of REGIONAL_PERSPECTIVES) {
        const pt = project(latLonToVec(reg.lat, reg.lon), r, cx, cy);
        if (pt.z < -0.08) continue;
        projectedDots.push({ id: reg.id, x: pt.x, y: pt.y });
        const isActive = reg.id === currentActive;

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isActive ? 9 : 5, 0, Math.PI * 2);
        ctx.strokeStyle = isActive
          ? 'rgba(197, 168, 121, 0.82)'
          : 'rgba(233, 230, 223, 0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isActive ? 3.8 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? '#C5A879' : '#E9E6DF';
        ctx.fill();

        if (isActive || pt.z > 0.35) {
          ctx.font = `${isActive ? 600 : 500} 11px "Manrope", sans-serif`;
          ctx.fillStyle = isActive ? '#FFFFFF' : 'rgba(233, 230, 223, 0.68)';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(reg.region, pt.x + 12, pt.y);
        }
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
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', resize, { passive: true });
    draw();

    return () => {
      io.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="global-perspective-globe"
      aria-label="Interactive globe displaying global financial market perspectives across regions"
      role="img"
      className="block h-full w-full cursor-grab active:cursor-grabbing touch-none"
    />
  );
}
