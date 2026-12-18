import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeHeroParallax3D,
  computeRocketPose,
  computeSectionSlide3D,
  getMarketCameraPreset,
  latLonToSphereXYZ,
} from './scroll3d';

test('computeSectionSlide3D rests flat at center viewport and tilts gracefully on entry/exit', () => {
  const centered = computeSectionSlide3D(0);
  assert.equal(centered.rotateXDeg, 0);
  assert.equal(centered.translateYpx, 0);
  assert.equal(centered.translateZpx, 0);
  assert.equal(centered.scale, 1);
  assert.equal(centered.opacity, 1);

  const entering = computeSectionSlide3D(-0.9);
  assert.ok(entering.rotateXDeg > 0);
  assert.ok(entering.translateZpx < 0);
  assert.ok(entering.scale < 1);
});

test('computeHeroParallax3D separates parallax depths smoothly on scroll', () => {
  const top = computeHeroParallax3D(0);
  const scrolled = computeHeroParallax3D(1);

  assert.ok(scrolled.reserveRotateYDeg > top.reserveRotateYDeg);
  assert.ok(scrolled.growTranslateZpx > top.growTranslateZpx);
});

test('getMarketCameraPreset resolves distinct presets for each XD CAPITAL discipline', () => {
  const allPreset = getMarketCameraPreset('All');
  const assetPreset = getMarketCameraPreset('Asset Management');
  const fundPreset = getMarketCameraPreset('Fund Management');
  const bankingPreset = getMarketCameraPreset('Investment Banking');

  assert.equal(allPreset.activeRingIndex, null);
  assert.equal(assetPreset.activeRingIndex, 0);
  assert.equal(fundPreset.activeRingIndex, 1);
  assert.equal(bankingPreset.activeRingIndex, 2);
});

test('latLonToSphereXYZ places points accurately at sphere radius', () => {
  const [x, y, z] = latLonToSphereXYZ(19.07, 72.87, 1.56);
  const magnitude = Math.sqrt(x * x + y * y + z * z);
  assert.ok(Math.abs(magnitude - 1.56) < 0.0001);
});

test('computeRocketPose anchors on the right-hand side and ascends upward till the end of scroll', () => {
  const start = computeRocketPose(0, false);
  const mid = computeRocketPose(0.5, false);
  const end = computeRocketPose(1, false);
  const mobileStart = computeRocketPose(0, true);
  const mobileEnd = computeRocketPose(1, true);

  // Right-hand side anchor on both desktop and mobile
  assert.ok(start.xViewportPercent > 90);
  assert.equal(start.xViewportPercent, end.xViewportPercent);
  assert.equal(mobileStart.xViewportPercent, 88);

  // Strictly ascends upward (smaller yViewportPercent) from start -> mid -> end
  assert.ok(start.yViewportPercent >= 80);
  assert.ok(mid.yViewportPercent < start.yViewportPercent);
  assert.ok(end.yViewportPercent < mid.yViewportPercent);
  assert.ok(end.yViewportPercent <= 20);
  assert.ok(mobileEnd.yViewportPercent < mobileStart.yViewportPercent);

  assert.equal(start.altitudePercent, 0);
  assert.equal(end.altitudePercent, 100);
  assert.equal(end.activeChapterIndex, 4);
});
