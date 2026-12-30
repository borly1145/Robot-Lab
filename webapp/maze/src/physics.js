import {
  BALL_DENSITY,
  BALL_FRICTION,
  BORDER_HALF_THICKNESS,
  WALL_HEIGHT,
  WALL_TYPES,
} from "./levels.js";

export const SIM_HZ = 120;
export const SIM_DT = 1 / SIM_HZ;
export const SUBSTEPS = 4;
export const MJ_TIMESTEP = SIM_DT / SUBSTEPS;
export const GRAVITY = 9.81;

function num(value) {
  return Number(value).toFixed(9).replace(/0+$/, "").replace(/\.$/, "");
}

function wallXml(wall) {
  const type = WALL_TYPES[wall.type] ?? WALL_TYPES.solid;
  return `    <geom name="wall_${wall.id}" type="box" size="${num(wall.hx)} ${num(wall.hy)} ${num(WALL_HEIGHT / 2)}" pos="${num(wall.x)} ${num(wall.y)} ${num(WALL_HEIGHT / 2)}" friction="${type.friction}" solref="${type.solref}" solimp="${type.solimp}"/>`;
}

/**
 * Build the MJCF document.  The whole platform is static in physics; tilt is
 * represented by rotating the local gravity vector (the platform frame) and
 * the renderer tilts the corresponding Three.js group by the same angle.
 */
export function buildMazeXml(level) {
  const half = level.halfSize;
  const bt = BORDER_HALF_THICKNESS;
  const bh = WALL_HEIGHT;
  const outer = half + bt;
  const ballR = level.ballRadius;
  const ballZ = ballR + 0.004;

  const border = [
    `    <geom name="border_top" type="box" size="${num(outer)} ${num(bt)} ${num(bh / 2)}" pos="0 ${num(outer)} ${num(bh / 2)}" friction="${BALL_FRICTION}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`,
    `    <geom name="border_bottom" type="box" size="${num(outer)} ${num(bt)} ${num(bh / 2)}" pos="0 ${num(-outer)} ${num(bh / 2)}" friction="${BALL_FRICTION}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`,
    `    <geom name="border_left" type="box" size="${num(bt)} ${num(outer)} ${num(bh / 2)}" pos="${num(-outer)} 0 ${num(bh / 2)}" friction="${BALL_FRICTION}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`,
    `    <geom name="border_right" type="box" size="${num(bt)} ${num(outer)} ${num(bh / 2)}" pos="${num(outer)} 0 ${num(bh / 2)}" friction="${BALL_FRICTION}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`,
  ].join("\n");

  return `<mujoco model="tilt-maze-${level.id}">
  <option timestep="${MJ_TIMESTEP.toFixed(10)}" gravity="0 0 ${-GRAVITY}" integrator="implicitfast" cone="elliptic" solver="Newton" iterations="80" tolerance="1e-9" impratio="1"/>
  <visual>
    <global offwidth="1280" offheight="720"/>
    <quality shadowsize="2048"/>
  </visual>
  <worldbody>
    <geom name="floor" type="box" size="${num(outer + 0.02)} ${num(outer + 0.02)} 0.1" pos="0 0 -0.1" friction="${BALL_FRICTION}" solref="0.005 1" solimp="0.9 0.95 0.001"/>
${border}
${level.walls.map(wallXml).join("\n")}
    <body name="ball" pos="${num(level.start.x)} ${num(level.start.y)} ${num(ballZ)}">
      <freejoint name="ball_free"/>
      <geom name="ball" type="sphere" size="${num(ballR)}" density="${num(BALL_DENSITY)}" friction="${BALL_FRICTION}" solref="0.005 1" solimp="0.95 0.99 0.001"/>
    </body>
  </worldbody>
</mujoco>`;
}

/**
 * Thin wrapper around a MuJoCo model + data pair.  A "tick" always advances
 * the simulation by SIM_DT (1/120 s) using four MuJoCo substeps.
 */
export class MazeSimulation {
  constructor(mujoco, level) {
    this.mujoco = mujoco;
    this.level = level;
    this.xml = buildMazeXml(level);
    this.model = mujoco.MjModel.from_xml_string(this.xml);
    this.data = new mujoco.MjData(this.model);
    this.ballBodyId = this.model.body("ball").id;
    this.ballGeomId = this.model.geom("ball").id;
    this.baseZ = level.ballRadius + 0.004;
    this.reset();
  }

  reset() {
    const { mujoco, model, data, level } = this;
    mujoco.mj_resetData(model, data);
    // resetData restores qpos0, which already holds the start pose.
    data.qpos[0] = level.start.x;
    data.qpos[1] = level.start.y;
    data.qpos[2] = this.baseZ;
    data.qpos[3] = 1;
    data.qpos[4] = 0;
    data.qpos[5] = 0;
    data.qpos[6] = 0;
    for (let i = 0; i < model.nv; i += 1) data.qvel[i] = 0;
    this.setTilt(0, 0);
    mujoco.mj_forward(model, data);
  }

  /**
   * Set the platform tilt in radians.  The renderer uses the same rotation
   * Ry(ry) * Rx(rx); gravity is transformed into the platform frame.
   */
  setTilt(rx, ry) {
    this.rx = rx;
    this.ry = ry;
    const sx = Math.sin(rx);
    const sy = Math.sin(ry);
    const cx = Math.cos(rx);
    const cy = Math.cos(ry);
    const g = this.model.opt.gravity;
    g[0] = GRAVITY * sy * cx;
    g[1] = -GRAVITY * sx;
    g[2] = -GRAVITY * cx * cy;
  }

  tick() {
    for (let i = 0; i < SUBSTEPS; i += 1) this.mujoco.mj_step(this.model, this.data);
  }

  getBallState() {
    const q = this.data.qpos;
    const v = this.data.qvel;
    return {
      x: q[0],
      y: q[1],
      z: q[2],
      qw: q[3],
      qx: q[4],
      qy: q[5],
      qz: q[6],
      vx: v[0],
      vy: v[1],
      vz: v[2],
      speed: Math.hypot(v[0], v[1], v[2]),
    };
  }

  teleportBall(x, y) {
    const data = this.data;
    data.qpos[0] = x;
    data.qpos[1] = y;
    data.qpos[2] = this.baseZ;
    data.qpos[3] = 1;
    data.qpos[4] = 0;
    data.qpos[5] = 0;
    data.qpos[6] = 0;
    for (let i = 0; i < this.model.nv; i += 1) data.qvel[i] = 0;
    this.mujoco.mj_forward(this.model, data);
  }

  isAtGoal() {
    const q = this.data.qpos;
    const dx = q[0] - this.level.goal.x;
    const dy = q[1] - this.level.goal.y;
    return Math.hypot(dx, dy) <= this.level.goal.radius;
  }

  dispose() {
    if (this.data) this.data.delete();
    if (this.model) this.model.delete();
    this.data = null;
    this.model = null;
  }
}
