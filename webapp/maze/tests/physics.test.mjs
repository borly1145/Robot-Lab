import assert from 'node:assert/strict';
import loadMujoco from '@mujoco/mujoco';
import { LEVELS, WALL_THICKNESS } from '../src/levels.js';
import { MazeSimulation, SIM_DT, buildMazeXml } from '../src/physics.js';

const level = LEVELS[0];
const locateFile = (file) => new URL(`../node_modules/@mujoco/mujoco/${file}`, import.meta.url).href;
const mujoco = await loadMujoco({ locateFile });

function settle(sim, seconds = 0.5) {
  const ticks = Math.round(seconds / SIM_DT);
  for (let i = 0; i < ticks; i += 1) sim.tick();
}

function bfsHasPath(level, margin = level.ballRadius) {
  const step = 0.04;
  const limit = level.halfSize - margin;
  const blocked = (x, y) => {
    for (const w of level.walls) {
      const pad = margin + 0.002;
      if (x > w.x - w.hx - pad && x < w.x + w.hx + pad &&
          y > w.y - w.hy - pad && y < w.y + w.hy + pad) return true;
    }
    return Math.abs(x) >= limit || Math.abs(y) >= limit;
  };
  const toKey = (x, y) => `${Math.round(x / step)},${Math.round(y / step)}`;
  const fromKey = (k) => k.split(',').map((v) => Number(v) * step);
  const start = toKey(level.start.x, level.start.y);
  const goal = toKey(level.goal.x, level.goal.y);
  const queue = [start];
  const seen = new Set([start]);
  while (queue.length) {
    const current = queue.shift();
    if (current === goal) return true;
    const [x, y] = fromKey(current);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx * step;
      const ny = y + dy * step;
      if (blocked(nx, ny)) continue;
      const key = toKey(nx, ny);
      if (seen.has(key)) continue;
      seen.add(key);
      queue.push(key);
    }
  }
  return false;
}

assert.ok(bfsHasPath(level), 'level should have a path for the ball centre');
assert.equal(level.walls.filter((w) => w.type === 'bouncy').length, 2);

const xml = buildMazeXml(level);
assert.match(xml, /name="wall_b"[^>]*solref="-12000 -12"/);
assert.match(xml, /name="wall_a"[^>]*solref="0\.005 1"/);

const sim = new MazeSimulation(mujoco, level);
const start = sim.getBallState();
assert.ok(Math.abs(start.x - level.start.x) < 1e-9);
assert.ok(Math.abs(start.y - level.start.y) < 1e-9);
settle(sim);
const settled = sim.getBallState();
assert.ok(settled.z > level.ballRadius - 0.003 && settled.z < level.ballRadius + 0.02, `ball should rest on the floor, got ${settled.z}`);

// Tilt the right edge down: effective gravity should roll the ball right.
sim.setTilt(0, 0.16);
settle(sim, 1.0);
const afterRight = sim.getBallState();
assert.ok(afterRight.x > start.x + 0.05, `ball should roll +x, got x=${afterRight.x}`);
assert.ok(Math.abs(afterRight.y - start.y) < 0.05, `ball should not drift in y, got y=${afterRight.y}`);

// Tilt the top edge down: effective gravity should roll the ball +y.
sim.reset();
settle(sim, 0.3);
sim.setTilt(-0.16, 0);
settle(sim, 1.0);
const afterForward = sim.getBallState();
assert.ok(afterForward.y > level.start.y + 0.05, `ball should roll +y, got y=${afterForward.y}`);
assert.ok(Math.abs(afterForward.x - level.start.x) < 0.05, `ball should not drift in x, got x=${afterForward.x}`);

// Level the platform again and check that the ball does not leave the arena.
sim.reset();
settle(sim, 3.0);
const bounds = level.halfSize - level.ballRadius * 0.6;
const final = sim.getBallState();
assert.ok(Math.abs(final.x) < bounds && Math.abs(final.y) < bounds, `ball out of bounds: ${final.x}, ${final.y}`);

sim.dispose();
console.log('physics tests passed:', {
  settleZ: Number(settled.z.toFixed(4)),
  afterRightX: Number(afterRight.x.toFixed(3)),
  afterForwardY: Number(afterForward.y.toFixed(3)),
  walls: level.walls.length,
  bouncyWalls: level.walls.filter((w) => w.type === 'bouncy').length,
  wallThickness: WALL_THICKNESS,
});
