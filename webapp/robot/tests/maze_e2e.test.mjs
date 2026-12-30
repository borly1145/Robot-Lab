// Browser test for the embedded 3D Tilt Maze in the robot console.
//
// Run from the repository root:
//   node webapp/robot/tests/maze_e2e.test.mjs
//
// It starts the demo server, loads the robot console, enters the maze from
// the model rail, verifies keyboard control, wins a run, connects the demo
// AR/hand/IMU channels, checks the automatic phone-tilt handover and the live
// right-side sensor panel, then returns to a robot model.

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(new URL("../../maze/package.json", import.meta.url));
const puppeteer = require("puppeteer-core");

const root = dirname(fileURLToPath(import.meta.url));
const repo = resolve(root, "../../..");
const sleep = (ms) => new Promise((resolvePromise) => setTimeout(resolvePromise, ms));
const python = [process.env.PYTHON, resolve(repo, ".venv/bin/python")].filter(Boolean).find((path) => existsSync(path)) || "python3";
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

async function freePort() {
  return new Promise((resolvePort, reject) => {
    const server = createServer();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolvePort(port));
    });
  });
}

const port = await freePort();
const server = spawn(python, ["webapp/server.py", "--demo", "--port", String(port), "--host", "127.0.0.1"], {
  cwd: repo,
  stdio: ["ignore", "pipe", "pipe"],
});
let serverLog = "";
server.stdout.on("data", (chunk) => { serverLog += chunk.toString(); });
server.stderr.on("data", (chunk) => { serverLog += chunk.toString(); });

let browser = null;
let page = null;
let pageErrors = [];
let failure = null;

try {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    if (server.exitCode !== null) throw new Error(`server exited early:\n${serverLog}`);
    try {
      const response = await fetch(`http://127.0.0.1:${port}/api/health`);
      if (response.ok) break;
    } catch (_) {
      /* retry */
    }
    await sleep(100);
  }
  assert.ok(existsSync(chrome), `Chrome not found at ${chrome}; set CHROME_PATH`);

  browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ["--no-sandbox", "--enable-webgl", "--ignore-gpu-blocklist", "--use-angle=metal"],
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
  });
  page = await browser.newPage();
  page.on("pageerror", (error) => pageErrors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") pageErrors.push(`console: ${message.text()}`);
  });

  const state = () => page.evaluate(() => window.__armConsoleDebug?.getState());
  const waitState = (predicate, timeout = 20000, arg) => page.waitForFunction(predicate, { timeout, polling: 80 }, arg);
  const waitReady = (modelId, timeout = 30000) => waitState(
    (id) => {
      const current = window.__armConsoleDebug?.getState();
      return current?.ready && current.activeModel === id;
    },
    timeout,
    modelId,
  );

  await page.goto(`http://127.0.0.1:${port}/robot?model=so101`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await waitReady("so101", 45000);
  assert.equal(await page.$$eval(".model-card:not(.is-scene)", (cards) => cards.length), 7);
  assert.equal(await page.$$eval(".model-card.is-scene", (cards) => cards.length), 1);

  /* Load the embedded maze from the model rail. */
  await page.click(".model-card.is-scene");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.scene === "maze" && current.mazeReady && current.maze?.phase === "ready";
  }, 60000);
  await sleep(400);
  let current = await state();
  assert.equal(current.selectedItemId, "maze");
  assert.equal(current.maze.mode, "keyboard", "the maze must start in keyboard mode");
  assert.equal(await page.$eval("#feed", (el) => el.hidden), true, "the robot rendering is replaced by the maze");
  assert.equal(await page.$eval("#mazeCanvas", (el) => el.hidden), false);
  assert.equal(await page.$eval("#mazeHud", (el) => el.hidden), false);
  assert.equal(await page.$eval("#panelTitle", (el) => el.textContent), "3D 迷宫控制");
  assert.equal(await page.$eval("#mazePanel", (el) => el.hidden), false);
  assert.equal(await page.$eval("#robotTelemetry", (el) => el.hidden), true);
  assert.equal(await page.$eval("#sensorPanel", (el) => el.hidden), false, "the phone sensor panel stays visible in maze mode");

  /* Keyboard is the default control. */
  const ballBefore = current.maze.ball;
  await page.keyboard.down("ArrowRight");
  await sleep(700);
  await page.keyboard.up("ArrowRight");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.maze?.phase === "playing" && current.maze.timerMs > 100;
  }, 12000);
  await sleep(500);
  current = await state();
  assert.ok(current.maze.ball.x > ballBefore.x + 0.2, "ArrowRight should roll the ball right on the keyboard path");
  assert.equal(await page.$eval("#mazeHudControl", (el) => el.textContent), "键盘");

  /* Winning (using the runtime's debug teleport) must show the result card. */
  assert.equal(await page.evaluate(() => window.__armConsoleDebug.placeMazeBallAtGoal()), true);
  await waitState(() => !document.getElementById("mazeWinLayer").hidden, 12000);
  assert.equal(await page.$eval("#mazeWinRecord", (el) => el.hidden), false, "the first clear is a new record");
  await page.click("#mazeWinReplayButton");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.maze?.phase === "ready" && document.getElementById("mazeWinLayer").hidden;
  }, 12000);

  /* Connect the demo AR/hand/IMU channels.  IMU data must auto-switch the maze
     to phone tilt, and the live sensor panel must fill in on the right. */
  await page.click("#mazeOpenTeleopButton");
  await page.waitForSelector("#panel-teleop:not([hidden])");
  await page.$eval("#teleopIp", (el) => { el.value = "demo"; });
  await page.click("#teleopConnectButton");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.phone.state === "open" && current.hand.state === "open"
      && current.imu.state === "open" && current.imu.hasData;
  }, 25000);
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.phone.enabled === false && current.hand.enabled === false;
  }, 8000);
  await page.click("#drawerClose");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.maze?.mode === "phone" && current.maze.phoneCentered;
  }, 15000);
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.sensor?.ar === "live" && current.sensor?.imu === "live";
  }, 10000);
  await sleep(300);
  assert.match(await page.$eval("#mazeModeLabel", (el) => el.textContent), /手机体感/);
  assert.match(await page.$eval("#sensorImuAccel", (el) => el.textContent), /^x .* y .* z /);
  assert.notEqual(await page.$eval("#sensorArPos", (el) => el.textContent), "—");

  /* In demo mode the keyboard simulates the phone IMU; left tilt must move the ball. */
  const phoneBallBefore = (await state()).maze.ball;
  await page.keyboard.down("ArrowLeft");
  await sleep(800);
  await page.keyboard.up("ArrowLeft");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.maze?.phase === "playing" && current.maze.timerMs > 100;
  }, 12000);
  await sleep(500);
  current = await state();
  assert.ok(current.maze.ball.x < phoneBallBefore.x - 0.2, "the simulated phone tilt should roll the ball left");
  assert.equal(current.maze.mode, "phone");

  /* Returning to a robot model restores the robot viewport and auto teleop. */
  await page.click('.model-card[data-item-id="so101"]');
  await waitReady("so101", 45000);
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.scene === "robot" && current.phone.enabled && current.hand.enabled;
  }, 15000);
  await sleep(300);
  current = await state();
  assert.equal(await page.$eval("#mazeCanvas", (el) => el.hidden), true);
  assert.equal(await page.$eval("#feed", (el) => el.hidden), false);
  assert.equal(await page.$eval("#panelTitle", (el) => el.textContent), "关节控制");
  assert.equal(await page.$eval("#mazePanel", (el) => el.hidden), true);
  assert.equal(await page.$eval("#robotTelemetry", (el) => el.hidden), false);
  assert.ok(current.simTime > 0, "robot frames should resume after leaving the maze");
  assert.match(await page.$eval("#stageName", (el) => el.textContent), /SO101/);

  assert.deepEqual(pageErrors, [], "no browser errors allowed");
  console.log(`embedded maze e2e: OK (port ${port})`);
} catch (error) {
  failure = error;
  console.error(error);
  console.error(`--- server log ---\n${serverLog}`);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server.exitCode === null) server.kill("SIGTERM");
}
if (failure) process.exit(1);
