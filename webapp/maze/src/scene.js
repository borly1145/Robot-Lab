import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  BORDER_HALF_THICKNESS,
  WALL_HEIGHT,
  WALL_TYPES,
} from "./levels.js";

const DEG = Math.PI / 180;
const CAMERA_FOV = 35;
const CAMERA_ELEVATION = 50 * DEG;
const WALL_VISUAL_HEIGHT = 0.3;

function canvasTexture(size, draw, { repeat = false } = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  draw(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  return texture;
}

function makeFloorTexture(level) {
  const outer = level.halfSize + BORDER_HALF_THICKNESS;
  return canvasTexture(1024, (ctx, s) => {
    const px = (x) => ((x + outer) / (2 * outer)) * s;
    const py = (y) => (1 - (y + outer) / (2 * outer)) * s;

    const base = ctx.createLinearGradient(0, 0, s, s);
    base.addColorStop(0, "#0a1727");
    base.addColorStop(0.48, "#081321");
    base.addColorStop(1, "#050c17");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, s, s);

    const glow = ctx.createRadialGradient(s * 0.55, s * 0.42, 0, s * 0.55, s * 0.42, s * 0.58);
    glow.addColorStop(0, "rgba(47, 154, 204, 0.16)");
    glow.addColorStop(0.45, "rgba(26, 93, 145, 0.07)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, s, s);

    ctx.lineWidth = 1;
    for (let v = -level.halfSize; v <= level.halfSize + 0.001; v += 0.25) {
      const isMajor = Math.abs(v - Math.round(v)) < 0.001;
      ctx.strokeStyle = isMajor ? "rgba(128, 189, 225, 0.15)" : "rgba(105, 169, 211, 0.065)";
      ctx.beginPath();
      ctx.moveTo(px(v), py(-level.halfSize));
      ctx.lineTo(px(v), py(level.halfSize));
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px(-level.halfSize), py(v));
      ctx.lineTo(px(level.halfSize), py(v));
      ctx.stroke();
    }

    // Soft diagonal highlights make the top surface feel glassy.
    ctx.save();
    ctx.globalAlpha = 0.055;
    ctx.strokeStyle = "#b4e5ff";
    ctx.lineWidth = 1.2;
    for (let i = -1; i < 8; i += 1) {
      ctx.beginPath();
      ctx.moveTo(px(-level.halfSize) + i * 170, py(-level.halfSize));
      ctx.lineTo(px(-level.halfSize) + i * 170 + 380, py(level.halfSize));
      ctx.stroke();
    }
    ctx.restore();

    // Inner rim and corner registration marks.
    ctx.strokeStyle = "rgba(98, 191, 236, 0.3)";
    ctx.lineWidth = 2;
    ctx.strokeRect(px(-level.halfSize), py(level.halfSize), px(level.halfSize) - px(-level.halfSize), py(-level.halfSize) - py(level.halfSize));

    ctx.strokeStyle = "rgba(164, 226, 255, 0.35)";
    ctx.lineWidth = 2;
    const corner = 26;
    const x0 = px(-level.halfSize);
    const y0 = py(level.halfSize);
    const x1 = px(level.halfSize);
    const y1 = py(-level.halfSize);
    for (const [cx, cy, sx, sy] of [
      [x0, y0, 1, 1],
      [x1, y0, -1, 1],
      [x0, y1, 1, -1],
      [x1, y1, -1, -1],
    ]) {
      ctx.beginPath();
      ctx.moveTo(cx + sx * corner, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + sy * corner);
      ctx.stroke();
    }
  });
}

function makeBallTexture() {
  return canvasTexture(512, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, "#f7fbff");
    g.addColorStop(0.5, "#e8eef7");
    g.addColorStop(1, "#c6d2e2");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);

    // Latitude bands
    ctx.fillStyle = "#ffad3d";
    ctx.fillRect(0, s * 0.43, s, s * 0.075);
    ctx.fillStyle = "#ffd68a";
    ctx.fillRect(0, s * 0.43, s, s * 0.012);
    ctx.fillStyle = "#e58a1f";
    ctx.fillRect(0, s * 0.492, s, s * 0.008);

    // Two meridian stripes.
    ctx.fillStyle = "rgba(63, 200, 255, 0.85)";
    ctx.fillRect(s * 0.22, 0, s * 0.022, s);
    ctx.fillRect(s * 0.72, 0, s * 0.022, s);

    // A few dots so the rolling rotation reads clearly.
    ctx.fillStyle = "rgba(5, 18, 33, 0.72)";
    for (const [x, y, r] of [
      [0.1, 0.24, 12],
      [0.36, 0.3, 8],
      [0.61, 0.7, 11],
      [0.86, 0.62, 7],
    ]) {
      ctx.beginPath();
      ctx.arc(s * x, s * y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dark pole caps.
    ctx.fillStyle = "#0d263a";
    ctx.fillRect(0, 0, s, s * 0.035);
    ctx.fillRect(0, s * 0.965, s, s * 0.035);
  });
}

function makeBouncyTexture() {
  return canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = "#ee9c2e";
    ctx.fillRect(0, 0, s, s);
    ctx.save();
    ctx.translate(s / 2, s / 2);
    ctx.rotate(-Math.PI / 4);
    ctx.translate(-s, -s);
    for (let x = -s; x < s * 3; x += 42) {
      ctx.fillStyle = "rgba(93, 40, 4, 0.46)";
      ctx.fillRect(x, 0, 17, s * 2);
      ctx.fillStyle = "rgba(255, 222, 137, 0.3)";
      ctx.fillRect(x + 17, 0, 3, s * 2);
    }
    ctx.restore();
    const shine = ctx.createLinearGradient(0, 0, s, s);
    shine.addColorStop(0, "rgba(255, 255, 255, 0.35)");
    shine.addColorStop(0.5, "rgba(255, 255, 255, 0)");
    shine.addColorStop(1, "rgba(255, 255, 255, 0.08)");
    ctx.fillStyle = shine;
    ctx.fillRect(0, 0, s, s);
  }, { repeat: true });
}

function makeGlowTexture() {
  return canvasTexture(512, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, "rgba(78, 164, 255, 0.36)");
    g.addColorStop(0.28, "rgba(53, 128, 235, 0.17)");
    g.addColorStop(0.62, "rgba(25, 77, 168, 0.06)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });
}

export class MazeScene {
  constructor(canvas, level) {
    this.canvas = canvas;
    this.level = level;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 120);
    this.camera.up.set(0, 0, 1);
    this.cameraTarget = new THREE.Vector3(0, 0, 0.08);

    this.board = new THREE.Group();
    this.scene.add(this.board);
    this.tiltX = 0;
    this.tiltY = 0;
    this._qx = new THREE.Quaternion();
    this._qy = new THREE.Quaternion();
    this._axisX = new THREE.Vector3(1, 0, 0);
    this._axisY = new THREE.Vector3(0, 1, 0);
    this._tempObject = new THREE.Object3D();

    this.pulseItems = [];
    this.goalOrbit = null;
    this.dust = null;
    this.elapsed = 0;

    this._setupEnvironment();
    this._setupLights();
    this._buildStage();
    this._buildBoard();
    this._buildWalls();
    this._buildGoal();
    this._buildStart();
    this._buildDust();
    this._buildBall();

    this.resize();
  }

  _setupEnvironment() {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const environment = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(environment, 0.04).texture;
    this.scene.environmentIntensity = 0.58;
    environment.dispose?.();
    pmrem.dispose();
  }

  _setupLights() {
    const hemi = new THREE.HemisphereLight(0x9fc6ff, 0x050912, 1.15);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xf2f7ff, 2.55);
    key.position.set(-3.8, -5.4, 10);
    key.target.position.set(0, 0, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -5.6;
    key.shadow.camera.right = 5.6;
    key.shadow.camera.top = 5.6;
    key.shadow.camera.bottom = -5.6;
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 26;
    key.shadow.bias = -0.00025;
    key.shadow.normalBias = 0.025;
    this.scene.add(key, key.target);
    this.keyLight = key;

    const fill = new THREE.DirectionalLight(0x72cdff, 0.62);
    fill.position.set(6, 4.5, 6);
    fill.target.position.set(0, 0, 0);
    this.scene.add(fill, fill.target);

    const amber = new THREE.PointLight(0xffa63d, 8, 5.5, 2);
    amber.position.set(0.5, -1.7, 1.55);
    this.scene.add(amber);

    const cyan = new THREE.PointLight(0x39bdf5, 7, 5.5, 2);
    cyan.position.set(-2.5, 1.8, 1.4);
    this.scene.add(cyan);
  }

  _buildStage() {
    const glowMap = makeGlowTexture();
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.MeshBasicMaterial({
        map: glowMap,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.8,
      }),
    );
    glow.position.set(0, 0, -0.68);
    glow.renderOrder = -3;
    this.scene.add(glow);
    this.stageGlow = glow;

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 36),
      new THREE.ShadowMaterial({ color: 0x00040a, opacity: 0.54, depthWrite: false }),
    );
    shadowPlane.position.set(0, 0, -0.64);
    shadowPlane.receiveShadow = true;
    shadowPlane.renderOrder = -2;
    this.scene.add(shadowPlane);
  }

  _buildBoard() {
    const { level } = this;
    const outer = level.halfSize + BORDER_HALF_THICKNESS;
    const surfaceWidth = 2 * (outer + 0.02);

    const baseGeo = new RoundedBoxGeometry(6.68, 6.68, 0.3, 6, 0.17);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0a1524,
      roughness: 0.34,
      metalness: 0.76,
      envMapIntensity: 0.9,
    });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.z = -0.17;
    base.castShadow = true;
    base.receiveShadow = true;
    this.board.add(base);

    const skirt = new THREE.Mesh(
      new RoundedBoxGeometry(6.92, 6.92, 0.07, 4, 0.06),
      new THREE.MeshStandardMaterial({
        color: 0x040912,
        roughness: 0.3,
        metalness: 0.82,
        envMapIntensity: 0.6,
      }),
    );
    skirt.position.z = -0.33;
    skirt.castShadow = true;
    skirt.receiveShadow = true;
    this.board.add(skirt);

    const floorTex = makeFloorTexture(level);
    floorTex.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    const surface = new THREE.Mesh(
      new THREE.PlaneGeometry(surfaceWidth, surfaceWidth),
      new THREE.MeshStandardMaterial({
        map: floorTex,
        roughness: 0.5,
        metalness: 0.34,
        envMapIntensity: 0.62,
      }),
    );
    surface.position.z = 0.002;
    surface.receiveShadow = true;
    this.board.add(surface);
    this.surface = surface;

    const borderMat = new THREE.MeshPhysicalMaterial({
      color: 0x0d2032,
      roughness: 0.27,
      metalness: 0.56,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      envMapIntensity: 0.9,
    });
    const borderCapMat = new THREE.MeshBasicMaterial({
      color: 0x58ccf7,
      transparent: true,
      opacity: 0.82,
      toneMapped: false,
    });
    const bt = BORDER_HALF_THICKNESS;
    const full = 2 * outer;
    const borderDefs = [
      [full, 2 * bt, 0, outer],
      [full, 2 * bt, 0, -outer],
      [2 * bt, full, outer, 0],
      [2 * bt, full, -outer, 0],
    ];
    for (const [w, d, x, y] of borderDefs) {
      const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, d, WALL_HEIGHT, 3, 0.03), borderMat);
      mesh.position.set(x, y, WALL_HEIGHT / 2);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.board.add(mesh);

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.995, d * 0.62, 0.012),
        borderCapMat,
      );
      cap.position.set(x, y, WALL_HEIGHT + 0.007);
      this.board.add(cap);
    }

    // A thin cyan light line inside the border makes the playable area legible.
    const innerLineMat = new THREE.MeshBasicMaterial({
      color: 0x2d9bd0,
      transparent: true,
      opacity: 0.24,
      toneMapped: false,
    });
    const line = 0.012;
    for (const [w, d, x, y] of [
      [level.halfSize * 2 - 0.06, line, 0, level.halfSize - 0.045],
      [level.halfSize * 2 - 0.06, line, 0, -level.halfSize + 0.045],
      [line, level.halfSize * 2 - 0.06, level.halfSize - 0.045, 0],
      [line, level.halfSize * 2 - 0.06, -level.halfSize + 0.045, 0],
    ]) {
      const edge = new THREE.Mesh(new THREE.BoxGeometry(w, d, 0.004), innerLineMat);
      edge.position.set(x, y, 0.008);
      this.board.add(edge);
    }
  }

  _buildWalls() {
    const bouncyMap = makeBouncyTexture();
    this.wallMaterials = [];
    for (const wall of this.level.walls) {
      const type = WALL_TYPES[wall.type] ?? WALL_TYPES.solid;
      const w = wall.hx * 2;
      const d = wall.hy * 2;
      const isBouncy = wall.type === "bouncy";
      const material = isBouncy
        ? new THREE.MeshPhysicalMaterial({
            map: bouncyMap,
            color: 0xffffff,
            roughness: 0.28,
            metalness: 0.18,
            clearcoat: 0.65,
            clearcoatRoughness: 0.25,
            emissive: new THREE.Color(0x7a3400),
            emissiveIntensity: 0.28,
            envMapIntensity: 0.75,
          })
        : new THREE.MeshPhysicalMaterial({
            color: 0x122a3e,
            roughness: 0.32,
            metalness: 0.62,
            clearcoat: 0.55,
            clearcoatRoughness: 0.22,
            envMapIntensity: 1.0,
          });
      const mesh = new THREE.Mesh(
        new RoundedBoxGeometry(w, d, WALL_VISUAL_HEIGHT, 3, 0.035),
        material,
      );
      mesh.position.set(wall.x, wall.y, WALL_VISUAL_HEIGHT / 2);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.board.add(mesh);

      const capMat = new THREE.MeshBasicMaterial({
        color: isBouncy ? 0xffd77a : 0x67d9ff,
        transparent: true,
        opacity: isBouncy ? 0.94 : 0.75,
        toneMapped: false,
      });
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(Math.max(0.02, w * 0.86), Math.max(0.02, d * 0.86), 0.012),
        capMat,
      );
      cap.position.set(wall.x, wall.y, WALL_VISUAL_HEIGHT + 0.007);
      this.board.add(cap);

      if (isBouncy) {
        this.wallMaterials.push({ material, capMat, phase: wall.x * 1.7 + wall.y * 2.1 });
        // Glowing foot band to distinguish elastic walls even without colour.
        const band = new THREE.Mesh(
          new THREE.BoxGeometry(w * 1.004, d * 1.004, 0.022),
          new THREE.MeshBasicMaterial({
            color: 0xffab32,
            transparent: true,
            opacity: 0.36,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            toneMapped: false,
          }),
        );
        band.position.set(wall.x, wall.y, 0.045);
        this.board.add(band);
      }
    }
  }

  _buildGoal() {
    const { level } = this;
    const goal = new THREE.Group();
    goal.position.set(level.goal.x, level.goal.y, 0);
    this.board.add(goal);

    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(level.goal.radius * 0.82, 64),
      new THREE.MeshBasicMaterial({
        color: 0x36f1b5,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
    disc.position.z = 0.006;
    goal.add(disc);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(level.goal.radius, 0.022, 16, 96),
      new THREE.MeshStandardMaterial({
        color: 0x0d7055,
        emissive: 0x1af0ae,
        emissiveIntensity: 1.65,
        roughness: 0.26,
        metalness: 0.3,
      }),
    );
    ring.position.z = 0.035;
    goal.add(ring);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(level.goal.radius * 0.74, 0.007, 12, 96),
      new THREE.MeshBasicMaterial({
        color: 0x9affdf,
        transparent: true,
        opacity: 0.74,
        toneMapped: false,
      }),
    );
    innerRing.position.z = 0.04;
    goal.add(innerRing);

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(level.goal.radius * 0.78, level.goal.radius * 0.98, 0.58, 48, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x2fe4ae,
        transparent: true,
        opacity: 0.055,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
    beam.rotation.x = Math.PI / 2;
    beam.position.z = 0.3;
    goal.add(beam);

    const orbit = new THREE.Group();
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xa9ffe6, toneMapped: false });
    for (let i = 0; i < 3; i += 1) {
      const spark = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), sparkMat);
      const angle = (i / 3) * Math.PI * 2;
      spark.position.set(Math.cos(angle) * level.goal.radius, Math.sin(angle) * level.goal.radius, 0.14);
      orbit.add(spark);
    }
    goal.add(orbit);

    this.goal = { group: goal, ring, innerRing, beam, orbit, disc };
  }

  _buildStart() {
    const { level } = this;
    const group = new THREE.Group();
    group.position.set(level.start.x, level.start.y, 0);
    this.board.add(group);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(level.ballRadius * 1.7, level.ballRadius * 1.86, 48),
      new THREE.MeshBasicMaterial({
        color: 0x62c7f4,
        transparent: true,
        opacity: 0.38,
        side: THREE.DoubleSide,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    ring.position.z = 0.006;
    group.add(ring);

    const core = new THREE.Mesh(
      new THREE.CircleGeometry(level.ballRadius * 1.2, 40),
      new THREE.MeshBasicMaterial({
        color: 0x3da9da,
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
    core.position.z = 0.007;
    group.add(core);
    this.startPad = group;
  }

  _buildDust() {
    const count = 140;
    const positions = new Float32Array(count * 3);
    let seed = 1234567;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (rand() - 0.5) * 16;
      positions[i * 3 + 1] = (rand() - 0.5) * 14;
      positions[i * 3 + 2] = 0.3 + rand() * 5;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const points = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({
        color: 0x8fc6ff,
        size: 0.025,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
    points.position.z = 0.1;
    this.scene.add(points);
    this.dust = points;
  }

  _buildBall() {
    const { level } = this;
    const map = makeBallTexture();
    map.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    const material = new THREE.MeshPhysicalMaterial({
      map,
      color: 0xffffff,
      roughness: 0.19,
      metalness: 0.24,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.25,
    });
    const ball = new THREE.Mesh(new THREE.SphereGeometry(level.ballRadius, 64, 48), material);
    ball.castShadow = true;
    ball.receiveShadow = true;
    ball.position.set(level.start.x, level.start.y, level.ballRadius + 0.02);
    this.board.add(ball);
    this.ball = ball;
  }

  setTilt(rx, ry) {
    this.tiltX = rx;
    this.tiltY = ry;
    this._qx.setFromAxisAngle(this._axisX, rx);
    this._qy.setFromAxisAngle(this._axisY, ry);
    this.board.quaternion.copy(this._qy).multiply(this._qx);
  }

  setBall(state) {
    this.ball.position.set(state.x, state.y, state.z);
    this.ball.quaternion.set(state.qx, state.qy, state.qz, state.qw);
  }

  _fitCamera() {
    const width = this.canvas.clientWidth || window.innerWidth;
    const height = this.canvas.clientHeight || window.innerHeight;
    const aspect = width / Math.max(1, height);
    this.camera.aspect = aspect;

    const viewDir = new THREE.Vector3(
      0,
      -Math.cos(CAMERA_ELEVATION),
      Math.sin(CAMERA_ELEVATION),
    );
    const right = new THREE.Vector3(1, 0, 0);
    const up = new THREE.Vector3(0, Math.sin(CAMERA_ELEVATION), Math.cos(CAMERA_ELEVATION));
    const tanHalf = Math.tan((CAMERA_FOV * DEG) / 2);
    const marginX = aspect < 0.75 ? 0.9 : 0.84;
    const marginY = aspect < 0.75 ? 0.8 : 0.79;

    const extent = this.level.halfSize + BORDER_HALF_THICKNESS + 0.26;
    const points = [];
    for (const x of [-extent, extent]) {
      for (const y of [-extent, extent]) {
        for (const z of [-0.9, 0.68]) {
          points.push(new THREE.Vector3(x, y, z));
        }
      }
    }

    let distance = 0;
    const rel = new THREE.Vector3();
    for (const point of points) {
      rel.copy(point).sub(this.cameraTarget);
      const along = rel.dot(viewDir);
      const needX = along + Math.abs(rel.dot(right)) / (marginX * tanHalf * aspect);
      const needY = along + Math.abs(rel.dot(up)) / (marginY * tanHalf);
      distance = Math.max(distance, needX, needY);
    }
    distance = Math.max(distance + 0.3, 8.6);
    this.camera.position.copy(this.cameraTarget).addScaledVector(viewDir, distance);
    this.camera.lookAt(this.cameraTarget);
    this.camera.near = 0.1;
    this.camera.far = Math.max(80, distance * 4);
    this.camera.updateProjectionMatrix();
  }

  resize() {
    const width = this.canvas.clientWidth || window.innerWidth;
    const height = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(width, height, false);
    this._fitCamera();
  }

  update(dt, elapsed) {
    this.elapsed = elapsed;
    const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2.6);
    if (this.goal) {
      const s = 1 + pulse * 0.035;
      this.goal.ring.scale.setScalar(s);
      this.goal.innerRing.scale.setScalar(1.01 + pulse * 0.055);
      this.goal.beam.material.opacity = 0.04 + pulse * 0.035;
      this.goal.orbit.rotation.z = elapsed * 0.7;
      this.goal.orbit.position.z = Math.sin(elapsed * 1.4) * 0.012;
    }
    for (const item of this.wallMaterials) {
      item.material.emissiveIntensity = 0.24 + 0.1 * Math.sin(elapsed * 3.1 + item.phase);
      item.capMat.opacity = 0.82 + 0.16 * (0.5 + 0.5 * Math.sin(elapsed * 3.1 + item.phase));
    }
    if (this.dust) {
      this.dust.rotation.z = elapsed * 0.005;
      this.dust.position.y = Math.sin(elapsed * 0.12) * 0.12;
    }
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}
