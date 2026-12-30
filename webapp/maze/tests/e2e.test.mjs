import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const root = dirname(fileURLToPath(import.meta.url));
const repo = resolve(root, "../..");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function freePort() {
  return new Promise((res, rej) => {
    const server = createServer();
    server.on("error", rej);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => res(port));
    });
  });
}

const pythonCandidates = [
  process.env.PYTHON,
  resolve(repo, ".venv/bin/python"),
  resolve(repo, "../.venv/bin/python"),
].filter(Boolean);
const python = pythonCandidates.find((p) => existsSync(p)) || "python3";
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const port = await freePort();
const serverLog = [];
const server = spawn(python, ["server.py", "--demo", "--port", String(port)], {
  cwd: resolve(root, "../.."),
  stdio: ["ignore", "pipe", "pipe"],
});
server.stdout.on("data", (chunk) => serverLog.push(chunk.toString()));
server.stderr.on("data", (chunk) => serverLog.push(chunk.toString()));

let browser = null;
let failed = false;

async function waitForServer() {
  for (let i = 0; i < 100; i += 1) {
    if (server.exitCode !== null) throw new Error(`server exited early:\n${serverLog.join("")}`);
    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/health`);
      if (res.ok) return;
    } catch (_) {
      /* retry */
    }
    await sleep(100);
  }
  throw new Error(`server did not start:\n${serverLog.join("")}`);
}

try {
  await waitForServer();
  if (!existsSync(chrome)) throw new Error(`Chrome not found at ${chrome}; set CHROME_PATH`);
  browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ["--no-sandbox", "--enable-webgl", "--ignore-gpu-blocklist", "--use-angle=metal"],
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
  });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });

  const debugState = () => page.evaluate(() => window.__tiltMazeDebug?.getState());
  const waitState = (predicate, timeout = 15000) =>
    page.waitForFunction(predicate, { timeout, polling: 50 });

  await page.goto(`http://127.0.0.1:${port}/maze?debug=1`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction(() => window.__tiltMazeDebug?.getState().ready, { timeout: 30000, polling: 100 });
  // Start from a clean browser profile state: best time and remembered grip.
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction(() => window.__tiltMazeDebug?.getState().ready, { timeout: 30000, polling: 100 });
  assert.equal(await page.$eval("#menuLayer", (el) => el.hidden), false, "start menu should be visible");
  assert.equal((await debugState()).phase, "menu");

  /* ---------------------------------------------------------------- keyboard */
  await page.click("#keyboardModeButton");
  await waitState(() => window.__tiltMazeDebug.getState().phase === "ready");
  assert.equal(await page.$eval("#menuLayer", (el) => el.hidden), true);
  assert.equal(await page.$eval("#legendCard", (el) => el.hidden), false);
  assert.equal(await page.$eval("#timerDisplay", (el) => el.textContent), "00:00.00");

  const start = (await debugState()).ball;
  await page.keyboard.down("ArrowRight");
  await page.waitForFunction(
    (startX) => {
      const s = window.__tiltMazeDebug.getState();
      return s.timerMs > 250 && s.ball.x > startX + 0.16;
    },
    { timeout: 8000, polling: 50 },
    start.x,
  );
  await page.keyboard.up("ArrowRight");
  await sleep(200);
  let state = await debugState();
  const keyboardBallX = state.ball.x;
  assert.equal(state.phase, "playing");
  assert.ok(state.ball.x > start.x + 0.12, `keyboard right should roll the ball +x, got ${state.ball.x}`);
  assert.ok(Math.abs(state.ball.y - start.y) < 0.05, "rolling right should not drift in y");
  assert.match(await page.$eval("#hintBar", (el) => el.textContent), /倾斜平台/);

  await page.keyboard.press("KeyR");
  await waitState(() => window.__tiltMazeDebug.getState().phase === "ready" && window.__tiltMazeDebug.getState().timerMs === 0);
  state = await debugState();
  assert.ok(Math.abs(state.ball.x - start.x) < 0.001 && Math.abs(state.ball.y - start.y) < 0.001);
  assert.equal(await page.$eval("#timerDisplay", (el) => el.textContent), "00:00.00");

  // Pause and resume: time must stand still while the menu is open.
  await page.keyboard.down("ArrowUp");
  await waitState(() => window.__tiltMazeDebug.getState().timerMs > 150);
  await page.keyboard.up("ArrowUp");
  await page.keyboard.press("Escape");
  await waitState(() => window.__tiltMazeDebug.getState().menuOpen && window.__tiltMazeDebug.getState().pausedByMenu);
  assert.equal(await page.$eval("#continueButton", (el) => el.hidden), false);
  const pausedAt = (await debugState()).timerMs;
  await sleep(350);
  assert.ok(Math.abs((await debugState()).timerMs - pausedAt) < 2, "timer should be frozen in the pause menu");
  await page.click("#continueButton");
  await waitState(() => !window.__tiltMazeDebug.getState().menuOpen && window.__tiltMazeDebug.getState().phase === "playing");
  await sleep(250);
  assert.ok((await debugState()).timerMs > pausedAt + 150, "timer should resume after Continue");

  // Win + restart with R.
  await page.keyboard.press("KeyR");
  await waitState(() => window.__tiltMazeDebug.getState().phase === "ready");
  await page.keyboard.down("ArrowRight");
  await waitState(() => window.__tiltMazeDebug.getState().phase === "playing");
  await page.keyboard.up("ArrowRight");
  assert.equal(await page.evaluate(() => window.__tiltMazeDebug.placeBallAtGoal()), true);
  await waitState(() => window.__tiltMazeDebug.getState().phase === "won");
  await waitState(() => !document.getElementById("winLayer").hidden);
  assert.match(await page.$eval("#winTime", (el) => el.textContent), /^\d\d:\d\d\.\d\d$/);
  assert.equal(await page.$eval("#winRecord", (el) => el.hidden), false, "first clear is a new record");
  await page.keyboard.press("KeyR");
  await waitState(() => window.__tiltMazeDebug.getState().phase === "ready" && document.getElementById("winLayer").hidden);
  assert.equal(await page.$eval("#timerDisplay", (el) => el.textContent), "00:00.00");

  /* --------------------------------------------------------------- asMagic */
  // Open the mode menu from the ready state and connect to the demo IMU feed.
  await page.keyboard.press("Escape");
  await waitState(() => window.__tiltMazeDebug.getState().menuOpen);
  await page.click("#phoneModeButton");
  await waitState(() => !document.getElementById("phoneSetup").hidden);
  await page.click("#connectButton");
  await waitState(() => !document.getElementById("calibrationLayer").hidden, 15000);
  await waitState(() => !document.getElementById("calibrateButton").disabled, 5000);
  assert.equal((await debugState()).phase, "ready");
  assert.equal((await debugState()).timerMs, 0, "calibration must happen before the timer starts");
  assert.match(await page.$eval("#calHint", (el) => el.textContent), /可以开始校准/);
  assert.equal(await page.$eval('[data-grip="landscape-left"]', (el) => el.classList.contains("is-active")), true, "landscape gamepad grip should be the default");

  await page.click("#calibrateButton");
  await waitState(() => !document.getElementById("calStage2").hidden, 7000);
  assert.match(await page.$eval("#calTitle2", (el) => el.textContent), /请拿起手机/);
  assert.equal(await page.evaluate(() => window.__tiltMazeDebug.getState().calibrated), true);
  await waitState(() => !document.getElementById("calStage3").hidden, 9000);
  assert.match(await page.$eval("#calStage3", (el) => el.textContent), /握持已对中/);
  await waitState(() => window.__tiltMazeDebug.getState().phase === "playing", 7000);
  const phoneStart = await debugState();
  assert.equal(phoneStart.mode, "phone");
  assert.equal(phoneStart.demo, true);
  assert.equal(await page.$eval("#calibrationLayer", (el) => el.hidden), true);
  assert.match(await page.$eval("#modeChip", (el) => el.textContent), /DEMO/);
  assert.ok(phoneStart.timerMs < 1500);

  // The demo bridge turns keyboard input into synthetic IMU gravity, so this
  // exercises the complete phone → server → browser → MuJoCo path.
  await page.keyboard.down("ArrowUp");
  await sleep(550);
  await page.keyboard.up("ArrowUp");
  await sleep(220);
  state = await debugState();
  const phoneMovedY = state.ball.y;
  assert.ok(state.ball.y > phoneStart.ball.y + 0.12, `phone tilt should roll the ball +y, got ${state.ball.y}`);
  assert.ok(state.timerMs > 600);

  // Restart in phone mode keeps the calibrated link and waits for input again.
  await page.keyboard.press("KeyR");
  await waitState(() => window.__tiltMazeDebug.getState().phase === "ready");
  assert.equal((await debugState()).calibrated, true);
  await page.keyboard.down("ArrowRight");
  await waitState(() => window.__tiltMazeDebug.getState().phase === "playing");
  await page.keyboard.up("ArrowRight");

  // Win card replay must keep the phone session alive.
  assert.equal(await page.evaluate(() => window.__tiltMazeDebug.placeBallAtGoal()), true);
  await waitState(() => !document.getElementById("winLayer").hidden);
  await page.click("#winReplayButton");
  await waitState(() => window.__tiltMazeDebug.getState().phase === "ready" && document.getElementById("winLayer").hidden);
  await page.keyboard.down("ArrowLeft");
  await waitState(() => window.__tiltMazeDebug.getState().phase === "playing");
  await page.keyboard.up("ArrowLeft");
  state = await debugState();
  assert.equal(state.mode, "phone");
  assert.equal(state.calibrationActive, false);
  assert.equal(await page.evaluate(() => window.__tiltMazeDebug.getState().ready), true);

  // Pausing a phone game offers a recalibration path that keeps the live link.
  await page.keyboard.press("Escape");
  await waitState(() => window.__tiltMazeDebug.getState().menuOpen && !document.getElementById("recalibrateButton").hidden);
  await page.click("#recalibrateButton");
  await waitState(() => window.__tiltMazeDebug.getState().calibrationActive && window.__tiltMazeDebug.getState().calibrationStage === 1);
  assert.equal(await page.$eval("#calibrationLayer", (el) => el.hidden), false);
  await waitState(() => !document.getElementById("calibrateButton").disabled, 7000);
  assert.equal((await debugState()).mode, "phone", "recalibration must keep the phone mode and link alive");
  await page.click("#calCancelButton");
  await waitState(() => window.__tiltMazeDebug.getState().phase === "menu" && !document.getElementById("menuLayer").hidden);
  assert.equal((await debugState()).mode, null);

  // The initial calibration screen explicitly requires a flat phone.
  assert.equal(await page.$eval("#invertX", (el) => el.checked), false);
  assert.deepEqual(errors, [], `browser errors:\n${errors.join("\n")}`);
  console.log("e2e tests passed:", {
    keyboardBallX: Number(keyboardBallX.toFixed(2)),
    phoneBallY: Number(phoneMovedY.toFixed(2)),
    serverPort: port,
  });
} catch (error) {
  failed = true;
  console.error(error);
  console.error("--- server log ---");
  console.error(serverLog.join(""));
} finally {
  try {
    if (browser) {
      await Promise.race([browser.close(), sleep(2500)]);
      browser.process()?.kill("SIGKILL");
    }
  } catch (_) {
    /* ignore */
  }
  try {
    server.kill("SIGTERM");
    await Promise.race([new Promise((res) => server.once("exit", res)), sleep(1500)]);
    if (server.exitCode === null) server.kill("SIGKILL");
  } catch (_) {
    /* ignore */
  }
  process.exit(failed ? 1 : 0);
}
