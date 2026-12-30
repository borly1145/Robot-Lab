// asMagic IMU connection and tilt decoding.
//
// The phone is used as a controller, not as the display.  The asMagic iPhone
// app streams IMU frames to webapp/server.py, which relays the frames over a
// WebSocket.  We keep all sensor-to-platform mapping here so the UI and the
// calibration flow work with the same numbers.

const DEG = Math.PI / 180;
export const PHONE_TILT = {
  maxPhoneTiltDeg: 16,
  maxSin: Math.sin(16 * DEG),
  flatMaxDeg: 12,
  stabilityMaxDeg: 3.2,
  holdStabilityMaxDeg: 4.0,
  pickupDeg: 7,
  pickupHoldMs: 260,
  captureMs: 1400,
  staleMs: 1000,
  filterTau: 0.027,
  deadzone: 0.035,
  holdWindowMs: 450,
};

export const DEFAULT_GRIP = "landscape-left";

export const GRIP_MODES = {
  portrait: {
    id: "portrait",
    label: "竖屏握持",
    short: "竖屏",
  },
  "landscape-left": {
    id: "landscape-left",
    label: "横屏握持（手机顶部朝左）",
    short: "横屏·顶左",
  },
  "landscape-right": {
    id: "landscape-right",
    label: "横屏握持（手机顶部朝右）",
    short: "横屏·顶右",
  },
};

export function normalizeGrip(value) {
  return GRIP_MODES[value] ? value : DEFAULT_GRIP;
}

/**
 * Rotate the device-frame tilt axes (x right, y top) into the player's
 * hands-on axes (x right, y forward) for the chosen grip.
 *
 *   portrait:        right = +deviceX, forward = +deviceY
 *   landscape-left:  the phone's top points to the player's left, so
 *                    right = -deviceY, forward = +deviceX
 *   landscape-right: right = +deviceY, forward = -deviceX
 */
export function deviceToUserAxes(deviceX, deviceY, grip) {
  if (grip === "landscape-left") return { x: -deviceY, y: deviceX };
  if (grip === "landscape-right") return { x: deviceY, y: -deviceX };
  return { x: deviceX, y: deviceY };
}

/** Inverse of deviceToUserAxes, used by the browser-only demo bridge. */
export function userToDeviceAxes(userX, userY, grip) {
  if (grip === "landscape-left") return { x: userY, y: -userX };
  if (grip === "landscape-right") return { x: -userY, y: userX };
  return { x: userX, y: userY };
}

const clamp = (value, lo, hi) => Math.min(hi, Math.max(lo, value));

export function normalizeVec(v) {
  const x = Number(v?.[0]);
  const y = Number(v?.[1]);
  const z = Number(v?.[2]);
  if (![x, y, z].every(Number.isFinite)) return null;
  const length = Math.hypot(x, y, z);
  if (!Number.isFinite(length) || length < 0.15) return null;
  return [x / length, y / length, z / length];
}

export function angleDeg(a, b) {
  if (!a || !b) return 0;
  const dot = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1);
  return Math.acos(dot) / DEG;
}

export class PhoneTilt {
  constructor() {
    this.resetAll();
  }

  resetAll() {
    this.raw = null;
    this.filtered = null;
    this.source = "gravity";
    this.lastRawAt = -Infinity;
    this.lastTimestamp = 0;
    this.frameCount = 0;
    this.baseline = null;
    this.capture = null;
    this.liftStart = null;
    this.window = [];
    this.invertX = false;
    this.invertY = false;
    this.grip = DEFAULT_GRIP;
    this.holdReference = null;
    this.holdCenter = null;
  }

  resetCalibration() {
    this.baseline = null;
    this.filtered = null;
    this.capture = null;
    this.liftStart = null;
    this.holdReference = null;
    this.holdCenter = null;
  }

  resetWindow() {
    this.window = [];
    this.lastRawAt = -Infinity;
    this.raw = null;
    this.filtered = null;
  }

  get calibrated() {
    return this.baseline !== null;
  }

  isFresh(now = performance.now()) {
    return now - this.lastRawAt <= PHONE_TILT.staleMs;
  }

  ingest(imu, now = performance.now()) {
    let raw = null;
    let source = "gravity";
    if (Array.isArray(imu.gravity)) {
      raw = normalizeVec(imu.gravity);
    }
    if (!raw && Array.isArray(imu.accel)) {
      raw = normalizeVec(imu.accel);
      source = "accel";
    }
    if (!raw) return false;

    const dt = clamp((now - this.lastRawAt) / 1000, 1 / 200, 0.1);
    this.raw = raw;
    this.source = source;
    this.lastRawAt = now;
    this.lastTimestamp = Number(imu.ts) || 0;
    this.frameCount += 1;

    if (this.calibrated) {
      if (!this.filtered) this.filtered = raw.slice();
      else {
        const alpha = 1 - Math.exp(-dt / PHONE_TILT.filterTau);
        for (let i = 0; i < 3; i += 1) {
          this.filtered[i] += (raw[i] - this.filtered[i]) * alpha;
        }
      }
    }

    this.window.push({ t: now, g: raw });
    const cutoff = now - 1100;
    while (this.window.length && this.window[0].t < cutoff) this.window.shift();

    if (this.capture) {
      this.capture.samples.push({ t: now, g: raw });
    }
    return true;
  }

  flatAngleDeg() {
    if (!this.raw) return null;
    return Math.acos(clamp(Math.abs(this.raw[2]), 0, 1)) / DEG;
  }

  stabilityAngleDeg(windowMs = 750, now = performance.now()) {
    const samples = this.window.filter((sample) => now - sample.t <= windowMs);
    if (samples.length < 6) return null;
    const span = samples[samples.length - 1].t - samples[0].t;
    if (span < 300) return null;
    const mean = [0, 0, 0];
    for (const sample of samples) {
      mean[0] += sample.g[0];
      mean[1] += sample.g[1];
      mean[2] += sample.g[2];
    }
    const normalizedMean = normalizeVec(mean);
    if (!normalizedMean) return null;
    let maxAngle = 0;
    for (const sample of samples) {
      maxAngle = Math.max(maxAngle, angleDeg(sample.g, normalizedMean));
    }
    return maxAngle;
  }

  readyToCalibrate(now = performance.now()) {
    if (!this.raw || !this.isFresh(now)) return false;
    const flat = this.flatAngleDeg();
    const stable = this.stabilityAngleDeg(750, now);
    return flat !== null && flat <= PHONE_TILT.flatMaxDeg && stable !== null && stable <= PHONE_TILT.stabilityMaxDeg;
  }

  startCapture(now = performance.now()) {
    this.capture = { start: now, samples: [] };
    this.liftStart = null;
    return true;
  }

  cancelCapture() {
    this.capture = null;
  }

  captureProgress(now = performance.now()) {
    if (!this.capture) return 0;
    return clamp((now - this.capture.start) / PHONE_TILT.captureMs, 0, 1);
  }

  /**
   * Finish the averaging window once enough time has elapsed.  Returns null
   * while the capture is still running, otherwise an outcome object.
   */
  updateCapture(now = performance.now()) {
    if (!this.capture) return null;
    if (now - this.capture.start < PHONE_TILT.captureMs) return null;

    const capture = this.capture;
    this.capture = null;
    const samples = capture.samples;
    const lastAge = samples.length ? now - samples[samples.length - 1].t : Infinity;
    if (samples.length < 12 || lastAge > 450) {
      return { ok: false, reason: "no-data" };
    }

    const mean = [0, 0, 0];
    for (const sample of samples) {
      mean[0] += sample.g[0];
      mean[1] += sample.g[1];
      mean[2] += sample.g[2];
    }
    const normalizedMean = normalizeVec(mean);
    if (!normalizedMean) return { ok: false, reason: "no-data" };

    const flatAngle = Math.acos(clamp(Math.abs(normalizedMean[2]), 0, 1)) / DEG;
    let stability = 0;
    for (const sample of samples) stability = Math.max(stability, angleDeg(sample.g, normalizedMean));

    if (flatAngle > PHONE_TILT.flatMaxDeg) {
      return { ok: false, reason: "not-flat", flatAngle, stability };
    }
    if (stability > PHONE_TILT.stabilityMaxDeg) {
      return { ok: false, reason: "unstable", flatAngle, stability };
    }

    this.baseline = normalizedMean;
    this.filtered = normalizedMean.slice();
    this.liftStart = null;
    this.holdReference = null;
    this.holdCenter = null;
    this.window = [];
    return {
      ok: true,
      flatAngle,
      stability,
      sampleCount: samples.length,
      baseline: normalizedMean,
    };
  }

  liftAngleDeg() {
    if (!this.baseline || !this.raw) return 0;
    return angleDeg(this.raw, this.baseline);
  }

  resetPickup() {
    this.liftStart = null;
  }

  /** Call once per animation frame; returns true once the phone has been lifted. */
  updatePickup(now = performance.now()) {
    if (!this.baseline || !this.raw || !this.isFresh(now)) {
      this.liftStart = null;
      return false;
    }
    if (this.liftAngleDeg() < PHONE_TILT.pickupDeg) {
      this.liftStart = null;
      return false;
    }
    if (this.liftStart === null) {
      this.liftStart = now;
      return false;
    }
    return now - this.liftStart >= PHONE_TILT.pickupHoldMs;
  }

  /**
   * After the flat calibration and pickup, remember the gravity vector of the
   * player's comfortable gamepad-style grip.  Gameplay tilt is measured from
   * this neutral pose, so a horizontal or slightly tilted hold is not itself
   * interpreted as continuous input.
   */
  beginHoldCenter(now = performance.now()) {
    this.holdReference = null;
    this.holdCenter = { startedAt: now };
    this.window = [];
    this.liftStart = null;
    this.filtered = this.raw ? this.raw.slice() : null;
  }

  /**
   * Wait for a short stable window, then record the current gravity direction
   * as the hold neutral.  Unlike the flat-table calibration this step is
   * intentionally allowed at the user's natural, slightly tilted grip angle.
   */
  updateHoldCenter(now = performance.now()) {
    if (!this.holdCenter) return { done: false };
    if (!this.raw || !this.isFresh(now)) return { done: false, reason: "no-data" };

    const stability = this.stabilityAngleDeg(PHONE_TILT.holdWindowMs, now);
    if (stability === null || stability > PHONE_TILT.holdStabilityMaxDeg) {
      return { done: false, stability };
    }

    const recent = this.window.filter((sample) => now - sample.t <= 600);
    if (recent.length < 10) return { done: false, stability };
    const mean = [0, 0, 0];
    for (const sample of recent) {
      mean[0] += sample.g[0];
      mean[1] += sample.g[1];
      mean[2] += sample.g[2];
    }
    const reference = normalizeVec(mean);
    if (!reference) return { done: false, reason: "no-data" };

    this.holdReference = reference;
    this.filtered = reference.slice();
    this.holdCenter = null;
    return { done: true, stability, reference };
  }

  /**
   * Normalised tilt axes in [-1, 1] relative to the captured hold neutral.
   * The orientation selector chooses which device-axis direction is "forward"
   * for landscape gamepad grips:
   *   x > 0 : roll/pitch toward the player's right -> ball goes right
   *   y > 0 : tilt away from the player           -> ball goes forward
   */
  axes(now = performance.now()) {
    const result = { x: 0, y: 0, magnitude: 0, active: false };
    if (!this.calibrated || !this.filtered || !this.isFresh(now)) return result;

    const reference = this.holdReference ?? this.baseline;
    let deviceX = (this.filtered[0] - reference[0]) / PHONE_TILT.maxSin;
    let deviceY = (this.filtered[1] - reference[1]) / PHONE_TILT.maxSin;
    let { x, y } = deviceToUserAxes(deviceX, deviceY, this.grip);
    if (this.invertX) x = -x;
    if (this.invertY) y = -y;

    let magnitude = Math.hypot(x, y);
    if (magnitude < PHONE_TILT.deadzone) return { ...result, active: true };
    if (magnitude > 1) {
      x /= magnitude;
      y /= magnitude;
      magnitude = 1;
    }
    return { x, y, magnitude: Math.min(1, magnitude), active: true };
  }
}

export class PhoneLink {
  constructor({ onHello, onImu, onError, onClose, onStatus } = {}) {
    this.onHello = onHello;
    this.onImu = onImu;
    this.onError = onError;
    this.onClose = onClose;
    this.onStatus = onStatus;
    this.ws = null;
    this.state = "idle";
    this.intentional = false;
    this.ip = "";
    this.demo = false;
    this.lastImuAt = -Infinity;
    this.lastHello = null;
    this._connectToken = 0;
  }

  connect(ip) {
    this.close(true);
    this.intentional = false;
    this.ip = ip;
    this.demo = false;
    this.lastHello = null;
    this.lastImuAt = -Infinity;
    const token = ++this._connectToken;
    this.state = "connecting";
    this._status("connecting");

    let ws;
    try {
      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const url = `${protocol}//${window.location.host}/ws?ip=${encodeURIComponent(ip)}&streams=imu`;
      ws = new WebSocket(url);
    } catch (error) {
      this.state = "error";
      this._error("无法创建数据连接");
      return;
    }
    this.ws = ws;
    ws.onopen = () => {
      if (token !== this._connectToken) {
        try { ws.close(); } catch (_) { /* ignore */ }
        return;
      }
      this.state = "open";
      this._status("open");
    };
    ws.onmessage = (event) => {
      if (token !== this._connectToken) return;
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch (_) {
        return;
      }
      if (msg.type === "hello") {
        this.lastHello = msg;
        this.demo = Boolean(msg.demo);
        if (msg.ip) this.ip = msg.ip;
        this.onHello?.(msg);
      } else if (msg.type === "imu") {
        this.lastImuAt = performance.now();
        this.onImu?.(msg);
      } else if (msg.type === "error") {
        this._error(msg.message || "IMU 连接失败");
      }
    };
    ws.onerror = () => {
      if (token !== this._connectToken) return;
      this._error("无法连接到手机数据流");
    };
    ws.onclose = () => {
      if (token !== this._connectToken) return;
      const wasIntentional = this.intentional;
      const previous = this.state;
      this.state = wasIntentional ? "idle" : "closed";
      this.ws = null;
      this._status("closed");
      if (!wasIntentional && previous !== "error") {
        this._error("手机数据连接已断开");
      }
      this.onClose?.({ intentional: wasIntentional });
    };
  }

  send(payload) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        this.ws.send(JSON.stringify(payload));
        return true;
      } catch (_) {
        return false;
      }
    }
    return false;
  }

  close(intentional = true) {
    this.intentional = intentional;
    this._connectToken += 1;
    this.state = "idle";
    if (this.ws) {
      try { this.ws.close(); } catch (_) { /* ignore */ }
      this.ws = null;
    }
    this._status("idle");
  }

  _status(status) {
    this.onStatus?.(status);
  }

  _error(message) {
    this.state = "error";
    this.onError?.(message);
  }
}
