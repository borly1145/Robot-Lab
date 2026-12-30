import { PhoneLink } from "./robot-phone.js";
import { HandLink } from "./robot-hand.js";
import { ImuLink } from "./robot-imu.js";

const $ = (id) => document.getElementById(id);

const els = {
  modelRail: $("modelRail"),
  railCount: $("railCount"),
  connChip: $("connChip"),
  connLabel: $("connLabel"),
  themeToggle: $("themeToggle"),
  themeLabel: $("themeLabel"),
  viewport: $("viewport"),
  feed: $("feed"),
  stage: $("armStage"),
  stageCategory: $("stageCategory"),
  stageIndex: $("stageIndex"),
  stageName: $("stageName"),
  stageTagline: $("stageTagline"),
  stageLead: $("stageLead"),
  stageChips: $("stageChips"),
  attachmentRow: $("attachmentRow"),
  attachmentSelect: $("attachmentSelect"),
  loadingLayer: $("loadingLayer"),
  loadingTitle: $("loadingTitle"),
  loadingSub: $("loadingSub"),
  viewportError: $("viewportError"),
  viewportErrorText: $("viewportErrorText"),
  retryButton: $("retryButton"),
  cameraResetButton: $("cameraResetButton"),
  zoomInButton: $("zoomInButton"),
  zoomOutButton: $("zoomOutButton"),
  fullscreenButton: $("fullscreenButton"),
  selectionChip: $("selectionChip"),
  selectionLabel: $("selectionLabel"),
  selectionPrefix: $("selectionPrefix"),
  axesLegend: $("axesLegend"),
  pauseButton: $("pauseButton"),
  pauseIcon: $("pauseIcon"),
  pauseLabel: $("pauseLabel"),
  resetButton: $("resetButton"),
  massValue: $("massValue"),
  contactValue: $("contactValue"),
  timeValue: $("timeValue"),
  fpsValue: $("fpsValue"),
  controlCount: $("controlCount"),
  clearSelectionButton: $("clearSelectionButton"),
  panelEyebrow: $("panelEyebrow"),
  panelTitle: $("panelTitle"),
  robotHeadingRight: $("robotHeadingRight"),
  mazeHeadingRight: $("mazeHeadingRight"),
  mazeHeadingMode: $("mazeHeadingMode"),
  robotTelemetry: $("robotTelemetry"),
  sensorPanel: $("sensorPanel"),
  sensorBody: $("sensorBody"),
  sensorArChip: $("sensorArChip"),
  sensorImuChip: $("sensorImuChip"),
  sensorToggle: $("sensorToggle"),
  sensorArPos: $("sensorArPos"),
  sensorArVel: $("sensorArVel"),
  sensorArRpy: $("sensorArRpy"),
  sensorArSpeed: $("sensorArSpeed"),
  sensorArFrame: $("sensorArFrame"),
  sensorImuAccel: $("sensorImuAccel"),
  sensorImuGyro: $("sensorImuGyro"),
  sensorImuGravity: $("sensorImuGravity"),
  sensorImuMag: $("sensorImuMag"),
  sensorImuUserAccel: $("sensorImuUserAccel"),
  sensorHint: $("sensorHint"),
  sensorConnectButton: $("sensorConnectButton"),
  sensorChart: $("sensorChart"),
  sensorChartMode: $("sensorChartMode"),
  sensorChartEmpty: $("sensorChartEmpty"),
  mazeCanvas: $("mazeCanvas"),
  mazeHud: $("mazeHud"),
  mazeHudTagline: $("mazeHudTagline"),
  mazeHudTimer: $("mazeHudTimer"),
  mazeHudBest: $("mazeHudBest"),
  mazeHudControl: $("mazeHudControl"),
  mazeHudHint: $("mazeHudHint"),
  mazeWinLayer: $("mazeWinLayer"),
  mazeWinTime: $("mazeWinTime"),
  mazeWinBest: $("mazeWinBest"),
  mazeWinRecord: $("mazeWinRecord"),
  mazeWinReplayButton: $("mazeWinReplayButton"),
  mazePanel: $("mazePanel"),
  mazeModeLabel: $("mazeModeLabel"),
  mazeModeDetail: $("mazeModeDetail"),
  mazeGrip: $("mazeGrip"),
  mazeInvertX: $("mazeInvertX"),
  mazeInvertY: $("mazeInvertY"),
  mazeRestartButton: $("mazeRestartButton"),
  mazeRecenterButton: $("mazeRecenterButton"),
  mazeOpenTeleopButton: $("mazeOpenTeleopButton"),
  mazeBackButton: $("mazeBackButton"),
  mazeBestPanel: $("mazeBestPanel"),
  controlList: $("controlList"),
  footerCoordButton: $("footerCoordButton"),
  eeX: $("eeX"),
  eeY: $("eeY"),
  eeZ: $("eeZ"),
  eeRpy: $("eeRpy"),
  modelSource: $("modelSource"),
  modelLicense: $("modelLicense"),
  openPoseButton: $("openPoseButton"),
  openTeleopButton: $("openTeleopButton"),
  openCoordButton: $("openCoordButton"),
  drawerLayer: $("drawerLayer"),
  drawerBackdrop: $("drawerBackdrop"),
  drawerClose: $("drawerClose"),
  drawer: document.querySelector(".drawer"),
  drawerTabs: Array.from(document.querySelectorAll(".drawer-tab")),
  panelPoses: $("panel-poses"),
  panelTeleop: $("panel-teleop"),
  panelCoords: $("panel-coords"),
  poseForm: $("poseForm"),
  poseName: $("poseName"),
  savePoseButton: $("savePoseButton"),
  poseList: $("poseList"),
  teleopForm: $("teleopForm"),
  teleopIp: $("teleopIp"),
  teleopConnectButton: $("teleopConnectButton"),
  teleopAutoToggle: $("teleopAutoToggle"),
  teleopModeWarning: $("teleopModeWarning"),
  autoBadges: Array.from(document.querySelectorAll(".auto-badge")),
  phoneStatus: $("phoneStatus"),
  phoneStatusText: $("phoneStatusText"),
  phonePoseSource: $("phonePoseSource"),
  phoneDelta: $("phoneDelta"),
  phoneTargetPose: $("phoneTargetPose"),
  phoneFrame: $("phoneFrame"),
  phoneFrameHint: $("phoneFrameHint"),
  phoneScale: $("phoneScale"),
  phoneScaleValue: $("phoneScaleValue"),
  phoneFollowOrientation: $("phoneFollowOrientation"),
  phoneNote: $("phoneNote"),
  phoneDemoHint: $("phoneDemoHint"),
  handStatus: $("handStatus"),
  handStatusText: $("handStatusText"),
  handModelKind: $("handModelKind"),
  handCanvas: $("handCanvas"),
  handFrameInfo: $("handFrameInfo"),
  handDetect: $("handDetect"),
  handActiveSide: $("handActiveSide"),
  handOpenness: $("handOpenness"),
  handOutput: $("handOutput"),
  handSideSelect: $("handSideSelect"),
  handNote: $("handNote"),
  handDemoHint: $("handDemoHint"),
  handDemoRow: $("handDemoRow"),
  handDemoGrip: $("handDemoGrip"),
  handDemoGripValue: $("handDemoGripValue"),
  coordX: $("coordX"),
  coordY: $("coordY"),
  coordZ: $("coordZ"),
  coordR: $("coordR"),
  coordP: $("coordP"),
  coordYaw: $("coordY2"),
  coordMass: $("coordMass"),
  coordContacts: $("coordContacts"),
  coordTime: $("coordTime"),
  coordForce: $("coordForce"),
  coordForceUnit: $("coordForceUnit"),
  coordSelected: $("coordSelected"),
  coordTableBody: $("coordTableBody"),
  coordFrame: $("coordFrame"),
  toastRegion: $("toastRegion"),
};

const GROUP_TONES = {
  arm: "#38bdf8",
  gripper: "#fbbf24",
  index: "#60a5fa",
  middle: "#34d399",
  ring: "#a78bfa",
  thumb: "#fb923c",
};
const ICONS = {
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5L8 5.5Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>',
};
const POSE_STORAGE_KEY = "armconsole.poses.v1";
const MODEL_STORAGE_KEY = "armconsole.model";
const PHONE_IP_KEY = "asmagic.ip";
const THEME_KEY = "armconsole.theme";
const HAND_CONFIDENCE_MIN = 0.4;
const HAND_FRAME_STALE_MS = 900;
const HAND_NO_HAND_STOP_MS = 800;
const HAND_PENDING_START_MS = 1800;
const HAND_SIDE_LABEL = { left: "左手", right: "右手" };
const HAND_BONES = [
  ["wrist", "thumb_cmc"], ["thumb_cmc", "thumb_mp"], ["thumb_mp", "thumb_ip"], ["thumb_ip", "thumb_tip"],
  ["wrist", "index_mcp"], ["index_mcp", "index_pip"], ["index_pip", "index_dip"], ["index_dip", "index_tip"],
  ["wrist", "middle_mcp"], ["middle_mcp", "middle_pip"], ["middle_pip", "middle_dip"], ["middle_dip", "middle_tip"],
  ["wrist", "ring_mcp"], ["ring_mcp", "ring_pip"], ["ring_pip", "ring_dip"], ["ring_dip", "ring_tip"],
  ["wrist", "little_mcp"], ["little_mcp", "little_pip"], ["little_pip", "little_dip"], ["little_dip", "little_tip"],
  ["index_mcp", "middle_mcp"], ["middle_mcp", "ring_mcp"], ["ring_mcp", "little_mcp"],
];

const state = {
  catalog: null,
  itemsById: new Map(),
  modelToItem: new Map(),
  groups: [],
  source: null,
  selectedModelId: null,
  selectedItemId: null,
  loading: true,
  loadingModelId: null,
  pendingModel: null,
  currentMetaId: null,
  meta: null,
  metaReady: false,
  awaitingFrame: false,
  activeModelId: null,
  ws: null,
  connected: false,
  reconnectTimer: 0,
  reconnectAttempts: 0,
  unloading: false,
  lastSentDims: "",
  resizeTimer: 0,
  controls: [],
  controlEls: [],
  selectedIndex: -1,
  activeControls: new Set(),
  pendingControls: new Map(),
  controlFlushScheduled: false,
  lastFrame: null,
  paused: false,
  pauseCommand: null,
  axesVisible: true,
  fps: 0,
  fpsWindowStart: 0,
  fpsWindowFrames: 0,
  camera: { azimuth: 135, elevation: -20, distance: 1, minDistance: 0.1, maxDistance: 5, fitDistance: 1 },
  cameraDrag: null,
  cameraInteracting: false,
  cameraInteractionTimer: 0,
  cameraSendScheduled: false,
  cameraLastSend: 0,
  teleopAuto: true,
  sensorOpen: true,
  sensorChartMode: "accel",
  sensorHistory: {
    lastSampleAt: 0,
    series: {
      accel: [],
      gyro: [],
      gravity: [],
      mag: [],
      user_accel: [],
      ar_vel: [],
    },
  },
  autoEnterMaze: false,
  theme: "light",
  scene: "robot",
  maze: {
    runtime: null,
    active: false,
    ready: false,
    loading: false,
    token: 0,
    lastState: null,
    winVisible: false,
    initPromise: null,
  },
  poses: [],
  drawerOpen: false,
  drawerTab: "poses",
  drawerReturnFocus: null,
  phone: {
    link: null,
    linkState: "idle",
    demo: false,
    connected: false,
    hasPose: false,
    lastPoseAt: 0,
    pose: null,
    poseSource: "",
    velocity: null,
    frameId: 0,
    rotationTurns: 0,
    sessionId: "",
    referencePose: null,
    enabled: false,
    frame: "camera",
    scale: 1.0,
    followOrientation: true,
    error: "",
    lastTeleopSend: 0,
    demoKeys: new Set(),
  },
  hand: {
    link: null,
    linkState: "idle",
    demo: false,
    connected: false,
    hasHand: false,
    frame: null,
    lastFrameAt: 0,
    lastUsableAt: 0,
    enabled: false,
    side: "auto",
    demoGrip: 0,
    error: "",
    lastTeleopSend: 0,
    pendingStartAt: 0,
    autoRetryAt: 0,
  },
  imu: {
    link: null,
    linkState: "idle",
    demo: false,
    connected: false,
    frame: null,
    hasData: false,
    error: "",
    lastFrameAt: 0,
    lastDemoSent: null,
  },
};

const frameDecoder = {
  image: new Image(),
  busy: false,
  pending: null,
  pendingCallback: null,
};

const clamp = (value, lo, hi) => Math.min(hi, Math.max(lo, value));

function normalizeTheme(value) {
  return value === "light" ? "light" : "dark";
}

function updateThemeButton() {
  const light = state.theme === "light";
  if (els.themeLabel) els.themeLabel.textContent = light ? "夜间" : "白天";
  if (els.themeToggle) {
    const title = light ? "切换到夜间模式" : "切换到白天模式";
    els.themeToggle.title = title;
    els.themeToggle.setAttribute("aria-label", title);
    els.themeToggle.setAttribute("aria-pressed", String(light));
  }
}

function applyTheme(value, { persist = true, notify = true } = {}) {
  const next = normalizeTheme(value);
  state.theme = next;
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", next === "light" ? "#f2f6fb" : "#050a14");
  updateThemeButton();
  if (persist) {
    try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* ignore */ }
  }
  updateSensorPanel();
  drawHandCanvas();
  if (notify && state.connected) wsSend({ type: "theme", value: next });
}

function fmtControl(control, value) {
  if (!Number.isFinite(value)) return "—";
  if (control.kind === "percent") return `${Math.round(value)}%`;
  return `${Number(value).toFixed(control.decimals ?? 1)}°`;
}

function fmtNumber(value, decimals = 3) {
  return Number.isFinite(value) ? Number(value).toFixed(decimals) : "—";
}

function fmtVec3(values, decimals = 2) {
  if (!Array.isArray(values) || values.length < 3) return "—";
  const numbers = values.slice(0, 3).map(Number);
  if (!numbers.every(Number.isFinite)) return "—";
  return `x ${numbers[0].toFixed(decimals)}  y ${numbers[1].toFixed(decimals)}  z ${numbers[2].toFixed(decimals)}`;
}

function quatToRpyDegrees(quaternion) {
  if (!Array.isArray(quaternion) || quaternion.length < 4) return null;
  const [x, y, z, w] = quaternion.slice(0, 4).map(Number);
  if (![x, y, z, w].every(Number.isFinite)) return null;
  const sinr = 2 * (w * x + y * z);
  const cosr = 1 - 2 * (x * x + y * y);
  const sinp = clamp(2 * (w * y - z * x), -1, 1);
  const siny = 2 * (w * z + x * y);
  const cosy = 1 - 2 * (y * y + z * z);
  return [
    Math.atan2(sinr, cosr) * 180 / Math.PI,
    Math.asin(sinp) * 180 / Math.PI,
    Math.atan2(siny, cosy) * 180 / Math.PI,
  ];
}

function setConn(stateName, label) {
  els.connChip.dataset.state = stateName;
  els.connLabel.textContent = label;
}

function toast(message, kind = "", duration = 3000) {
  const node = document.createElement("div");
  node.className = `toast ${kind}`.trim();
  node.textContent = message;
  els.toastRegion.append(node);
  window.setTimeout(() => {
    node.classList.add("is-leaving");
    window.setTimeout(() => node.remove(), 280);
  }, duration);
}

function wsSend(payload) {
  if (!state.ws || state.ws.readyState !== WebSocket.OPEN) return false;
  try {
    state.ws.send(JSON.stringify(payload));
    return true;
  } catch (_) {
    return false;
  }
}

/* ------------------------------------------------------------------------- */
/* Catalog + model rail                                                      */
/* ------------------------------------------------------------------------- */
async function loadCatalog() {
  const response = await fetch("/api/robots", { cache: "no-store" });
  if (!response.ok) throw new Error(`模型库请求失败（${response.status}）`);
  const catalog = await response.json();
  state.catalog = catalog;
  state.source = catalog.source || null;
  state.itemsById = new Map();
  state.modelToItem = new Map();
  state.groups = catalog.groups || [];
  for (const item of catalog.items) {
    state.itemsById.set(item.id, item);
    state.modelToItem.set(item.modelId, item);
    for (const attachment of item.attachments || []) {
      state.modelToItem.set(attachment.modelId, item);
    }
  }
  renderModelRail();
  return catalog;
}

function renderModelRail() {
  els.modelRail.replaceChildren();
  els.railCount.textContent = `${state.catalog.items.length} 个模型 · 1 个场景`;

  const sceneSection = document.createElement("section");
  sceneSection.className = "rail-group";
  sceneSection.style.setProperty("--group-tone", "#34d399");
  const sceneTitle = document.createElement("div");
  sceneTitle.className = "rail-group-title";
  sceneTitle.textContent = "场景";
  const sceneCards = document.createElement("div");
  sceneCards.className = "rail-cards";
  const sceneCard = document.createElement("button");
  sceneCard.className = "model-card is-scene";
  sceneCard.type = "button";
  sceneCard.dataset.itemId = "maze";
  sceneCard.dataset.scene = "maze";
  sceneCard.title = "3D 倾斜迷宫 · 加载迷宫场景";
  sceneCard.setAttribute("aria-pressed", "false");
  const sceneThumb = document.createElement("span");
  sceneThumb.className = "rail-thumb";
  const sceneImage = document.createElement("img");
  sceneImage.src = "/static/robot/thumbs/maze.jpg";
  sceneImage.alt = "";
  sceneImage.loading = "lazy";
  sceneImage.width = 46;
  sceneImage.height = 37;
  sceneThumb.append(sceneImage);
  const sceneCopy = document.createElement("span");
  sceneCopy.className = "rail-copy";
  const sceneName = document.createElement("span");
  sceneName.className = "rail-name";
  sceneName.textContent = "3D 迷宫";
  const sceneTagline = document.createElement("span");
  sceneTagline.className = "rail-tagline";
  sceneTagline.textContent = "加载场景";
  sceneCopy.append(sceneName, sceneTagline);
  sceneCard.append(sceneThumb, sceneCopy);
  sceneCard.addEventListener("click", () => enterMaze());
  sceneCards.append(sceneCard);
  sceneSection.append(sceneTitle, sceneCards);
  els.modelRail.append(sceneSection);

  const groupTones = { integrated: "#38bdf8", arm: "#60a5fa", combo: "#a78bfa", effector: "#fbbf24" };
  for (const group of state.groups) {
    const items = state.catalog.items.filter((item) => item.category === group.id);
    if (!items.length) continue;
    const section = document.createElement("section");
    section.className = "rail-group";
    section.style.setProperty("--group-tone", groupTones[group.id] || "#38bdf8");
    const title = document.createElement("div");
    title.className = "rail-group-title";
    title.textContent = group.label;
    const cards = document.createElement("div");
    cards.className = "rail-cards";
    for (const item of items) {
      const card = document.createElement("button");
      card.className = "model-card";
      card.type = "button";
      card.dataset.itemId = item.id;
      card.dataset.modelId = item.modelId;
      card.title = `${item.name} · ${item.tagline}`;
      card.setAttribute("aria-pressed", "false");
      const thumb = document.createElement("span");
      thumb.className = "rail-thumb";
      const img = document.createElement("img");
      img.src = item.thumb;
      img.alt = "";
      img.loading = "lazy";
      img.width = 46;
      img.height = 37;
      thumb.append(img);
      const copy = document.createElement("span");
      copy.className = "rail-copy";
      const name = document.createElement("span");
      name.className = "rail-name";
      name.textContent = item.shortName;
      const tagline = document.createElement("span");
      tagline.className = "rail-tagline";
      tagline.textContent = item.railTag || item.tagline;
      copy.append(name, tagline);
      card.append(thumb, copy);
      card.addEventListener("click", () => requestModel(item.modelId));
      cards.append(card);
    }
    section.append(title, cards);
    els.modelRail.append(section);
  }
  updateRailSelection(false);
}

function updateRailSelection(scroll = true) {
  for (const card of els.modelRail.querySelectorAll(".model-card")) {
    const selected = card.dataset.itemId === state.selectedItemId;
    card.setAttribute("aria-pressed", selected ? "true" : "false");
    if (selected && scroll) {
      card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    }
  }
}

function readStoredModel() {
  try {
    return localStorage.getItem(MODEL_STORAGE_KEY);
  } catch (_) {
    return null;
  }
}

function storeModel(modelId) {
  try {
    localStorage.setItem(MODEL_STORAGE_KEY, modelId);
  } catch (_) {
    /* storage can be unavailable */
  }
}

function updateModelUrl(modelId) {
  const url = new URL(window.location.href);
  url.searchParams.set("model", modelId);
  window.history.replaceState(null, "", url);
}

function updateSceneUrl(isMaze) {
  const url = new URL(window.location.href);
  if (isMaze) url.searchParams.set("scene", "maze");
  else url.searchParams.delete("scene");
  window.history.replaceState(null, "", url);
}

function initialModelId() {
  const params = new URLSearchParams(window.location.search);
  const candidates = [params.get("model"), readStoredModel(), "so101"];
  for (const candidate of candidates) {
    if (candidate && state.modelToItem.has(candidate)) return candidate;
  }
  return state.catalog.items[0]?.modelId || null;
}

/* ------------------------------------------------------------------------- */
/* Model loading over WebSocket                                              */
/* ------------------------------------------------------------------------- */
function requestModel(modelId) {
  const item = state.modelToItem.get(modelId);
  if (!item) return;
  if (state.scene === "maze") exitMaze();
  state.selectedModelId = modelId;
  state.selectedItemId = item.id;
  storeModel(modelId);
  updateModelUrl(modelId);
  updateRailSelection();
  if (state.loading) {
    state.pendingModel = modelId;
    return;
  }
  if (!state.connected) {
    state.pendingModel = modelId;
    beginLoading(modelId);
    connectSocket();
    return;
  }
  sendLoad(modelId);
}

function beginLoading(modelId, options = {}) {
  state.pauseCommand = null;
  const item = state.modelToItem.get(modelId);
  state.loading = true;
  state.loadingModelId = modelId;
  state.pendingModel = null;
  state.metaReady = false;
  state.awaitingFrame = false;
  state.currentMetaId = null;
  state.activeModelId = null;
  state.meta = null;
  state.controls = [];
  state.controlEls = [];
  state.lastFrame = null;
  state.selectedIndex = -1;
  state.fpsWindowStart = 0;
  state.fpsWindowFrames = 0;
  state.fps = 0;
  els.fpsValue.textContent = "—";
  clearSelectionUi();
  els.timeValue.textContent = "0.00";
  els.contactValue.textContent = "0";
  els.eeX.textContent = "—";
  els.eeY.textContent = "—";
  els.eeZ.textContent = "—";
  els.eeRpy.textContent = "—";
  els.coordX.textContent = "—";
  els.coordY.textContent = "—";
  els.coordZ.textContent = "—";
  els.coordR.textContent = "—";
  els.coordP.textContent = "—";
  els.coordYaw.textContent = "—";
  if (state.phone.enabled) stopPhoneTeleop(true);
  if (state.hand.enabled) stopHandTeleop(true);
  els.viewport.dataset.state = "loading";
  els.viewportError.hidden = true;
  els.loadingTitle.textContent = options.title || `正在装载 ${item ? item.shortName : "模型"}`;
  els.loadingSub.textContent = options.subtitle || "编译 MJCF · 初始化 MuJoCo · 准备渲染";
  els.controlCount.textContent = "—";
  els.controlList.replaceChildren(createPlaceholder("等待模型就绪…"));
  els.coordTableBody.replaceChildren();
  els.coordSelected.textContent = "未选择";
  els.clearSelectionButton.hidden = true;
  updateInteractivity();
  updatePhoneUi();
}

function createPlaceholder(text) {
  const node = document.createElement("div");
  node.className = "controls-placeholder";
  node.textContent = text;
  return node;
}

function finishLoading() {
  state.loading = false;
  state.awaitingFrame = false;
  state.loadingModelId = null;
  state.fpsWindowStart = performance.now();
  state.fpsWindowFrames = 0;
  els.viewport.dataset.state = "ready";
  els.viewportError.hidden = true;
  updateInteractivity();
  maybeSendResize();
  if (state.pendingModel) {
    const next = state.pendingModel;
    if (next !== state.activeModelId) {
      state.pendingModel = null;
      sendLoad(next);
      return;
    }
    state.pendingModel = null;
  }
  if (state.autoEnterMaze && state.scene === "robot") {
    state.autoEnterMaze = false;
    enterMaze();
  }
}

function sendLoad(modelId) {
  if (!state.connected) {
    state.pendingModel = modelId;
    beginLoading(modelId);
    connectSocket();
    return;
  }
  const dims = resizeDimensions();
  state.lastSentDims = `${dims.width}x${dims.height}`;
  state.pendingModel = null;
  beginLoading(modelId);
  wsSend({
    type: "load",
    model: modelId,
    width: dims.width,
    height: dims.height,
    theme: state.theme,
  });
}

function connectSocket() {
  if (state.unloading) return;
  if (state.ws && (state.ws.readyState === WebSocket.OPEN || state.ws.readyState === WebSocket.CONNECTING)) {
    return;
  }
  if (state.reconnectTimer) {
    window.clearTimeout(state.reconnectTimer);
    state.reconnectTimer = 0;
  }
  setConn("connecting", "连接中");
  let ws;
  try {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    ws = new WebSocket(`${protocol}//${window.location.host}/robot/ws`);
  } catch (_) {
    setConn("offline", "离线");
    scheduleReconnect();
    return;
  }
  state.ws = ws;
  ws.addEventListener("open", () => {
    if (state.ws !== ws) return;
    state.connected = true;
    state.reconnectAttempts = 0;
    setConn("online", "已连接");
    wsSend({ type: "theme", value: state.theme });
    if (state.pendingModel) {
      const modelId = state.pendingModel;
      state.pendingModel = null;
      sendLoad(modelId);
    } else if (!state.meta && state.selectedModelId) {
      sendLoad(state.selectedModelId);
    }
  });
  ws.addEventListener("message", (event) => {
    if (state.ws !== ws) return;
    let payload;
    try {
      payload = JSON.parse(event.data);
    } catch (_) {
      return;
    }
    if (!payload || typeof payload !== "object") return;
    if (payload.type === "model") handleMeta(payload.meta);
    else if (payload.type === "frame") handleFrame(payload);
    else if (payload.type === "error") handleSocketError(payload);
  });
  ws.addEventListener("close", () => {
    if (state.ws !== ws) return;
    state.ws = null;
    state.connected = false;
    state.currentMetaId = null;
    state.metaReady = false;
    state.awaitingFrame = false;
    if (state.phone.enabled) stopPhoneTeleop(true);
    if (state.hand.enabled) stopHandTeleop(true);
    scheduleReconnect();
  });
}

function scheduleReconnect() {
  if (state.unloading) return;
  state.connected = false;
  state.reconnectAttempts += 1;
  setConn("connecting", "重连中");
  const target = state.selectedModelId;
  if (target) {
    state.pendingModel = target;
    state.loading = true;
    state.loadingModelId = target;
    state.currentMetaId = null;
    state.metaReady = false;
    state.awaitingFrame = false;
    state.meta = null;
    state.pauseCommand = null;
    state.controls = [];
    state.controlEls = [];
    state.lastFrame = null;
    state.selectedIndex = -1;
    clearSelectionUi();
    els.viewport.dataset.state = "loading";
    els.loadingTitle.textContent = "连接中断，正在重连";
    els.loadingSub.textContent = "MuJoCo 仿真会话正在恢复";
    els.controlList.replaceChildren(createPlaceholder("重新连接中…"));
    updateInteractivity();
  }
  if (state.reconnectTimer) return;
  const delay = Math.min(2600, 600 + state.reconnectAttempts * 240);
  state.reconnectTimer = window.setTimeout(() => {
    state.reconnectTimer = 0;
    connectSocket();
  }, delay);
}

function handleSocketError(payload) {
  const message = payload.message || "机械臂加载失败";
  state.loading = false;
  state.awaitingFrame = false;
  state.currentMetaId = null;
  state.metaReady = false;
  state.pendingModel = null;
  state.loadingModelId = null;
  if (state.phone.enabled) stopPhoneTeleop(true);
  if (state.hand.enabled) stopHandTeleop(true);
  els.viewportErrorText.textContent = message;
  els.viewportError.hidden = false;
  els.viewport.dataset.state = "error";
  updateInteractivity();
  updatePhoneUi();
  toast(message, "error", 4800);
}

/* ------------------------------------------------------------------------- */
/* Meta                                                                      */
/* ------------------------------------------------------------------------- */
function handleMeta(meta) {
  if (!meta || !meta.id) return;
  state.meta = meta;
  state.currentMetaId = meta.id;
  state.metaReady = true;
  state.awaitingFrame = true;
  state.activeModelId = meta.id;
  const parentItem = state.modelToItem.get(meta.id);
  state.selectedItemId = meta.itemId || parentItem?.id || null;
  if (!state.pendingModel) {
    state.selectedModelId = meta.id;
    storeModel(meta.id);
    updateModelUrl(meta.id);
    updateRailSelection();
  }
  state.controls = meta.controls || [];
  state.camera = {
    azimuth: meta.camera.azimuth,
    elevation: meta.camera.elevation,
    distance: meta.camera.distance,
    minDistance: meta.camera.minDistance,
    maxDistance: meta.camera.maxDistance,
    fitDistance: meta.camera.fitDistance,
  };
  state.selectedIndex = -1;
  state.lastFrame = null;
  state.paused = false;
  state.pauseCommand = null;
  state.axesVisible = meta.axes !== false;
  clearSelectionUi();
  if (state.phone.enabled) stopPhoneTeleop(true);
  if (state.hand.enabled) stopHandTeleop(true);
  renderStage();
  buildControls();
  buildCoordinateTable();
  renderPoseList();
  updatePauseButton(false);
  updateAxesUi();
  els.massValue.textContent = fmtNumber(meta.core.mass, 1);
  els.modelLicense.textContent = meta.license || "—";
  els.modelSource.textContent = `Menagerie · ${meta.package}`;
  els.coordMass.textContent = fmtNumber(meta.core.mass, 1);
  els.coordForce.textContent = "—";
  els.coordForceUnit.textContent = "";
  els.coordFrame.textContent = "世界坐标系";
  els.controlCount.textContent = `${meta.controls.length} 路`;
  els.loadingTitle.textContent = "渲染第一帧";
  els.loadingSub.textContent = "MuJoCo 物理仿真 · 离屏渲染";
  els.viewport.dataset.state = "loading";
  els.viewportError.hidden = true;
  updateInteractivity();
  updatePhoneUi();
  updateHandUi();
  if (state.scene === "maze" && state.connected) wsSend({ type: "suspend" });
  document.title = `${meta.name} · Arm Console`;
}

function renderStage() {
  const meta = state.meta;
  if (!meta) return;
  els.stageName.textContent = meta.name;
  els.stageCategory.textContent = (meta.categoryLabel || "MUJOCO").toUpperCase();
  els.stageTagline.textContent = meta.tagline;
  els.stageLead.textContent = meta.description;
  const index = state.catalog.items.findIndex((item) => item.id === (meta.itemId || meta.id));
  els.stageIndex.textContent = index >= 0
    ? `${String(index + 1).padStart(2, "0")} / ${String(state.catalog.items.length).padStart(2, "0")}`
    : "—";
  els.stageChips.replaceChildren();
  for (const spec of meta.specs || []) {
    const chip = document.createElement("span");
    chip.className = "stage-chip accent";
    chip.textContent = spec;
    els.stageChips.append(chip);
  }
  const license = document.createElement("span");
  license.className = "stage-chip license";
  license.textContent = meta.license || "MJCF";
  els.stageChips.append(license);
  const coreChip = document.createElement("span");
  coreChip.className = "stage-chip";
  coreChip.textContent = `${meta.core.nu} 执行器 · ${fmtNumber(meta.core.mass, 1)} kg`;
  els.stageChips.append(coreChip);
  if (state.source?.mujocoVersion) {
    const engineChip = document.createElement("span");
    engineChip.className = "stage-chip";
    engineChip.textContent = `MuJoCo ${state.source.mujocoVersion}`;
    els.stageChips.append(engineChip);
  }
  renderAttachmentMenu();
}

function renderAttachmentMenu() {
  const meta = state.meta;
  const item = meta
    ? (state.itemsById.get(meta.itemId || meta.id) || state.modelToItem.get(meta.id))
    : null;
  const attachments = item?.attachments || [];
  if (!meta || attachments.length <= 1) {
    els.attachmentRow.hidden = true;
    els.attachmentSelect.replaceChildren();
    return;
  }
  els.attachmentSelect.replaceChildren();
  for (const attachment of attachments) {
    const option = document.createElement("option");
    option.value = attachment.modelId;
    option.textContent = attachment.label;
    els.attachmentSelect.append(option);
  }
  els.attachmentSelect.value = meta.id;
  els.attachmentRow.hidden = false;
}

/* ------------------------------------------------------------------------- */
/* Controls                                                                  */
/* ------------------------------------------------------------------------- */
function buildControls() {
  const meta = state.meta;
  state.controlEls = new Array(meta.controls.length).fill(null);
  els.controlList.replaceChildren();
  if (!meta.controls.length) {
    els.controlList.append(createPlaceholder("该模型没有可控关节"));
    return;
  }
  for (const group of meta.groups) {
    const controls = meta.controls.filter((control) => control.group === group.id);
    if (!controls.length) continue;
    const tone = GROUP_TONES[group.id] || "#38bdf8";
    const section = document.createElement("section");
    section.className = "control-group";
    section.dataset.group = group.id;
    section.style.setProperty("--tone", tone);
    const heading = document.createElement("div");
    heading.className = "control-group-head";
    const dot = document.createElement("span");
    dot.className = "group-dot";
    const title = document.createElement("span");
    title.textContent = group.label;
    const count = document.createElement("span");
    count.className = "control-group-count";
    count.textContent = String(controls.length);
    heading.append(dot, title, count);
    section.append(heading);
    for (const control of controls) {
      const row = document.createElement("div");
      row.className = "control-row";
      row.dataset.index = String(control.index);
      row.style.setProperty("--tone", tone);
      row.setAttribute("role", "group");
      row.setAttribute("aria-label", control.label);
      const top = document.createElement("div");
      top.className = "control-top";
      const label = document.createElement("label");
      label.className = "control-label";
      label.textContent = control.label;
      label.htmlFor = `control-${control.index}`;
      const readout = document.createElement("span");
      readout.className = "control-readout";
      const target = document.createElement("b");
      target.className = "control-target";
      target.textContent = fmtControl(control, control.value);
      const actual = document.createElement("span");
      actual.className = "control-actual";
      actual.textContent = `实 ${fmtControl(control, control.actual)}`;
      readout.append(target, actual);
      top.append(label, readout);
      const input = document.createElement("input");
      input.type = "range";
      input.className = "control-slider";
      input.id = `control-${control.index}`;
      input.min = String(control.min);
      input.max = String(control.max);
      input.step = String(control.step);
      input.value = String(control.value);
      input.dataset.index = String(control.index);
      input.setAttribute("aria-label", control.label);
      input.style.setProperty("--fill", `${fillPercent(control, control.value)}%`);
      input.style.setProperty("--tone", tone);
      input.addEventListener("pointerdown", () => {
        if (state.loading) return;
        selectControl(control.index, "manual", false);
        state.activeControls.add(control.index);
      });
      input.addEventListener("keydown", (event) => {
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(event.key)) {
          state.activeControls.add(control.index);
        }
      });
      input.addEventListener("keyup", () => state.activeControls.delete(control.index));
      input.addEventListener("focus", () => {
        if (state.loading) return;
        selectControl(control.index, "manual", false);
      });
      input.addEventListener("input", () => {
        if (state.loading || !state.meta) return;
        const value = clamp(Number(input.value), control.min, control.max);
        updateControlVisual(control.index, value, value, true);
        queueControl(control.index, value);
      });
      input.addEventListener("blur", () => state.activeControls.delete(control.index));
      row.addEventListener("click", (event) => {
        if (state.loading) return;
        if (event.target === input) return;
        selectControl(control.index, "manual", false);
      });
      row.append(top, input);
      section.append(row);
      state.controlEls[control.index] = { row, input, target, actual, control };
    }
    els.controlList.append(section);
  }
  els.controlList.scrollTop = 0;
  updateInteractivity();
}

function fillPercent(control, value) {
  return clamp(((value - control.min) / Math.max(control.max - control.min, 1e-9)) * 100, 0, 100);
}

function updateControlVisual(index, targetValue, actualValue, local = false) {
  const entry = state.controlEls[index];
  const control = state.controls[index];
  if (!entry || !control) return;
  const value = clamp(Number(targetValue), control.min, control.max);
  if (!state.activeControls.has(index) && !local) {
    entry.input.value = String(value);
  }
  entry.input.style.setProperty("--fill", `${fillPercent(control, value)}%`);
  const targetText = fmtControl(control, value);
  if (entry.target.textContent !== targetText) entry.target.textContent = targetText;
  const actualText = `实 ${fmtControl(control, actualValue)}`;
  if (entry.actual.textContent !== actualText) entry.actual.textContent = actualText;
  entry.actual.dataset.value = String(actualValue);
}

function queueControl(index, value) {
  state.pendingControls.set(index, value);
  if (state.controlFlushScheduled) return;
  state.controlFlushScheduled = true;
  window.requestAnimationFrame(flushControls);
}

function flushControls() {
  state.controlFlushScheduled = false;
  if (!state.controls.length) {
    state.pendingControls.clear();
    return;
  }
  const entries = Array.from(state.pendingControls.entries());
  state.pendingControls.clear();
  if (state.loading || state.currentMetaId === null) return;
  for (const [index, value] of entries) {
    wsSend({ type: "control", index, value });
  }
}

function selectControl(index, source = "manual", scroll = false) {
  if (!state.meta || state.loading) return;
  const numeric = Number(index);
  if (!Number.isInteger(numeric) || numeric < 0 || numeric >= state.controls.length) return;
  if (state.selectedIndex === numeric) {
    updateSelectionUi();
    return;
  }
  state.selectedIndex = numeric;
  wsSend({ type: "select", index: numeric });
  updateSelectionUi();
  if (scroll) {
    const entry = state.controlEls[numeric];
    if (entry) entry.row.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  updatePhoneUi();
}

function updateAxesUi() {
  if (!els.axesLegend) return;
  els.axesLegend.setAttribute("aria-checked", state.axesVisible ? "true" : "false");
}

function updateSelectionUi() {
  for (let i = 0; i < state.controlEls.length; i += 1) {
    const entry = state.controlEls[i];
    if (!entry) continue;
    entry.row.classList.toggle("is-selected", i === state.selectedIndex);
  }
  for (const row of els.coordTableBody.querySelectorAll("tr")) {
    row.classList.toggle("is-selected", Number(row.dataset.index) === state.selectedIndex);
  }
  const control = state.selectedIndex >= 0 ? state.controls[state.selectedIndex] : null;
  if (control) {
    els.selectionChip.hidden = false;
    els.selectionPrefix.textContent = "已选关节";
    els.selectionLabel.textContent = control.label;
    els.clearSelectionButton.hidden = false;
    els.coordSelected.textContent = `${control.label} · ${fmtControl(control, control.actual)}`;
    els.coordForceUnit.textContent = control.forceUnit || "";
  } else {
    els.selectionChip.hidden = true;
    els.clearSelectionButton.hidden = true;
    els.coordSelected.textContent = "未选择";
    els.coordForce.textContent = "—";
    els.coordForceUnit.textContent = "";
  }
  updatePhoneUi();
}

function clearSelectionUi() {
  for (const entry of state.controlEls) {
    if (entry) entry.row.classList.remove("is-selected");
  }
  for (const row of els.coordTableBody.querySelectorAll("tr")) {
    row.classList.remove("is-selected");
  }
  els.selectionChip.hidden = true;
  els.clearSelectionButton.hidden = true;
  els.coordSelected.textContent = "未选择";
}

function clearSelection() {
  if (state.selectedIndex < 0) return;
  state.selectedIndex = -1;
  wsSend({ type: "select", index: null });
  updateSelectionUi();
}

function updateTeleopLocks() {
  const phoneLocked = state.phone.enabled;
  const handLocked = new Set(
    state.hand.enabled ? (state.meta?.hand?.mappedControls || []) : [],
  );
  for (const section of els.controlList.querySelectorAll(".control-group")) {
    section.classList.toggle("is-locked", phoneLocked && section.dataset.group === "arm");
  }
  for (const entry of state.controlEls) {
    if (!entry) continue;
    const showLock = (phoneLocked && entry.control.group === "arm")
      || handLocked.has(entry.control.index);
    entry.row.classList.toggle("is-locked", showLock);
  }
}

function updateInteractivity() {
  const ready = Boolean(state.meta) && !state.loading && state.currentMetaId !== null;
  const phoneLocked = state.phone.enabled;
  const handLocked = new Set(
    state.hand.enabled ? (state.meta?.hand?.mappedControls || []) : [],
  );
  els.pauseButton.disabled = !ready;
  els.resetButton.disabled = !ready;
  for (const entry of state.controlEls) {
    if (!entry) continue;
    entry.input.disabled = !ready
      || (phoneLocked && entry.control.group === "arm")
      || handLocked.has(entry.control.index);
  }
  els.clearSelectionButton.disabled = !ready;
  els.savePoseButton.disabled = !ready;
  els.poseName.disabled = !ready;
  els.attachmentSelect.disabled = !ready;
  if (els.axesLegend) els.axesLegend.disabled = !ready || !state.connected;
  updateTeleopLocks();
  updatePhoneUi();
  updateHandUi();
}

/* ------------------------------------------------------------------------- */
/* Coordinates                                                               */
/* ------------------------------------------------------------------------- */
function buildCoordinateTable() {
  els.coordTableBody.replaceChildren();
  if (!state.meta) return;
  for (const control of state.meta.controls) {
    const row = document.createElement("tr");
    row.dataset.index = String(control.index);
    const tone = GROUP_TONES[control.group] || "#38bdf8";
    const name = document.createElement("td");
    const dot = document.createElement("span");
    dot.className = "joint-group-dot";
    dot.style.setProperty("--tone", tone);
    const nameText = document.createElement("span");
    nameText.textContent = control.label;
    name.append(dot, nameText);
    const angle = document.createElement("td");
    angle.textContent = fmtControl(control, control.actual);
    const rad = document.createElement("td");
    rad.textContent = control.kind === "angle" ? (control.actual * Math.PI / 180).toFixed(3) : "—";
    row.append(name, angle, rad);
    row.addEventListener("click", () => {
      selectControl(control.index, "manual", true);
    });
    els.coordTableBody.append(row);
  }
}

function updateCoordinateTable(frameState) {
  if (!state.meta) return;
  const controls = frameState.controls;
  if (!Array.isArray(controls)) return;
  for (const row of els.coordTableBody.querySelectorAll("tr")) {
    const index = Number(row.dataset.index);
    const control = state.controls[index];
    const incoming = controls[index];
    if (!control || !incoming) continue;
    const cells = row.children;
    if (cells[1]) cells[1].textContent = fmtControl(control, incoming.a);
    if (cells[2]) {
      cells[2].textContent = control.kind === "angle" ? (incoming.a * Math.PI / 180).toFixed(3) : "—";
    }
  }
  if (state.selectedIndex >= 0 && state.controls[state.selectedIndex]?.actual !== undefined) {
    const current = controls[state.selectedIndex];
    if (current) els.coordSelected.textContent = `${state.controls[state.selectedIndex].label} · ${fmtControl(state.controls[state.selectedIndex], current.a)}`;
  }
}

function updateArmCoordinates(ee) {
  if (!ee || !Array.isArray(ee.position)) {
    els.eeX.textContent = "—";
    els.eeY.textContent = "—";
    els.eeZ.textContent = "—";
    els.eeRpy.textContent = "—";
    els.coordX.textContent = "—";
    els.coordY.textContent = "—";
    els.coordZ.textContent = "—";
    els.coordR.textContent = "—";
    els.coordP.textContent = "—";
    els.coordYaw.textContent = "—";
    return;
  }
  const [x, y, z] = ee.position;
  const [r, p, yaw] = ee.rpy || [0, 0, 0];
  els.eeX.textContent = fmtNumber(x, 3);
  els.eeY.textContent = fmtNumber(y, 3);
  els.eeZ.textContent = fmtNumber(z, 3);
  els.eeRpy.textContent = `${fmtNumber(r, 1)}° / ${fmtNumber(p, 1)}° / ${fmtNumber(yaw, 1)}°`;
  els.coordX.textContent = fmtNumber(x, 3);
  els.coordY.textContent = fmtNumber(y, 3);
  els.coordZ.textContent = fmtNumber(z, 3);
  els.coordR.textContent = fmtNumber(r, 1);
  els.coordP.textContent = fmtNumber(p, 1);
  els.coordYaw.textContent = fmtNumber(yaw, 1);
}

/* ------------------------------------------------------------------------- */
/* Frames                                                                    */
/* ------------------------------------------------------------------------- */
function handleFrame(payload) {
  if (state.scene === "maze") return;
  if (!payload || !payload.image || !payload.state) return;
  if (!state.currentMetaId) return;
  els.feed.setAttribute("aria-label", `${state.meta?.name || "机械臂"} 实时 MuJoCo 渲染`);
  state.lastFrame = payload.state;
  applyFrameState(payload.state);
  queueFrameImage(payload.image, state.awaitingFrame ? () => {
    if (state.awaitingFrame) {
      state.metaReady = true;
      finishLoading();
    }
  } : null);
}

function queueFrameImage(dataUrl, onShown = null) {
  frameDecoder.pending = dataUrl;
  if (onShown) frameDecoder.pendingCallback = onShown;
  pumpFrameImages();
}

function pumpFrameImages() {
  if (frameDecoder.busy || !frameDecoder.pending) return;
  const dataUrl = frameDecoder.pending;
  frameDecoder.pending = null;
  const callback = frameDecoder.pendingCallback;
  frameDecoder.pendingCallback = null;
  const image = frameDecoder.image;
  frameDecoder.busy = true;
  const settle = () => {
    image.onload = null;
    image.onerror = null;
    frameDecoder.busy = false;
    if (callback) callback();
    pumpFrameImages();
  };
  image.onload = () => {
    const canvas = els.feed;
    if (canvas.width !== image.naturalWidth || canvas.height !== image.naturalHeight) {
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
    }
    const context = canvas.getContext("2d", { alpha: false });
    if (context) {
      context.drawImage(image, 0, 0);
    }
    settle();
  };
  image.onerror = () => settle();
  image.src = dataUrl;
}

function applyFrameState(frameState) {
  const wasPaused = state.paused;
  let serverPaused = Boolean(frameState.paused);
  if (state.pauseCommand) {
    if (serverPaused === state.pauseCommand.target) {
      state.pauseCommand = null;
    } else if (performance.now() < state.pauseCommand.until) {
      // Frames already in flight when the user pressed pause/continue must not
      // flip the button back while the command is on its way to the server.
      serverPaused = state.paused;
    } else {
      state.pauseCommand = null;
    }
  }
  state.paused = serverPaused;
  updatePauseButton(state.paused);
  if (wasPaused !== state.paused) updatePhoneUi();
  const now = performance.now();
  if (!state.fpsWindowStart) state.fpsWindowStart = now;
  state.fpsWindowFrames += 1;
  const fpsElapsed = now - state.fpsWindowStart;
  if (fpsElapsed >= 800) {
    state.fps = Math.min(45, (state.fpsWindowFrames * 1000) / fpsElapsed);
    els.fpsValue.textContent = String(Math.round(state.fps));
    state.fpsWindowStart = now;
    state.fpsWindowFrames = 0;
  }

  const controls = frameState.controls || [];
  for (let i = 0; i < controls.length; i += 1) {
    const incoming = controls[i];
    const control = state.controls[i];
    const entry = state.controlEls[i];
    if (!incoming || !control || !entry) continue;
    const target = state.activeControls.has(i) ? clamp(Number(entry.input.value), control.min, control.max) : incoming.v;
    updateControlVisual(i, target, incoming.a);
  }
  if (state.selectedIndex >= 0) {
    const current = controls[state.selectedIndex];
    if (current) {
      els.coordSelected.textContent = `${state.controls[state.selectedIndex].label} · ${fmtControl(state.controls[state.selectedIndex], current.a)}`;
    }
  }
  updateCoordinateTable(frameState);
  updateArmCoordinates(frameState.ee);
  els.contactValue.textContent = String(frameState.ncon ?? 0);
  els.timeValue.textContent = fmtNumber(frameState.t, 2);
  els.coordContacts.textContent = String(frameState.ncon ?? 0);
  els.coordTime.textContent = fmtNumber(frameState.t, 2);
  if (state.selectedIndex >= 0 && frameState.selectedForce !== null && frameState.selectedForce !== undefined) {
    els.coordForce.textContent = fmtNumber(frameState.selectedForce, 2);
    els.coordForceUnit.textContent = state.controls[state.selectedIndex]?.forceUnit || "";
  } else {
    els.coordForce.textContent = "—";
    els.coordForceUnit.textContent = "";
  }
  if (frameState.camera && !state.cameraInteracting && !state.cameraDrag) {
    state.camera.azimuth = frameState.camera.azimuth;
    state.camera.elevation = frameState.camera.elevation;
    state.camera.distance = frameState.camera.distance;
  }
}

function updatePauseButton(paused) {
  els.pauseButton.classList.toggle("is-paused", paused);
  els.pauseLabel.textContent = paused ? "继续" : "暂停";
  els.pauseIcon.innerHTML = paused ? ICONS.play : ICONS.pause;
  els.pauseButton.title = paused ? "继续物理仿真 (空格)" : "暂停物理仿真 (空格)";
}

/* ------------------------------------------------------------------------- */
/* Camera                                                                    */
/* ------------------------------------------------------------------------- */
function beginCameraDrag(event) {
  if (state.scene === "maze") return;
  if (state.loading) return;
  if (event.button !== 0) return;
  if (event.target.closest("button, a, input, select, .viewport-tools, .transport")) return;
  state.cameraDrag = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  state.cameraInteracting = true;
  els.viewport.classList.add("is-dragging");
  try { els.viewport.setPointerCapture(event.pointerId); } catch (_) { /* ignore */ }
  event.preventDefault();
}
function moveCameraDrag(event) {
  if (!state.cameraDrag) return;
  const drag = state.cameraDrag;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  drag.x = event.clientX;
  drag.y = event.clientY;
  if (!dx && !dy) return;
  state.camera.azimuth = ((state.camera.azimuth - dx * 0.34) % 360 + 360) % 360;
  state.camera.elevation = clamp(state.camera.elevation + dy * 0.3, -86, -4);
  sendCamera(false);
}
function endCameraDrag(event) {
  if (!state.cameraDrag) return;
  const drag = state.cameraDrag;
  state.cameraDrag = null;
  els.viewport.classList.remove("is-dragging");
  try {
    if (els.viewport.hasPointerCapture(drag.pointerId)) els.viewport.releasePointerCapture(drag.pointerId);
  } catch (_) { /* ignore */ }
  state.cameraInteracting = true;
  window.setTimeout(() => { state.cameraInteracting = false; }, 160);
  sendCamera(true);
}
function sendCamera(force) {
  if (!state.meta || state.loading || !state.connected) return;
  const now = performance.now();
  if (!force && now - state.cameraLastSend < 34) {
    if (!state.cameraSendScheduled) {
      state.cameraSendScheduled = true;
      window.setTimeout(() => {
        state.cameraSendScheduled = false;
        sendCamera(true);
      }, 34);
    }
    return;
  }
  state.cameraLastSend = now;
  wsSend({ type: "camera", azimuth: state.camera.azimuth, elevation: state.camera.elevation, distance: state.camera.distance });
}
function nudgeZoom(factor) {
  if (!state.meta || state.loading) return;
  state.camera.distance = clamp(state.camera.distance * factor, state.camera.minDistance, state.camera.maxDistance);
  state.cameraInteracting = true;
  window.setTimeout(() => { state.cameraInteracting = false; }, 180);
  sendCamera(true);
}
function resetCamera() {
  if (!state.meta || state.loading) return;
  wsSend({ type: "camera_reset" });
}
function handleWheel(event) {
  if (state.scene === "maze") return;
  if (!state.meta || state.loading) return;
  event.preventDefault();
  const factor = Math.exp(clamp(event.deltaY, -160, 160) * 0.00135);
  nudgeZoom(factor);
}
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    els.stage.requestFullscreen?.().catch(() => toast("浏览器未允许进入全屏", "error"));
  } else {
    document.exitFullscreen?.();
  }
}

function resizeDimensions() {
  const rect = els.viewport.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  return {
    width: Math.max(1, Math.round(rect.width * dpr)),
    height: Math.max(1, Math.round(rect.height * dpr)),
  };
}
function dimensionsKey() {
  const dims = resizeDimensions();
  return `${dims.width}x${dims.height}`;
}
function maybeSendResize() {
  if (!state.connected || !state.meta || state.loading || state.currentMetaId === null) return;
  const key = dimensionsKey();
  if (key === state.lastSentDims) return;
  state.lastSentDims = key;
  const dims = resizeDimensions();
  wsSend({ type: "resize", width: dims.width, height: dims.height });
}
function scheduleResize() {
  if (state.resizeTimer) window.clearTimeout(state.resizeTimer);
  state.resizeTimer = window.setTimeout(() => {
    state.resizeTimer = 0;
    maybeSendResize();
  }, 190);
}

/* ------------------------------------------------------------------------- */
/* Sim controls                                                              */
/* ------------------------------------------------------------------------- */
function togglePause() {
  if (!state.meta || state.loading) return;
  if (state.phone.enabled) stopPhoneTeleop(true);
  if (state.hand.enabled) stopHandTeleop(true);
  state.paused = !state.paused;
  state.pauseCommand = { target: state.paused, until: performance.now() + 300 };
  updatePauseButton(state.paused);
  updatePhoneUi();
  wsSend({ type: "pause", value: state.paused });
}
function resetRobot() {
  if (!state.meta || state.loading) return;
  if (state.phone.enabled) stopPhoneTeleop(true);
  if (state.hand.enabled) stopHandTeleop(true);
  document.activeElement?.blur?.();
  wsSend({ type: "reset" });
  toast("已复位到初始姿态", "success", 1700);
}

/* ------------------------------------------------------------------------- */
/* Poses                                                                     */
/* ------------------------------------------------------------------------- */
function readPoses() {
  try {
    const raw = localStorage.getItem(POSE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((pose) => pose && typeof pose.modelId === "string" && typeof pose.name === "string" && Array.isArray(pose.values));
  } catch (_) {
    return [];
  }
}
function writePoses() {
  try {
    localStorage.setItem(POSE_STORAGE_KEY, JSON.stringify(state.poses));
  } catch (_) {
    toast("浏览器存储不可用，姿态无法保存", "error");
  }
}
function currentPoseValues() {
  if (state.lastFrame?.controls && state.lastFrame.controls.length === state.controls.length) {
    return state.lastFrame.controls.map((control) => control.a);
  }
  return state.controls.map((control) => control.actual);
}
function savePose(name) {
  if (!state.meta || state.loading) return;
  const modelId = state.meta.id;
  const trimmed = name.trim().slice(0, 32);
  const values = currentPoseValues();
  if (!values.length) return;
  const existing = state.poses.find((pose) => pose.modelId === modelId && pose.name === trimmed);
  if (existing) {
    existing.values = values;
    existing.updatedAt = Date.now();
    toast(`已更新姿态「${trimmed}」`, "success", 2000);
  } else {
    state.poses.push({
      id: (globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`),
      modelId,
      name: trimmed,
      values,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    const sameModel = state.poses.filter((pose) => pose.modelId === modelId);
    if (sameModel.length > 40) {
      const drop = sameModel.sort((a, b) => a.createdAt - b.createdAt).slice(0, sameModel.length - 40);
      const dropIds = new Set(drop.map((pose) => pose.id));
      state.poses = state.poses.filter((pose) => !dropIds.has(pose.id));
    }
    toast(`已保存姿态「${trimmed}」`, "success", 2000);
  }
  writePoses();
  renderPoseList();
}
function restorePose(pose) {
  if (!state.meta || state.loading) return;
  if (pose.modelId !== state.meta.id || pose.values.length !== state.controls.length) {
    toast("该姿态与当前模型不匹配", "error");
    return;
  }
  if (state.phone.enabled) stopPhoneTeleop(true);
  if (state.hand.enabled) stopHandTeleop(true);
  document.activeElement?.blur?.();
  wsSend({ type: "controls", values: pose.values });
  closeDrawer();
  toast(`已恢复姿态「${pose.name}」`, "success", 2000);
}
function deletePose(pose) {
  state.poses = state.poses.filter((entry) => entry.id !== pose.id);
  writePoses();
  renderPoseList();
  toast(`已删除姿态「${pose.name}」`, "", 1700);
}
function renderPoseList() {
  els.poseList.replaceChildren();
  if (!state.meta) {
    els.poseList.append(createPoseEmpty("先选择模型，再保存姿态。"));
    return;
  }
  const poses = state.poses
    .filter((pose) => pose.modelId === state.meta.id)
    .sort((a, b) => (b.updatedAt || b.createdAt) - (a.updatedAt || a.createdAt));
  if (!poses.length) {
    els.poseList.append(createPoseEmpty("还没有保存的姿态。调整关节后输入名称并保存。"));
    return;
  }
  for (const pose of poses) {
    const item = document.createElement("div");
    item.className = "pose-item";
    const info = document.createElement("div");
    info.className = "pose-info";
    const name = document.createElement("span");
    name.className = "pose-name";
    name.textContent = pose.name;
    const meta = document.createElement("span");
    meta.className = "pose-meta";
    const when = new Date(pose.updatedAt || pose.createdAt);
    meta.textContent = `${pose.values.length} 路 · ${when.toLocaleDateString("zh-CN", { month: "2-digit", day: "2-digit" })} ${when.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}`;
    info.append(name, meta);
    const actions = document.createElement("div");
    actions.className = "pose-actions";
    const restore = document.createElement("button");
    restore.className = "pose-restore";
    restore.type = "button";
    restore.textContent = "恢复";
    restore.addEventListener("click", () => restorePose(pose));
    const remove = document.createElement("button");
    remove.className = "pose-delete";
    remove.type = "button";
    remove.title = "删除姿态";
    remove.setAttribute("aria-label", `删除姿态 ${pose.name}`);
    remove.innerHTML = ICONS.trash;
    remove.addEventListener("click", () => deletePose(pose));
    actions.append(restore, remove);
    item.append(info, actions);
    els.poseList.append(item);
  }
}
function createPoseEmpty(text) {
  const node = document.createElement("div");
  node.className = "pose-empty";
  node.textContent = text;
  return node;
}

/* ------------------------------------------------------------------------- */
/* AR pose teleoperation                                                     */
/* ------------------------------------------------------------------------- */
const PHONE_POSE_STALE_MS = 1000;
const PHONE_FRAME_LABELS = {
  camera: "相机初始视角",
  base: "机械臂基座 / 世界",
  tool: "末端工具",
};
const PHONE_FRAME_HINTS = {
  camera: "以网站初始相机视角为参考：手机右 / 上 / 后 → 画面右 / 上 / 后。",
  base: "以机械臂基座 / 世界坐标系为参考（Z 向上）：手机右 → -Y，上 → +Z，后 → -X；手机向前 → +X。",
  tool: "以接管或切换瞬间的末端工具坐标系为参考：手机右 / 上 / 后 → 工具局部 x / y / z；切换后自动重新基准。",
};

function normalizePhoneFrame(value) {
  return Object.prototype.hasOwnProperty.call(PHONE_FRAME_LABELS, value) ? value : "camera";
}

function clonePose(pose) {
  if (!pose || !Array.isArray(pose.position) || !Array.isArray(pose.quaternion)) return null;
  return {
    position: pose.position.slice(0, 3).map(Number),
    quaternion: pose.quaternion.slice(0, 4).map(Number),
  };
}

function readPoseField(value) {
  if (!value || !Array.isArray(value.position) || !Array.isArray(value.quaternion)) return null;
  const position = value.position.slice(0, 3).map(Number);
  const quaternion = value.quaternion.slice(0, 4).map(Number);
  if (![...position, ...quaternion].every(Number.isFinite)) return null;
  return { position, quaternion };
}

function teleopMeta() {
  return state.meta?.teleop || { available: false, orientationAvailable: false, maxOffset: 0 };
}

function teleopLinksActive() {
  const live = (status) => status === "open" || status === "connecting";
  return live(state.phone.linkState) || live(state.hand.linkState)
    || live(state.imu.linkState);
}

function updateTeleopLinkUi() {
  const active = teleopLinksActive();
  if (els.teleopConnectButton) {
    els.teleopConnectButton.textContent = active ? "断开" : "连接";
  }
  if (els.teleopIp) els.teleopIp.disabled = active;
  const anyOpen = state.phone.linkState === "open" || state.hand.linkState === "open"
    || state.imu.linkState === "open";
  const anyRunning = state.phone.enabled || state.hand.enabled;
  els.openTeleopButton.classList.toggle("teleop-connected", anyOpen);
  els.openTeleopButton.classList.toggle("teleop-active", anyRunning);
  if (els.teleopAutoToggle) els.teleopAutoToggle.checked = state.teleopAuto;
  if (els.teleopModeWarning) {
    const demoActive = (state.phone.demo && state.phone.linkState === "open")
      || (state.hand.demo && state.hand.linkState === "open")
      || (state.imu.demo && state.imu.linkState === "open");
    els.teleopModeWarning.hidden = !demoActive;
  }
  for (const badge of els.autoBadges) {
    badge.classList.toggle("is-off", !state.teleopAuto);
    badge.textContent = state.teleopAuto ? "自动接管" : "自动关闭";
  }
}

function phoneStatusText() {
  const phone = state.phone;
  if (phone.error) return phone.error;
  if (phone.linkState === "connecting") return "正在连接 iPhone…";
  if (phone.linkState !== "open") return "尚未连接手机";
  if (phone.enabled) return "AR 末端遥操作中";
  if (!phone.hasPose) {
    return phone.demo ? "DEMO 已连接，等待 AR Pose…" : "已连接，等待 AR Pose…";
  }
  if (phone.demo) return "DEMO AR Pose 已连接";
  return "AR Pose 已连接";
}

function updatePhoneReadout() {
  const phone = state.phone;
  if (els.phonePoseSource) {
    if (!phone.hasPose) {
      els.phonePoseSource.textContent = "—";
    } else {
      const source = phone.poseSource === "global" ? "GLOBAL" : "LOCAL";
      els.phonePoseSource.textContent = `${phone.demo ? "DEMO" : "AR"} · ${source}`;
    }
  }
  if (els.phoneDelta) {
    if (!phone.enabled || !phone.pose || !phone.referencePose) {
      els.phoneDelta.textContent = "—";
    } else {
      const dx = phone.pose.position[0] - phone.referencePose.position[0];
      const dy = phone.pose.position[1] - phone.referencePose.position[1];
      const dz = phone.pose.position[2] - phone.referencePose.position[2];
      const signed = (value) => `${value >= 0 ? "+" : ""}${value.toFixed(3)}`;
      els.phoneDelta.textContent = `x ${signed(dx)}  y ${signed(dy)}  z ${signed(dz)} m`;
    }
  }
  if (els.phoneTargetPose) {
    const target = state.lastFrame?.teleop?.target;
    if (target?.position) {
      const [x, y, z] = target.position;
      els.phoneTargetPose.textContent = `x ${fmtNumber(x, 3)}  y ${fmtNumber(y, 3)}  z ${fmtNumber(z, 3)} m`;
    } else {
      els.phoneTargetPose.textContent = "—";
    }
  }
}

function updatePhoneUi() {
  const phone = state.phone;
  const open = phone.linkState === "open";
  const ready = Boolean(state.meta) && !state.loading && state.currentMetaId !== null;
  const teleop = teleopMeta();
  const supported = Boolean(ready && teleop.available);
  els.phoneStatus.dataset.state = phone.error ? "error" : phone.linkState;
  els.phoneStatusText.textContent = phoneStatusText();
  els.phoneDemoHint.hidden = !(phone.demo && open);
  els.phoneScaleValue.textContent = `${Math.round(phone.scale * 100)}%`;
  els.phoneScale.style.setProperty("--fill", `${((phone.scale - 0.2) / 1.8) * 100}%`);
  if (document.activeElement !== els.phoneScale) els.phoneScale.value = String(phone.scale);
  els.phoneScale.disabled = !supported;
  if (els.phoneFrame.value !== phone.frame) els.phoneFrame.value = phone.frame;
  els.phoneFrame.disabled = !supported;
  els.phoneFrameHint.textContent = PHONE_FRAME_HINTS[phone.frame] || PHONE_FRAME_HINTS.camera;
  els.phoneFollowOrientation.disabled = !ready || !teleop.orientationAvailable;
  els.phoneFollowOrientation.checked = phone.followOrientation && Boolean(teleop.orientationAvailable);
  updateTeleopLinkUi();
  updatePhoneNote();
  updatePhoneReadout();
}

function updatePhoneNote() {
  const phone = state.phone;
  const teleop = teleopMeta();
  if (state.scene === "maze") {
    els.phoneNote.textContent = phone.linkState === "open"
      ? "当前在 3D 迷宫模式：AR 遥操作暂停，手机 IMU 用于迷宫体感；切回机械臂后会按自动接管设置恢复。"
      : "当前在 3D 迷宫模式；需要手机体感时在这里一次连接 AR / 手部 / IMU（asMagic 中开启 IMU Sensors），切回机械臂后自动接管仍会生效。";
    return;
  }
  if (!state.meta || state.loading) {
    els.phoneNote.textContent = "等待机械臂就绪。";
  } else if (!teleop.available) {
    els.phoneNote.textContent = "当前模型是独立的末端执行器，不含机械臂；请切换到机械臂后再使用 AR Pose 末端遥操作。";
  } else if (phone.linkState !== "open") {
    els.phoneNote.textContent = "在同一个地址连接 iPhone 后，收到 AR Pose 会自动接管机械臂。";
  } else if (!phone.hasPose) {
    els.phoneNote.textContent = "已连接，正在等待 AR Data 中的 pose；请确认 asMagic 的 Send settings 已开启 AR Data。";
  } else if (state.paused) {
    els.phoneNote.textContent = "仿真已暂停，继续后会重新自动接管。";
  } else if (!state.teleopAuto) {
    els.phoneNote.textContent = "自动接管已关闭；勾选上方的「自动接管」后，收到 AR Pose 会立即开始。";
  } else if (phone.enabled) {
    const frameLabel = PHONE_FRAME_LABELS[phone.frame] || PHONE_FRAME_LABELS.camera;
    els.phoneNote.textContent = `AR 末端遥操作中（自动接管 · ${frameLabel}）：移动手机控制位置，旋转手机控制姿态。关闭面板后仍会继续；机械臂关节滑块已锁定，夹爪 / 灵巧手由手势或滑块控制。` +
      (teleop.available && !teleop.orientationAvailable ? " 该机型手臂只有 5 个可动关节，只做位置 IK，姿态保持起点。" : "");
  } else {
    els.phoneNote.textContent = "已收到 AR Pose，正在自动接管；启用瞬间以当前手机姿态和末端姿态为起点。" +
      (teleop.available && !teleop.orientationAvailable ? " 该机型手臂只有 5 个可动关节，只做位置 IK，姿态保持起点。" : "");
  }
}

function resetPhoneConnection() {
  const phone = state.phone;
  phone.hasPose = false;
  phone.lastPoseAt = 0;
  phone.pose = null;
  phone.poseSource = "";
  phone.velocity = null;
  phone.frameId = 0;
  phone.rotationTurns = 0;
  phone.sessionId = "";
  phone.referencePose = null;
  phone.demo = false;
  phone.error = "";
  phone.lastTeleopSend = 0;
  phone.demoKeys.clear();
  clearSensorSeries(["ar_vel"]);
}

function resetHandConnection() {
  const hand = state.hand;
  hand.frame = null;
  hand.hasHand = false;
  hand.lastFrameAt = 0;
  hand.lastUsableAt = 0;
  hand.demo = false;
  hand.error = "";
  hand.pendingStartAt = 0;
  hand.autoRetryAt = 0;
  hand.lastTeleopSend = 0;
}

function resetImuConnection() {
  const imu = state.imu;
  imu.frame = null;
  imu.hasData = false;
  imu.demo = false;
  imu.error = "";
  imu.lastFrameAt = 0;
  imu.lastDemoSent = null;
  clearSensorSeries(["accel", "gyro", "gravity", "mag", "user_accel"]);
}

function connectTeleop(ip) {
  const trimmed = ip.trim();
  if (!trimmed) {
    toast("请输入 iPhone 地址或 usb", "error");
    return;
  }
  try { localStorage.setItem(PHONE_IP_KEY, trimmed); } catch (_) { /* ignore */ }
  if (state.phone.enabled) stopPhoneTeleop(true);
  if (state.hand.enabled) stopHandTeleop(true);
  resetPhoneConnection();
  resetHandConnection();
  resetImuConnection();
  state.phone.link.connect(trimmed);
  state.hand.link.connect(trimmed);
  state.imu.link.connect(trimmed);
  updateInteractivity();
}

function disconnectTeleop() {
  if (state.phone.enabled) stopPhoneTeleop(true);
  if (state.hand.enabled) stopHandTeleop(true);
  state.phone.link.close(true);
  state.hand.link.close(true);
  state.imu.link.close(true);
  resetPhoneConnection();
  resetHandConnection();
  resetImuConnection();
  state.phone.linkState = "idle";
  state.phone.connected = false;
  state.hand.linkState = "idle";
  state.hand.connected = false;
  state.imu.linkState = "idle";
  state.imu.connected = false;
  clearDemoInput();
  updateInteractivity();
}

function setPhoneEnabled(enabled, silent = false) {
  const phone = state.phone;
  if (enabled) {
    if (!state.meta || state.loading) return;
    if (!teleopMeta().available) {
      if (!silent) toast("当前模型不含可遥操作的机械臂", "error");
      return;
    }
    if (!state.connected) {
      if (!silent) toast("机械臂连接不可用", "error");
      return;
    }
    if (phone.linkState !== "open" || !phone.hasPose) {
      if (!silent) toast("请先连接 iPhone 的 AR Data pose 数据流", "error");
      return;
    }
    if (state.paused) {
      if (!silent) toast("仿真已暂停，继续后才能遥操作", "error");
      return;
    }
    phone.referencePose = clonePose(phone.pose);
    if (!phone.referencePose) {
      if (!silent) toast("尚未收到有效的 AR Pose", "error");
      return;
    }
    if (state.selectedIndex >= 0) clearSelection();
    const sent = wsSend({
      type: "teleop_start",
      pose: phone.pose,
      rotationTurns: phone.rotationTurns,
      frame: phone.frame,
      scale: phone.scale,
      followOrientation: phone.followOrientation && Boolean(teleopMeta().orientationAvailable),
    });
    if (!sent) {
      if (!silent) toast("遥操作指令发送失败", "error");
      return;
    }
    phone.enabled = true;
    phone.lastTeleopSend = performance.now();
  } else {
    phone.enabled = false;
    if (state.connected) wsSend({ type: "teleop_stop" });
    phone.referencePose = null;
    phone.demoKeys.clear();
    if (phone.link?.demo) phone.link.sendDemo({});
  }
  updateInteractivity();
  if (!silent) toast(enabled ? "AR 末端遥操作已启用" : "AR 末端遥操作已停止", enabled ? "success" : "", 1700);
}

function stopPhoneTeleop(silent = false) {
  if (!state.phone.enabled) return;
  setPhoneEnabled(false, silent);
}

function tickPhone() {
  const phone = state.phone;
  const now = performance.now();
  const autoReady = state.teleopAuto && !state.paused && state.connected
    && Boolean(state.meta) && !state.loading && state.scene !== "maze";
  if (!phone.enabled && autoReady && teleopMeta().available
      && phone.linkState === "open" && phone.hasPose
      && now - phone.lastPoseAt <= PHONE_POSE_STALE_MS) {
    setPhoneEnabled(true, true);
  }
  if (phone.enabled) {
    if (phone.linkState !== "open" || !phone.hasPose || !state.connected
        || state.paused || state.loading || !state.teleopAuto || state.scene === "maze") {
      stopPhoneTeleop(true);
    } else if (now - phone.lastPoseAt > PHONE_POSE_STALE_MS) {
      phone.hasPose = false;
      stopPhoneTeleop(true);
      toast("AR Pose 超时，已停止自动遥控", "error", 3000);
      updatePhoneUi();
    } else if (now - phone.lastTeleopSend >= 26) {
      phone.lastTeleopSend = now;
      wsSend({
        type: "teleop_update",
        pose: phone.pose,
        frame: phone.frame,
        scale: phone.scale,
        followOrientation: phone.followOrientation && Boolean(teleopMeta().orientationAvailable),
      });
    }
  }
  updatePhoneReadout();
}

function demoKeyName(event) {
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return event.key;
  const key = String(event.key || "").toLowerCase();
  return ["w", "s", "q", "e"].includes(key) ? key : null;
}

function syncDemoInput() {
  const phone = state.phone;
  if (!phone.link || phone.linkState !== "open" || !phone.demo) return;
  const keys = phone.demoKeys;
  const x = (keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0);
  const y = (keys.has("ArrowUp") ? 1 : 0) - (keys.has("ArrowDown") ? 1 : 0);
  const z = (keys.has("s") ? 1 : 0) - (keys.has("w") ? 1 : 0);
  const yaw = (keys.has("e") ? 1 : 0) - (keys.has("q") ? 1 : 0);
  phone.link.sendDemo({ x, y, z, yaw });
}

function clearDemoInput() {
  const phone = state.phone;
  phone.demoKeys.clear();
  if (phone.link?.demo) phone.link.sendDemo({});
}

/* ------------------------------------------------------------------------- */
/* Hand tracking teleoperation                                               */
/* ------------------------------------------------------------------------- */
function handUsableSide(frame, side) {
  const hand = frame && frame[side];
  if (!hand || typeof hand !== "object") return false;
  const confidence = Number(hand.confidence);
  if (!Number.isFinite(confidence) || confidence < HAND_CONFIDENCE_MIN) return false;
  const joints = hand.joints;
  if (!joints || typeof joints !== "object" || !joints.wrist) return false;
  return Object.keys(joints).length >= 5;
}

function handUsableSides(frame) {
  return ["left", "right"].filter((side) => handUsableSide(frame, side));
}

function handPickSide(frame, preference = "auto") {
  const sides = handUsableSides(frame);
  if (!sides.length) return null;
  if (preference === "left" || preference === "right") {
    return sides.includes(preference) ? preference : null;
  }
  const robotSide = state.meta?.hand?.side;
  if (robotSide && sides.includes(robotSide)) return robotSide;
  return sides.includes("right") ? "right" : sides[0];
}

function handKindSummary(metaHand) {
  if (!metaHand?.available) return "无夹爪 / 灵巧手";
  if (metaHand.kind === "gripper") return `${metaHand.label || "二指夹爪"} · 识别开合`;
  return `${metaHand.label || "灵巧手"} · 逐指关节`;
}

function handDemoLabel(value) {
  const grip = clamp(Number(value) || 0, 0, 1);
  if (grip < 0.12) return "张开";
  if (grip < 0.7) return "半握";
  return "握拳";
}

function handStatusText() {
  const hand = state.hand;
  if (hand.error) return hand.error;
  if (hand.linkState === "connecting") return "正在连接手部流…";
  if (hand.linkState !== "open") return "尚未连接手部流";
  if (hand.enabled) {
    const side = hand.lastFrame?.handTeleop?.side || handPickSide(hand.frame, hand.side);
    return `手势遥控中（自动） · ${side ? HAND_SIDE_LABEL[side] : "等待手部"}`;
  }
  if (!hand.frame) return hand.demo ? "DEMO 已连接，等待手部帧…" : "已连接，等待手部帧…";
  const sides = handUsableSides(hand.frame);
  if (!sides.length) return "已连接，但未检测到手";
  const text = sides.map((side) => HAND_SIDE_LABEL[side]).join(" / ");
  return hand.demo ? `DEMO 手部跟踪 · ${text}` : `手部跟踪已连接 · ${text}`;
}

function updateHandReadout() {
  const hand = state.hand;
  const frame = hand.frame;
  const sides = handUsableSides(frame);
  if (els.handDetect) {
    if (!frame) {
      els.handDetect.textContent = "—";
    } else if (!sides.length) {
      els.handDetect.textContent = "未检测到";
    } else {
      els.handDetect.textContent = sides.map((side) => {
        const confidence = Number(frame[side]?.confidence);
        return `${HAND_SIDE_LABEL[side]} ${Number.isFinite(confidence) ? Math.round(confidence * 100) : "—"}%`;
      }).join(" / ");
    }
  }
  if (els.handActiveSide) {
    const teleop = hand.enabled ? state.lastFrame?.handTeleop : null;
    const chosen = teleop?.side || handPickSide(frame, hand.side);
    els.handActiveSide.textContent = chosen ? HAND_SIDE_LABEL[chosen] : "—";
  }
  const teleop = state.lastFrame?.handTeleop;
  if (els.handOpenness) {
    els.handOpenness.textContent = (hand.enabled && teleop?.active && Number.isFinite(teleop.openness))
      ? `${Math.round(teleop.openness * 100)}% 开`
      : "—";
  }
  if (els.handOutput) {
    if (!hand.enabled || !teleop?.active) {
      els.handOutput.textContent = "—";
    } else if (state.meta?.hand?.kind === "gripper") {
      const index = state.meta?.hand?.mappedControls?.[0];
      const target = Number(state.lastFrame?.controls?.[index]?.v);
      els.handOutput.textContent = Number.isFinite(target) ? `夹爪 ${Math.round(target)}%` : "—";
    } else {
      const labels = { index: "食", middle: "中", ring: "无", thumb: "拇" };
      const curls = teleop.curls || {};
      const parts = ["index", "middle", "ring", "thumb"]
        .filter((key) => Number.isFinite(curls[key]))
        .map((key) => `${labels[key]} ${Math.round(curls[key] * 100)}`);
      els.handOutput.textContent = parts.length ? parts.join(" · ") : "—";
    }
  }
  if (els.handFrameInfo) {
    if (!frame) {
      els.handFrameInfo.textContent = "—";
    } else {
      const width = Number(frame.image?.width);
      const height = Number(frame.image?.height);
      const size = width > 0 && height > 0 ? `${width}×${height}` : "2D";
      els.handFrameInfo.textContent = `${size} · ${sides.length} 手`;
    }
  }
}

function updateHandNote() {
  const hand = state.hand;
  const metaHand = state.meta?.hand || { available: false };
  if (state.scene === "maze") {
    els.handNote.textContent = hand.linkState === "open"
      ? "当前在 3D 迷宫模式：手部遥操作暂停；切回机械臂后会按自动接管设置恢复。"
      : "当前在 3D 迷宫模式；需要手部控制时在这里一次连接，切回机械臂后会按自动接管设置恢复。";
    return;
  }
  if (!state.meta || state.loading) {
    els.handNote.textContent = "等待机械臂就绪。";
  } else if (!metaHand.available) {
    els.handNote.textContent = "当前模型没有可手势驱动的夹爪或灵巧手；请切换到集成夹爪、Robotiq 或 Leap Hand 模型。";
  } else if (hand.linkState !== "open") {
    els.handNote.textContent = "在同一个地址连接 iPhone 后，收到手部数据会自动接管夹爪 / 灵巧手。";
  } else if (!hand.frame) {
    els.handNote.textContent = "已连接，但还没有收到手部帧。只开启 AR Data 不会产生手部帧；请在 asMagic 的 Send settings 中开启 Hands / Hand Tracking 输出。";
  } else if (!handUsableSides(hand.frame).length) {
    els.handNote.textContent = "已收到手部帧，但画面中未检测到手；让手部完整出现在摄像头中并保持清晰。";
  } else if (state.paused) {
    els.handNote.textContent = "仿真已暂停，继续后会重新自动接管。";
  } else if (!state.teleopAuto) {
    els.handNote.textContent = "自动接管已关闭；勾选上方的「自动接管」后会立即开始。";
  } else if (hand.enabled) {
    els.handNote.textContent = metaHand.kind === "gripper"
      ? "手势遥控中（自动接管）：握拳夹紧，张开手掌松开。关闭面板后仍会继续；该夹爪滑块已锁定。"
      : "手势遥控中（自动接管）：手指弯曲驱动拇指、食指、中指和无名指；会以最张开的手型自动校准，先张开再握拳即可。被映射的关节滑块已锁定，侧摆 rot 仍可手动调整。";
  } else if (metaHand.kind === "gripper") {
    els.handNote.textContent = "已检测到手部数据，正在自动接管夹爪。";
  } else {
    els.handNote.textContent = "已检测到手部数据，正在自动接管 Leap Hand；先张开手掌再握拳即可完成校准。";
  }
}

function updateHandUi() {
  const hand = state.hand;
  const metaHand = state.meta?.hand || { available: false };
  const open = hand.linkState === "open";
  const ready = Boolean(state.meta) && !state.loading && state.currentMetaId !== null;
  const supported = Boolean(ready && metaHand.available);

  els.handStatus.dataset.state = hand.error ? "error" : hand.linkState;
  els.handStatusText.textContent = handStatusText();
  els.handDemoHint.hidden = !(hand.demo && open);
  els.handDemoRow.hidden = !(hand.demo && open);
  els.handSideSelect.value = hand.side;
  els.handSideSelect.disabled = !supported;
  els.handModelKind.textContent = handKindSummary(metaHand);
  els.handDemoGrip.value = String(hand.demoGrip);
  els.handDemoGrip.style.setProperty("--fill", `${hand.demoGrip * 100}%`);
  els.handDemoGripValue.textContent = `${handDemoLabel(hand.demoGrip)} ${Math.round(hand.demoGrip * 100)}%`;
  updateTeleopLinkUi();
  updateHandNote();
  updateHandReadout();
  drawHandCanvas();
}

function drawHandCanvas() {
  const canvas = els.handCanvas;
  if (!canvas) return;
  if (!(state.drawerOpen && state.drawerTab === "teleop")) return;
  const context = canvas.getContext("2d");
  if (!context) return;
  const light = document.documentElement.dataset.theme === "light";
  const width = canvas.width;
  const height = canvas.height;
  context.clearRect(0, 0, width, height);
  const background = context.createLinearGradient(0, 0, 0, height);
  background.addColorStop(0, light ? "#f7fbff" : "#0a1628");
  background.addColorStop(1, light ? "#e8f1fb" : "#040a14");
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);
  context.strokeStyle = light ? "rgba(55, 88, 130, 0.12)" : "rgba(84, 118, 170, 0.13)";
  context.lineWidth = 1;
  for (let x = 0; x <= width; x += 40) {
    context.beginPath();
    context.moveTo(x + 0.5, 0);
    context.lineTo(x + 0.5, height);
    context.stroke();
  }
  for (let y = 0; y <= height; y += 40) {
    context.beginPath();
    context.moveTo(0, y + 0.5);
    context.lineTo(width, y + 0.5);
    context.stroke();
  }

  const hand = state.hand;
  const frame = hand.frame;
  context.textAlign = "center";
  context.textBaseline = "middle";
  if (!frame) {
    context.fillStyle = light ? "#6f86a3" : "#5f7c9f";
    context.font = "500 20px system-ui, sans-serif";
    context.fillText(hand.linkState === "open" ? "等待手部帧…" : "连接 asMagic 手部流", width / 2, height / 2);
    return;
  }

  const image = frame.image || {};
  const imageWidth = Number(image.width) > 0 ? Number(image.width) : 4;
  const imageHeight = Number(image.height) > 0 ? Number(image.height) : 3;
  const scale = Math.min(width / imageWidth, height / imageHeight);
  const drawWidth = imageWidth * scale;
  const drawHeight = imageHeight * scale;
  const ox = (width - drawWidth) / 2;
  const oy = (height - drawHeight) / 2;
  context.strokeStyle = light ? "rgba(55, 88, 130, 0.24)" : "rgba(92, 126, 178, 0.28)";
  context.strokeRect(ox + 0.5, oy + 0.5, drawWidth - 1, drawHeight - 1);

  const activeSide = hand.enabled ? state.lastFrame?.handTeleop?.side : null;
  const colors = light ? { left: "#0369a1", right: "#b45309" } : { left: "#38bdf8", right: "#fbbf24" };
  let drawn = 0;
  for (const side of ["left", "right"]) {
    const sideHand = frame[side];
    if (!sideHand || !sideHand.joints) continue;
    const confidence = Number(sideHand.confidence);
    const usable = Number.isFinite(confidence) && confidence >= HAND_CONFIDENCE_MIN;
    const isActive = hand.enabled && activeSide === side;
    const joints = sideHand.joints;
    const point = (name) => {
      const value = joints[name];
      if (!Array.isArray(value) || value.length < 2) return null;
      const x = Number(value[0]);
      const y = Number(value[1]);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      return [ox + x * drawWidth, oy + y * drawHeight];
    };
    context.save();
    context.globalAlpha = usable ? (isActive ? 1 : 0.76) : 0.25;
    context.strokeStyle = colors[side];
    context.fillStyle = colors[side];
    context.lineWidth = isActive ? 4 : 3;
    context.lineCap = "round";
    context.lineJoin = "round";
    if (isActive) {
      context.shadowColor = colors[side];
      context.shadowBlur = 12;
    }
    for (const [a, b] of HAND_BONES) {
      const start = point(a);
      const end = point(b);
      if (!start || !end) continue;
      context.beginPath();
      context.moveTo(start[0], start[1]);
      context.lineTo(end[0], end[1]);
      context.stroke();
    }
    context.shadowBlur = 0;
    for (const name of Object.keys(joints)) {
      const p = point(name);
      if (!p) continue;
      context.beginPath();
      context.arc(p[0], p[1], name === "wrist" ? 6 : 4, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
    const wrist = point("wrist");
    if (wrist) {
      context.font = "600 18px system-ui, sans-serif";
      context.textAlign = "left";
      context.fillStyle = colors[side];
      context.fillText(
        `${HAND_SIDE_LABEL[side]}  ${Number.isFinite(confidence) ? Math.round(confidence * 100) : "—"}%`,
        Math.min(wrist[0] + 12, width - 120),
        Math.max(wrist[1] + 24, 24),
      );
    }
    context.restore();
    drawn += 1;
  }
  if (!drawn) {
    context.fillStyle = light ? "#6f86a3" : "#5f7c9f";
    context.font = "500 20px system-ui, sans-serif";
    context.fillText("未检测到手", width / 2, height / 2);
  }
}

function setHandEnabled(enabled, silent = false) {
  const hand = state.hand;
  if (enabled) {
    if (!state.meta || state.loading) return;
    const metaHand = state.meta.hand || { available: false };
    if (!metaHand.available) {
      if (!silent) toast("当前模型没有可手势驱动的夹爪或灵巧手", "error");
      return;
    }
    if (!state.connected) {
      if (!silent) toast("机械臂连接不可用", "error");
      return;
    }
    if (hand.linkState !== "open" || !hand.frame) {
      if (!silent) toast("请先连接 iPhone 的手部跟踪流", "error");
      return;
    }
    if (state.paused) {
      if (!silent) toast("仿真已暂停，继续后才能使用手势遥控", "error");
      return;
    }
    if (!handPickSide(hand.frame, hand.side)) {
      if (!silent) toast("当前没有检测到可选的手", "error");
      return;
    }
    const sent = wsSend({
      type: "hand_teleop_start",
      side: hand.side,
      hand: hand.frame,
    });
    if (!sent) {
      if (!silent) toast("手势遥控指令发送失败", "error");
      return;
    }
    hand.enabled = true;
    hand.pendingStartAt = performance.now();
    hand.lastTeleopSend = performance.now();
  } else {
    hand.enabled = false;
    hand.pendingStartAt = 0;
    if (state.connected) wsSend({ type: "hand_teleop_stop" });
  }
  updateInteractivity();
  if (!silent) toast(enabled ? "手势遥控已启用" : "手势遥控已停止", enabled ? "success" : "", 1700);
}

function stopHandTeleop(silent = false) {
  if (!state.hand.enabled) return;
  setHandEnabled(false, silent);
}

function sendHandTeleopUpdate() {
  const hand = state.hand;
  if (!hand.enabled || !hand.frame || !state.connected || hand.linkState !== "open"
      || state.paused || state.loading || state.scene === "maze") {
    return false;
  }
  hand.lastTeleopSend = performance.now();
  return wsSend({ type: "hand_teleop_update", hand: hand.frame });
}

function tickHand() {
  const hand = state.hand;
  const now = performance.now();
  const metaHand = state.meta?.hand || { available: false };
  const autoReady = state.teleopAuto && !state.paused && state.connected
    && Boolean(state.meta) && !state.loading && state.scene !== "maze" && Boolean(metaHand.available);
  if (!hand.enabled && autoReady && hand.linkState === "open"
      && hand.frame && now - hand.lastFrameAt <= HAND_FRAME_STALE_MS
      && now >= hand.autoRetryAt
      && handPickSide(hand.frame, hand.side)) {
    setHandEnabled(true, true);
  }
  if (hand.enabled) {
    if (hand.linkState !== "open" || !hand.frame || !state.connected
        || state.paused || state.loading || !metaHand.available || !state.teleopAuto
        || state.scene === "maze") {
      stopHandTeleop(true);
    } else if (now - hand.lastFrameAt > HAND_FRAME_STALE_MS) {
      stopHandTeleop(true);
      toast("手部跟踪超时，已停止自动遥控", "error", 3000);
    } else if (!handUsableSides(hand.frame).length) {
      if (now - hand.lastUsableAt > HAND_NO_HAND_STOP_MS) {
        stopHandTeleop(true);
        toast("未检测到手，已停止自动遥控", "error", 3000);
      }
    } else if (now - hand.pendingStartAt > HAND_PENDING_START_MS && state.lastFrame?.handTeleop?.active === false) {
      hand.autoRetryAt = now + 2000;
      stopHandTeleop(true);
      toast("当前手部数据无法用于手势遥控，稍后重试", "error", 3200);
    } else if (now - hand.lastTeleopSend >= 90) {
      // Fallback heartbeat; normal frames are forwarded immediately in onHand.
      sendHandTeleopUpdate();
    }
  }
  updateHandReadout();
}

function createHandLink() {
  const hand = state.hand;
  if (hand.link) return;
  hand.link = new HandLink({
    onHello(msg) {
      hand.demo = Boolean(msg.demo);
      hand.error = "";
      hand.frame = null;
      hand.hasHand = false;
      hand.lastFrameAt = 0;
      hand.lastUsableAt = 0;
      hand.pendingStartAt = 0;
      if (hand.demo) hand.link.sendDemo({ grip: hand.demoGrip });
      updateHandUi();
    },
    onHand(msg) {
      hand.frame = msg;
      hand.lastFrameAt = performance.now();
      const sides = handUsableSides(msg);
      if (sides.length) hand.lastUsableAt = hand.lastFrameAt;
      const hasHand = sides.length > 0;
      if (hasHand !== hand.hasHand) {
        hand.hasHand = hasHand;
        updateInteractivity();
      }
      drawHandCanvas();
      if (hasHand && hand.enabled) sendHandTeleopUpdate();
    },
    onStatus(status) {
      hand.linkState = status;
      hand.connected = status === "open";
      if (status !== "open") {
        hand.frame = null;
        hand.hasHand = false;
        hand.lastFrameAt = 0;
        hand.lastUsableAt = 0;
        if (hand.enabled) stopHandTeleop(true);
      }
      updateInteractivity();
      updateHandUi();
    },
    onError(message) {
      hand.error = message;
      hand.linkState = "error";
      hand.connected = false;
      hand.frame = null;
      hand.hasHand = false;
      hand.lastFrameAt = 0;
      hand.lastUsableAt = 0;
      if (hand.enabled) stopHandTeleop(true);
      updateHandUi();
      toast(message, "error", 4000);
    },
    onClose({ intentional }) {
      hand.connected = false;
      hand.frame = null;
      hand.hasHand = false;
      hand.lastFrameAt = 0;
      hand.lastUsableAt = 0;
      if (hand.enabled) stopHandTeleop(true);
      if (!intentional && !hand.error) toast("手机手部跟踪连接已断开", "error", 3000);
      updateInteractivity();
      updateHandUi();
    },
  });
}

function createImuLink() {
  const imu = state.imu;
  if (imu.link) return;
  imu.link = new ImuLink({
    onHello(msg) {
      imu.demo = Boolean(msg.demo);
      imu.error = "";
      imu.frame = null;
      imu.hasData = false;
      imu.lastFrameAt = 0;
      imu.lastDemoSent = null;
      state.maze?.runtime?.setImuDemo?.(imu.demo);
      updateSensorPanel();
      updateInteractivity();
    },
    onImu(msg) {
      imu.frame = msg;
      imu.hasData = true;
      imu.lastFrameAt = performance.now();
      imu.error = "";
      relayImuToMaze(msg);
      updateSensorPanel();
    },
    onStatus(status) {
      imu.linkState = status;
      imu.connected = status === "open";
      if (status !== "open") {
        imu.frame = null;
        imu.hasData = false;
        imu.lastFrameAt = 0;
        imu.lastDemoSent = null;
        state.maze.runtime?.clearImu?.();
      }
      updateSensorPanel();
      updateInteractivity();
    },
    onError(message) {
      imu.error = message;
      imu.linkState = "error";
      imu.connected = false;
      imu.frame = null;
      imu.hasData = false;
      imu.lastFrameAt = 0;
      state.maze.runtime?.clearImu?.();
      updateSensorPanel();
      updateInteractivity();
      toast(message, "error", 4000);
    },
    onClose({ intentional }) {
      imu.connected = false;
      imu.frame = null;
      imu.hasData = false;
      imu.lastFrameAt = 0;
      state.maze.runtime?.clearImu?.();
      if (!intentional && !imu.error) toast("手机 IMU 连接已断开", "error", 3000);
      updateSensorPanel();
      updateInteractivity();
    },
  });
}

/* ------------------------------------------------------------------------- */
/* Phone sensor panel                                                        */
/* ------------------------------------------------------------------------- */
const SENSOR_CHART_WINDOW_MS = 8000;
const SENSOR_CHART_MAX_SAMPLES = 420;
const SENSOR_CHART_MODES = {
  accel: { key: "accel", label: "加速度" },
  gyro: { key: "gyro", label: "陀螺仪" },
  gravity: { key: "gravity", label: "重力" },
  mag: { key: "mag", label: "磁力计" },
  user_accel: { key: "user_accel", label: "用户加速度" },
  ar_vel: { key: "ar_vel", label: "AR 速度" },
};

function clearSensorSeries(keys) {
  if (!state.sensorHistory) return;
  for (const key of keys) {
    if (state.sensorHistory.series[key]) state.sensorHistory.series[key] = [];
  }
  state.sensorHistory.lastSampleAt = 0;
}

function pushSensorSample(key, values, now) {
  if (!Array.isArray(values) || values.length < 3) return;
  const vector = values.slice(0, 3).map(Number);
  if (!vector.every(Number.isFinite)) return;
  const series = state.sensorHistory.series[key];
  series.push({ t: now, v: vector });
}

function sampleSensorHistory(now, arFresh, imuFresh) {
  const history = state.sensorHistory;
  if (!history) return;
  if (now - history.lastSampleAt < 60) return;
  history.lastSampleAt = now;
  if (arFresh) pushSensorSample("ar_vel", state.phone.velocity, now);
  if (imuFresh && state.imu.frame) {
    pushSensorSample("accel", state.imu.frame.accel, now);
    pushSensorSample("gyro", state.imu.frame.gyro, now);
    pushSensorSample("gravity", state.imu.frame.gravity, now);
    pushSensorSample("mag", state.imu.frame.mag, now);
    pushSensorSample("user_accel", state.imu.frame.user_accel, now);
  }
  const cutoff = now - SENSOR_CHART_WINDOW_MS - 1500;
  for (const series of Object.values(history.series)) {
    while (series.length && series[0].t < cutoff) series.shift();
    if (series.length > SENSOR_CHART_MAX_SAMPLES) {
      series.splice(0, series.length - SENSOR_CHART_MAX_SAMPLES);
    }
  }
}

function drawSensorChart(now) {
  const canvas = els.sensorChart;
  if (!canvas || !state.sensorOpen) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 10 || rect.height < 10) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cacheWidth = Math.round(rect.width * dpr);
  const cacheHeight = Math.round(rect.height * dpr);
  if (canvas.width !== cacheWidth || canvas.height !== cacheHeight) {
    canvas.width = cacheWidth;
    canvas.height = cacheHeight;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const width = rect.width;
  const height = rect.height;
  ctx.clearRect(0, 0, width, height);

  const mode = SENSOR_CHART_MODES[state.sensorChartMode] || SENSOR_CHART_MODES.accel;
  const series = state.sensorHistory.series[mode.key] || [];
  const t0 = now - SENSOR_CHART_WINDOW_MS;
  const visible = series.filter((sample) => sample.t >= t0);
  const empty = els.sensorChartEmpty;
  if (!visible.length) {
    if (empty) {
      empty.hidden = false;
      empty.textContent = state.imu.linkState === "open" ? "等待数据" : "等待手机数据";
    }
    return;
  }
  if (empty) empty.hidden = true;

  const style = getComputedStyle(document.documentElement);
  const colors = [
    style.getPropertyValue("--chart-x").trim() || "#38bdf8",
    style.getPropertyValue("--chart-y").trim() || "#34d399",
    style.getPropertyValue("--chart-z").trim() || "#fbbf24",
  ];
  const gridColor = style.getPropertyValue("--chart-grid").trim() || "rgba(81,108,157,0.18)";
  const zeroColor = style.getPropertyValue("--chart-zero").trim() || "rgba(105,139,197,0.34)";

  let low = Infinity;
  let high = -Infinity;
  for (const sample of visible) {
    for (const value of sample.v) {
      if (value < low) low = value;
      if (value > high) high = value;
    }
  }
  if (!Number.isFinite(low) || !Number.isFinite(high)) return;
  low = Math.min(low, 0);
  high = Math.max(high, 0);
  if (high - low < 1e-6) {
    high += 0.5;
    low -= 0.5;
  } else {
    const pad = (high - low) * 0.12;
    low -= pad;
    high += pad;
  }
  const left = 6;
  const right = width - 6;
  const top = 6;
  const bottom = height - 6;
  const span = high - low;
  const mapX = (time) => left + ((time - t0) / SENSOR_CHART_WINDOW_MS) * (right - left);
  const mapY = (value) => bottom - ((value - low) / span) * (bottom - top);
  ctx.lineWidth = 1;

  for (const fraction of [0.25, 0.5, 0.75]) {
    const y = top + (bottom - top) * fraction;
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.strokeStyle = gridColor;
    ctx.stroke();
  }
  if (low < 0 && high > 0) {
    const y = mapY(0);
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.strokeStyle = zeroColor;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.lineWidth = 1;
  }

  for (let axis = 0; axis < 3; axis += 1) {
    ctx.beginPath();
    let started = false;
    for (const sample of visible) {
      const x = mapX(sample.t);
      const y = mapY(sample.v[axis]);
      if (!started) {
        ctx.moveTo(x, y);
        started = true;
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.strokeStyle = colors[axis];
    ctx.lineWidth = 1.35;
    ctx.lineJoin = "round";
    ctx.stroke();
  }
}

function sensorChipState(linkState, fresh) {
  if (linkState === "error") return "error";
  if (linkState === "connecting") return "connecting";
  if (linkState === "open") return fresh ? "live" : "waiting";
  return "idle";
}

function updateSensorPanel() {
  if (!els.sensorPanel) return;
  const phone = state.phone;
  const imu = state.imu;
  const now = performance.now();
  const arFresh = phone.linkState === "open" && phone.hasPose
    && now - phone.lastPoseAt <= 1500;
  const imuFresh = imu.linkState === "open" && imu.hasData
    && now - imu.lastFrameAt <= 1500;
  sampleSensorHistory(now, arFresh, imuFresh);
  els.sensorArChip.dataset.state = sensorChipState(phone.linkState, arFresh);
  els.sensorImuChip.dataset.state = sensorChipState(imu.linkState, imuFresh);
  els.sensorArPos.textContent = fmtVec3(phone.hasPose ? phone.pose?.position : null, 3);
  els.sensorArVel.textContent = fmtVec3(phone.hasPose ? phone.velocity : null, 3);
  const rpy = quatToRpyDegrees(phone.hasPose ? phone.pose?.quaternion : null);
  els.sensorArRpy.textContent = rpy ? `r ${rpy[0].toFixed(1)}  p ${rpy[1].toFixed(1)}  y ${rpy[2].toFixed(1)}` : "—";
  const velocity = phone.hasPose && Array.isArray(phone.velocity) ? phone.velocity.map(Number) : null;
  const speed = velocity && velocity.length >= 3 && velocity.slice(0, 3).every(Number.isFinite)
    ? Math.hypot(velocity[0], velocity[1], velocity[2])
    : null;
  els.sensorArSpeed.textContent = speed === null ? "—" : `${speed.toFixed(2)} m/s`;
  els.sensorArFrame.textContent = phone.hasPose && phone.frameId ? String(phone.frameId) : "—";
  const frame = imu.frame;
  els.sensorImuAccel.textContent = fmtVec3(frame?.accel, 2);
  els.sensorImuGyro.textContent = fmtVec3(frame?.gyro, 2);
  els.sensorImuGravity.textContent = fmtVec3(frame?.gravity, 2);
  els.sensorImuMag.textContent = fmtVec3(frame?.mag, 2);
  els.sensorImuUserAccel.textContent = fmtVec3(frame?.user_accel, 2);
  let hint;
  if (phone.linkState === "error") hint = phone.error || "AR 连接失败";
  else if (imu.linkState === "error") hint = imu.error || "IMU 连接失败";
  else if ((phone.demo && phone.linkState === "open") || (imu.demo && imu.linkState === "open")) {
    hint = "演示模式：当前显示合成 AR / IMU 数据；真实 iPhone 需用真实模式重启服务。";
  } else if (arFresh || imuFresh) {
    hint = `实时数据 · AR ${arFresh ? "在线" : "等待"} · IMU ${imuFresh ? "在线" : "等待"}`;
  } else if (phone.linkState === "open" || imu.linkState === "open") {
    hint = "已连接，等待 AR / IMU 数据；请在 asMagic 中开启 AR Data 与 IMU Sensors。";
  } else {
    hint = "在「遥操作」中连接手机后实时显示 IMU / AR 数据。";
  }
  els.sensorHint.textContent = hint;

  const open = state.sensorOpen;
  els.sensorBody.hidden = !open;
  els.sensorPanel.classList.toggle("is-collapsed", !open);
  els.sensorToggle.setAttribute("aria-expanded", String(open));
  els.sensorToggle.textContent = open ? "收起" : "展开";
  els.sensorToggle.title = open ? "收起手机传感器" : "展开手机传感器";
  drawSensorChart(now);
}

/* ------------------------------------------------------------------------- */
/* Embedded 3D Tilt Maze                                                      */
/* ------------------------------------------------------------------------- */
function mazeGripLabel(value) {
  if (value === "portrait") return "竖屏";
  if (value === "landscape-right") return "横屏 · 顶右";
  return "横屏 · 顶左";
}

function hideMazeWin() {
  state.maze.winVisible = false;
  if (els.mazeWinLayer) els.mazeWinLayer.hidden = true;
}

function mazeControlSummary(mazeState) {
  const isPhone = mazeState.mode === "phone";
  const centering = isPhone && (mazeState.phoneNeedsCenter || !mazeState.phoneCentered);
  const demo = Boolean(mazeState.phoneDemo);
  const grip = mazeGripLabel(mazeState.grip);
  if (!isPhone) {
    return {
      short: "键盘",
      hud: "键盘",
      label: "键盘",
      detail: "默认使用键盘控制；连接手机并在 asMagic 中开启 IMU Sensors 后，会自动切换为手机体感。",
      hint: "WASD / 方向键倾斜平台 · R 重新开始",
      tagline: "键盘控制",
    };
  }
  if (centering) {
    return {
      short: "手机·对中",
      hud: "手机体感",
      label: "手机体感 · 对中中",
      detail: "检测到手机 IMU，已自动切换到体感控制；请保持手机稳定，正在把当前握持姿态设为中立点…",
      hint: "保持手机稳定，自动对中中…",
      tagline: "手机体感 · 自动对中",
    };
  }
  if (demo) {
    return {
      short: "手机·演示",
      hud: "手机·演示",
      label: "手机体感 · 演示",
      detail: "检测到 IMU（演示模式）：键盘 WASD / 方向键会模拟手机倾斜。方向不对时先选好握持方式，再点「重新对中手机」。",
      hint: "演示模式：键盘模拟手机倾斜 · R 重新开始",
      tagline: "手机体感（演示）",
    };
  }
  return {
    short: "手机体感",
    hud: "手机体感",
    label: `手机体感 · ${grip}`,
    detail: `检测到手机 IMU，已自动切换到手机体感控制。当前握持：${grip}。方向不对时先选好握持方式，再点「重新对中手机」。`,
    hint: "倾斜手机控制平台 · R 重新开始",
    tagline: "手机体感",
  };
}

function updateMazeUiFromState(mazeState) {
  if (!mazeState) return;
  state.maze.lastState = mazeState;
  const summary = mazeControlSummary(mazeState);
  els.mazeHudTimer.textContent = mazeState.timerText || "00:00.00";
  els.mazeHudBest.textContent = mazeState.bestText || "—";
  els.mazeHudControl.textContent = summary.hud;
  els.mazeHudTagline.textContent = `${mazeState.level?.name || "关卡 01"} · ${summary.tagline}`;
  els.mazeHudHint.textContent = summary.hint;
  els.mazeModeLabel.textContent = summary.label;
  els.mazeModeDetail.textContent = summary.detail;
  els.mazeHeadingMode.textContent = summary.short;
  els.mazeBestPanel.textContent = mazeState.bestText || "—";
  els.mazeGrip.value = mazeState.grip;
  els.mazeInvertX.checked = Boolean(mazeState.invertX);
  els.mazeInvertY.checked = Boolean(mazeState.invertY);
  els.mazeRecenterButton.disabled = mazeState.mode !== "phone";
  if (mazeState.phase !== "won" && state.maze.winVisible) hideMazeWin();
}

function handleMazeState(mazeState) {
  if (state.scene !== "maze") return;
  updateMazeUiFromState(mazeState);
}

function handleMazeWin(info) {
  if (state.scene !== "maze") return;
  state.maze.winVisible = true;
  els.mazeWinTime.textContent = info.timeText || "00:00.00";
  els.mazeWinBest.textContent = info.bestText || "—";
  els.mazeWinRecord.hidden = !info.isRecord;
  els.mazeWinLayer.hidden = false;
  els.mazeWinReplayButton.focus?.({ preventScroll: true });
}

function restartMaze() {
  hideMazeWin();
  state.maze.runtime?.restart?.();
}

function relayImuToMaze(msg) {
  const runtime = state.maze.runtime;
  if (!runtime) return;
  runtime.setImuDemo?.(state.imu.demo);
  runtime.pushImu?.(msg, performance.now());
}

async function ensureMazeRuntime() {
  if (state.maze.runtime) return state.maze.runtime;
  if (!state.maze.initPromise) {
    state.maze.initPromise = (async () => {
      const module = await import("./maze/embedded.js");
      const runtime = new module.EmbeddedMaze(els.mazeCanvas, {
        onState: handleMazeState,
        onWin: handleMazeWin,
        onDemoTilt: (x, y) => {
          if (state.imu.link && state.imu.demo) state.imu.link.sendDemo({ x, y });
        },
      });
      await runtime.init();
      state.maze.runtime = runtime;
      runtime.setImuDemo?.(state.imu.demo);
      return runtime;
    })().catch((error) => {
      state.maze.initPromise = null;
      throw error;
    });
  }
  return state.maze.initPromise;
}

async function enterMaze() {
  if (state.scene === "maze" || state.maze.loading) return;
  if (state.loading) {
    toast("机械臂模型仍在加载，请稍后再加载迷宫", "error");
    return;
  }
  const token = ++state.maze.token;
  state.scene = "maze";
  updateSceneUrl(true);
  state.maze.loading = true;
  state.maze.ready = false;
  state.maze.active = false;
  state.selectedItemId = "maze";
  if (state.phone.enabled) stopPhoneTeleop(true);
  if (state.hand.enabled) stopHandTeleop(true);
  state.phone.demoKeys.clear();
  syncDemoInput();
  updateRailSelection();
  if (state.connected) wsSend({ type: "suspend" });
  hideMazeWin();
  document.body.classList.add("maze-active");
  els.feed.hidden = true;
  els.mazeCanvas.hidden = false;
  els.mazeHud.hidden = false;
  els.mazeHudHint.hidden = false;
  els.mazePanel.hidden = false;
  els.controlList.hidden = true;
  els.robotTelemetry.hidden = true;
  els.robotHeadingRight.hidden = true;
  els.mazeHeadingRight.hidden = false;
  els.panelEyebrow.textContent = "MAZE CONTROL";
  els.panelTitle.textContent = "3D 迷宫控制";
  els.stage.setAttribute("aria-label", "3D 倾斜迷宫视图");
  els.loadingTitle.textContent = "正在搭建 3D 迷宫";
  els.loadingSub.textContent = "加载 MuJoCo WASM · Three.js 场景";
  els.viewport.dataset.state = "loading";
  els.viewportError.hidden = true;
  document.title = "3D 倾斜迷宫 · Arm Console";
  updateInteractivity();
  updatePhoneUi();
  updateHandUi();
  updateSensorPanel();

  try {
    const runtime = await ensureMazeRuntime();
    if (token !== state.maze.token || state.scene !== "maze") {
      state.maze.loading = false;
      return;
    }
    runtime.setImuDemo?.(state.imu.demo);
    if (state.imu.hasData && state.imu.frame) {
      runtime.pushImu(state.imu.frame, performance.now());
    }
    runtime.activate({ fresh: true });
    state.maze.active = true;
    state.maze.ready = runtime.ready;
    state.maze.loading = false;
    if (state.imu.hasData) runtime.recenterPhone?.();
    updateMazeUiFromState(runtime.getState());
    els.viewport.dataset.state = "ready";
    if (state.drawerOpen) runtime.setPaused(true);
  } catch (error) {
    if (token !== state.maze.token) return;
    state.maze.loading = false;
    console.error("3D maze load failed", error);
    toast(`3D 迷宫加载失败：${error?.message || error}`, "error", 5000);
    exitMaze();
  }
}

function exitMaze() {
  if (state.scene !== "maze") return;
  state.maze.token += 1;
  state.maze.loading = false;
  state.maze.active = false;
  state.maze.ready = false;
  state.maze.lastState = null;
  state.scene = "robot";
  updateSceneUrl(false);
  hideMazeWin();
  state.maze.runtime?.deactivate?.();
  if (state.connected) wsSend({ type: "resume" });
  document.body.classList.remove("maze-active");
  els.feed.hidden = false;
  els.mazeCanvas.hidden = true;
  els.mazeHud.hidden = true;
  els.mazeHudHint.hidden = true;
  els.mazeWinLayer.hidden = true;
  els.mazePanel.hidden = true;
  els.controlList.hidden = false;
  els.robotTelemetry.hidden = false;
  els.robotHeadingRight.hidden = false;
  els.mazeHeadingRight.hidden = true;
  els.panelEyebrow.textContent = "JOINT CONTROL";
  els.panelTitle.textContent = "关节控制";
  els.stage.setAttribute("aria-label", "三维机械臂视图");
  els.viewport.dataset.state = state.meta && state.currentMetaId ? "ready" : "loading";
  document.title = state.meta ? `${state.meta.name} · Arm Console` : "Arm Console · 机械臂控制台";
  const item = state.modelToItem.get(state.selectedModelId);
  state.selectedItemId = item?.id || state.selectedModelId || null;
  updateRailSelection();
  updateInteractivity();
  updatePhoneUi();
  updateHandUi();
  updateSensorPanel();
}

/* ------------------------------------------------------------------------- */
/* Drawer                                                                    */
/* ------------------------------------------------------------------------- */
function openDrawer(tab) {
  state.drawerReturnFocus = document.activeElement;
  state.drawerOpen = true;
  state.drawerTab = tab;
  els.drawerLayer.hidden = false;
  setDrawerTab(tab);
  document.body.classList.add("drawer-open");
  els.drawerClose.focus({ preventScroll: true });
  for (const button of [els.openPoseButton, els.openTeleopButton, els.openCoordButton]) {
    button.setAttribute("aria-expanded", "false");
  }
  const action = {
    poses: els.openPoseButton,
    teleop: els.openTeleopButton,
    coords: els.openCoordButton,
  }[tab];
  action?.setAttribute("aria-expanded", "true");
  updatePhoneUi();
  updateHandUi();
  if (state.scene === "maze") state.maze.runtime?.setPaused?.(true);
}
function closeDrawer() {
  if (!state.drawerOpen) return;
  state.drawerOpen = false;
  els.drawerLayer.hidden = true;
  document.body.classList.remove("drawer-open");
  for (const button of [els.openPoseButton, els.openTeleopButton, els.openCoordButton]) {
    button.setAttribute("aria-expanded", "false");
  }
  state.drawerReturnFocus?.focus?.({ preventScroll: true });
  state.drawerReturnFocus = null;
  if (state.scene === "maze") state.maze.runtime?.setPaused?.(false);
}
function setDrawerTab(tab) {
  if (!["poses", "teleop", "coords"].includes(tab)) return;
  state.drawerTab = tab;
  for (const button of els.drawerTabs) {
    button.setAttribute("aria-selected", button.dataset.tab === tab ? "true" : "false");
  }
  els.panelPoses.hidden = tab !== "poses";
  els.panelTeleop.hidden = tab !== "teleop";
  els.panelCoords.hidden = tab !== "coords";
  els.drawer.setAttribute("aria-label", tab === "poses" ? "姿态库" : tab === "teleop" ? "遥操作" : "坐标");
  if (tab === "coords") renderPoseList?.();
  if (tab === "teleop") drawHandCanvas();
}
function openTeleopTab() {
  openDrawer("teleop");
}
function openCoordTab() {
  openDrawer("coords");
}

/* ------------------------------------------------------------------------- */
/* Boot and events                                                           */
/* ------------------------------------------------------------------------- */
function bindEvents() {
  els.pauseButton.addEventListener("click", togglePause);
  els.resetButton.addEventListener("click", resetRobot);
  els.cameraResetButton.addEventListener("click", resetCamera);
  els.zoomInButton.addEventListener("click", () => nudgeZoom(0.84));
  els.zoomOutButton.addEventListener("click", () => nudgeZoom(1.19));
  els.fullscreenButton.addEventListener("click", toggleFullscreen);
  els.retryButton.addEventListener("click", () => {
    if (state.meta?.id) requestModel(state.meta.id);
    else if (state.selectedModelId) requestModel(state.selectedModelId);
  });
  els.clearSelectionButton.addEventListener("click", clearSelection);
  els.footerCoordButton.addEventListener("click", openCoordTab);
  els.openPoseButton.addEventListener("click", () => openDrawer("poses"));
  els.openTeleopButton.addEventListener("click", () => openDrawer("teleop"));
  els.openCoordButton.addEventListener("click", openCoordTab);

  els.viewport.addEventListener("pointerdown", beginCameraDrag);
  els.viewport.addEventListener("pointermove", moveCameraDrag);
  els.viewport.addEventListener("pointerup", endCameraDrag);
  els.viewport.addEventListener("pointercancel", endCameraDrag);
  els.viewport.addEventListener("wheel", handleWheel, { passive: false });
  els.viewport.addEventListener("dblclick", (event) => {
    if (state.scene === "maze") return;
    if (event.target.closest("button, a, input, select, .transport, .viewport-tools")) return;
    resetCamera();
  });

  window.addEventListener("pointerup", () => state.activeControls.clear());
  window.addEventListener("pointercancel", () => state.activeControls.clear());
  window.addEventListener("blur", () => {
    state.activeControls.clear();
    state.phone.demoKeys.clear();
    syncDemoInput();
  });
  window.addEventListener("resize", scheduleResize);
  if ("ResizeObserver" in window) new ResizeObserver(scheduleResize).observe(els.viewport);

  document.addEventListener("fullscreenchange", () => {
    els.fullscreenButton.setAttribute("aria-pressed", String(Boolean(document.fullscreenElement)));
    els.fullscreenButton.title = document.fullscreenElement ? "退出全屏" : "全屏画布";
    els.fullscreenButton.setAttribute("aria-label", document.fullscreenElement ? "退出全屏" : "全屏画布");
  });
  if (!els.stage.requestFullscreen) els.fullscreenButton.hidden = true;

  els.drawerBackdrop.addEventListener("click", closeDrawer);
  els.drawerClose.addEventListener("click", closeDrawer);
  for (const button of els.drawerTabs) {
    button.addEventListener("click", () => setDrawerTab(button.dataset.tab));
  }

  els.poseForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!state.meta || state.loading) return;
    const trimmed = els.poseName.value.trim();
    if (!trimmed) {
      toast("请先输入姿态名称", "error");
      els.poseName.focus();
      return;
    }
    savePose(trimmed);
    els.poseName.value = "";
  });

  els.attachmentSelect.addEventListener("change", () => {
    if (!state.meta || state.loading) return;
    if (els.attachmentSelect.value !== state.meta.id) requestModel(els.attachmentSelect.value);
  });

  els.teleopForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (teleopLinksActive()) {
      disconnectTeleop();
    } else {
      connectTeleop(els.teleopIp.value);
    }
  });
  els.teleopAutoToggle.addEventListener("change", () => {
    state.teleopAuto = els.teleopAutoToggle.checked;
    if (!state.teleopAuto) {
      stopPhoneTeleop(true);
      stopHandTeleop(true);
    }
    updateInteractivity();
  });
  els.sensorToggle.addEventListener("click", () => {
    state.sensorOpen = !state.sensorOpen;
    updateSensorPanel();
  });
  els.sensorConnectButton.addEventListener("click", () => {
    openDrawer("teleop");
    if (els.teleopIp) els.teleopIp.focus({ preventScroll: true });
  });
  els.sensorChartMode.addEventListener("change", () => {
    state.sensorChartMode = Object.prototype.hasOwnProperty.call(SENSOR_CHART_MODES, els.sensorChartMode.value)
      ? els.sensorChartMode.value
      : "accel";
    updateSensorPanel();
  });
  els.mazeRestartButton.addEventListener("click", restartMaze);
  els.mazeWinReplayButton.addEventListener("click", restartMaze);
  els.mazeRecenterButton.addEventListener("click", () => state.maze.runtime?.recenterPhone?.());
  els.mazeOpenTeleopButton.addEventListener("click", () => {
    openDrawer("teleop");
    if (els.teleopIp) els.teleopIp.focus({ preventScroll: true });
  });
  els.mazeBackButton.addEventListener("click", () => {
    if (state.selectedModelId) requestModel(state.selectedModelId);
    else exitMaze();
  });
  els.mazeGrip.addEventListener("change", () => state.maze.runtime?.setGrip?.(els.mazeGrip.value));
  els.mazeInvertX.addEventListener("change", () => {
    state.maze.runtime?.setInvert?.(els.mazeInvertX.checked, els.mazeInvertY.checked);
  });
  els.mazeInvertY.addEventListener("change", () => {
    state.maze.runtime?.setInvert?.(els.mazeInvertX.checked, els.mazeInvertY.checked);
  });
  els.axesLegend?.addEventListener("click", () => {
    if (els.axesLegend.disabled) return;
    state.axesVisible = !state.axesVisible;
    updateAxesUi();
    wsSend({ type: "axes", value: state.axesVisible });
  });
  els.phoneScale.addEventListener("input", () => {
    state.phone.scale = clamp(Number(els.phoneScale.value), 0.2, 2);
    updatePhoneUi();
  });
  els.themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "light" ? "dark" : "light");
  });
  els.phoneFrame.addEventListener("change", () => {
    const next = normalizePhoneFrame(els.phoneFrame.value);
    if (next === state.phone.frame) return;
    state.phone.frame = next;
    if (state.phone.enabled && state.phone.pose) {
      state.phone.referencePose = clonePose(state.phone.pose);
    }
    updatePhoneUi();
  });
  els.phoneFollowOrientation.addEventListener("change", () => {
    state.phone.followOrientation = els.phoneFollowOrientation.checked;
  });

  els.handSideSelect.addEventListener("change", () => {
    state.hand.side = ["auto", "left", "right"].includes(els.handSideSelect.value)
      ? els.handSideSelect.value
      : "auto";
    if (state.hand.enabled) stopHandTeleop(true);
    updateHandUi();
  });
  els.handDemoGrip.addEventListener("input", () => {
    state.hand.demoGrip = clamp(Number(els.handDemoGrip.value), 0, 1);
    if (state.hand.link?.demo) state.hand.link.sendDemo({ grip: state.hand.demoGrip });
    updateHandUi();
  });

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    const typing = target && target.closest && target.closest("input, select, textarea, [contenteditable]");
    const key = event.key;
    if (key === "Escape" && state.drawerOpen) {
      closeDrawer();
      return;
    }
    if (state.scene === "maze") return; // embedded maze owns movement / R keys
    const demoKey = demoKeyName(event);
    if (state.phone.demo && state.phone.linkState === "open" && !typing && demoKey) {
      event.preventDefault();
      state.phone.demoKeys.add(demoKey);
      syncDemoInput();
      return;
    }
    if (typing) return;
    if (key === " " && !state.drawerOpen) {
      event.preventDefault();
      togglePause();
    } else if (key.toLowerCase() === "r" && !state.drawerOpen) {
      resetRobot();
    }
  });
  document.addEventListener("keyup", (event) => {
    if (state.scene === "maze") return;
    if (!state.phone.demo || state.phone.linkState !== "open") return;
    const demoKey = demoKeyName(event);
    if (demoKey) {
      state.phone.demoKeys.delete(demoKey);
      syncDemoInput();
    }
  });

  window.addEventListener("beforeunload", () => {
    state.unloading = true;
    clearDemoInput();
    state.phone.link?.close(true);
    state.hand.link?.close(true);
    state.imu.link?.close(true);
    try { state.ws?.close(); } catch (_) { /* ignore */ }
  });
}

function createPhoneLink() {
  const phone = state.phone;
  if (phone.link) return;
  phone.link = new PhoneLink({
    onHello(msg) {
      phone.demo = Boolean(msg.demo);
      phone.error = "";
      phone.hasPose = false;
      phone.pose = null;
      phone.poseSource = "";
      phone.rotationTurns = 0;
      phone.sessionId = "";
      phone.referencePose = null;
      updatePhoneUi();
    },
    onPose(msg) {
      const session = typeof msg.session === "string" ? msg.session : "";
      if (phone.enabled && phone.sessionId && session && session !== phone.sessionId) {
        stopPhoneTeleop(true);
        toast("AR 会话已切换，末端遥操作已停止", "error", 3200);
      }
      const local = readPoseField(msg.local_pose);
      const globalPose = readPoseField(msg.global_pose);
      let pose = local || globalPose;
      let source = local ? "local" : "global";
      // Pin the source while teleop is active; switching local/global frames
      // mid-motion would otherwise make the end-effector jump.
      if (phone.enabled && phone.poseSource) {
        pose = phone.poseSource === "local" ? local : globalPose;
        source = phone.poseSource;
      }
      if (!pose) return;
      if (session) phone.sessionId = session;
      const turns = Number(msg.rotation_turns);
      phone.rotationTurns = Number.isFinite(turns) ? ((Math.trunc(turns) % 4) + 4) % 4 : 0;
      phone.lastPoseAt = performance.now();
      phone.pose = pose;
      phone.poseSource = source;
      phone.velocity = Array.isArray(msg.velocity)
        ? msg.velocity.slice(0, 3).map(Number).filter(Number.isFinite)
        : null;
      phone.frameId = Number(msg.frame_id) || 0;
      if (!phone.hasPose) {
        phone.hasPose = true;
        updateInteractivity();
      }
    },
    onStatus(status) {
      phone.linkState = status;
      phone.connected = status === "open";
      if (status !== "open") {
        phone.hasPose = false;
        phone.pose = null;
        phone.poseSource = "";
        phone.rotationTurns = 0;
        phone.sessionId = "";
        if (phone.enabled) stopPhoneTeleop(true);
      }
      updatePhoneUi();
    },
    onError(message) {
      phone.error = message;
      phone.linkState = "error";
      phone.connected = false;
      phone.hasPose = false;
      phone.pose = null;
      phone.poseSource = "";
      phone.rotationTurns = 0;
      phone.sessionId = "";
      if (phone.enabled) stopPhoneTeleop(true);
      updatePhoneUi();
      toast(message, "error", 4000);
    },
    onClose({ intentional }) {
      phone.connected = false;
      phone.hasPose = false;
      phone.pose = null;
      phone.poseSource = "";
      phone.rotationTurns = 0;
      phone.sessionId = "";
      if (phone.enabled) stopPhoneTeleop(true);
      if (!intentional && !phone.error) toast("手机 AR Pose 连接已断开", "error", 3000);
      updatePhoneUi();
    },
  });
}

async function boot() {
  state.theme = normalizeTheme(document.documentElement.dataset.theme);
  applyTheme(state.theme, { persist: false, notify: false });
  try {
    state.autoEnterMaze = new URLSearchParams(window.location.search).get("scene") === "maze";
  } catch (_) {
    state.autoEnterMaze = false;
  }
  createPhoneLink();
  createHandLink();
  createImuLink();
  bindEvents();
  window.setInterval(tickPhone, 32);
  window.setInterval(tickHand, 32);
  window.setInterval(updateSensorPanel, 100);
  els.pauseIcon.innerHTML = ICONS.pause;
  updatePauseButton(false);
  updateAxesUi();
  try {
    els.teleopIp.value = localStorage.getItem(PHONE_IP_KEY) || "";
  } catch (_) { /* storage can be unavailable */ }
  state.poses = readPoses();
  updateInteractivity();
  renderPoseList();
  updatePhoneUi();
  updateHandUi();
  updateSensorPanel();
  els.viewport.dataset.state = "loading";
  try {
    await loadCatalog();
  } catch (error) {
    setConn("offline", "离线");
    els.railCount.textContent = "—";
    els.viewportErrorText.textContent = error.message || "模型库加载失败";
    els.viewportError.hidden = false;
    els.viewport.dataset.state = "error";
    toast(error.message || "模型库加载失败", "error", 5000);
    return;
  }
  state.poses = readPoses();
  const initial = initialModelId();
  if (!initial) {
    toast("模型库为空", "error");
    return;
  }
  state.selectedModelId = initial;
  state.selectedItemId = state.modelToItem.get(initial)?.id || null;
  storeModel(initial);
  updateModelUrl(initial);
  updateRailSelection(false);
  let initialIp = "";
  try { initialIp = localStorage.getItem(PHONE_IP_KEY) || ""; } catch (_) { /* ignore */ }
  els.teleopIp.value = initialIp;
  connectSocket();
  if (state.connected) {
    sendLoad(initial);
  } else {
    beginLoading(initial);
    state.pendingModel = initial;
  }
}

window.__armConsoleDebug = {
  getState() {
    return {
      ready: Boolean(state.meta && !state.loading && !state.awaitingFrame && state.currentMetaId),
      loading: state.loading,
      loadingModel: state.loadingModelId,
      activeModel: state.meta?.id || null,
      selectedModel: state.selectedModelId,
      selectedItemId: state.selectedItemId,
      pendingModel: state.pendingModel,
      connected: state.connected,
      paused: state.paused,
      serverTheme: state.lastFrame?.theme ?? null,
      selectedIndex: state.selectedIndex,
      controls: state.controls.map((control, index) => ({
        index,
        label: control.label,
        group: control.group,
        target: Number(state.controlEls[index]?.input.value),
        actual: state.lastFrame?.controls?.[index]?.a ?? control.actual,
      })),
      camera: { ...state.camera },
      simTime: state.lastFrame?.t ?? 0,
      contacts: state.lastFrame?.ncon ?? 0,
      serverSelected: state.lastFrame?.selected ?? -1,
      selectedForce: state.lastFrame?.selectedForce ?? null,
      ee: state.lastFrame?.ee || null,
      axesVisible: state.axesVisible,
      axesServer: state.lastFrame?.axes ?? null,
      teleop: state.lastFrame?.teleop || null,
      teleopAuto: state.teleopAuto,
      scene: state.scene,
      mazeActive: state.maze.active,
      mazeReady: state.maze.ready,
      maze: state.maze.lastState
        || (state.maze.runtime?.getState ? state.maze.runtime.getState() : null),
      phone: {
        state: state.phone.linkState,
        connected: state.phone.connected,
        demo: state.phone.demo,
        hasPose: state.phone.hasPose,
        enabled: state.phone.enabled,
        frame: state.phone.frame,
        scale: state.phone.scale,
        followOrientation: state.phone.followOrientation,
        poseSource: state.phone.poseSource,
        rotationTurns: state.phone.rotationTurns,
        sessionId: state.phone.sessionId,
        pose: state.phone.pose,
      },
      imu: {
        state: state.imu.linkState,
        connected: state.imu.connected,
        demo: state.imu.demo,
        hasData: state.imu.hasData,
        error: state.imu.error,
        lastFrameAt: state.imu.lastFrameAt,
        frame: state.imu.frame,
      },
      sensor: {
        ar: els.sensorArChip?.dataset.state || "idle",
        imu: els.sensorImuChip?.dataset.state || "idle",
        arPos: els.sensorArPos?.textContent || "",
        imuAccel: els.sensorImuAccel?.textContent || "",
        hint: els.sensorHint?.textContent || "",
        chartMode: state.sensorChartMode,
      },
      hand: {
        state: state.hand.linkState,
        connected: state.hand.connected,
        demo: state.hand.demo,
        hasHand: state.hand.hasHand,
        enabled: state.hand.enabled,
        side: state.hand.side,
        demoGrip: state.hand.demoGrip,
        error: state.hand.error,
        frame: state.hand.frame,
        meta: state.meta?.hand || null,
        activeSide: state.lastFrame?.handTeleop?.side ?? null,
        openness: state.lastFrame?.handTeleop?.openness ?? null,
        teleop: state.lastFrame?.handTeleop || null,
      },
      drawer: { open: state.drawerOpen, tab: state.drawerTab },
      poseCount: state.poses.filter((pose) => pose.modelId === state.meta?.id).length,
      viewportState: els.viewport.dataset.state,
    };
  },
  requestModel,
  selectControl(index) {
    selectControl(index, "debug", true);
  },
  placeMazeBallAtGoal() {
    return state.maze.runtime?.placeBallAtGoal?.() || false;
  },
  closeDrawer,
  openDrawer,
};

boot();
