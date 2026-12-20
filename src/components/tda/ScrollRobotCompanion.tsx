import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import {
  PERCH_CONFIGS,
  clamp,
  computeJumpDurationMs,
  computeOneWayWalkProgress,
  sampleJumpPose,
  type PerchConfig,
  type RobotMood,
} from '../../utils/robotJump';

interface AnchorRect {
  x: number;
  y: number;
  minX: number;
  maxX: number;
}

function measurePerchAnchor(cfg: PerchConfig, isMobile: boolean): AnchorRect | null {
  const el = document.querySelector<HTMLElement>(`[data-robo-perch="${cfg.id}"]`);
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width < 12 || rect.height < 12) return null;

  const docTop = rect.top + window.scrollY;
  const docLeft = rect.left + window.scrollX;
  const alignX = isMobile ? (cfg.mobileAlignX ?? cfg.alignX) : cfg.alignX;
  const halfMargin = isMobile ? 22 : 30;
  const x = docLeft + rect.width * alignX;
  const minX = docLeft + Math.min(rect.width * 0.5, halfMargin);
  const maxX = docLeft + Math.max(rect.width * 0.5, rect.width - halfMargin);
  const y = docTop + (cfg.topRatio ? rect.height * cfg.topRatio : 0) + (cfg.yOffset ?? 2);

  return { x: clamp(x, minX, maxX), y, minX, maxX };
}

/**
 * Miniature matte-white round robot companion modeled after the attached
 * reference video (`54a1b126f8491cb889235dfa6cde31cc_720w_6ec27eee.mp4`).
 *
 * - Jumps ONLY when the user scrolls to a different section (with hysteresis so
 *   it never repeats or jumps back unless the user scrolls back).
 * - When landing on a walking element rim, strolls SLOWLY ONCE in a straight
 *   line to its resting spot and stops calmly watching the text/chart.
 * - Sits calmly on card rims and waves happily at Hero & Contact.
 */
export function ScrollRobotCompanion() {
  const rawId = useId();
  const idPrefix = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const headGradId = `${idPrefix}-head`;
  const bodyGradId = `${idPrefix}-body`;
  const visorGradId = `${idPrefix}-visor`;

  const actorRef = useRef<HTMLButtonElement | null>(null);
  const bodyRef = useRef<SVGGElement | null>(null);
  const shadowRef = useRef<SVGGElement | null>(null);
  const leftLegRef = useRef<SVGRectElement | null>(null);
  const rightLegRef = useRef<SVGRectElement | null>(null);
  const leftArmRef = useRef<SVGEllipseElement | null>(null);
  const rightArmRef = useRef<SVGGElement | null>(null);
  const eyesRef = useRef<SVGGElement | null>(null);
  const blinkingRef = useRef(false);
  const greetingRef = useRef(false);
  const greetTimerRef = useRef<number>(0);

  const [mood, setMood] = useState<RobotMood>('wave');
  const [behavior, setBehavior] = useState<PerchConfig['behavior']>('wave');
  const [greeting, setGreeting] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);

  const triggerGreeting = () => {
    greetingRef.current = true;
    setGreeting(true);
    window.clearTimeout(greetTimerRef.current);
    greetTimerRef.current = window.setTimeout(() => {
      greetingRef.current = false;
      setGreeting(false);
    }, 2800);
  };

  useEffect(() => {
    return () => window.clearTimeout(greetTimerRef.current);
  }, []);

  // Subtle natural eye blink every ~3.8s (ref-only so main loop never resets!)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let closeTimer = 0;
    const timer = window.setInterval(() => {
      blinkingRef.current = true;
      closeTimer = window.setTimeout(() => {
        blinkingRef.current = false;
      }, 145);
    }, 3800);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(closeTimer);
    };
  }, []);

  // Pre-paint synchronous initial mount placement prevents startup jump from (-200,-200)
  useLayoutEffect(() => {
    const btn = actorRef.current;
    if (!btn) return;
    const isMobile = window.innerWidth < 640;
    const width = window.innerWidth < 640 ? 44 : window.innerWidth < 1024 ? 56 : 66;
    const height = window.innerWidth < 640 ? 52 : window.innerWidth < 1024 ? 66 : 78;
    const init = measurePerchAnchor(PERCH_CONFIGS[0], isMobile);
    if (init) {
      btn.style.transform = `translate3d(${(init.x - width * 0.5).toFixed(2)}px, ${(init.y - height * 0.90).toFixed(2)}px, 0)`;
      btn.style.opacity = '1';
    }
  }, []);

  // Main physics + scroll-only perch selection loop (zero per-frame React re-renders or layout thrash)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTs = performance.now();
    let currentIndex = 0;
    let anchorsDirty = true;
    const anchorCache: Array<AnchorRect | null> = new Array(PERCH_CONFIGS.length).fill(null);

    const refreshAnchors = () => {
      const isMobile = window.innerWidth < 640;
      for (let i = 0; i < PERCH_CONFIGS.length; i++) {
        anchorCache[i] = measurePerchAnchor(PERCH_CONFIGS[i], isMobile);
      }
      anchorsDirty = false;
    };

    const markDirty = () => {
      anchorsDirty = true;
    };

    refreshAnchors();

    // Live world position of robot feet center
    let curX = anchorCache[0]?.x ?? window.innerWidth * 0.65;
    let curY = anchorCache[0]?.y ?? 220;

    // Jump state
    let jumping = false;
    let jumpStartTs = 0;
    let jumpDuration = 620;
    let jumpFromX = curX;
    let jumpFromY = curY;

    // One-way slow straight-line walk timer after landing (stops permanently when finished!)
    let landedAtTs = performance.now();
    let walkCompleted = true;
    let idleTime = 0;

    let curMood: RobotMood = 'wave';
    let curBehavior: PerchConfig['behavior'] = 'wave';
    let eyeX = -2;
    let eyeY = 1.4;

    const getRobotSize = () => {
      const w = window.innerWidth;
      if (w < 640) return { width: 44, height: 52 };
      if (w < 1024) return { width: 56, height: 66 };
      return { width: 66, height: 78 };
    };

    const setRobotMood = (next: RobotMood) => {
      if (next !== curMood) {
        curMood = next;
        setMood(next);
      }
    };

    const setRobotBehavior = (next: PerchConfig['behavior']) => {
      if (next !== curBehavior) {
        curBehavior = next;
        setBehavior(next);
      }
    };

    const triggerRipple = (x: number, y: number) => {
      setRipple((prev) => ({ x, y, key: (prev?.key ?? 0) + 1 }));
    };

    /**
     * Picks the section perch strictly from scroll position WITH hysteresis so
     * the robot stays glued to the landed section and NEVER jumps back or repeats
     * unless the user clearly scrolls to another section.
     */
    const chooseTargetIndex = (): number => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 800;
      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, docHeight - vh);

      if (scrollY < 160) return 0;
      if (scrollY > maxScroll - 140) return PERCH_CONFIGS.length - 1;

      const focalY = scrollY + vh * 0.48;

      let bestIdx = currentIndex;
      let bestDist = Infinity;
      let currentDist = Infinity;

      for (let i = 0; i < PERCH_CONFIGS.length; i++) {
        const anchor = anchorCache[i];
        if (!anchor) continue;
        const d = Math.abs(anchor.y - focalY);
        if (i === currentIndex) currentDist = d;
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }

      // Require clear movement toward another section before leaving current perch
      if (bestIdx !== currentIndex && bestDist > currentDist - 95) {
        return currentIndex;
      }
      return bestIdx;
    };

    const startJumpTo = (nextIdx: number, nowTs: number) => {
      currentIndex = nextIdx;
      const nextCfg = PERCH_CONFIGS[nextIdx];
      setRobotBehavior(nextCfg.behavior);

      if (prefersReduced) {
        const anchor = anchorCache[nextIdx];
        if (anchor) {
          curX = anchor.x;
          curY = anchor.y;
        }
        walkCompleted = true;
        setRobotMood(nextCfg.mood);
        return;
      }

      const target = anchorCache[nextIdx];
      const dist = target ? Math.hypot(target.x - curX, target.y - curY) : 260;

      jumping = true;
      walkCompleted = false;
      jumpStartTs = nowTs;
      jumpDuration = computeJumpDurationMs(dist);
      jumpFromX = curX;
      jumpFromY = curY;
      setRobotMood('jump');
    };

    // Cached last-written strings avoid redundant DOM/SVG style repaints
    let prevActorTransform = '';
    let prevBodyTransform = '';
    let prevShadowTransform = '';
    let prevShadowOpacity = '';
    let prevEyeTransform = '';

    // Watch font loading & window resize so perch positions settle smoothly
    const onScrollEvent = () => {
      anchorsDirty = true;
    };
    window.addEventListener('resize', markDirty, { passive: true });
    window.addEventListener('scroll', onScrollEvent, { passive: true });
    const ro = new ResizeObserver(markDirty);
    ro.observe(document.body);
    if (document.fonts?.ready) {
      void document.fonts.ready.then(markDirty);
    }

    const tick = (nowTs: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (nowTs - lastTs) / 1000));
      lastTs = nowTs;
      idleTime += dt;

      if (anchorsDirty) {
        refreshAnchors();
      }

      const isMobile = window.innerWidth < 640;
      const desiredIdx = chooseTargetIndex();
      if (desiredIdx !== currentIndex) {
        startJumpTo(desiredIdx, nowTs);
      }

      const cfg = PERCH_CONFIGS[currentIndex];
      const anchor = anchorCache[currentIndex];
      const { width, height } = getRobotSize();

      let renderX = curX;
      let renderY = curY;
      let bodyScaleX = 1;
      let bodyScaleY = 1;
      let bodyTilt = 0;
      let bodyDropY = 0;
      let shadowScale = 1;
      let shadowOpacity = 0.9;
      let leftLegTransform = '';
      let rightLegTransform = '';
      let leftArmTransform = '';
      let rightArmTransform = '';
      let targetEyeX = cfg.lookX;
      let targetEyeY = cfg.lookY;

      if (anchor && jumping) {
        const rawT = (nowTs - jumpStartTs) / jumpDuration;
        if (rawT >= 1) {
          jumping = false;
          landedAtTs = nowTs;
          walkCompleted = cfg.behavior !== 'walk' || !cfg.walkDeltaPx || prefersReduced;
          curX = anchor.x;
          curY = anchor.y;
          renderX = anchor.x;
          renderY = anchor.y;
          setRobotMood(cfg.mood);
          triggerRipple(anchor.x, anchor.y);
        } else {
          const pose = sampleJumpPose(rawT, jumpFromX, jumpFromY, anchor.x, anchor.y);
          curX = pose.x;
          curY = pose.y;
          renderX = pose.x;
          renderY = pose.y;
          bodyScaleX = pose.scaleX;
          bodyScaleY = pose.scaleY;
          bodyTilt = pose.tiltDeg;
          shadowScale = pose.shadowScale;
          shadowOpacity = pose.shadowOpacity;

          if (pose.phase === 'air') {
            leftLegTransform = `rotate(${(-pose.legTuckDeg).toFixed(1)}deg)`;
            rightLegTransform = `rotate(${pose.legTuckDeg.toFixed(1)}deg)`;
            leftArmTransform = `rotate(${(-32).toFixed(1)}deg)`;
            rightArmTransform = `rotate(${(32).toFixed(1)}deg)`;
            targetEyeX = clamp((anchor.x - jumpFromX) * 0.02, -3.2, 3.2);
            targetEyeY = anchor.y > jumpFromY ? 2.2 : -1.8;
          }
        }
      } else if (anchor) {
        if (cfg.behavior === 'walk' && cfg.walkDeltaPx) {
          const rawDelta = isMobile ? cfg.walkDeltaPx * 0.52 : cfg.walkDeltaPx;
          const endX = clamp(anchor.x + rawDelta, anchor.minX, anchor.maxX);
          const actualDist = Math.abs(endX - anchor.x);

          if (!walkCompleted && !prefersReduced && actualDist > 4) {
            const elapsedSec = (nowTs - landedAtTs) / 1000;
            const progress = computeOneWayWalkProgress(elapsedSec, actualDist, 42);
            renderX = anchor.x + (endX - anchor.x) * progress;
            renderY = anchor.y;
            curX = renderX;
            curY = renderY;

            if (progress >= 1) {
              walkCompleted = true;
            } else {
              // Slow, relaxed straight-line walking stride
              const dir = endX >= anchor.x ? 1 : -1;
              const stride = Math.sin(elapsedSec * 4.2);
              bodyDropY = -Math.abs(Math.cos(elapsedSec * 4.2)) * 2.1;
              bodyTilt = dir * 2.6;
              leftLegTransform = `translate(0px, ${(stride * 2.1).toFixed(1)}px) rotate(${(stride * 11).toFixed(1)}deg)`;
              rightLegTransform = `translate(0px, ${(-stride * 2.1).toFixed(1)}px) rotate(${(-stride * 11).toFixed(1)}deg)`;
              leftArmTransform = `rotate(${(-stride * 11).toFixed(1)}deg)`;
              rightArmTransform = `rotate(${(stride * 11).toFixed(1)}deg)`;
              targetEyeX = dir * 2.5;
            }
          } else {
            // Arrived! Stand peacefully in place watching the words/chart (never repeats!)
            renderX = endX;
            renderY = anchor.y;
            curX = endX;
            curY = anchor.y;
          }
        } else if (cfg.behavior === 'sit' || cfg.behavior === 'sit-wave') {
          // Sit calmly perched on card/pill rim
          renderX = anchor.x;
          renderY = anchor.y;
          curX = anchor.x;
          curY = anchor.y;
          bodyDropY = 5.5;
          leftLegTransform = 'translate(-1px, 3px) rotate(-10deg)';
          rightLegTransform = 'translate(1px, 3px) rotate(10deg)';
          if (!prefersReduced) {
            bodyTilt = Math.sin(idleTime * 0.9) * 1.1;
          }
        } else {
          // Stand calmly waving on Hero / CTA rim
          renderX = anchor.x;
          renderY = anchor.y;
          curX = anchor.x;
          curY = anchor.y;
        }
      }

      // Smooth eye gaze interpolation inside pitch-black visor
      eyeX += (targetEyeX - eyeX) * Math.min(1, dt * 6);
      eyeY += (targetEyeY - eyeY) * Math.min(1, dt * 6);

      // Smoothly damp stationary perch drifts (e.g. webfont reflow) instead of micro-snapping
      const targetRenderX = renderX;
      const targetRenderY = renderY;
      if (!jumping) {
        const dx = targetRenderX - curX;
        const dy = targetRenderY - curY;
        const drift = Math.hypot(dx, dy);
        if (drift > 0.25 && drift < 120) {
          const ease = Math.min(1, dt * 10);
          curX += dx * ease;
          curY += dy * ease;
          renderX = curX;
          renderY = curY;
        } else {
          curX = targetRenderX;
          curY = targetRenderY;
        }
      }

      // Feet sit right at 90% of viewBox height (y=97/108)
      const nextActorTransform = `translate3d(${(renderX - width * 0.5).toFixed(2)}px, ${(renderY - height * 0.90).toFixed(2)}px, 0)`;
      if (actorRef.current && nextActorTransform !== prevActorTransform) {
        prevActorTransform = nextActorTransform;
        actorRef.current.style.transform = nextActorTransform;
        actorRef.current.style.opacity = '1';
      }

      const nextBodyTransform = `translate(0px, ${bodyDropY.toFixed(2)}px) rotate(${bodyTilt.toFixed(2)}deg) scale(${bodyScaleX.toFixed(3)}, ${bodyScaleY.toFixed(3)})`;
      if (bodyRef.current && nextBodyTransform !== prevBodyTransform) {
        prevBodyTransform = nextBodyTransform;
        bodyRef.current.style.transform = nextBodyTransform;
      }

      const nextShadowTransform = `scale(${shadowScale.toFixed(3)}, 1)`;
      const nextShadowOpacity = shadowOpacity.toFixed(2);
      if (shadowRef.current && nextShadowTransform !== prevShadowTransform) {
        prevShadowTransform = nextShadowTransform;
        shadowRef.current.style.transform = nextShadowTransform;
      }
      if (shadowRef.current && nextShadowOpacity !== prevShadowOpacity) {
        prevShadowOpacity = nextShadowOpacity;
        shadowRef.current.style.opacity = nextShadowOpacity;
      }

      if (leftLegRef.current && leftLegRef.current.style.transform !== leftLegTransform) {
        leftLegRef.current.style.transform = leftLegTransform;
      }
      if (rightLegRef.current && rightLegRef.current.style.transform !== rightLegTransform) {
        rightLegRef.current.style.transform = rightLegTransform;
      }
      if (leftArmRef.current && leftArmRef.current.style.transform !== leftArmTransform) {
        leftArmRef.current.style.transform = leftArmTransform;
      }
      if (rightArmRef.current) {
        const nextRightArm =
          (greetingRef.current || cfg.behavior === 'wave' || cfg.behavior === 'sit-wave') && !jumping
            ? ''
            : rightArmTransform;
        if (rightArmRef.current.style.transform !== nextRightArm) {
          rightArmRef.current.style.transform = nextRightArm;
        }
      }

      const nextEyeTransform = `translate(${eyeX.toFixed(2)}, ${eyeY.toFixed(2)}) scale(1, ${blinkingRef.current ? 0.14 : 1})`;
      if (eyesRef.current && nextEyeTransform !== prevEyeTransform) {
        prevEyeTransform = nextEyeTransform;
        eyesRef.current.setAttribute('transform', nextEyeTransform);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', markDirty);
      window.removeEventListener('scroll', onScrollEvent);
    };
  }, []);

  const activeMood: RobotMood = greeting && mood !== 'jump' ? 'wave' : mood;
  const isWaving =
    (greeting || behavior === 'wave' || behavior === 'sit-wave') && mood !== 'jump';

  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {/* Subtle cyan landing ripple on element top rim */}
      {ripple && (
        <div
          key={ripple.key}
          aria-hidden="true"
          className="xd-robo-ripple pointer-events-none absolute h-5 w-14 rounded-full border border-[#7AE4FF]/70 bg-[#5CCBFF]/15"
          style={{ left: `${ripple.x.toFixed(1)}px`, top: `${ripple.y.toFixed(1)}px` }}
        />
      )}

      {/* Single matte-white interactive robot living in page space */}
      <button
        type="button"
        ref={actorRef}
        onClick={triggerGreeting}
        onFocus={triggerGreeting}
        aria-label="Tap robot DM to say hi"
        className="pointer-events-auto absolute left-0 top-0 h-[52px] w-[44px] cursor-pointer rounded-full border-0 bg-transparent p-0 will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5CCBFF] sm:h-[66px] sm:w-[56px] lg:h-[78px] lg:w-[66px]"
        style={{ transform: 'translate3d(-200px, -200px, 0)', opacity: 0 }}
      >
        {/* Sleek greeting speech bubble when tapped / clicked / tabbed */}
        {greeting && (
          <span
            role="status"
            aria-live="polite"
            className="xd-robo-bubble pointer-events-none absolute -top-9 left-1/2 z-40 whitespace-nowrap rounded-full border border-[#78CEFF]/60 bg-[#071026]/95 px-3 py-1 text-[11px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_24px_rgba(0,0,0,0.85)]"
          >
            hi I am DM
            <span
              aria-hidden="true"
              className="absolute -bottom-[5px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-[#78CEFF]/60 bg-[#071026]"
            />
          </span>
        )}

        <svg viewBox="0 0 92 108" className="h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <radialGradient id={headGradId} cx="38%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="56%" stopColor="#E3E8F2" />
              <stop offset="100%" stopColor="#9AA7BE" />
            </radialGradient>
            <radialGradient id={bodyGradId} cx="38%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FAFBFD" />
              <stop offset="64%" stopColor="#D8DFE9" />
              <stop offset="100%" stopColor="#94A2B8" />
            </radialGradient>
            <radialGradient id={visorGradId} cx="42%" cy="24%" r="76%">
              <stop offset="0%" stopColor="#1B243A" />
              <stop offset="50%" stopColor="#05070E" />
              <stop offset="100%" stopColor="#000103" />
            </radialGradient>
          </defs>

          {/* Grounded shadow resting on the element rim */}
          <g ref={shadowRef} style={{ transformOrigin: '46px 99px' }}>
            <ellipse cx="46" cy="99" rx="19" ry="4.2" fill="rgba(72, 162, 255, 0.34)" />
            <ellipse cx="46" cy="99" rx="11.5" ry="2.5" fill="rgba(2, 5, 16, 0.68)" />
          </g>

          {/* Animated robot body & head group */}
          <g ref={bodyRef} style={{ transformOrigin: '46px 92px' }}>
            {/* Stubby Rounded Feet */}
            <rect
              ref={leftLegRef}
              x="33"
              y="83"
              width="11"
              height="14"
              rx="5.5"
              fill={`url(#${bodyGradId})`}
              style={{ transformOrigin: '38.5px 84px' }}
            />
            <rect
              ref={rightLegRef}
              x="48"
              y="83"
              width="11"
              height="14"
              rx="5.5"
              fill={`url(#${bodyGradId})`}
              style={{ transformOrigin: '53.5px 84px' }}
            />

            {/* Short Rounded Torso */}
            <path
              d="M29 66 C29 59 63 59 63 66 L61 84 C61 89 31 89 31 84 Z"
              fill={`url(#${bodyGradId})`}
            />

            {/* Left Stubby Arm */}
            <ellipse
              ref={leftArmRef}
              cx="25"
              cy="73"
              rx="5.5"
              ry="8.5"
              fill={`url(#${bodyGradId})`}
              style={{ transformOrigin: '29px 67px' }}
            />

            {/* Right Stubby Arm (waves happily when perched in wave mode) */}
            <g
              ref={rightArmRef}
              className={isWaving ? 'xd-robo-wave' : ''}
              style={{ transformOrigin: '63px 67px' }}
            >
              <ellipse cx="67" cy="73" rx="5.5" ry="8.5" fill={`url(#${bodyGradId})`} />
            </g>

            {/* Rounded Side Ear-Cups */}
            <rect x="8" y="30" width="9" height="19" rx="4.5" fill="#C9D2E0" />
            <rect x="75" y="30" width="9" height="19" rx="4.5" fill="#C9D2E0" />

            {/* Large Smooth Matte-White Spherical Helmet */}
            <ellipse
              cx="46"
              cy="38"
              rx="32"
              ry="28"
              fill={`url(#${headGradId})`}
              stroke="rgba(162, 214, 255, 0.36)"
              strokeWidth="0.9"
            />

            {/* Deep Pitch-Black Curved Visor Screen */}
            <rect
              x="21"
              y="18"
              width="50"
              height="38"
              rx="19"
              fill={`url(#${visorGradId})`}
            />
            {/* Soft Glass Specular Arc */}
            <path
              d="M31 23 Q46 18 61 23"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Expressive White Glowing Eyes */}
            <g
              ref={eyesRef}
              transform="translate(0, 1) scale(1, 1)"
              style={{ transformOrigin: '46px 38px' }}
            >
              {activeMood === 'wave' ? (
                <>
                  <path
                    d="M32 41 Q37 33 42 41"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M50 41 Q55 33 60 41"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3.3"
                    strokeLinecap="round"
                  />
                </>
              ) : activeMood === 'jump' ? (
                <>
                  <rect x="32" y="30" width="10" height="14" rx="4" fill="#FFFFFF" />
                  <rect x="50" y="30" width="10" height="14" rx="4" fill="#FFFFFF" />
                </>
              ) : activeMood === 'watch' ? (
                <>
                  <rect x="32" y="32" width="10" height="12" rx="3" fill="#FFFFFF" />
                  <rect x="50" y="32" width="10" height="12" rx="3" fill="#FFFFFF" />
                </>
              ) : (
                <>
                  <rect x="31" y="37" width="11" height="4" rx="2" fill="#FFFFFF" />
                  <rect x="50" y="37" width="11" height="4" rx="2" fill="#FFFFFF" />
                </>
              )}
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}
