import type { BusinessCategory } from './finance';

export interface Slide3DTransform {
  rotateXDeg: number;
  translateYpx: number;
  translateZpx: number;
  scale: number;
  opacity: number;
}

export interface HeroParallax3D {
  reserveRotateYDeg: number;
  reserveTranslateYpx: number;
  reserveTranslateZpx: number;
  growRotateYDeg: number;
  growTranslateYpx: number;
  growTranslateZpx: number;
  growScale: number;
}

export interface MarketCameraPreset {
  azimuthRad: number;
  elevationRad: number;
  zoom: number;
  accentHex: number;
  focusLabel: string;
  activeRingIndex: number | null;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function computeSectionSlide3D(progress: number): Slide3DTransform {
  const p = clamp(progress, -1.2, 1.2);
  const absP = Math.abs(p);

  const settledBand = 0.28;
  const activeMagnitude =
    absP <= settledBand ? 0 : clamp((absP - settledBand) / 0.92, 0, 1);
  const eased = activeMagnitude * activeMagnitude * (3 - 2 * activeMagnitude);
  const sign = p < 0 ? -1 : 1;

  return {
    rotateXDeg: Number((sign * -eased * 15.5).toFixed(2)),
    translateYpx: Number((-sign * eased * 44).toFixed(1)),
    translateZpx: Number((-eased * 145).toFixed(1)),
    scale: Number((1 - eased * 0.075).toFixed(4)),
    opacity: Number(clamp(1 - eased * 0.28, 0.68, 1).toFixed(3)),
  };
}

export function computeHeroParallax3D(scrollFraction: number): HeroParallax3D {
  const t = clamp(scrollFraction, 0, 1);
  return {
    reserveRotateYDeg: Number((4 + t * 14).toFixed(2)),
    reserveTranslateYpx: Number((-t * 42).toFixed(1)),
    reserveTranslateZpx: Number((-t * 36).toFixed(1)),
    growRotateYDeg: Number((-5 - t * 12).toFixed(2)),
    growTranslateYpx: Number((-t * 72).toFixed(1)),
    growTranslateZpx: Number((t * 48).toFixed(1)),
    growScale: Number((1 + t * 0.04).toFixed(4)),
  };
}

export function getMarketCameraPreset(
  category: BusinessCategory
): MarketCameraPreset {
  switch (category) {
    case 'Asset Management':
      return {
        azimuthRad: 0.45,
        elevationRad: 0.3,
        zoom: 1.04,
        accentHex: 0xc89b3c,
        focusLabel: 'Asset Management · Research & Allocation Perspective',
        activeRingIndex: 0,
      };
    case 'Fund Management':
      return {
        azimuthRad: -0.75,
        elevationRad: 0.25,
        zoom: 1.02,
        accentHex: 0x18181b,
        focusLabel: 'Fund Management · Structured Mandates & Risk',
        activeRingIndex: 1,
      };
    case 'Investment Banking':
      return {
        azimuthRad: 1.35,
        elevationRad: 0.28,
        zoom: 1.05,
        accentHex: 0x10b981,
        focusLabel: 'Investment Banking · Advisory & Capital Structuring',
        activeRingIndex: 2,
      };
    case 'Proprietary Investments':
      return {
        azimuthRad: 2.25,
        elevationRad: 0.22,
        zoom: 1.06,
        accentHex: 0xd4af37,
        focusLabel: 'Proprietary Investments · Independent Capital Deployment',
        activeRingIndex: 0,
      };
    case 'All':
    default:
      return {
        azimuthRad: 0.15,
        elevationRad: 0.26,
        zoom: 1,
        accentHex: 0xc89b3c,
        focusLabel: 'India Origin · Long-Term Global Institutional Perspective',
        activeRingIndex: null,
      };
  }
}

export function latLonToSphereXYZ(
  latDeg: number,
  lonDeg: number,
  radius: number
): [number, number, number] {
  const phi = ((90 - latDeg) * Math.PI) / 180;
  const theta = ((lonDeg + 180) * Math.PI) / 180;
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}

export interface RocketPose {
  xViewportPercent: number;
  yViewportPercent: number;
  yawRotateYDeg: number;
  pitchRotateXDeg: number;
  bankRotateZDeg: number;
  altitudePercent: number;
  activeChapterIndex: number;
}

/**
 * Computes the right-hand 3D XD CAPITAL Rocket's launch trajectory.
 * Starts at the bottom-right launchpad (t=0) and rises smoothly UPWARD
 * along the right side all the way to the top (t=1) as the user scrolls.
 */
export function computeRocketPose(
  scrollFraction: number,
  isCompactMobile = false
): RocketPose {
  const t = clamp(scrollFraction, 0, 1);

  // Stay anchored cleanly on the right-hand side of the viewport
  const xViewportPercent = isCompactMobile ? 88 : 94.5;

  // Ascend continuously from lower-right (83% vh) up toward top-right (17% vh)
  const yViewportPercent = Number((83 - t * 66).toFixed(2));

  // Subtle 3D fuselage banking & aerodynamic yaw while keeping the XD CAPITAL logo readable
  const yawRotateYDeg = Number((Math.sin(t * Math.PI * 3) * 18 - 10).toFixed(2));
  const pitchRotateXDeg = Number((8 + Math.cos(t * Math.PI * 2) * 5).toFixed(2));
  const bankRotateZDeg = Number((Math.sin(t * Math.PI * 4) * 3.2).toFixed(2));
  const altitudePercent = Number((t * 100).toFixed(1));
  const activeChapterIndex = Math.min(4, Math.floor(t * 4.999));

  return {
    xViewportPercent,
    yViewportPercent,
    yawRotateYDeg,
    pitchRotateXDeg,
    bankRotateZDeg,
    altitudePercent,
    activeChapterIndex,
  };
}
