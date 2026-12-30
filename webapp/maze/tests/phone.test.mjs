import assert from 'node:assert/strict';
import {
  PhoneTilt,
  PHONE_TILT,
  DEFAULT_GRIP,
  angleDeg,
  normalizeVec,
  deviceToUserAxes,
  userToDeviceAxes,
} from '../src/phone.js';

function gravityForTilt(xDeg, yDeg = 0) {
  // Device-frame gravity when the device x/y edges are lowered by these angles.
  const gx = Math.sin((xDeg * Math.PI) / 180);
  const gy = Math.sin((yDeg * Math.PI) / 180);
  const gz = -Math.sqrt(Math.max(0.01, 1 - gx * gx - gy * gy));
  return [gx, gy, gz];
}

function feed(tilt, start, durationMs, gravity = [0, 0, -1], stepMs = 20) {
  let t = start;
  const end = start + durationMs;
  while (t <= end) {
    tilt.ingest({ ts: t / 1000, gravity }, t);
    t += stepMs;
  }
  return t;
}

function feedSamples(tilt, start, count, gravity, stepMs = 20) {
  let t = start;
  for (let i = 0; i < count; i += 1) {
    t += stepMs;
    tilt.ingest({ ts: t / 1000, gravity }, t);
  }
  return t;
}

function calibrateFlat(tilt) {
  let t = feed(tilt, 0, 1200);
  assert.ok(tilt.readyToCalibrate(t), 'flat, stable samples should enable calibration');
  tilt.startCapture(t);
  t = feed(tilt, t + 20, 1420);
  const result = tilt.updateCapture(t);
  assert.ok(result?.ok, 'flat capture should succeed');
  assert.equal(result.sampleCount >= PHONE_TILT.captureMs / 20, true);
  assert.equal(tilt.calibrated, true);
  return t;
}

function holdFlatReference(tilt, t) {
  tilt.beginHoldCenter(t);
  t = feed(tilt, t + 20, 700);
  const centered = tilt.updateHoldCenter(t);
  assert.ok(centered.done, 'a stable hold should produce a hold reference');
  return t;
}

function calibratedWithFlatHold(grip) {
  const tilt = new PhoneTilt();
  tilt.grip = grip;
  let t = calibrateFlat(tilt);
  t = holdFlatReference(tilt, t);
  return { tilt, t };
}

function axesAfter(tilt, t, gravity, durationMs = 650) {
  t = feed(tilt, t, durationMs, gravity);
  return { t, axes: tilt.axes(t) };
}

assert.equal(new PhoneTilt().grip, DEFAULT_GRIP);
assert.equal(DEFAULT_GRIP, 'landscape-left');

{
  const tilt = new PhoneTilt();
  let t = feed(tilt, 0, 1200);
  assert.equal(tilt.calibrated, false);
  assert.ok(tilt.readyToCalibrate(t));
  assert.equal(angleDeg(normalizeVec([0, 0, -1]), normalizeVec([0, 0, -1])), 0);

  // Portrait and landscape mapping. The 12-degree test tilt maps to about 0.75
  // of full control because full deflection is now 16 degrees.
  let caseT = calibratedWithFlatHold('portrait');
  let mapped = axesAfter(caseT.tilt, caseT.t, gravityForTilt(12, 0));
  caseT = { tilt: caseT.tilt, t: mapped.t };
  assert.ok(mapped.axes.x > 0.6 && mapped.axes.x < 0.9, `portrait right -> +x, got ${JSON.stringify(mapped.axes)}`);
  assert.ok(Math.abs(mapped.axes.y) < 0.06, `portrait right should not add forward, got ${mapped.axes.y}`);
  mapped = axesAfter(caseT.tilt, caseT.t, gravityForTilt(0, 12));
  caseT.t = mapped.t;
  assert.ok(mapped.axes.y > 0.6 && mapped.axes.y < 0.9, `portrait forward -> +y, got ${JSON.stringify(mapped.axes)}`);
  assert.ok(Math.abs(mapped.axes.x) < 0.06, `portrait forward should not add sideways, got ${mapped.axes.x}`);

  caseT = calibratedWithFlatHold('landscape-left');
  mapped = axesAfter(caseT.tilt, caseT.t, gravityForTilt(12, 0));
  caseT.t = mapped.t;
  assert.ok(mapped.axes.y > 0.6, `landscape-left: device +x should be forward, got ${JSON.stringify(mapped.axes)}`);
  assert.ok(Math.abs(mapped.axes.x) < 0.06, `landscape-left forward should not add sideways, got ${mapped.axes.x}`);
  mapped = axesAfter(caseT.tilt, caseT.t, gravityForTilt(0, 12));
  caseT.t = mapped.t;
  assert.ok(mapped.axes.x < -0.6, `landscape-left: device +y is the player's left, got ${JSON.stringify(mapped.axes)}`);
  assert.ok(Math.abs(mapped.axes.y) < 0.06, `landscape-left left should not add forward, got ${mapped.axes.y}`);

  caseT = calibratedWithFlatHold('landscape-right');
  mapped = axesAfter(caseT.tilt, caseT.t, gravityForTilt(12, 0));
  caseT.t = mapped.t;
  assert.ok(mapped.axes.y < -0.6, `landscape-right: device +x should be backward, got ${JSON.stringify(mapped.axes)}`);
  assert.ok(Math.abs(mapped.axes.x) < 0.06, `landscape-right backward should not add sideways, got ${mapped.axes.x}`);
  mapped = axesAfter(caseT.tilt, caseT.t, gravityForTilt(0, 12));
  caseT.t = mapped.t;
  assert.ok(mapped.axes.x > 0.6, `landscape-right: device +y should be the player's right, got ${JSON.stringify(mapped.axes)}`);
  assert.ok(Math.abs(mapped.axes.y) < 0.06, `landscape-right right should not add forward, got ${mapped.axes.y}`);

  // Inversion toggles apply after grip rotation.
  const inv = calibratedWithFlatHold('landscape-left');
  inv.tilt.invertX = true;
  const inverted = axesAfter(inv.tilt, inv.t, gravityForTilt(0, 12));
  assert.ok(inverted.axes.x > 0.6, 'invertX should mirror the mapped left/right axis');
  inv.tilt.invertX = false;

  // Inverse helper used by the demo bridge round-trips for every grip.
  for (const grip of ['portrait', 'landscape-left', 'landscape-right']) {
    const device = userToDeviceAxes(0.4, -0.7, grip);
    const user = deviceToUserAxes(device.x, device.y, grip);
    assert.ok(Math.abs(user.x - 0.4) < 1e-12 && Math.abs(user.y + 0.7) < 1e-12);
  }
}

{
  const tilt = new PhoneTilt();
  let t = calibrateFlat(tilt);
  // Pickup detection still uses the flat table reference.
  const tilted = gravityForTilt(15, 5);
  let pickedUp = false;
  for (let i = 0; i < 40 && !pickedUp; i += 1) {
    t = feedSamples(tilt, t, 1, tilted);
    pickedUp = tilt.updatePickup(t);
  }
  assert.equal(pickedUp, true, 'a sustained natural grip tilt should count as picking the phone up');

  // Center the hold at that same tilted gamepad pose: this step must NOT
  // require the phone to be flat.
  tilt.beginHoldCenter(t);
  t = feed(tilt, t + 20, 700, tilted);
  const centered = tilt.updateHoldCenter(t);
  assert.ok(centered.done, 'hold centering should accept a comfortable tilted gamepad grip');
  assert.ok(tilt.holdReference !== null);
  assert.equal(tilt.holdCenter, null);
  t = feedSamples(tilt, t, 1, tilted);
  const neutral = tilt.axes(t);
  assert.ok(neutral.magnitude < 0.05, `neutral grip should produce near-zero input, got ${JSON.stringify(neutral)}`);

  // Adding more top-edge tilt in the portrait grip should now create forward input.
  tilt.grip = 'portrait';
  const forward = gravityForTilt(15, 15);
  t = feed(tilt, t, 650, forward);
  assert.ok(tilt.axes(t).y > 0.2, 'tilt away from the neutral gamepad pose should command forward movement');
}

{
  const tilt = new PhoneTilt();
  const steep = gravityForTilt(30, 0);
  let t = feed(tilt, 0, 1200, steep);
  assert.equal(tilt.readyToCalibrate(t), false, 'a 30 degree tilt must not be considered flat');
  tilt.startCapture(t);
  t = feed(tilt, t + 20, 1420, steep);
  const result = tilt.updateCapture(t);
  assert.equal(result?.ok, false);
  assert.equal(result?.reason, 'not-flat');
  assert.equal(tilt.calibrated, false);
}

{
  const tilt = new PhoneTilt();
  let t = feed(tilt, 0, 1200);
  tilt.startCapture(t);
  let next = t + 20;
  for (let i = 0; i < 10; i += 1) {
    tilt.ingest({ ts: next / 1000, gravity: [0.1, 0, -0.995] }, next);
    next += 20;
  }
  const result = tilt.updateCapture(next + 1500);
  assert.equal(result?.ok, false);
  assert.equal(result?.reason, 'no-data');
}

console.log('phone tilt tests passed:', {
  maxPhoneTiltDeg: PHONE_TILT.maxPhoneTiltDeg,
  flatMaxDeg: PHONE_TILT.flatMaxDeg,
  pickupDeg: PHONE_TILT.pickupDeg,
  defaultGrip: DEFAULT_GRIP,
});
