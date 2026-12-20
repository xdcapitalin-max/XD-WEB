import assert from 'node:assert/strict';
import test from 'node:test';
import {
  PERCH_CONFIGS,
  computeArcHeightPx,
  computeJumpDurationMs,
  computeOneWayWalkProgress,
  sampleJumpPose,
} from './robotJump.ts';

test('jump duration and arc height scale reasonably with distance', () => {
  assert.ok(computeJumpDurationMs(0) >= 580);
  assert.ok(computeJumpDurationMs(5000) <= 860);
  assert.ok(computeArcHeightPx(10) >= 68);
  assert.ok(computeArcHeightPx(4000) <= 175);
});

test('computeOneWayWalkProgress moves monotonically at calm speed and stops at 1', () => {
  const p0 = computeOneWayWalkProgress(0, 160, 42);
  const p1 = computeOneWayWalkProgress(1.5, 160, 42);
  const p2 = computeOneWayWalkProgress(3.0, 160, 42);
  const pDone = computeOneWayWalkProgress(4.5, 160, 42);
  const pLater = computeOneWayWalkProgress(12, 160, 42);
  assert.equal(p0, 0);
  assert.ok(p1 > 0 && p1 < p2);
  assert.ok(p2 < 1);
  assert.equal(pDone, 1);
  assert.equal(pLater, 1);
});

test('sampleJumpPose starts at origin, lifts above chord mid-air, and lands accurately', () => {
  const start = sampleJumpPose(0, 100, 300, 420, 780);
  assert.equal(start.phase, 'crouch');
  assert.equal(start.x, 100);
  assert.equal(start.y, 300);

  const mid = sampleJumpPose(0.48, 100, 300, 420, 780);
  assert.equal(mid.phase, 'air');
  const chordY = 300 + (780 - 300) * ((0.48 - 0.12) / 0.72);
  assert.ok(mid.y < chordY - 50, `Expected airborne arc lift, got y=${mid.y} vs chord=${chordY}`);
  assert.ok(mid.shadowOpacity < 0.6, 'Shadow should soften while airborne');
  assert.ok(mid.legTuckDeg > 10, 'Legs should tuck playfully mid-air');

  const end = sampleJumpPose(1, 100, 300, 420, 780);
  assert.equal(end.phase, 'land');
  assert.equal(end.x, 420);
  assert.equal(end.y, 780);
});

test('all perch configs have unique ids and valid horizontal alignments', () => {
  const ids = new Set<string>();
  for (const cfg of PERCH_CONFIGS) {
    assert.ok(!ids.has(cfg.id), `Duplicate perch id: ${cfg.id}`);
    ids.add(cfg.id);
    assert.ok(cfg.alignX >= 0 && cfg.alignX <= 1);
    if (cfg.mobileAlignX !== undefined) {
      assert.ok(cfg.mobileAlignX >= 0 && cfg.mobileAlignX <= 1);
    }
  }
});
