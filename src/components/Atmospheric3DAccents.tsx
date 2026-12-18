/**
 * Decorative animated 3D crystal-glass & emerald-gold architectural accents
 * inspired by the reference 3D visual deck (wireframe crosshairs, orbiting halos,
 * crystal 6-spoke stars, and translucent floating bullion coins).
 * Purely ambient (`pointer-events-none`, `aria-hidden`), zero text added.
 */

interface GridOverlayProps {
  className?: string;
}

export function ArchitecturalGridOverlay({ className = '' }: GridOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 xd-hairline-grid opacity-70 ${className}`}
    >
      {/* Crisp architectural '+' intersection markers matching reference slide grid */}
      <span className="absolute top-12 left-[14%] font-mono-data text-xs text-[#E8C27A]/35 select-none">
        +
      </span>
      <span className="hidden md:block absolute top-24 right-[16%] font-mono-data text-xs text-emerald-300/35 select-none">
        +
      </span>
      <span className="hidden lg:block absolute bottom-16 left-[28%] font-mono-data text-xs text-[#E8C27A]/30 select-none">
        +
      </span>
      <span className="absolute bottom-14 right-[22%] font-mono-data text-xs text-emerald-200/30 select-none">
        +
      </span>
    </div>
  );
}

interface FloatingCrystalStarProps {
  className?: string;
  size?: number;
  variant?: 'gold' | 'emerald';
}

export function FloatingCrystalStar({
  className = '',
  size = 112,
  variant = 'gold',
}: FloatingCrystalStarProps) {
  const strokeMain = variant === 'gold' ? '#F4D898' : '#86EFAC';
  const coreStop = variant === 'gold' ? '#E8C27A' : '#34D399';
  const edgeStop = variant === 'gold' ? '#8C6223' : '#065F46';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none xd-float-tilt ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full drop-shadow-[0_18px_28px_rgba(4,16,10,0.6)]"
      >
        <defs>
          <radialGradient id={`starGrad-${variant}`} cx="36%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="45%" stopColor={coreStop} stopOpacity="0.62" />
            <stop offset="100%" stopColor={edgeStop} stopOpacity="0.32" />
          </radialGradient>
        </defs>
        {[0, 60, 120].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 60 60)`}>
            <rect
              x="51"
              y="10"
              width="18"
              height="100"
              rx="9"
              fill={`url(#starGrad-${variant})`}
              stroke={strokeMain}
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
          </g>
        ))}
        <circle
          cx="60"
          cy="60"
          r="11"
          fill="#FFFFFF"
          fillOpacity="0.35"
          stroke={strokeMain}
          strokeOpacity="0.85"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

interface FloatingGlassCoinProps {
  className?: string;
  size?: number;
}

export function FloatingGlassCoin({
  className = '',
  size = 86,
}: FloatingGlassCoinProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none xd-float-slow ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full drop-shadow-[0_20px_30px_rgba(4,15,9,0.65)]"
      >
        <defs>
          <linearGradient id="coinRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#E8C27A" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        <ellipse
          cx="50"
          cy="52"
          rx="36"
          ry="32"
          fill="url(#coinRimGrad)"
          fillOpacity="0.28"
          stroke="#F4D898"
          strokeOpacity="0.72"
          strokeWidth="2.4"
        />
        <ellipse
          cx="50"
          cy="48"
          rx="36"
          ry="32"
          fill="#0F2619"
          fillOpacity="0.38"
          stroke="#F8E7BD"
          strokeOpacity="0.82"
          strokeWidth="1.6"
        />
        <ellipse
          cx="50"
          cy="48"
          rx="25"
          ry="22"
          fill="none"
          stroke="#E8C27A"
          strokeOpacity="0.55"
          strokeDasharray="3 4"
          strokeWidth="1.3"
        />
      </svg>
    </div>
  );
}

interface OrbitalRingAccentProps {
  className?: string;
}

export function OrbitalRingAccent({ className = '' }: OrbitalRingAccentProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ perspective: '900px' }}
    >
      <div className="relative h-64 w-64 xd-spin-orbit">
        <div className="absolute inset-0 rounded-full border border-[#E8C27A]/35 shadow-[0_0_24px_rgba(232,194,122,0.22)]" />
        <div className="absolute inset-5 rounded-full border border-emerald-300/30" />
        <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#F3D38C] shadow-[0_0_14px_#F3D38C]" />
      </div>
    </div>
  );
}
