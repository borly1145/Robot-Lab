// Level definitions shared by the MuJoCo scene and the Three.js renderer.
// Coordinates are metres on the platform plane: +x = right, +y = away from the player, +z = up.

export const WALL_HEIGHT = 0.34;
export const WALL_THICKNESS = 0.07;
export const BORDER_HALF_THICKNESS = 0.08;
export const BALL_DENSITY = 800;
export const BALL_FRICTION = "0.9 0.005 0.0001";

// MuJoCo contact parameters.  Negative solref values mean stiffness/damping in
// SI units and give the elastic walls their springy character.  Positive values
// are (time constant, damping ratio) for the normal soft-contact model.
export const WALL_TYPES = {
  solid: {
    id: "solid",
    label: "普通墙",
    description: "沉稳的实体墙，轻轻碰一下就会改变方向。",
    color: "#69d8ff",
    solref: "0.005 1",
    solimp: "0.95 0.99 0.001",
    friction: "0.9 0.005 0.0001",
    restitution: 0.16,
  },
  bouncy: {
    id: "bouncy",
    label: "弹性墙",
    description: "带弹性的琥珀色墙，碰撞后会把小球弹开。",
    color: "#ffb347",
    solref: "-12000 -12",
    solimp: "0.95 0.99 0.001",
    friction: "0.9 0.005 0.0001",
    restitution: 0.86,
  },
};

export const LEVELS = [
  {
    id: "level-01",
    index: 1,
    name: "折线滑道",
    eyebrow: "关卡 01 · 入门",
    halfSize: 3.0,
    ballRadius: 0.17,
    start: { x: -2.25, y: -2.25 },
    goal: { x: 2.24, y: 2.12, radius: 0.38 },
    walls: [
      // The forced route: right -> up -> left -> up -> right -> up.
      { id: "a", type: "solid", x: -1.35, y: -1.15, hx: 1.65, hy: WALL_THICKNESS },
      { id: "b", type: "bouncy", x: 1.36, y: -1.68, hx: WALL_THICKNESS, hy: 1.32 },
      { id: "c", type: "solid", x: 1.5, y: 0.86, hx: 1.5, hy: WALL_THICKNESS },
      { id: "d", type: "bouncy", x: -0.92, y: 2.27, hx: WALL_THICKNESS, hy: 0.73 },
      { id: "e", type: "solid", x: 1.58, y: 2.32, hx: WALL_THICKNESS, hy: 0.68 },
    ],
  },
];

export function getLevel(index = 0) {
  return LEVELS[index] ?? LEVELS[0];
}
