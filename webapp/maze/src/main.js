import loadMujoco from "@mujoco/mujoco";
import { LEVELS } from "./levels.js";
import { MazeSimulation, SIM_DT } from "./physics.js";
import { MazeScene } from "./scene.js";
import {
  PhoneLink,
  PhoneTilt,
  PHONE_TILT,
  GRIP_MODES,
  DEFAULT_GRIP,
  normalizeGrip,
  userToDeviceAxes,
} from "./phone.js";

const level = LEVELS[0];
const DEG = Math.PI / 180;
const MAX_BOARD_TILT = 13 * DEG; // phone: relative to the neutral gamepad grip
const KEYBOARD_MAX_BOARD_TILT = 11 * DEG;
const TILT_RESPONSE_SECONDS = 0.055;
const CONNECT_TIMEOUT_MS = 12000;
const BEST_KEY = `tiltmaze.best.${level.id}`;
const IP_KEY = "asmagic.ip";
const INVERT_X_KEY = "tiltmaze.invert.x";
const INVERT_Y_KEY = "tiltmaze.invert.y";
const GRIP_KEY = "tiltmaze.grip";
const COUNTDOWN_MS = 3000;

const $ = (id) => document.getElementById(id);

const els = {
  canvas: $("scene"),
  topbar: document.querySelector(".topbar"),
  brandButton: $("brandButton"),
  menuButton: $("menuButton"),
  restartButton: $("restartButton"),
  levelChip: $("levelChip"),
  timerDisplay: $("timerDisplay"),
  modeChipWrap: $("modeChipWrap"),
  modeChip: $("modeChip"),
  legendCard: $("legendCard"),
  hintBar: $("hintBar"),
  loadingLayer: $("loadingLayer"),
  loadingText: $("loadingText"),
  menuLayer: $("menuLayer"),
  menuDemoFlag: $("menuDemoFlag"),
  menuBest: $("menuBest"),
  continueButton: $("continueButton"),
  continueTime: $("continueTime"),
  recalibrateButton: $("recalibrateButton"),
  modeGrid: $("modeGrid"),
  keyboardModeButton: $("keyboardModeButton"),
  phoneModeButton: $("phoneModeButton"),
  phoneDemoBadge: $("phoneDemoBadge"),
  phoneSetup: $("phoneSetup"),
  phoneBackButton: $("phoneBackButton"),
  ipForm: $("ipForm"),
  ipInput: $("ipInput"),
  connectButton: $("connectButton"),
  connectStatus: $("connectStatus"),
  connectError: $("connectError"),
  menuFoot: $("menuFoot"),
  calibrationLayer: $("calibrationLayer"),
  calCard: document.querySelector(".calibration-card"),
  stepRail: $("stepRail"),
  calCancelButton: $("calCancelButton"),
  calStage1: $("calStage1"),
  calStage2: $("calStage2"),
  calStage3: $("calStage3"),
  calTitle2: $("calTitle2"),
  calCopy2: $("calCopy2"),
  calTitle3: $("calTitle3"),
  flatAngle: $("flatAngle"),
  flatStability: $("flatStability"),
  flatGauge: document.querySelector(".flat-gauge"),
  flatGaugeFill: $("flatGaugeFill"),
  calHint: $("calHint"),
  calibrateButton: $("calibrateButton"),
  captureBar: $("captureBar"),
  captureBarFill: $("captureBarFill"),
  calError: $("calError"),
  liftAngle: $("liftAngle"),
  pickupLabel: $("pickupLabel"),
  calError2: $("calError2"),
  demoLiftNote: $("demoLiftNote"),
  countdownNumber: $("countdownNumber"),
  invertX: $("invertX"),
  invertY: $("invertY"),
  gripOptions: $("gripOptions"),
  gripHelp: $("gripHelp"),
  calDemoLabel: $("calDemoLabel"),
  winLayer: $("winLayer"),
  winTime: $("winTime"),
  winBest: $("winBest"),
  winRecord: $("winRecord"),
  winReplayButton: $("winReplayButton"),
  winModeButton: $("winModeButton"),
  toastRegion: $("toastRegion"),
};

const game = {
  ready: false,
  phase: "boot", // boot | menu | ready | playing | won
  mode: null, // keyboard | phone
  menuOpen: false,
  pausedByMenu: false,
  demo: false,
  serverDemo: false,
  connectionLost: false,
  grip: DEFAULT_GRIP,
  winTimeMs: 0,
  winFreezeAt: 0,
  winCardShown: false,
  newRecord: false,
};

const calibration = {
  active: false,
  stage: 1,
  capturing: false,
  autoPickupAt: 0,
  autoPickupSent: false,
  centering: false,
  countdownStart: 0,
  countdownShown: null,
};

const connection = {
  waiting: false,
  ip: "",
  timeoutId: 0,
  helloReceived: false,
};

const timer = {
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

const pressedKeys = new Set();
const MOVE_KEYS = new Set([
  "KeyW", "KeyA", "KeyS", "KeyD",
  "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
]);

const tilt = { x: 0, y: 0 };
const ui = {
  timerText: "",
  hintHtml: null,
  chipText: null,
  chipClass: "",
};

let scene = null;
let sim = null;
let phoneTilt = null;
let phoneLink = null;
let mujocoApi = null;
let accumulator = 0;
let lastFrame = performance.now();
let lastSync = 0;
let hiddenPaused = false;
let lastDemoSent = null;
let debugApi = null;

/* ------------------------------------------------------------------------- */
/* Small helpers                                                             */
/* ------------------------------------------------------------------------- */
function clamp(value, lo, hi) {
  return Math.min(hi, Math.max(lo, value));
}

function formatTime(ms) {
  const value = Math.max(0, Number.isFinite(ms) ? ms : 0);
  const minutes = Math.floor(value / 60000);
  const seconds = Math.floor((value % 60000) / 1000);
  const centis = Math.floor((value % 1000) / 10);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centis).padStart(2, "0")}`;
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

function isValidAddress(raw) {
  if (!raw) return false;
  if (game.serverDemo) return true;
  if (raw === "usb" || raw.startsWith("usb:")) return true;
  return /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/.test(raw);
}

function setText(element, value) {
  if (element && element.textContent !== value) element.textContent = value;
}

function focusElement(element) {
  if (!element) return;
  window.requestAnimationFrame(() => {
    try {
      element.focus({ preventScroll: true });
    } catch (_) {
      /* ignore */
    }
  });
}

function focusGame() {
  focusElement(els.canvas);
}

function clearKeyboard() {
  pressedKeys.clear();
}

function keyboardAxes() {
  const left = pressedKeys.has("KeyA") || pressedKeys.has("ArrowLeft");
  const right = pressedKeys.has("KeyD") || pressedKeys.has("ArrowRight");
  const up = pressedKeys.has("KeyW") || pressedKeys.has("ArrowUp");
  const down = pressedKeys.has("KeyS") || pressedKeys.has("ArrowDown");
  let x = (right ? 1 : 0) - (left ? 1 : 0);
  let y = (up ? 1 : 0) - (down ? 1 : 0);
  const magnitude = Math.hypot(x, y);
  if (magnitude > 1) {
    x /= magnitude;
    y /= magnitude;
  }
  return { x, y, magnitude: Math.min(1, magnitude), active: magnitude > 0 };
}

function isTypingTarget(target) {
  if (!(target instanceof Element)) return false;
  if (target.isContentEditable) return true;
  return Boolean(target.closest("input, textarea, select"));
}

function showToast(message, type = "info", duration = 3200) {
  if (!els.toastRegion) return;
  const toast = document.createElement("div");
  toast.className = `toast${type === "info" ? "" : ` is-${type}`}`;
  toast.textContent = message;
  els.toastRegion.appendChild(toast);
  window.setTimeout(() => {
    toast.classList.add("is-out");
    window.setTimeout(() => toast.remove(), 280);
  }, duration);
}

function readStoredInvert(key) {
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

function gripInfo() {
  return GRIP_MODES[game.grip] ?? GRIP_MODES[DEFAULT_GRIP];
}

function refreshGripUi() {
  const info = gripInfo();
  els.calCard.dataset.phoneGrip = game.grip;
  for (const button of els.gripOptions.querySelectorAll("button[data-grip]")) {
    const active = button.dataset.grip === game.grip;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  }
  setText(els.gripHelp, `当前：${info.label}`);
}

function refreshStageTwoText(centering = false) {
  const info = gripInfo();
  if (centering) {
    setText(els.calTitle2, "握稳手机，正在对中");
    setText(els.calCopy2, "保持现在舒服的握持姿势，拿稳不动。对中完成后会自动开始倒计时。");
    setText(els.pickupLabel, game.demo ? "演示模式：正在模拟握持对中…" : "正在确认握持姿势，请保持稳定…");
    return;
  }
  setText(els.calTitle2, "校准完成，请拿起手机");
  setText(
    els.calCopy2,
    `按「${info.label}」的方式，像拿手柄一样握稳手机（屏幕朝上或略朝向自己），再轻轻倾斜一下。系统会自动对中握持基准并开始倒计时。`,
  );
  setText(els.pickupLabel, game.demo ? "演示模式：等待拿起…" : "正在等待拿起…");
}

function applyGrip(grip, { persist = true } = {}) {
  const value = normalizeGrip(grip);
  game.grip = value;
  if (phoneTilt) phoneTilt.grip = value;
  if (persist) storeGrip(value);
  refreshGripUi();
  if (calibration.active && calibration.stage === 2) {
    refreshStageTwoText(calibration.centering);
  }
  if (game.ready) syncUI();
}

/* ------------------------------------------------------------------------- */
/* Timer / HUD presentation                                                  */
/* ------------------------------------------------------------------------- */
function updateTimerDisplay(now = performance.now()) {
  const text = formatTime(timer.value(now));
  if (text !== ui.timerText) {
    ui.timerText = text;
    setText(els.timerDisplay, text);
  }
}

function updateBestLine() {
  const best = readBest();
  setText(els.menuBest, best === null ? "最佳纪录 · 尚未通关" : `最佳纪录 · ${formatTime(best)}`);
}

function setModeChip(text, classes = []) {
  const className = classes.join(" ");
  if (ui.chipText === text && ui.chipClass === className) return;
  ui.chipText = text;
  ui.chipClass = className;
  els.modeChip.textContent = text;
  els.modeChipWrap.classList.remove("is-keyboard", "is-phone", "is-demo", "is-warning");
  for (const cls of classes) els.modeChipWrap.classList.add(cls);
}

function currentModeChip() {
  if (!game.ready) return { text: "初始化中", classes: [] };
  if (game.phase === "boot") return { text: "初始化中", classes: [] };
  if (game.mode === "keyboard") {
    return { text: "键盘控制", classes: ["is-keyboard"] };
  }
  if (game.mode === "phone") {
    if (game.connectionLost) return { text: "体感连接中断", classes: ["is-warning"] };
    if (calibration.active) {
      if (calibration.stage === 1) return { text: "asMagic · 平放校准", classes: [game.demo ? "is-demo" : "is-phone"] };
      if (calibration.stage === 2) return { text: "asMagic · 拿起手机", classes: [game.demo ? "is-demo" : "is-phone"] };
      return { text: "asMagic · 准备开始", classes: [game.demo ? "is-demo" : "is-phone"] };
    }
    if (connection.waiting) return { text: "手机连接中", classes: ["is-warning"] };
    return {
      text: game.demo ? "DEMO · 体感模拟" : "asMagic 体感",
      classes: [game.demo ? "is-demo" : "is-phone"],
    };
  }
  if (game.phase === "menu") {
    return { text: game.serverDemo ? "演示模式可用" : "选择控制", classes: [] };
  }
  return { text: "待开始", classes: [] };
}

function buildHint() {
  if (!game.ready || calibration.active || !els.calibrationLayer.hidden) return "";
  if (game.mode === "keyboard") {
    if (game.phase === "ready") {
      return '<strong>键盘已就绪</strong><span class="hint-dot"></span>按 <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 或方向键开始计时';
    }
    if (game.phase === "playing") {
      return '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / 方向键倾斜平台<span class="hint-dot"></span><kbd>R</kbd> 重新开始';
    }
  }
  if (game.mode === "phone" && game.phase === "ready") {
    if (game.demo) {
      return '<strong>演示模式</strong><span class="hint-dot"></span>按方向键开始（模拟倾斜手机）';
    }
    return `<strong>体感已校准</strong><span class="hint-dot"></span>${gripInfo().short} · 轻轻倾斜手机开始计时`;
  }
  if (game.mode === "phone" && game.phase === "playing") {
    if (game.demo) {
      return '<strong>演示模式</strong><span class="hint-dot"></span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / 方向键模拟手机倾斜<span class="hint-dot"></span><kbd>R</kbd> 重新开始';
    }
    return `旋转手机控制平台<span class="hint-dot"></span>${gripInfo().short} · 像拿手柄一样握持<span class="hint-dot"></span><kbd>R</kbd> 重新开始`;
  }
  return "";
}

function syncUI(now = performance.now()) {
  const chip = currentModeChip();
  setModeChip(chip.text, chip.classes);

  const activeRun = (game.phase === "ready" || game.phase === "playing") && Boolean(game.mode);
  const modalOpen = game.menuOpen || calibration.active || !els.winLayer.hidden;
  const hudVisible = activeRun && !modalOpen;
  els.legendCard.hidden = !hudVisible;
  els.hintBar.hidden = !hudVisible;

  if (hudVisible) {
    const html = buildHint();
    if (ui.hintHtml !== html) {
      ui.hintHtml = html;
      els.hintBar.innerHTML = html;
    }
  }

  els.restartButton.disabled = !(game.phase === "ready" || game.phase === "playing" || game.phase === "won")
    || game.menuOpen || calibration.active || !game.ready;

  const anyModalOpen = modalOpen || !els.loadingLayer.hidden;
  if (els.topbar) els.topbar.inert = anyModalOpen;
  document.body.classList.toggle("is-menu-open", game.menuOpen);
  document.body.dataset.phase = game.phase;
  document.body.dataset.mode = game.mode || "none";

  els.menuDemoFlag.hidden = !game.serverDemo;
  els.phoneDemoBadge.hidden = !game.serverDemo;
  els.calDemoLabel.hidden = !game.demo;
  els.demoLiftNote.hidden = !game.demo;

  updateTimerDisplay(now);
}

/* ------------------------------------------------------------------------- */
/* Demo bridge (only when webapp/server.py runs with --demo)                 */
/* ------------------------------------------------------------------------- */
function sendDemoAxes(x, y, force = false) {
  if (!phoneLink || !phoneLink.demo) return;
  const nx = clamp(Number(x) || 0, -1, 1);
  const ny = clamp(Number(y) || 0, -1, 1);
  if (!force && lastDemoSent && Math.abs(nx - lastDemoSent.x) < 0.004 && Math.abs(ny - lastDemoSent.y) < 0.004) {
    return;
  }
  lastDemoSent = { x: nx, y: ny };
  phoneLink.send({ type: "demo_input", x: nx, y: ny });
}

function tickDemoBridge(kb, blocked) {
  if (!phoneLink || !phoneLink.demo || game.mode !== "phone") return;
  if (calibration.active) return;
  const active = !blocked
    && (game.phase === "ready" || game.phase === "playing")
    && els.winLayer.hidden;
  if (active) {
    const device = userToDeviceAxes(kb.x, kb.y, game.grip);
    sendDemoAxes(device.x, device.y);
  } else if (lastDemoSent && (lastDemoSent.x !== 0 || lastDemoSent.y !== 0)) {
    sendDemoAxes(0, 0, true);
  }
}

/* ------------------------------------------------------------------------- */
/* Menu / connection UI                                                      */
/* ------------------------------------------------------------------------- */
function setConnectUi(connecting) {
  els.connectButton.disabled = connecting;
  els.connectButton.textContent = connecting ? "连接中…" : "连接";
  els.ipInput.disabled = connecting;
}

function setConnectStatus(text, demo = false) {
  els.connectStatus.textContent = text || "";
  els.connectStatus.classList.toggle("is-demo", Boolean(demo));
}

function clearConnectTimeout() {
  if (connection.timeoutId) {
    window.clearTimeout(connection.timeoutId);
    connection.timeoutId = 0;
  }
}

function setConnectError(text) {
  els.connectError.textContent = text || "";
}

function resetMenuPanel(canResume) {
  els.phoneSetup.hidden = true;
  els.modeGrid.hidden = false;
  els.menuBest.hidden = false;
  els.menuFoot.hidden = false;
  els.continueButton.hidden = !canResume;
  const canRecalibrate = Boolean(canResume)
    && game.mode === "phone"
    && phoneLink?.state === "open"
    && phoneTilt?.calibrated
    && phoneTilt.isFresh()
    && !game.connectionLost;
  els.recalibrateButton.hidden = !canRecalibrate;
  if (canResume) {
    els.continueTime.textContent = formatTime(timer.value());
  }
  setConnectUi(false);
  setConnectStatus("");
  setConnectError("");
  updateBestLine();
  els.menuLayer.hidden = false;
}

function showPhoneSetupPanel({ error = "" } = {}) {
  els.modeGrid.hidden = true;
  els.continueButton.hidden = true;
  els.recalibrateButton.hidden = true;
  els.menuBest.hidden = true;
  els.menuFoot.hidden = true;
  els.phoneSetup.hidden = false;
  els.menuLayer.hidden = false;
  setConnectUi(false);
  setConnectError(error);
  if (game.serverDemo) {
    setConnectStatus("当前服务运行在演示模式，任意地址都可以连接体验。", true);
  } else {
    setConnectStatus("");
  }
  if (!els.ipInput.value) {
    els.ipInput.value = game.serverDemo ? "demo" : "";
  }
  focusElement(els.ipInput);
}

function openMenuForPause() {
  if (!game.ready || game.menuOpen) return;
  if (!game.mode || !(game.phase === "ready" || game.phase === "playing")) return;
  if (!game.pausedByMenu) {
    game.pausedByMenu = true;
    timer.pause();
  }
  game.menuOpen = true;
  clearKeyboard();
  if (phoneLink && phoneLink.demo) sendDemoAxes(0, 0, true);
  resetMenuPanel(true);
  syncUI();
  focusElement(els.continueButton.hidden ? els.keyboardModeButton : els.continueButton);
}

function closeMenuLayer() {
  els.menuLayer.hidden = true;
  game.menuOpen = false;
}

function resumeFromMenu(now = performance.now()) {
  if (!game.menuOpen || !game.pausedByMenu) return;
  els.menuLayer.hidden = true;
  game.menuOpen = false;
  game.pausedByMenu = false;
  if (game.phase === "playing") timer.start(now);
  accumulator = 0;
  lastFrame = now;
  lastDemoSent = null;
  syncUI(now);
  focusGame();
}


function backFromPhoneSetup() {
  if (connection.waiting) {
    failPhoneConnection("已取消连接。", { silent: true });
    return;
  }
  const canResume = Boolean(game.mode) && !game.pausedByMenu
    ? true
    : game.pausedByMenu && Boolean(game.mode);
  resetMenuPanel(canResume);
  syncUI();
  focusElement(canResume ? els.continueButton : els.keyboardModeButton);
}

/* ------------------------------------------------------------------------- */
/* Board / run resets                                                        */
/* ------------------------------------------------------------------------- */
function clearConfetti() {
  if (!els.winLayer) return;
  for (const node of els.winLayer.querySelectorAll(".confetti-piece")) node.remove();
}

function hideWinCard() {
  if (els.winLayer.hidden) return;
  els.winLayer.hidden = true;
  clearConfetti();
  game.winCardShown = false;
}

function resetBoardAndTimer() {
  timer.reset();
  if (sim) sim.reset();
  if (scene) {
    tilt.x = 0;
    tilt.y = 0;
    scene.setTilt(0, 0);
    scene.setBall(sim.getBallState());
  }
  accumulator = 0;
  lastDemoSent = null;
  clearKeyboard();
  game.winTimeMs = 0;
  game.winFreezeAt = 0;
  game.winCardShown = false;
  game.newRecord = false;
  hideWinCard();
}

/* ------------------------------------------------------------------------- */
/* Calibration layer                                                         */
/* ------------------------------------------------------------------------- */
function showCalibrationLayer() {
  els.calibrationLayer.hidden = false;
  els.winLayer.hidden = true;
}

function hideCalibrationLayer() {
  els.calibrationLayer.hidden = true;
}

function setCalibrationStage(stage) {
  calibration.stage = stage;
  els.calStage1.hidden = stage !== 1;
  els.calStage2.hidden = stage !== 2;
  els.calStage3.hidden = stage !== 3;
  for (const step of els.stepRail.querySelectorAll(".step")) {
    const n = Number(step.dataset.step);
    step.classList.toggle("is-active", n === stage);
    step.classList.toggle("is-done", n < stage);
  }
  els.calCard.setAttribute(
    "aria-labelledby",
    stage === 1 ? "calTitle" : stage === 2 ? "calTitle2" : "calTitle3",
  );
  if (stage === 3) {
    calibration.countdownShown = null;
    els.countdownNumber.textContent = "3";
  }
  if (stage === 2) {
    els.calError2.textContent = "";
    els.liftAngle.textContent = "0.0°";
  }
}

function showCalError(text = "") {
  if (calibration.stage === 1) els.calError.textContent = text;
  else if (calibration.stage === 2) els.calError2.textContent = text;
}

function enterCalibration(now) {
  phoneTilt.resetCalibration();
  phoneTilt.invertX = els.invertX.checked;
  phoneTilt.invertY = els.invertY.checked;
  calibration.active = true;
  calibration.capturing = false;
  calibration.autoPickupAt = 0;
  calibration.autoPickupSent = false;
  calibration.centering = false;
  calibration.countdownStart = 0;
  calibration.countdownShown = null;
  refreshGripUi();
  refreshStageTwoText(false);
  els.calError.textContent = "";
  els.calError2.textContent = "";
  els.captureBar.hidden = true;
  els.captureBarFill.style.width = "0%";
  els.calibrateButton.textContent = "开始校准";
  setCalibrationStage(1);
  showCalibrationLayer();
  els.liftAngle.textContent = "0.0°";
  els.pickupLabel.textContent = "正在等待拿起…";
  syncUI(now);
  setText(els.pickupLabel, game.demo ? "演示模式：等待拿起…" : "正在等待拿起…");
  focusElement(els.calCard);
}

function enterPhoneCalibrationFromConnection(now) {
  if (calibration.active) return;
  if (!connection.waiting) return;
  clearConnectTimeout();
  connection.waiting = false;
  setConnectUi(false);
  game.demo = Boolean(phoneLink && phoneLink.demo);
  game.phase = "ready";
  game.mode = "phone";
  game.connectionLost = false;
  game.pausedByMenu = false;
  closeMenuLayer();
  resetBoardAndTimer();
  enterCalibration(now);
}

function onCalibrationSuccess(result, now) {
  calibration.capturing = false;
  els.captureBar.hidden = true;
  els.calibrateButton.disabled = false;
  els.calibrateButton.textContent = "开始校准";
  els.calError.textContent = "";
  enterPhoneStageTwo(now);
  return result;
}

function enterPhoneStageTwo(now) {
  phoneTilt.resetPickup();
  calibration.centering = false;
  refreshStageTwoText(false);
  setCalibrationStage(2);
  calibration.autoPickupSent = false;
  calibration.autoPickupAt = game.demo ? now + 550 : 0;
  els.pickupLabel.textContent = game.demo ? "演示模式：等待拿起…" : "正在等待拿起…";
  els.demoLiftNote.hidden = !game.demo;
  showCalError("");
  syncUI(now);
  focusElement(els.calCard);
}

function startCalibrationCapture(now = performance.now()) {
  if (!calibration.active || calibration.stage !== 1 || calibration.capturing) return;
  if (!phoneTilt.readyToCalibrate(now)) return;
  els.calError.textContent = "";
  calibration.capturing = true;
  phoneTilt.startCapture(now);
  els.calibrateButton.disabled = true;
  els.calibrateButton.textContent = "校准中…";
  els.captureBar.hidden = false;
  els.captureBarFill.style.width = "0%";
  els.calHint.textContent = "保持平放、不要移动，正在采集水平基准…";
  els.calHint.className = "cal-hint is-warn";
}

function enterCountdown(now) {
  if (!calibration.active || calibration.stage === 3) return;
  phoneTilt.resetPickup();
  calibration.centering = false;
  setText(els.calTitle3, "握持已对中 · 即将开始");
  setCalibrationStage(3);
  calibration.countdownStart = now;
  calibration.countdownShown = null;
  if (game.demo) sendDemoAxes(0, 0, true);
  syncUI(now);
}

function finishPhoneCalibration(now) {
  if (!calibration.active) return;
  calibration.active = false;
  calibration.capturing = false;
  calibration.centering = false;
  calibration.stage = 0;
  phoneTilt.cancelCapture();
  hideCalibrationLayer();
  if (!els.winLayer.hidden) hideWinCard();
  game.phase = "playing";
  game.menuOpen = false;
  game.pausedByMenu = false;
  timer.start(now);
  syncUI(now);
  focusGame();
  showToast("体感控制已就绪，开始！");
}

function cancelPhoneCalibration() {
  if (!calibration.active) return;
  calibration.active = false;
  calibration.capturing = false;
  calibration.centering = false;
  phoneTilt.cancelCapture();
  hideCalibrationLayer();
  clearConnectTimeout();
  connection.waiting = false;
  if (phoneLink) phoneLink.close(true);
  resetBoardAndTimer();
  game.phase = "menu";
  game.mode = null;
  game.menuOpen = true;
  game.pausedByMenu = false;
  game.connectionLost = false;
  game.demo = false;
  resetMenuPanel(false);
  syncUI();
  focusElement(els.keyboardModeButton);
}

function startPhoneRecalibration(now = performance.now()) {
  if (!phoneTilt || !phoneLink || game.mode !== "phone" || calibration.active) return;
  if (phoneLink.state !== "open" || !phoneTilt.isFresh(now) || game.connectionLost) {
    showToast("手机连接不可用，请重新连接后再校准。", "warn");
    return;
  }
  els.menuLayer.hidden = true;
  game.menuOpen = false;
  game.pausedByMenu = false;
  game.phase = "ready";
  resetBoardAndTimer();
  // Keep the WebSocket open; only the sensor calibration starts again.
  enterCalibration(now);
}

function updateFlatUi(now) {
  if (!phoneTilt || !phoneTilt.raw || !phoneTilt.isFresh(now)) {
    setText(els.flatAngle, "—");
    setText(els.flatStability, "—");
    els.flatGaugeFill.style.width = "0%";
    els.flatGauge.classList.add("is-warn");
    setText(els.calHint, "等待手机 IMU 数据…");
    els.calHint.className = "cal-hint";
    els.calibrateButton.disabled = true;
    return;
  }
  const flat = phoneTilt.flatAngleDeg();
  const stable = phoneTilt.stabilityAngleDeg(750, now);
  setText(els.flatAngle, `${flat.toFixed(1)}°`);
  setText(els.flatStability, stable === null ? "采样中…" : `±${stable.toFixed(1)}°`);
  const quality = clamp(1 - ((flat ?? 0) / (PHONE_TILT.flatMaxDeg * 2)), 0, 1);
  els.flatGaugeFill.style.width = `${(quality * 100).toFixed(1)}%`;

  const ready = phoneTilt.readyToCalibrate(now);
  let hint = "已放平且稳定，可以开始校准";
  let hintClass = "cal-hint is-good";
  if (flat > PHONE_TILT.flatMaxDeg) {
    hint = "请将手机放平（屏幕朝上）";
    hintClass = "cal-hint is-warn";
  } else if (stable === null) {
    hint = "保持静止，正在读取稳定度…";
    hintClass = "cal-hint";
  } else if (stable > PHONE_TILT.stabilityMaxDeg) {
    hint = "检测到晃动，请保持静止";
    hintClass = "cal-hint is-warn";
  }
  els.calHint.textContent = hint;
  els.calHint.className = hintClass;
  els.flatGauge.classList.toggle("is-warn", !ready);
  els.calibrateButton.disabled = !ready;
}

function updateCalibration(now, dt) {
  if (!calibration.active) return;
  if (calibration.stage === 1) {
    if (calibration.capturing) {
      const progress = phoneTilt.captureProgress(now);
      els.captureBarFill.style.width = `${(progress * 100).toFixed(1)}%`;
      setText(els.flatAngle, phoneTilt.flatAngleDeg() === null ? "—" : `${phoneTilt.flatAngleDeg().toFixed(1)}°`);
      const result = phoneTilt.updateCapture(now);
      if (!result) {
        return;
      }
      calibration.capturing = false;
      if (result.ok) {
        onCalibrationSuccess(result, now);
        return;
      }
      els.calibrateButton.textContent = "开始校准";
      els.calibrateButton.disabled = false;
      els.captureBar.hidden = true;
      els.captureBarFill.style.width = "0%";
      let message = "校准没有完成，请再试一次。";
      if (result.reason === "not-flat") message = "校准失败：手机没有平放，请重新放平后再校准。";
      else if (result.reason === "unstable") message = "校准失败：采集期间检测到晃动，请保持静止后重试。";
      else if (result.reason === "no-data") message = "校准失败：没有收到足够的 IMU 数据，请检查手机推流。";
      els.calError.textContent = message;
          syncUI(now);
      return;
    }
    updateFlatUi(now);
    return;
  }

  if (calibration.stage === 2) {
    setText(els.liftAngle, `${phoneTilt.liftAngleDeg().toFixed(1)}°`);
    if (calibration.centering) {
      if (!phoneTilt.isFresh(now)) {
        setText(els.pickupLabel, "等待 IMU 数据…");
        return;
      }
      const centered = phoneTilt.updateHoldCenter(now);
      if (centered.done) {
        enterCountdown(now);
        return;
      }
      setText(els.pickupLabel, game.demo ? "演示模式：正在模拟握持对中…" : "正在确认握持姿势，请保持稳定…");
      return;
    }
    if (game.demo && !calibration.autoPickupSent && now >= calibration.autoPickupAt) {
      calibration.autoPickupSent = true;
      els.demoLiftNote.hidden = false;
      els.pickupLabel.textContent = "演示模式：正在模拟拿起手机…";
      sendDemoAxes(0.55, 0.32, true);
      syncUI(now);
    }
    if (phoneTilt.updatePickup(now)) {
      calibration.centering = true;
      phoneTilt.beginHoldCenter(now);
      if (game.demo) sendDemoAxes(0, 0, true);
      refreshStageTwoText(true);
      showCalError("");
      syncUI(now);
      return;
    }
    if (!phoneTilt.isFresh(now)) {
      setText(els.pickupLabel, "等待 IMU 数据…");
    } else if (!game.demo && phoneTilt.liftAngleDeg() < 2) {
      setText(els.pickupLabel, "正在等待拿起…");
    } else if (!game.demo) {
      setText(els.pickupLabel, "检测到移动，保持一下…");
    }
    return;
  }

  if (calibration.stage === 3) {
    const remaining = calibration.countdownStart + COUNTDOWN_MS - now;
    if (remaining <= 0) {
      finishPhoneCalibration(now);
      return;
    }
    const number = Math.min(3, Math.max(1, Math.ceil(remaining / 1000)));
    if (calibration.countdownShown !== number) {
      calibration.countdownShown = number;
      els.countdownNumber.textContent = String(number);
      els.countdownNumber.style.animation = "none";
      void els.countdownNumber.offsetWidth;
      els.countdownNumber.style.animation = "";
    }
  }
}

/* ------------------------------------------------------------------------- */
/* Run control                                                               */
/* ------------------------------------------------------------------------- */
function beginPlaying(now) {
  if (game.phase !== "ready" || !game.mode) return;
  game.phase = "playing";
  timer.start(now);
  syncUI(now);
}

function finishRun(now) {
  if (game.phase !== "playing") return;
  timer.pause(now);
  game.winTimeMs = timer.value(now);
  const previous = readBest();
  const isRecord = previous === null || game.winTimeMs < previous;
  game.newRecord = isRecord;
  if (isRecord) writeBest(game.winTimeMs);
  game.phase = "won";
  game.winFreezeAt = now + 650;
  game.winCardShown = false;
  clearKeyboard();
  if (phoneLink && phoneLink.demo) sendDemoAxes(0, 0, true);
  syncUI(now);
}

function spawnConfetti() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#65d9ff", "#ffb347", "#45e6b1", "#ffffff", "#ff7b9c", "#81e9ff", "#ffd77a"];
  for (let i = 0; i < 64; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.width = `${4 + Math.random() * 6}px`;
    piece.style.height = `${7 + Math.random() * 10}px`;
    piece.style.opacity = String(0.55 + Math.random() * 0.45);
    piece.style.animationDuration = `${2.1 + Math.random() * 2.1}s`;
    piece.style.animationDelay = `${Math.random() * 0.55}s`;
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 220}px`);
    piece.style.setProperty("--spin", `${360 + Math.random() * 900}deg`);
    if (Math.random() > 0.55) piece.style.borderRadius = "999px";
    els.winLayer.appendChild(piece);
  }
}

function showWinCard() {
  if (game.phase !== "won" || game.winCardShown) return;
  game.winCardShown = true;
  clearConfetti();
  const best = readBest();
  els.winTime.textContent = formatTime(game.winTimeMs);
  els.winBest.textContent = formatTime(best ?? game.winTimeMs);
  els.winRecord.hidden = !game.newRecord;
  els.winLayer.hidden = false;
  spawnConfetti();
  syncUI();
  focusElement(els.winReplayButton);
}

function endPhoneSession() {
  clearConnectTimeout();
  connection.waiting = false;
  connection.helloReceived = false;
  connection.ip = "";
  lastDemoSent = null;
  if (phoneLink) phoneLink.close(true);
  calibration.active = false;
  calibration.capturing = false;
  if (phoneTilt) phoneTilt.cancelCapture();
  hideCalibrationLayer();
  setConnectUi(false);
  game.demo = false;
  game.connectionLost = false;
}

function startKeyboardMode(now = performance.now()) {
  endPhoneSession();
  resetBoardAndTimer();
  game.mode = "keyboard";
  game.phase = "ready";
  game.menuOpen = false;
  game.pausedByMenu = false;
  game.connectionLost = false;
  els.menuLayer.hidden = true;
  accumulator = 0;
  lastFrame = now;
  syncUI(now);
  focusGame();
}

function restartRun(now = performance.now()) {
  if (!game.ready) return;
  if (game.menuOpen || calibration.active) return;
  if (game.mode === "phone" && game.connectionLost) {
    returnToPhoneSetup("手机连接已断开，请重新连接后再开始。");
    return;
  }
  if (!(game.phase === "ready" || game.phase === "playing" || game.phase === "won")) return;
  resetBoardAndTimer();
  game.phase = "ready";
  game.pausedByMenu = false;
  game.connectionLost = false;
  if (phoneLink && phoneLink.demo) sendDemoAxes(0, 0, true);
  syncUI(now);
  focusGame();
}

function startPhoneConnection(rawAddress) {
  if (connection.waiting) return;
  const address = String(rawAddress || "").trim();
  if (!address) {
    setConnectError("请输入 iPhone 地址");
    focusElement(els.ipInput);
    return;
  }
  if (!isValidAddress(address)) {
    setConnectError("地址格式不正确，例如 192.168.1.100 或 usb");
    focusElement(els.ipInput);
    return;
  }
  setConnectError("");
  try {
    localStorage.setItem(IP_KEY, address);
  } catch (_) {
    /* ignore */
  }

  endPhoneSession();
  resetBoardAndTimer();
  game.mode = "phone";
  game.phase = "menu";
  game.menuOpen = true;
  game.pausedByMenu = false;
  game.connectionLost = false;
  game.menuOpen = true;
  setConnectUi(true);
  setConnectStatus("正在连接手机…");
  connection.waiting = true;
  connection.helloReceived = false;
  connection.ip = address;
  clearConnectTimeout();
  connection.timeoutId = window.setTimeout(() => {
    if (connection.waiting) {
      failPhoneConnection("等待 IMU 数据超时，请确认 asMagic 已开启 IMU Sensors 推流。");
    }
  }, CONNECT_TIMEOUT_MS);
  phoneLink.connect(address);
  syncUI();
}

function failPhoneConnection(message, { silent = false } = {}) {
  if (!connection.waiting) return;
  clearConnectTimeout();
  connection.waiting = false;
  connection.ip = "";
  if (phoneLink) phoneLink.close(true);
  setConnectUi(false);
  setConnectStatus("");
  if (!silent) setConnectError(message);
  if (!calibration.active) {
    game.mode = null;
    game.phase = "menu";
    game.demo = false;
  }
  resetBoardAndTimer();
  syncUI();
  if (!silent) focusElement(els.ipInput);
}

function handlePhoneHello(msg) {
  connection.helloReceived = true;
  if (msg.demo) {
    game.serverDemo = true;
    game.demo = true;
  }
  els.menuDemoFlag.hidden = !game.serverDemo;
  els.phoneDemoBadge.hidden = !game.serverDemo;
  if (connection.waiting) {
    setConnectStatus(
      game.demo ? "演示模式：已连接，等待模拟 IMU 数据…" : "已连接，正在等待 IMU 数据…",
      game.demo,
    );
  }
}

function handlePhoneImu(msg) {
  if (!phoneTilt) return;
  const now = performance.now();
  phoneTilt.ingest(msg, now);
  if (connection.waiting) {
    enterPhoneCalibrationFromConnection(now);
  }
}

function returnToPhoneSetup(message) {
  clearConnectTimeout();
  connection.waiting = false;
  connection.ip = "";
  if (phoneLink) phoneLink.close(true);
  calibration.active = false;
  calibration.capturing = false;
  calibration.centering = false;
  phoneTilt.cancelCapture();
  hideCalibrationLayer();
  resetBoardAndTimer();
  game.mode = null;
  game.phase = "menu";
  game.menuOpen = true;
  game.pausedByMenu = false;
  game.connectionLost = false;
  game.demo = false;
  setConnectUi(false);
  setConnectStatus("");
  syncUI();
  els.menuLayer.hidden = false;
  resetMenuPanel(false);
  showPhoneSetupPanel({ error: message });
  syncUI();
  if (message) showToast(message, "error", 4200);
}

function handleUnexpectedPhoneFailure(message) {
  if (!phoneLink) return;
  if (connection.waiting) {
    failPhoneConnection(message);
    return;
  }
  if (calibration.active) {
    returnToPhoneSetup(message);
    return;
  }
  if (game.mode === "phone" && (game.phase === "ready" || game.phase === "playing")) {
    game.connectionLost = true;
    returnToPhoneSetup(message);
    return;
  }
  if (game.mode === "phone" && game.phase === "won") {
    game.connectionLost = true;
    syncUI();
    showToast("手机连接已断开；再来一局前请重新连接。", "warn", 4200);
  }
}

function bindPhoneLink() {
  phoneLink = new PhoneLink({
    onHello: handlePhoneHello,
    onImu: handlePhoneImu,
    onError: (message) => handleUnexpectedPhoneFailure(message),
    onClose: ({ intentional }) => {
      if (intentional) return;
      handleUnexpectedPhoneFailure("手机数据连接已断开，请重新连接。");
    },
  });
}

/* ------------------------------------------------------------------------- */
/* Event handlers                                                            */
/* ------------------------------------------------------------------------- */
function onConnectSubmit(event) {
  event.preventDefault();
  startPhoneConnection(els.ipInput.value);
}

function onPhoneBack() {
  if (connection.waiting) {
    failPhoneConnection("", { silent: true });
    resetMenuPanel(false);
    syncUI();
    return;
  }
  backFromPhoneSetup();
}

function onKeyDown(event) {
  if (!game.ready) return;
  if (event.code === "Escape") {
    if (calibration.active) {
      event.preventDefault();
      cancelPhoneCalibration();
      return;
    }
    if (game.menuOpen) {
      if (!els.phoneSetup.hidden) {
        event.preventDefault();
        onPhoneBack();
        return;
      }
      if (!els.continueButton.hidden) {
        event.preventDefault();
        resumeFromMenu();
      }
      return;
    }
    if (!els.winLayer.hidden) return;
    if (game.phase === "ready" || game.phase === "playing") {
      event.preventDefault();
      openMenuForPause();
    }
    return;
  }
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (isTypingTarget(event.target)) return;

  if (event.code === "KeyR") {
    if (event.repeat) return;
    if (game.menuOpen || calibration.active) return;
    if (game.phase === "ready" || game.phase === "playing" || game.phase === "won") {
      event.preventDefault();
      restartRun();
    }
    return;
  }

  if (!MOVE_KEYS.has(event.code)) return;
  if (game.menuOpen || calibration.active) return;
  if (game.phase !== "ready" && game.phase !== "playing") return;
  pressedKeys.add(event.code);
  event.preventDefault();
}

function onKeyUp(event) {
  if (pressedKeys.has(event.code)) {
    pressedKeys.delete(event.code);
    if (MOVE_KEYS.has(event.code)) event.preventDefault();
  }
}

function onWindowBlur() {
  clearKeyboard();
  if (phoneLink && phoneLink.demo) sendDemoAxes(0, 0, true);
}

function onVisibilityChange() {
  if (document.hidden) {
    clearKeyboard();
    if (phoneLink && phoneLink.demo) sendDemoAxes(0, 0, true);
    if (game.phase === "playing" && timer.running) {
      timer.pause();
      hiddenPaused = true;
    }
  } else {
    lastFrame = performance.now();
    accumulator = 0;
    if (hiddenPaused) {
      if (game.phase === "playing" && !game.menuOpen && !game.pausedByMenu) timer.start();
      hiddenPaused = false;
    }
  }
}

function onInvertChange() {
  if (!phoneTilt) return;
  phoneTilt.invertX = els.invertX.checked;
  phoneTilt.invertY = els.invertY.checked;
  storeFlag(INVERT_X_KEY, phoneTilt.invertX);
  storeFlag(INVERT_Y_KEY, phoneTilt.invertY);
}

function onWinMode() {
  endPhoneSession();
  hideWinCard();
  resetBoardAndTimer();
  game.phase = "menu";
  game.mode = null;
  game.menuOpen = true;
  game.pausedByMenu = false;
  game.connectionLost = false;
  game.demo = false;
  resetMenuPanel(false);
  syncUI();
  focusElement(els.keyboardModeButton);
}

function bindEvents() {
  els.keyboardModeButton.addEventListener("click", () => startKeyboardMode());
  els.phoneModeButton.addEventListener("click", () => showPhoneSetupPanel());
  els.phoneBackButton.addEventListener("click", onPhoneBack);
  els.ipForm.addEventListener("submit", onConnectSubmit);
  els.brandButton.addEventListener("click", () => openMenuForPause());
  els.menuButton.addEventListener("click", () => openMenuForPause());
  els.restartButton.addEventListener("click", () => restartRun());
  els.continueButton.addEventListener("click", () => resumeFromMenu());
  els.recalibrateButton.addEventListener("click", () => startPhoneRecalibration());
  els.gripOptions.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest("button[data-grip]") : null;
    if (!target || !els.gripOptions.contains(target)) return;
    applyGrip(target.dataset.grip);
  });
  els.calibrateButton.addEventListener("click", () => startCalibrationCapture());
  els.calCancelButton.addEventListener("click", () => cancelPhoneCalibration());
  els.invertX.addEventListener("change", onInvertChange);
  els.invertY.addEventListener("change", onInvertChange);
  els.winReplayButton.addEventListener("click", () => {
    if (game.mode === "phone" && game.connectionLost) {
      returnToPhoneSetup("手机连接已断开，请重新连接后再开始。");
    } else {
      restartRun();
    }
  });
  els.winModeButton.addEventListener("click", onWinMode);

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", onWindowBlur);
  window.addEventListener("pagehide", () => {
    if (phoneLink) phoneLink.close(true);
  });
  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("resize", () => {
    if (scene) scene.resize();
  });
}

/* ------------------------------------------------------------------------- */
/* Main loop                                                                 */
/* ------------------------------------------------------------------------- */
function frame(now) {
  window.requestAnimationFrame(frame);
  if (!sim || !scene || !phoneTilt) return;
  const rawDt = (now - lastFrame) / 1000;
  lastFrame = now;
  // Keep the simulation clock close to real time even when rendering is slow
  // (for example on a low-power laptop or a throttled background tab).
  const dt = clamp(rawDt, 0, 0.12);

  if (calibration.active) updateCalibration(now, dt);

  const blocked = game.menuOpen || game.pausedByMenu || calibration.active || !els.winLayer.hidden;
  const kb = keyboardAxes();
  let axes = { x: 0, y: 0, magnitude: 0, active: false };
  if (!blocked) {
    if (game.mode === "keyboard") axes = kb;
    else if (game.mode === "phone") axes = phoneTilt.axes(now);
  }

  tickDemoBridge(kb, blocked);

  if (!blocked && game.phase === "ready") {
    if (game.mode === "keyboard" && kb.magnitude > 0.05) {
      beginPlaying(now);
    } else if (game.mode === "phone" && phoneTilt.calibrated) {
      const shouldStart = game.demo ? kb.magnitude > 0.05 : axes.magnitude > 0.2;
      if (shouldStart) beginPlaying(now);
    }
  }

  let targetX = 0;
  let targetY = 0;
  if (game.phase === "playing" && !blocked) {
    const maxTilt = game.mode === "phone" ? MAX_BOARD_TILT : KEYBOARD_MAX_BOARD_TILT;
    targetX = -axes.y * maxTilt;
    targetY = axes.x * maxTilt;
  }

  const frozenByWin = game.phase === "won" && now >= game.winFreezeAt;
  if (!game.pausedByMenu && !frozenByWin) {
    const alpha = 1 - Math.exp(-dt / TILT_RESPONSE_SECONDS);
    tilt.x += (targetX - tilt.x) * alpha;
    tilt.y += (targetY - tilt.y) * alpha;
    scene.setTilt(tilt.x, tilt.y);
    sim.setTilt(tilt.x, tilt.y);
  }

  const stepping = !blocked
    && !frozenByWin
    && (game.phase === "ready" || game.phase === "playing" || game.phase === "won");

  if (stepping) {
    accumulator = Math.min(accumulator + dt, 0.18);
    let steps = 0;
    while (accumulator >= SIM_DT && steps < 16) {
      sim.tick();
      accumulator -= SIM_DT;
      steps += 1;
    }
    if (steps === 16) accumulator = 0;
    if (game.phase === "playing" && sim.isAtGoal()) finishRun(now);
  } else {
    accumulator = 0;
  }

  if (game.phase === "won" && !frozenByWin) {
    /* The board levels during the short settle period before the result card. */
  }
  if (game.phase === "won" && now >= game.winFreezeAt && !game.winCardShown) {
    showWinCard();
  }

  scene.setBall(sim.getBallState());
  scene.update(dt, now / 1000);
  scene.render();
  updateTimerDisplay(now);

  if (now - lastSync >= 70) {
    lastSync = now;
    syncUI(now);
  }
}

/* ------------------------------------------------------------------------- */
/* Boot                                                                      */
/* ------------------------------------------------------------------------- */
async function readHealth() {
  try {
    const response = await fetch("/api/health", { cache: "no-store" });
    if (!response.ok) return { demo: false };
    const data = await response.json();
    return { demo: Boolean(data.demo) };
  } catch (_) {
    return { demo: false };
  }
}

function exposeDebugApi() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has("debug")) return;
  debugApi = {
    getState() {
      return {
        ready: game.ready,
        phase: game.phase,
        mode: game.mode,
        menuOpen: game.menuOpen,
        pausedByMenu: game.pausedByMenu,
        connectionLost: game.connectionLost,
        timerMs: timer.value(),
        ball: sim ? sim.getBallState() : null,
        goal: { ...level.goal },
        demo: game.demo,
        serverDemo: game.serverDemo,
        calibrated: phoneTilt ? phoneTilt.calibrated : false,
        calibrationActive: calibration.active,
        calibrationStage: calibration.stage,
        winCardVisible: !els.winLayer.hidden,
        demoLastSent: lastDemoSent ? { ...lastDemoSent } : null,
        grip: game.grip,
        centering: calibration.centering,
        holdReference: phoneTilt?.holdReference ? [...phoneTilt.holdReference] : null,
      };
    },
    placeBall(x, y) {
      if (!sim || game.phase !== "playing") return false;
      sim.teleportBall(Number(x), Number(y));
      if (scene) scene.setBall(sim.getBallState());
      return true;
    },
    placeBallAtGoal() {
      return this.placeBall(level.goal.x, level.goal.y);
    },
  };
  window.__tiltMazeDebug = debugApi;
}

async function boot() {
  try {
    document.body.classList.remove("is-ready");
    const healthPromise = readHealth();
    els.loadingText.textContent = "加载 MuJoCo WASM 物理引擎…";
    mujocoApi = await loadMujoco({
      locateFile: (file) => new URL(`./${file}`, import.meta.url).href,
    });
    els.loadingText.textContent = "编译迷宫场景与墙体接触参数…";
    sim = new MazeSimulation(mujocoApi, level);
    els.loadingText.textContent = "搭建 Three.js 场景…";
    scene = new MazeScene(els.canvas, level);
    const health = await healthPromise;
    game.serverDemo = health.demo;
    game.demo = health.demo;

    phoneTilt = new PhoneTilt();
    phoneTilt.invertX = readStoredInvert(INVERT_X_KEY);
    phoneTilt.invertY = readStoredInvert(INVERT_Y_KEY);
    els.invertX.checked = phoneTilt.invertX;
    els.invertY.checked = phoneTilt.invertY;
    game.grip = readStoredGrip();
    phoneTilt.grip = game.grip;
    refreshGripUi();
    refreshStageTwoText(false);
    bindPhoneLink();
    bindEvents();
    updateBestLine();

    els.levelChip.textContent = String(level.index).padStart(2, "0");
    try {
      const storedIp = localStorage.getItem(IP_KEY);
      if (storedIp) els.ipInput.value = storedIp;
      else if (game.serverDemo) els.ipInput.value = "demo";
    } catch (_) {
      if (game.serverDemo) els.ipInput.value = "demo";
    }

    resetBoardAndTimer();
    scene.setBall(sim.getBallState());
    scene.setTilt(0, 0);
    scene.resize();
    scene.update(0, 0);
    scene.render();
    exposeDebugApi();

    game.ready = true;
    game.phase = "menu";
    game.mode = null;
    game.menuOpen = true;
    game.pausedByMenu = false;
    resetMenuPanel(false);
    syncUI();
    focusElement(els.keyboardModeButton);

    els.loadingLayer.classList.add("is-hidden");
    document.body.classList.add("is-ready");
    window.setTimeout(() => {
      els.loadingLayer.hidden = true;
      syncUI();
    }, 480);

    lastFrame = performance.now();
    window.requestAnimationFrame(frame);
  } catch (error) {
    console.error(error);
    els.loadingText.textContent = `初始化失败：${error instanceof Error ? error.message : String(error)}`;
    els.loadingText.classList.add("is-error");
    els.loadingLayer.classList.add("is-error");
    const loadingBar = els.loadingLayer.querySelector(".loading-bar");
    if (loadingBar) loadingBar.hidden = true;
  }
}

boot();
