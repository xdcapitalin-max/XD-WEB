export type RobotMood = 'wave' | 'watch' | 'calm' | 'jump';
export type PerchBehavior = 'sit' | 'walk' | 'wave' | 'sit-wave';

export interface PerchConfig {
  id: string;
  /** Fraction across element width where robot lands (0 = left edge, 1 = right edge). */
  alignX: number;
  /** Fraction across element width on narrow mobile viewports (defaults to alignX). */
  mobileAlignX?: number;
  /** Optional one-way straight-line walk offset (px) from landing spot to resting spot. */
  walkDeltaPx?: number;
  /** Vertical pixel offset from element's top rim (positive lowers slightly to kiss rim). */
  yOffset?: number;
  /** Optional fraction down the element's height (e.g. 0.10 for top pole of globe canvas). */
  topRatio?: number;
  behavior: PerchBehavior;
  mood: Exclude<RobotMood, 'jump'>;
  /** Visor eye offset X toward text/elements (-3.5 left .. +3.5 right). */
  lookX: number;
  /** Visor eye offset Y (-2.5 up .. +2.5 down). */
  lookY: number;
}

export const PERCH_CONFIGS: readonly PerchConfig[] = [
  {
    id: 'hero-headline',
    alignX: 0.90,
    mobileAlignX: 0.90,
    yOffset: -2,
    behavior: 'wave',
    mood: 'wave',
    lookX: -2.4,
    lookY: 1.8,
  },
  {
    id: 'divisions-card-2',
    alignX: 0.24,
    mobileAlignX: 0.28,
    walkDeltaPx: 145,
    yOffset: 2,
    behavior: 'walk',
    mood: 'watch',
    lookX: 0.8,
    lookY: 2.0,
  },
  {
    id: 'overview-grid',
    alignX: 0.28,
    mobileAlignX: 0.30,
    walkDeltaPx: 165,
    yOffset: 2,
    behavior: 'walk',
    mood: 'watch',
    lookX: 0.6,
    lookY: -1.6,
  },
  {
    id: 'mission-block',
    alignX: 0.86,
    mobileAlignX: 0.84,
    yOffset: 2,
    behavior: 'sit',
    mood: 'calm',
    lookX: -3.0,
    lookY: 1.2,
  },
  {
    id: 'global-markets-card',
    alignX: 0.20,
    mobileAlignX: 0.24,
    walkDeltaPx: 110,
    yOffset: 2,
    behavior: 'walk',
    mood: 'watch',
    lookX: -2.0,
    lookY: 1.4,
  },
  {
    id: 'global-globe',
    alignX: 0.5,
    mobileAlignX: 0.5,
    topRatio: 0.10,
    yOffset: 2,
    behavior: 'sit',
    mood: 'watch',
    lookX: 0,
    lookY: 2.2,
  },
  {
    id: 'calc-terminal',
    alignX: 0.56,
    mobileAlignX: 0.28,
    walkDeltaPx: 185,
    yOffset: 2,
    behavior: 'walk',
    mood: 'watch',
    lookX: -0.6,
    lookY: 2.4,
  },
  {
    id: 'framework-center-card',
    alignX: 0.5,
    mobileAlignX: 0.5,
    yOffset: 3,
    behavior: 'sit',
    mood: 'calm',
    lookX: 0,
    lookY: 1.8,
  },
  {
    id: 'assets-card',
    alignX: 0.24,
    mobileAlignX: 0.24,
    walkDeltaPx: 115,
    yOffset: 2,
    behavior: 'walk',
    mood: 'watch',
    lookX: -2.2,
    lookY: 0.8,
  },
  {
    id: 'mosaic-cta',
    alignX: 0.96,
    mobileAlignX: 0.94,
    yOffset: 2,
    behavior: 'wave',
    mood: 'wave',
    lookX: -2.4,
    lookY: 0.8,
  },
  {
    id: 'contact-cta',
    alignX: 0.88,
    mobileAlignX: 0.86,
    yOffset: 3,
    behavior: 'sit-wave',
    mood: 'wave',
    lookX: -2.0,
    lookY: 1.2,
  },
];

export interface JumpPose {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  tiltDeg: number;
  shadowScale: number;
  shadowOpacity: number;
  legTuckDeg: number;
  phase: 'crouch' | 'air' | 'land';
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function computeJumpDurationMs(distancePx: number): number {
  return Math.round(clamp(540 + distancePx * 0.22, 580, 860));
}

export function computeArcHeightPx(distancePx: number): number {
  return clamp(distancePx * 0.26, 68, 175);
}

/**
 * Computes a smooth, calm one-way straight-line walk progress (0..1) after landing.
 * Returns 1 once the robot reaches its resting spot so it stays still and never repeats.
 */
export function computeOneWayWalkProgress(
  elapsedSec: number,
  distancePx: number,
  speedPxPerSec = 42
): number {
  if (distancePx <= 2) return 1;
  const duration = Math.max(0.6, distancePx / speedPxPerSec);
  const t = clamp(elapsedSec / duration, 0, 1);
  // Gentle ease-in-out cubic so start and stop feel natural
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/**
 * Computes a lively 3-phase parabolic jump pose between two document coordinates:
 * 1) anticipation crouch (0..0.12)
 * 2) parabolic airborne arc with stretch & tilt (0.12..0.84)
 * 3) bouncy landing squash-and-stretch settle (0.84..1.0)
 */
export function sampleJumpPose(
  rawT: number,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number
): JumpPose {
  const t = clamp(rawT, 0, 1);
  const dx = toX - fromX;
  const dy = toY - fromY;
  const dist = Math.hypot(dx, dy);
  const arcHeight = computeArcHeightPx(dist);

  // Subtle lateral bow on mostly-vertical hops so leaps feel expressive in 2D space
  const bow = Math.abs(dx) < 90 ? (toX >= fromX ? 34 : -34) : 0;

  if (t < 0.12) {
    const k = Math.sin((t / 0.12) * Math.PI * 0.5);
    return {
      x: fromX,
      y: fromY,
      scaleX: 1 + 0.14 * k,
      scaleY: 1 - 0.16 * k,
      tiltDeg: clamp(dx * 0.015, -6, 6) * k,
      shadowScale: 1 + 0.1 * k,
      shadowOpacity: 0.9,
      legTuckDeg: 0,
      phase: 'crouch',
    };
  }

  if (t <= 0.84) {
    const u = (t - 0.12) / 0.72;
    const easedX = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    const arcLift = Math.sin(u * Math.PI) * arcHeight;
    const sideBow = Math.sin(u * Math.PI) * bow;
    const x = fromX + dx * easedX + sideBow;
    const y = fromY + dy * u - arcLift;

    const stretch = Math.sin(u * Math.PI) * 0.11;
    const tiltBase = clamp(dx * 0.045, -18, 18);
    const tiltDeg = tiltBase * Math.cos(u * Math.PI * 0.75);
    const heightRatio = clamp(arcLift / Math.max(1, arcHeight), 0, 1);

    return {
      x,
      y,
      scaleX: 1 - stretch * 0.7,
      scaleY: 1 + stretch,
      tiltDeg,
      shadowScale: 1 - heightRatio * 0.55,
      shadowOpacity: 0.85 - heightRatio * 0.55,
      legTuckDeg: 22 * Math.sin(u * Math.PI),
      phase: 'air',
    };
  }

  const l = (t - 0.84) / 0.16;
  const bounce = Math.sin(l * Math.PI);
  return {
    x: toX,
    y: toY,
    scaleX: 1 + 0.16 * bounce,
    scaleY: 1 - 0.18 * bounce,
    tiltDeg: 0,
    shadowScale: 1 + 0.12 * bounce,
    shadowOpacity: 0.92,
    legTuckDeg: 0,
    phase: 'land',
  };
}
