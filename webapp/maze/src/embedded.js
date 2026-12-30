// Embedded Tilt Maze runtime for the robot console.
//
// The standalone maze page has its own menu, phone-setup and calibration
// screen.  This entry keeps the same MuJoCo physics, Three.js scene, level and
// tilt algorithm, but exposes a small imperative API so the robot console can
// mount the maze in its existing viewport, route keyboard / phone-IMU input to
// it, and render live game state in its own HUD.

import loadMujoco from "@mujoco/mujoco";
import { LEVELS } from "./levels.js";
import { MazeSimulation, SIM_DT } from "./physics.js";
import { MazeScene } from "./scene.js";
import {
  DEFAULT_GRIP,
  GRIP_MODES,
  PHONE_TILT,
  PhoneTilt,
  normalizeGrip,
  userToDeviceAxes,
} from "./phone.js";

const level = LEVELS[0];
const DEG = Math.PI / 180;
const MAX_BOARD_TILT = 13 * DEG;
const KEYBOARD_MAX_BOARD_TILT = 11 * DEG;
const TILT_RESPONSE_SECONDS = 0.055;
const BEST_KEY = `tiltmaze.best.${level.id}`;
const GRIP_KEY = "tiltmaze.grip";
const INVERT_X_KEY = "tiltmaze.invert.x";
const INVERT_Y_KEY = "tiltmaze.invert.y";
const CENTER_WINDOW_MS = 520;
const CENTER_STABILITY_DEG = 3.6;
const MOVE_KEYS = new Set([
  "KeyW", "KeyA", "KeyS", "KeyD",
  "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
]);

function clamp(value, lo, hi) {
  return Math.min(hi, Math.max(lo, value));
}

function isTypingTarget(target) {
  if (!(target instanceof Element)) return false;
  if (target.isContentEditable) return true;
  return Boolean(target.closest("input, textarea, select"));
}

function readBest() {
  try {
    const raw = localStorage.getItem(BEST_KEY);
    if (raw === null) return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : null;
  } catch (_) {
    return null;
  }
}

function writeBest(ms) {
  try {
    localStorage.setItem(BEST_KEY, String(ms));
  } catch (_) {
    /* storage may be unavailable */
  }
}

function readStoredGrip() {
  try {
    return normalizeGrip(localStorage.getItem(GRIP_KEY));
  } catch (_) {
    return DEFAULT_GRIP;
  }
}

function storeGrip(value) {
  try {
    localStorage.setItem(GRIP_KEY, value);
  } catch (_) {
    /* ignore */
  }
}

function readFlag(key) {
  try {
    return localStorage.getItem(key) === "1";
  } catch (_) {
    return false;
  }
}

function storeFlag(key, value) {
  try {
    localStorage.setItem(key, value ? "1" : "0");
  } catch (_) {
    /* ignore */
  }
}

function normalizeVec(values) {
  if (!values || !values.length) return null;
  const mean = [0, 0, 0];
  for (const sample of values) {
    mean[0] += sample[0];
    mean[1] += sample[1];
    mean[2] += sample[2];
  }
  const length = Math.hypot(mean[0], mean[1], mean[2]);
  if (!Number.isFinite(length) || length < 1e-6) return null;
  return [mean[0] / length, mean[1] / length, mean[2] / length];
}

function formatTime(ms) {
  const total = Math.max(0, ms || 0);
  const minutes = Math.floor(total / 60000);
  const seconds = Math.floor((total % 60000) / 1000);
  const hundredths = Math.floor((total % 1000) / 10);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(hundredths).padStart(2, "0")}`;
}

export class EmbeddedMaze {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.options = options;
    this.level = level;
    this.ready = false;
    this.active = false;
    this.paused = false;
    this.hiddenPaused = false;
    this.phase = "boot"; // boot | ready | playing | won
    this.mode = "keyboard"; // keyboard | phone
    this.timer = this._createTimer();
    this.accumulator = 0;
    this.lastFrame = performance.now();
    this.lastEmit = 0;
    this.tilt = { x: 0, y: 0 };
    this.keys = new Set();
    this.scene = null;
    this.sim = null;
    this.mujoco = null;
    this.raf = 0;
    this.winTimeMs = 0;
    this.winBestMs = null;
    this.isRecord = false;
    this.phoneTilt = new PhoneTilt();
    this.grip = readStoredGrip();
    this.invertX = readFlag(INVERT_X_KEY);
    this.invertY = readFlag(INVERT_Y_KEY);
    this.phoneTilt.grip = this.grip;
    this.phoneTilt.invertX = this.invertX;
    this.phoneTilt.invertY = this.invertY;
    this.phoneCentered = false;
    this.phoneNeedsCenter = true;
    this.phoneCenterStartedAt = 0;
    this.imuAvailable = false;
    this.imuFresh = false;
    this.imuDemo = false;
    this.lastImuAt = 0;
    this.lastDemoSent = null;
    this.resizeObserver = null;
    this.boundFrame = this._frame.bind(this);
    this.boundKeyDown = this._onKeyDown.bind(this);
    this.boundKeyUp = this._onKeyUp.bind(this);
    this.boundBlur = this._onBlur.bind(this);
    this.boundVisibility = this._onVisibility.bind(this);
    this.boundResize = this._onResize.bind(this);
    this.eventsBound = false;
  }

  _createTimer() {
    return {
      accumulatedMs: 0,
      startedAt: null,
      running: false,
      start(now = performance.now()) {
        if (this.startedAt === null) {
          this.startedAt = now;
          this.running = true;
        }
      },
      pause(now = performance.now()) {
        if (this.startedAt !== null) {
          this.accumulatedMs += Math.max(0, now - this.startedAt);
          this.startedAt = null;
        }
        this.running = false;
      },
      reset() {
        this.accumulatedMs = 0;
        this.startedAt = null;
        this.running = false;
      },
      value(now = performance.now()) {
        return this.accumulatedMs + (this.startedAt !== null ? Math.max(0, now - this.startedAt) : 0);
      },
    };
  }

  async init() {
    if (this.ready) return;
    this.mujoco = await loadMujoco({
      locateFile: (file) => new URL(`./${file}`, import.meta.url).href,
    });
    this.sim = new MazeSimulation(this.mujoco, this.level);
    this.scene = new MazeScene(this.canvas, this.level);
    this._bindEvents();
    this.resetRun();
    this.phase = "ready";
    this.ready = true;
    this._emitState(true);
  }

  _bindEvents() {
    if (this.eventsBound) return;
    this.eventsBound = true;
    window.addEventListener("keydown", this.boundKeyDown);
    window.addEventListener("keyup", this.boundKeyUp);
    window.addEventListener("blur", this.boundBlur);
    window.addEventListener("resize", this.boundResize);
    document.addEventListener("visibilitychange", this.boundVisibility);
    if ("ResizeObserver" in window) {
      this.resizeObserver = new ResizeObserver(() => {
        this.scene?.resize();
      });
      this.resizeObserver.observe(this.canvas);
    }
  }

  _blockedByInterface() {
    return Boolean(document.body.classList.contains("drawer-open"));
  }

  _onKeyDown(event) {
    if (!this.ready || !this.active) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (this._blockedByInterface() || isTypingTarget(event.target)) return;
    if (event.code === "KeyR") {
      if (event.repeat) return;
      if (this.phase === "boot") return;
      event.preventDefault();
      this.restart();
      return;
    }
    if (!MOVE_KEYS.has(event.code)) return;
    if (this.paused || this.phase === "won" || this.phase === "boot") return;
    if (this.phase !== "ready" && this.phase !== "playing") return;
    this.keys.add(event.code);
    event.preventDefault();
  }

  _onKeyUp(event) {
    if (this.keys.has(event.code)) {
      this.keys.delete(event.code);
      if (MOVE_KEYS.has(event.code)) event.preventDefault();
    }
  }

  _onBlur() {
    this._clearKeys();
    this._sendDemoDevice(0, 0, true);
  }

  _onVisibility() {
    if (document.hidden) {
      this._clearKeys();
      this._sendDemoDevice(0, 0, true);
      if (this.phase === "playing" && this.timer.running) {
        this.timer.pause();
        this.hiddenPaused = true;
      }
    } else {
      this.lastFrame = performance.now();
      this.accumulator = 0;
      if (this.hiddenPaused) {
        if (this.phase === "playing" && !this.paused) this.timer.start();
        this.hiddenPaused = false;
      }
    }
  }

  _onResize() {
    this.scene?.resize();
  }

  _clearKeys() {
    this.keys.clear();
  }

  keyboardAxes() {
    const left = this.keys.has("KeyA") || this.keys.has("ArrowLeft");
    const right = this.keys.has("KeyD") || this.keys.has("ArrowRight");
    const up = this.keys.has("KeyW") || this.keys.has("ArrowUp");
    const down = this.keys.has("KeyS") || this.keys.has("ArrowDown");
    let x = (right ? 1 : 0) - (left ? 1 : 0);
    let y = (up ? 1 : 0) - (down ? 1 : 0);
    const magnitude = Math.hypot(x, y);
    if (magnitude > 1) {
      x /= magnitude;
      y /= magnitude;
    }
    return { x, y, magnitude: Math.min(1, magnitude), active: magnitude > 0 };
  }

  _sendDemoDevice(x, y, force = false) {
    if (!this.imuDemo) return;
    const nx = clamp(Number(x) || 0, -1, 1);
    const ny = clamp(Number(y) || 0, -1, 1);
    if (!force && this.lastDemoSent
        && Math.abs(nx - this.lastDemoSent.x) < 0.004
        && Math.abs(ny - this.lastDemoSent.y) < 0.004) {
      return;
    }
    this.lastDemoSent = { x: nx, y: ny };
    this.options.onDemoTilt?.(nx, ny);
  }

  _sendDemoTilt(userX, userY, force = false) {
    const device = userToDeviceAxes(userX, userY, this.grip);
    this._sendDemoDevice(device.x, device.y, force);
  }

  _tryCenterPhone(now) {
    const recent = this.phoneTilt.window.filter((sample) => now - sample.t <= CENTER_WINDOW_MS);
    if (recent.length < 8) {
      this.phoneCenterStartedAt ||= now;
      return false;
    }
    const stability = this.phoneTilt.stabilityAngleDeg(CENTER_WINDOW_MS, now);
    if (stability === null || stability > CENTER_STABILITY_DEG) {
      this.phoneCenterStartedAt ||= now;
      return false;
    }
    const mean = normalizeVec(recent.map((sample) => sample.g));
    if (!mean) return false;
    this.phoneTilt.baseline = mean;
    this.phoneTilt.holdReference = mean;
    this.phoneTilt.filtered = mean.slice();
    this.phoneTilt.capture = null;
    this.phoneTilt.liftStart = null;
    this.phoneTilt.holdCenter = null;
    this.phoneCentered = true;
    this.phoneNeedsCenter = false;
    this.phoneCenterStartedAt = now;
    return true;
  }

  _emitState(force = false) {
    const now = performance.now();
    if (!force && now - this.lastEmit < 80) return;
    this.lastEmit = now;
    const ball = this.sim ? this.sim.getBallState() : null;
    this.options.onState?.({
      ready: this.ready,
      active: this.active,
      paused: this.paused,
      phase: this.phase,
      mode: this.mode,
      timerMs: this.timer.value(now),
      timerText: formatTime(this.timer.value(now)),
      bestMs: readBest(),
      bestText: readBest() === null ? "—" : formatTime(readBest()),
      winTimeMs: this.winTimeMs,
      winBestMs: this.winBestMs,
      isRecord: this.isRecord,
      ball,
      goal: this.level.goal,
      grip: this.grip,
      invertX: this.invertX,
      invertY: this.invertY,
      phoneCentered: this.phoneCentered,
      phoneNeedsCenter: this.phoneNeedsCenter,
      phoneDemo: this.imuDemo,
      imuAvailable: this.imuAvailable,
      imuFresh: this.imuFresh,
      level: { id: this.level.id, name: this.level.name },
    });
  }

  activate({ fresh = true } = {}) {
    if (!this.ready) return false;
    this.active = true;
    this.paused = false;
    this.hiddenPaused = false;
    if (fresh) this.resetRun();
    this.lastFrame = performance.now();
    this.accumulator = 0;
    this.scene?.resize();
    if (!this.raf) this.raf = window.requestAnimationFrame(this.boundFrame);
    this._emitState(true);
    return true;
  }

  deactivate() {
    this.active = false;
    this._clearKeys();
    this._sendDemoDevice(0, 0, true);
    if (this.raf) {
      window.cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
    if (this.timer.running) this.timer.pause();
    this._emitState(true);
  }

  setPaused(paused) {
    const next = Boolean(paused);
    if (next === this.paused) return;
    this.paused = next;
    if (next) {
      this._clearKeys();
      this._sendDemoDevice(0, 0, true);
      if (this.phase === "playing" && this.timer.running) {
        this.timer.pause();
        this.hiddenPaused = true;
      }
    } else {
      this.lastFrame = performance.now();
      this.accumulator = 0;
      if (this.hiddenPaused) {
        if (this.phase === "playing" && !this.paused) this.timer.start();
        this.hiddenPaused = false;
      }
    }
    this._emitState(true);
  }

  resetRun() {
    this._clearKeys();
    this._sendDemoDevice(0, 0, true);
    this.timer.reset();
    if (this.sim) {
      this.sim.reset();
      this.scene?.setBall(this.sim.getBallState());
      this.scene?.setTilt(0, 0);
      this.scene?.update(0, 0);
    }
    this.tilt = { x: 0, y: 0 };
    this.accumulator = 0;
    this.lastFrame = performance.now();
    this.winTimeMs = 0;
    this.winBestMs = null;
    this.isRecord = false;
    this.phase = "ready";
    this._emitState(true);
  }

  restart() {
    this.resetRun();
  }

  setImuDemo(isDemo) {
    this.imuDemo = Boolean(isDemo);
    if (!this.imuDemo) this._sendDemoDevice(0, 0, true);
  }

  pushImu(frame, now = performance.now()) {
    if (!frame) return;
    this.imuAvailable = true;
    this.lastImuAt = now;
    this.phoneTilt.ingest(frame, now);
  }

  clearImu() {
    this.imuAvailable = false;
    this.imuFresh = false;
    this.lastImuAt = 0;
    this.phoneCentered = false;
    this.phoneNeedsCenter = true;
    this.phoneTilt.resetWindow();
    this.mode = "keyboard";
    this._sendDemoDevice(0, 0, true);
    this._emitState(true);
  }

  setGrip(grip) {
    this.grip = normalizeGrip(grip);
    this.phoneTilt.grip = this.grip;
    storeGrip(this.grip);
    this._emitState(true);
  }

  setInvert(invertX, invertY) {
    this.invertX = Boolean(invertX);
    this.invertY = Boolean(invertY);
    this.phoneTilt.invertX = this.invertX;
    this.phoneTilt.invertY = this.invertY;
    storeFlag(INVERT_X_KEY, this.invertX);
    storeFlag(INVERT_Y_KEY, this.invertY);
    this._emitState(true);
  }

  teleportBall(x, y) {
    if (!this.sim || this.phase !== "playing") return false;
    this.sim.teleportBall(Number(x), Number(y));
    this.scene?.setBall(this.sim.getBallState());
    return true;
  }

  placeBallAtGoal() {
    return this.teleportBall(this.level.goal.x, this.level.goal.y);
  }

  recenterPhone() {
    this.phoneCentered = false;
    this.phoneNeedsCenter = true;
    this.phoneCenterStartedAt = performance.now();
    this.phoneTilt.baseline = null;
    this.phoneTilt.holdReference = null;
    this.phoneTilt.filtered = null;
    this.phoneTilt.window = [];
    if (this.imuDemo) this._sendDemoDevice(0, 0, true);
    this._emitState(true);
  }

  _finish(now) {
    if (this.phase !== "playing") return;
    this.timer.pause(now);
    const timeMs = this.timer.value(now);
    const previous = readBest();
    const isRecord = previous === null || timeMs < previous;
    if (isRecord) writeBest(timeMs);
    this.winTimeMs = timeMs;
    this.winBestMs = readBest() ?? timeMs;
    this.isRecord = isRecord;
    this.phase = "won";
    this._clearKeys();
    this._sendDemoDevice(0, 0, true);
    this.options.onWin?.({
      timeMs,
      bestMs: this.winBestMs,
      isRecord,
      timeText: formatTime(timeMs),
      bestText: formatTime(this.winBestMs),
    });
    this._emitState(true);
  }

  _frame(now) {
    if (!this.active) {
      this.raf = 0;
      return;
    }
    this.raf = window.requestAnimationFrame(this.boundFrame);
    if (!this.ready || !this.sim || !this.scene) return;
    const rawDt = (now - this.lastFrame) / 1000;
    this.lastFrame = now;
    const dt = clamp(Number.isFinite(rawDt) ? rawDt : 0, 0, 0.12);
    const hidden = document.hidden;
    const interfaceBlocked = this._blockedByInterface();
    const blocked = this.paused || interfaceBlocked || this.hiddenPaused || hidden;
    const kb = this.keyboardAxes();

    const imuFresh = this.imuAvailable && this.lastImuAt > 0
      && now - this.lastImuAt <= PHONE_TILT.staleMs;
    if (imuFresh !== this.imuFresh) {
      this.imuFresh = imuFresh;
      if (!imuFresh) {
        this.mode = "keyboard";
        this.phoneCentered = false;
        this.phoneNeedsCenter = true;
        this.phoneTilt.resetWindow();
        this._sendDemoDevice(0, 0, true);
      }
    }
    if (imuFresh && this.mode !== "phone") {
      this.mode = "phone";
      this.phoneNeedsCenter = true;
      this._sendDemoDevice(0, 0, true);
    }
    if (!imuFresh) this.mode = "keyboard";

    let axes = { x: 0, y: 0, magnitude: 0, active: false };
    if (blocked) {
      if (this.imuDemo) this._sendDemoDevice(0, 0, true);
    } else if (this.mode === "phone") {
      if (!this.phoneCentered || this.phoneNeedsCenter) {
        if (this.imuDemo) this._sendDemoDevice(0, 0, true);
        this._tryCenterPhone(now);
        axes = { x: 0, y: 0, magnitude: 0, active: false };
      } else {
        if (this.imuDemo) {
          const device = userToDeviceAxes(kb.x, kb.y, this.grip);
          this._sendDemoDevice(device.x, device.y);
        }
        axes = this.phoneTilt.axes(now);
      }
    } else {
      if (this.imuDemo) this._sendDemoDevice(0, 0, true);
      axes = kb;
    }

    if (!blocked && this.phase === "ready") {
      const shouldStart = this.mode === "keyboard"
        ? kb.magnitude > 0.05
        : (this.imuDemo
          ? kb.magnitude > 0.05
          : this.phoneCentered && axes.magnitude > 0.15);
      if (shouldStart) {
        this.phase = "playing";
        this.timer.start(now);
        this._emitState(true);
      }
    }

    let targetX = 0;
    let targetY = 0;
    if (this.phase === "playing" && !blocked) {
      const maxTilt = this.mode === "phone" ? MAX_BOARD_TILT : KEYBOARD_MAX_BOARD_TILT;
      targetX = -axes.y * maxTilt;
      targetY = axes.x * maxTilt;
    }

    if (!blocked) {
      const alpha = 1 - Math.exp(-dt / TILT_RESPONSE_SECONDS);
      this.tilt.x += (targetX - this.tilt.x) * alpha;
      this.tilt.y += (targetY - this.tilt.y) * alpha;
      this.scene.setTilt(this.tilt.x, this.tilt.y);
      this.sim.setTilt(this.tilt.x, this.tilt.y);

      if (this.phase === "ready" || this.phase === "playing") {
        this.accumulator = Math.min(this.accumulator + dt, 0.18);
        let steps = 0;
        while (this.accumulator >= SIM_DT && steps < 16) {
          this.sim.tick();
          this.accumulator -= SIM_DT;
          steps += 1;
        }
        if (steps === 16) this.accumulator = 0;
        if (this.phase === "playing" && this.sim.isAtGoal()) {
          this._finish(now);
        }
      }
    } else {
      this.accumulator = 0;
    }

    if (this.sim) this.scene.setBall(this.sim.getBallState());
    this.scene.update(dt, now / 1000);
    this.scene.render();
    this._emitState();
  }

  getState() {
    const now = performance.now();
    return {
      ready: this.ready,
      active: this.active,
      paused: this.paused,
      phase: this.phase,
      mode: this.mode,
      timerMs: this.timer.value(now),
      bestMs: readBest(),
      winTimeMs: this.winTimeMs,
      winBestMs: this.winBestMs,
      isRecord: this.isRecord,
      ball: this.sim ? this.sim.getBallState() : null,
      goal: { ...this.level.goal },
      grip: this.grip,
      invertX: this.invertX,
      invertY: this.invertY,
      phoneCentered: this.phoneCentered,
      phoneNeedsCenter: this.phoneNeedsCenter,
      phoneDemo: this.imuDemo,
      imuAvailable: this.imuAvailable,
      imuFresh: this.imuFresh,
    };
  }
}

export function createEmbeddedMaze(canvas, options = {}) {
  return new EmbeddedMaze(canvas, options);
}

export { GRIP_MODES, formatTime };
