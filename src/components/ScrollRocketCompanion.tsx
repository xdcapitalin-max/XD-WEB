import { useEffect, useRef } from 'react';
import { PRIMARY_NAV_ITEMS, type PageId } from '../utils/navigation';
import { computeRocketPose } from '../utils/scroll3d';

interface ScrollRocketCompanionProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

/**
 * Slim right-hand 3D XD CAPITAL Rocket companion.
 * Starts near the lower-right launchpad at scroll 0% and ascends smoothly UPWARD
 * all the way to the top-right as the user scrolls to the end of the page.
 * Displays the official XD CAPITAL brand logo vertically along the sleek
 * pearl-white fuselage hull without any side rail line.
 */
export function ScrollRocketCompanion({
  activePage,
  onNavigate,
}: ScrollRocketCompanionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rocket3dRef = useRef<HTMLDivElement | null>(null);
  const flameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;

    let rafId = 0;
    let lastMs = performance.now();
    let elapsed = 0;
    let targetFrac = 0;
    let smoothFrac = 0;
    let prevTargetFrac = 0;
    let thrustBoost = 0;

    const updateTargetScroll = () => {
      const docEl = document.documentElement;
      const maxScroll = Math.max(
        1,
        (docEl.scrollHeight || document.body.scrollHeight) - window.innerHeight
      );
      targetFrac = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const tick = () => {
      const nowMs = performance.now();
      const dt = Math.min((nowMs - lastMs) / 1000, 0.08);
      lastMs = nowMs;
      elapsed += dt;

      const deltaScroll = Math.abs(targetFrac - prevTargetFrac);
      prevTargetFrac = targetFrac;
      thrustBoost = Math.min(
        1,
        Math.max(thrustBoost * Math.exp(-5.5 * dt), deltaScroll * 42)
      );

      if (reduced) {
        smoothFrac = targetFrac;
      } else {
        const lerpAlpha = 1 - Math.exp(-8.5 * dt);
        smoothFrac += (targetFrac - smoothFrac) * lerpAlpha;
      }

      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 844;
      const isCompactMobile = isCoarsePointer || vw < 768;
      const pose = computeRocketPose(smoothFrac, isCompactMobile);

      // Subtle aerodynamic hover vibration (suppressed if reduced motion)
      const hoverX = reduced
        ? 0
        : Math.sin(elapsed * 2.1) * (isCompactMobile ? 1.2 : 3);
      const hoverY = reduced
        ? 0
        : Math.cos(elapsed * 2.7) * (isCompactMobile ? 3.2 : 6);

      const safeMaxX = vw - (isCompactMobile ? 32 : 44);
      const pxX = Math.min(safeMaxX, (pose.xViewportPercent / 100) * vw + hoverX);
      const pxY = (pose.yViewportPercent / 100) * vh + hoverY;

      if (containerRef.current) {
        containerRef.current.style.transform = `translate3d(${pxX.toFixed(
          1
        )}px, ${pxY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }

      if (rocket3dRef.current) {
        const idleYaw = reduced ? -6 : Math.sin(elapsed * 1.45) * 8;
        const idleBank = reduced ? 0 : Math.cos(elapsed * 1.8) * 1.5;
        const yawY = pose.yawRotateYDeg + idleYaw;
        const pitchX = pose.pitchRotateXDeg + thrustBoost * 4;
        const bankZ = pose.bankRotateZDeg + idleBank;

        rocket3dRef.current.style.transform = isCompactMobile
          ? `perspective(720px) rotateX(${pitchX.toFixed(
              1
            )}deg) rotateY(${yawY.toFixed(1)}deg) rotateZ(${bankZ.toFixed(
              1
            )}deg)`
          : `perspective(920px) rotateX(${pitchX.toFixed(
              1
            )}deg) rotateY(${yawY.toFixed(1)}deg) rotateZ(${bankZ.toFixed(
              1
            )}deg)`;
      }

      if (flameRef.current) {
        const pulse = reduced ? 1 : 0.92 + Math.sin(elapsed * 22) * 0.14;
        const flameScaleY = pulse + thrustBoost * 0.55;
        const flameScaleX = 0.94 + thrustBoost * 0.18;
        flameRef.current.style.transform = `translateX(-50%) scale(${flameScaleX.toFixed(
          2
        )}, ${flameScaleY.toFixed(2)})`;
        flameRef.current.style.opacity = (0.84 + thrustBoost * 0.16).toFixed(2);
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    updateTargetScroll();
    smoothFrac = targetFrac;
    tick();

    window.addEventListener('scroll', updateTargetScroll, { passive: true });
    window.addEventListener('resize', updateTargetScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTargetScroll);
      window.removeEventListener('resize', updateTargetScroll);
    };
  }, []);

  const handleAdvanceChapter = () => {
    const idx = PRIMARY_NAV_ITEMS.findIndex((item) => item.id === activePage);
    const nextItem =
      PRIMARY_NAV_ITEMS[(idx + 1) % PRIMARY_NAV_ITEMS.length] ??
      PRIMARY_NAV_ITEMS[0];
    onNavigate(nextItem.id);
  };

  return (
    <div
      aria-hidden="false"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <div
        ref={containerRef}
        data-testid="scroll-rocket-companion"
        className="pointer-events-auto absolute top-0 left-0 will-change-transform"
      >
        <button
          type="button"
          onClick={handleAdvanceChapter}
          aria-label="Floating 3D XD CAPITAL rocket — click to scroll to next section"
          className="group relative flex h-36 w-14 sm:h-44 sm:w-16 lg:h-52 lg:w-[76px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8862D] cursor-pointer"
        >
          {/* Subtle Ambient Halo Behind Slim Rocket */}
          <span
            aria-hidden="true"
            className="absolute inset-2 rounded-full bg-radial from-[#D4AF37]/16 via-[#E4E4E7]/12 to-transparent blur-md transition-transform duration-300 group-hover:scale-115"
          />

          {/* 3D Extruded Slim Rocket Body + Vertical XD CAPITAL Logo + Exhaust Plume */}
          <div
            ref={rocket3dRef}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-full w-full will-change-transform transition-transform duration-200 group-hover:scale-105"
          >
            {/* Back Depth Layer: Rear Stabilizer Shadow & Engine Manifold */}
            <div
              aria-hidden="true"
              style={{ transform: 'translateZ(-9px)' }}
              className="pointer-events-none absolute inset-0"
            >
              <svg viewBox="0 0 100 220" className="h-full w-full opacity-85">
                <path
                  d="M50 14 L65 50 L65 162 L35 162 L35 50 Z"
                  fill="#18181B"
                />
                <path d="M35 130 L18 166 L37 160 Z" fill="#27272A" />
                <path d="M65 130 L82 166 L63 160 Z" fill="#27272A" />
              </svg>
            </div>

            {/* Dynamic Exhaust Plume Beneath Nozzle */}
            <div
              ref={flameRef}
              aria-hidden="true"
              style={{
                transformOrigin: 'top center',
                transform: 'translateX(-50%)',
              }}
              className="pointer-events-none absolute left-1/2 top-[79%] h-[23%] w-[26%]"
            >
              <div className="mx-auto h-full w-full rounded-b-full bg-gradient-to-b from-[#F59E0B] via-[#D4AF37]/85 to-transparent blur-[2px]" />
              <div className="absolute top-0 left-1/2 h-[72%] w-[52%] -translate-x-1/2 rounded-b-full bg-gradient-to-b from-white via-[#FEF08A] to-transparent" />
            </div>

            {/* Main Sculpted Slim 3D Rocket Fuselage SVG */}
            <div
              style={{ transform: 'translateZ(4px)' }}
              className="pointer-events-none absolute inset-0"
            >
              <SlimRocketBodySvg />
            </div>

            {/* Vertical XD CAPITAL Brand Logo Painted Flush Along Slim Fuselage */}
            <div
              style={{ transform: 'translateZ(10px) rotate(-90deg)' }}
              className="pointer-events-none absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
            >
              <span className="relative block h-[14px] w-[58px] sm:h-[16px] sm:w-[68px] lg:h-[19px] lg:w-[82px] overflow-hidden select-none">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_da574ae0.jpeg"
                  alt="XD CAPITAL"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute top-1/2 right-[-16.5%] w-[265%] max-w-none -translate-y-1/2 mix-blend-multiply brightness-110 contrast-150"
                />
              </span>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

function SlimRocketBodySvg() {
  return (
    <svg viewBox="0 0 100 220" className="h-full w-full drop-shadow-md">
      <defs>
        {/* Luminous White Cylindrical Fuselage for Clean Vertical Logo Contrast */}
        <linearGradient id="xdSlimHull" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D4D4D8" />
          <stop offset="16%" stopColor="#FFFFFF" />
          <stop offset="84%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#A1A1AA" />
        </linearGradient>

        {/* Sleek Obsidian Nose Cone */}
        <linearGradient id="xdSlimNose" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#09090B" />
          <stop offset="38%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>

        {/* Champagne Gold Separation Rings & Fin Trim */}
        <linearGradient id="xdSlimGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF7DC" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8F6519" />
        </linearGradient>

        {/* Smoked Porthole */}
        <radialGradient id="xdSlimGlass" cx="35%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#52525B" />
          <stop offset="55%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#09090B" />
        </radialGradient>
      </defs>

      {/* Slim Swept Delta Stabilizer Fins */}
      <path
        d="M34 128 L16 168 L36 161 Z"
        fill="url(#xdSlimNose)"
        stroke="url(#xdSlimGold)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M66 128 L84 168 L64 161 Z"
        fill="url(#xdSlimNose)"
        stroke="url(#xdSlimGold)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Engine Thruster Bell */}
      <path
        d="M40 163 L60 163 L64 176 L36 176 Z"
        fill="#18181B"
        stroke="url(#xdSlimGold)"
        strokeWidth="1.1"
      />
      <rect x="37" y="173.5" width="26" height="2.8" rx="1.2" fill="url(#xdSlimGold)" />

      {/* Slim Cylindrical Fairing Hull */}
      <path
        d="M50 8 C60 24 67 44 67 66 L67 164 L33 164 L33 66 C33 44 40 24 50 8 Z"
        fill="url(#xdSlimHull)"
        stroke="#27272A"
        strokeWidth="1.2"
      />

      {/* Sleek Obsidian Nose Cone Tip */}
      <path
        d="M50 8 C56.5 20 62 32 64.5 44 L35.5 44 C38 32 43.5 20 50 8 Z"
        fill="url(#xdSlimNose)"
      />
      {/* Gold Separation Ring */}
      <rect x="35" y="43" width="30" height="2.4" rx="1.2" fill="url(#xdSlimGold)" />

      {/* Compact Upper Porthole */}
      <circle
        cx="50"
        cy="56"
        r="5.2"
        fill="url(#xdSlimGlass)"
        stroke="url(#xdSlimGold)"
        strokeWidth="1.5"
      />
      <circle cx="48.5" cy="54.2" r="1.4" fill="#FFFFFF" fillOpacity="0.65" />

      {/* Lower Structural Gold Band & Center Dorsal Fin */}
      <rect x="33" y="152" width="34" height="2.4" fill="url(#xdSlimGold)" />
      <path
        d="M50 151 L52.5 169 L47.5 169 Z"
        fill="url(#xdSlimNose)"
        stroke="url(#xdSlimGold)"
        strokeWidth="0.8"
      />

      {/* Nose Tip Gold Spark */}
      <circle cx="50" cy="8" r="1.8" fill="#D4AF37" />
    </svg>
  );
}
