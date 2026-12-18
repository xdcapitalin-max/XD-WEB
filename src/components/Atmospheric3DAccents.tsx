/**
 * Decorative architectural daylight skyline, platinum orbital halos, starlight
 * compass accents, and candlestick horizon silhouettes tuned for a crisp white
 * gallery canvas. Purely ambient (`pointer-events-none`, `aria-hidden`), zero text
 * added, zero SVG drop-shadow filters for locked 60fps mobile rendering.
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
      {/* Crisp 4-point compass stars in Champagne Gold & Obsidian Slate */}
      <svg
        viewBox="0 0 24 24"
        className="absolute top-12 left-[14%] h-3.5 w-3.5 text-[#B8862D]/55"
      >
        <path
          d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z"
          fill="currentColor"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="hidden md:block absolute top-24 right-[16%] h-4 w-4 text-black/25"
      >
        <path
          d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z"
          fill="currentColor"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="hidden lg:block absolute bottom-16 left-[28%] h-3 w-3 text-[#B8862D]/45"
      >
        <path
          d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z"
          fill="currentColor"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute bottom-14 right-[22%] h-4 w-4 text-black/25"
      >
        <path
          d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

interface SkylineSpaceBackdropProps {
  className?: string;
}

/**
 * Architectural high-rise financial skyline silhouette, distant platinum-gold orbital planet,
 * starlight flecks, and candlestick silhouettes for crisp white studio pages.
 */
export function CelestialSkylineSpaceBackdrop({
  className = '',
}: SkylineSpaceBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id="xdDawnMoonGlow" cx="76%" cy="40%" r="36%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.14" />
            <stop offset="42%" stopColor="#D4D4D8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="xdPlanetBody" cx="35%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#E4E4E7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D4D4D8" stopOpacity="0.22" />
          </radialGradient>
          <linearGradient id="xdSkyscraperGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E4E4E7" stopOpacity="0.42" />
            <stop offset="50%" stopColor="#D4D4D8" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#F4F4F5" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="xdSkyscraperDawn" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.16" />
            <stop offset="48%" stopColor="#E4E4E7" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="xdHorizonFade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.94" />
          </linearGradient>
        </defs>

        {/* Warm champagne sun flare */}
        <rect x="0" y="0" width="1440" height="820" fill="url(#xdDawnMoonGlow)" />

        {/* Subtle graphite & gold upper-sky stars */}
        {[
          [110, 74, 1.5, 0.25],
          [240, 128, 1.1, 0.2],
          [380, 62, 1.8, 0.28],
          [520, 146, 1.2, 0.18],
          [660, 88, 1.6, 0.22],
          [810, 52, 1.4, 0.26],
          [940, 118, 1.9, 0.28],
          [1120, 78, 1.3, 0.22],
          [1290, 134, 1.6, 0.26],
          [1370, 64, 1.2, 0.2],
          [180, 240, 1.1, 0.16],
          [440, 210, 1.3, 0.18],
          [1040, 215, 1.2, 0.2],
        ].map(([cx, cy, r, op], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill={i % 2 === 0 ? '#18181B' : '#B8862D'}
            fillOpacity={op}
          />
        ))}

        {/* Large Architectural Moon / Planet Orb + Tilted Orbital Halo */}
        <g opacity="0.68">
          <circle
            cx="1090"
            cy="330"
            r="168"
            fill="url(#xdPlanetBody)"
            stroke="#A1A1AA"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
          <ellipse
            cx="1090"
            cy="330"
            rx="275"
            ry="68"
            transform="rotate(-16 1090 330)"
            fill="none"
            stroke="#B8862D"
            strokeOpacity="0.32"
            strokeWidth="1.25"
          />
          <ellipse
            cx="1090"
            cy="330"
            rx="235"
            ry="54"
            transform="rotate(-16 1090 330)"
            fill="none"
            stroke="#52525B"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
        </g>

        {/* Financial District High-Rise Skyscraper Silhouettes along Horizon */}
        <g opacity="0.72">
          {/* Far Left Skyline */}
          <rect x="34" y="455" width="54" height="365" fill="url(#xdSkyscraperGlass)" stroke="#71717A" strokeOpacity="0.18" />
          <rect x="96" y="405" width="66" height="415" fill="url(#xdSkyscraperGlass)" stroke="#52525B" strokeOpacity="0.2" />
          <rect x="172" y="475" width="48" height="345" fill="url(#xdSkyscraperGlass)" stroke="#71717A" strokeOpacity="0.16" />

          {/* Left-Center Financial Towers */}
          <rect x="260" y="370" width="76" height="450" fill="url(#xdSkyscraperGlass)" stroke="#52525B" strokeOpacity="0.2" />
          <rect x="282" y="334" width="32" height="36" fill="url(#xdSkyscraperGlass)" stroke="#52525B" strokeOpacity="0.22" />
          <line x1="298" y1="278" x2="298" y2="334" stroke="#52525B" strokeOpacity="0.35" strokeWidth="1.5" />

          <rect x="352" y="435" width="64" height="385" fill="url(#xdSkyscraperGlass)" stroke="#71717A" strokeOpacity="0.16" />

          {/* Center Architectural Spire Cluster */}
          <rect x="645" y="390" width="72" height="430" fill="url(#xdSkyscraperGlass)" stroke="#52525B" strokeOpacity="0.22" />
          <rect x="728" y="315" width="84" height="505" fill="url(#xdSkyscraperDawn)" stroke="#B8862D" strokeOpacity="0.28" />
          <rect x="748" y="274" width="44" height="41" fill="url(#xdSkyscraperDawn)" stroke="#B8862D" strokeOpacity="0.3" />
          <line x1="770" y1="206" x2="770" y2="274" stroke="#B8862D" strokeOpacity="0.48" strokeWidth="1.6" />

          {/* Right Dawn-Lit Financial High-Rises */}
          <rect x="930" y="365" width="78" height="455" fill="url(#xdSkyscraperDawn)" stroke="#B8862D" strokeOpacity="0.24" />
          <rect x="1024" y="295" width="92" height="525" fill="url(#xdSkyscraperDawn)" stroke="#B8862D" strokeOpacity="0.3" />
          <rect x="1046" y="252" width="48" height="43" fill="url(#xdSkyscraperDawn)" stroke="#B8862D" strokeOpacity="0.32" />
          <line x1="1070" y1="186" x2="1070" y2="252" stroke="#B8862D" strokeOpacity="0.52" strokeWidth="1.6" />

          <rect x="1132" y="380" width="70" height="440" fill="url(#xdSkyscraperDawn)" stroke="#52525B" strokeOpacity="0.2" />
          <rect x="1216" y="420" width="64" height="400" fill="url(#xdSkyscraperDawn)" stroke="#B8862D" strokeOpacity="0.2" />
          <rect x="1294" y="350" width="84" height="470" fill="url(#xdSkyscraperDawn)" stroke="#B8862D" strokeOpacity="0.25" />

          {/* Subtle Curtain-Wall Floor Lines */}
          {[420, 455, 490, 525, 560, 595, 630].map((yPos) => (
            <g key={yPos} stroke="#52525B" strokeOpacity="0.14" strokeWidth="1">
              <line x1="268" y1={yPos} x2="328" y2={yPos} />
              <line x1="736" y1={yPos - 25} x2="804" y2={yPos - 25} stroke="#B8862D" strokeOpacity="0.18" />
              <line x1="1032" y1={yPos - 40} x2="1108" y2={yPos - 40} stroke="#B8862D" strokeOpacity="0.2" />
            </g>
          ))}
        </g>

        {/* Crisp white bottom blend */}
        <rect x="0" y="540" width="1440" height="280" fill="url(#xdHorizonFade)" />
      </svg>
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
  const strokeMain = variant === 'gold' ? '#B8862D' : '#18181B';
  const coreStop = variant === 'gold' ? '#D4AF37' : '#52525B';
  const edgeStop = variant === 'gold' ? '#785513' : '#09090B';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none xd-float-tilt ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <defs>
          <radialGradient id={`starGrad-${variant}`} cx="36%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="45%" stopColor={coreStop} stopOpacity="0.58" />
            <stop offset="100%" stopColor={edgeStop} stopOpacity="0.28" />
          </radialGradient>
        </defs>
        {[0, 90].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 60 60)`}>
            <path
              d="M60 8 L67 53 L60 112 L53 53 Z"
              fill={`url(#starGrad-${variant})`}
              stroke={strokeMain}
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
          </g>
        ))}
        {[45, 135].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 60 60)`}>
            <path
              d="M60 28 L64 56 L60 92 L56 56 Z"
              fill={`url(#starGrad-${variant})`}
              fillOpacity="0.55"
              stroke={strokeMain}
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          </g>
        ))}
        <circle
          cx="60"
          cy="60"
          r="8.5"
          fill="#FFFFFF"
          fillOpacity="0.7"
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

/** Floating platinum & champagne-gold ringed orbital planet accent */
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
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <radialGradient id="planetOrbGrad" cx="34%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="52%" stopColor="#D4D4D8" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#52525B" stopOpacity="0.88" />
          </radialGradient>
        </defs>
        <ellipse
          cx="50"
          cy="52"
          rx="44"
          ry="14"
          transform="rotate(-22 50 52)"
          fill="none"
          stroke="#B8862D"
          strokeOpacity="0.65"
          strokeWidth="1.8"
        />
        <circle
          cx="50"
          cy="50"
          r="24"
          fill="url(#planetOrbGrad)"
          stroke="#27272A"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />
        <path
          d="M 10 66 A 44 14 -22 0 0 90 38"
          fill="none"
          stroke="#18181B"
          strokeOpacity="0.55"
          strokeWidth="1.5"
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
        <div className="absolute inset-0 rounded-full border border-[#B8862D]/35 shadow-[0_0_24px_rgba(212,175,55,0.18)]" />
        <div className="absolute inset-5 rounded-full border border-black/15" />
        <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#B8862D] shadow-[0_0_12px_rgba(184,134,45,0.45)]" />
      </div>
    </div>
  );
}
