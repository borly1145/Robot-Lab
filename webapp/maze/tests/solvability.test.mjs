import assert from 'node:assert/strict';
import loadMujoco from '@mujoco/mujoco';
import { LEVELS } from '../src/levels.js';
import { MazeSimulation, SIM_DT } from '../src/physics.js';

// A tiny waypoint controller: it is deliberately not part of the shipped game,
// but proves that the level geometry can be completed with the same tilt and
// MuJoCo rolling physics used in the browser.
const mujoco = await loadMujoco({
  locateFile: (file) => new URL(`../node_modules/@mujoco/mujoco/${file}`, import.meta.url).href,
});
const level = LEVELS[0];
const sim = new MazeSimulation(mujoco, level);
sim.reset();
for (let i = 0; i < 30; i += 1) sim.tick();

const waypoints = [
  { x: 0.75, y: -2.25 },
  { x: 0.75, y: -0.65 },
  { x: -0.48, y: 0.3 },
  { x: -0.48, y: 1.18 },
  { x: 2.08, y: 1.22 },
  { x: 2.08, y: 2.12 },
  { x: 2.24, y: 2.12 },
];
const accelG = (5 / 7) * 9.81;
const tilt = { x: 0, y: 0 };
let waypointIndex = 0;
let elapsed = 0;
let won = false;

for (let i = 0; i < 120 * 35; i += 1) {
  const ball = sim.getBallState();
  const waypoint = waypoints[Math.min(waypointIndex, waypoints.length - 1)];
  const dx = waypoint.x - ball.x;
  const dy = waypoint.y - ball.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 0.22 && waypointIndex < waypoints.length - 1) waypointIndex += 1;

  let desiredVx = 0;
  let desiredVy = 0;
  if (distance > 0.01) {
    const speed = Math.min(1.15, Math.max(0.18, distance * 1.4));
    desiredVx = (dx / distance) * speed;
    desiredVy = (dy / distance) * speed;
  }
  const ax = 2.2 * (desiredVx - ball.vx);
  const ay = 2.2 * (desiredVy - ball.vy);
  const targetTiltY = Math.max(-0.19, Math.min(0.19, ax / accelG));
  const targetTiltX = Math.max(-0.19, Math.min(0.19, -ay / accelG));
  const alpha = 1 - Math.exp(-SIM_DT / 0.065);
  tilt.x += (targetTiltX - tilt.x) * alpha;
  tilt.y += (targetTiltY - tilt.y) * alpha;
  sim.setTilt(tilt.x, tilt.y);
  sim.tick();
  elapsed += SIM_DT;

  if (sim.isAtGoal()) {
    won = true;
    break;
  }
}

assert.equal(won, true, 'the shipped level should be reachable with the physics configuration');
assert.ok(elapsed < 30, `a competent controller should finish in under 30s, took ${elapsed.toFixed(2)}s`);
const final = sim.getBallState();
assert.ok(Math.hypot(final.x - level.goal.x, final.y - level.goal.y) <= level.goal.radius);
sim.dispose();
console.log('solvability test passed:', {
  timeSeconds: Number(elapsed.toFixed(2)),
  finalPosition: [Number(final.x.toFixed(2)), Number(final.y.toFixed(2))],
  waypoints: waypoints.length,
});
