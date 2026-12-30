// Browser smoke test for the MuJoCo robot console.
//
// Run from the repository root:
//   node webapp/robot/tests/e2e.test.mjs
//
// It uses puppeteer-core from the existing Tilt Maze package, starts
// `webapp/server.py --demo` on a free port (demo AR pose lets the phone
// teleoperation be exercised with the keyboard), and drives the real UI.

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
  const waitState = (predicate, timeout = 20000, arg) => page.waitForFunction(predicate, { timeout, polling: 50 }, arg);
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

  assert.equal(await page.$$eval(".model-card:not(.is-scene)", (cards) => cards.length), 7, "top rail should list the seven robot scenes");
  assert.equal(await page.$$eval(".model-card.is-scene", (cards) => cards.length), 1, "the rail should offer the 3D maze scene");
  let current = await state();
  assert.equal(current.controls.length, 6, "SO101 should expose six controls");
  assert.equal(current.phone.connected, false);
  assert.equal(current.viewportState, "ready");
  assert.equal(current.phone.connected, false);
  assert.equal(current.viewportState, "ready");
  assert.match(
    await page.$eval("#axesLegend", (el) => el.textContent.replace(/\s+/g, " ")),
    /坐标系\s+X\s+Y\s+Z\s+世界 \/ 末端/,
    "the viewport should expose a world/tool coordinate-system legend",
  );
  assert.equal(await page.$eval("#axesLegend", (el) => el.getAttribute("aria-checked")), "true");
  await page.click("#axesLegend");
  await waitState(() => window.__armConsoleDebug.getState().axesVisible === false);
  await waitState(() => window.__armConsoleDebug.getState().axesServer === false);
  await page.click("#axesLegend");
  await waitState(() => window.__armConsoleDebug.getState().axesVisible === true);
  await waitState(() => window.__armConsoleDebug.getState().axesServer === true);
  assert.equal(await page.$eval("#axesLegend", (el) => el.getAttribute("aria-checked")), "true");

  /* Day/night theme: day is the default and the 3D studio really changes. */
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), "light", "the daytime theme should be the default");
  assert.equal(await page.$eval("#themeLabel", (el) => el.textContent), "夜间");
  const lightMean = await page.evaluate(() => {
    const canvas = document.getElementById("feed");
    const pixels = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
    let total = 0;
    for (let i = 0; i < pixels.length; i += 4) total += pixels[i] + pixels[i + 1] + pixels[i + 2];
    return total / ((pixels.length / 4) * 3);
  });
  await page.click("#themeToggle");
  await waitState(() => document.documentElement.dataset.theme === "dark");
  assert.equal(await page.$eval("#themeLabel", (el) => el.textContent), "白天");
  await waitState(() => window.__armConsoleDebug.getState().serverTheme === "dark");
  await waitState((light) => {
    const canvas = document.getElementById("feed");
    const pixels = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
    let total = 0;
    for (let i = 0; i < pixels.length; i += 4) total += pixels[i] + pixels[i + 1] + pixels[i + 2];
    return total / ((pixels.length / 4) * 3) < light - 30;
  }, 10000, lightMean);
  const darkMean = await page.evaluate(() => {
    const canvas = document.getElementById("feed");
    const pixels = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
    let total = 0;
    for (let i = 0; i < pixels.length; i += 4) total += pixels[i] + pixels[i + 1] + pixels[i + 2];
    return total / ((pixels.length / 4) * 3);
  });
  assert.ok(lightMean > darkMean + 30, `the day theme should brighten the 3D studio (light=${lightMean}, dark=${darkMean})`);
  await page.click("#themeToggle");
  await waitState(() => document.documentElement.dataset.theme === "light");
  await waitState(() => window.__armConsoleDebug.getState().serverTheme === "light");
  await waitState((dark) => {
    const canvas = document.getElementById("feed");
    const pixels = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
    let total = 0;
    for (let i = 0; i < pixels.length; i += 4) total += pixels[i] + pixels[i + 1] + pixels[i + 2];
    return total / ((pixels.length / 4) * 3) > dark + 30;
  }, 10000, darkMean);

  /* Joint selection -> server-side highlight */
  await page.click('.control-row[data-index="0"] .control-label');
  await waitState(() => window.__armConsoleDebug.getState().selectedIndex === 0);
  await waitState(() => window.__armConsoleDebug.getState().serverSelected === 0);
  assert.match(await page.$eval("#selectionChip", (el) => el.textContent.replace(/\s+/g, " ")), /已选关节\s+肩部旋转/);

  /* Slider -> target and actual joint angle */
  await page.$eval("#control-1", (input) => {
    input.value = "30";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await waitState(() => Math.abs(window.__armConsoleDebug.getState().controls[1].target - 30) < 0.6);
  await waitState(() => window.__armConsoleDebug.getState().controls[1].actual > 20, 10000);

  /* Camera orbit, wheel zoom and reset */
  const cameraBefore = (await state()).camera;
  const viewportBox = await page.$eval("#viewport", (el) => {
    const box = el.getBoundingClientRect();
    return { x: box.x, y: box.y, width: box.width, height: box.height };
  });
  await page.mouse.move(viewportBox.x + viewportBox.width * 0.5, viewportBox.y + viewportBox.height * 0.48);
  await page.mouse.down();
  await page.mouse.move(viewportBox.x + viewportBox.width * 0.64, viewportBox.y + viewportBox.height * 0.4, { steps: 8 });
  await page.mouse.up();
  await waitState((azimuth) => Math.abs(window.__armConsoleDebug.getState().camera.azimuth - azimuth) > 10, 8000, cameraBefore.azimuth);
  await page.mouse.move(viewportBox.x + viewportBox.width * 0.5, viewportBox.y + viewportBox.height * 0.5);
  const distanceBeforeWheel = (await state()).camera.distance;
  await page.mouse.wheel({ deltaY: -260 });
  await waitState((distance) => window.__armConsoleDebug.getState().camera.distance < distance - 0.03, 8000, distanceBeforeWheel);
  await page.click("#cameraResetButton");
  await waitState(() => {
    const camera = window.__armConsoleDebug.getState().camera;
    return Math.abs(camera.azimuth - 135) < 1.5 && Math.abs(camera.elevation + 20) < 2;
  }, 8000);

  /* Pause / continue and reset */
  await page.click("#pauseButton");
  await waitState(() => window.__armConsoleDebug.getState().paused === true);
  assert.equal(await page.$eval("#pauseLabel", (el) => el.textContent), "继续");
  await page.click("#pauseButton");
  try {
    await waitState(() => window.__armConsoleDebug.getState().paused === false);
  } catch (error) {
    console.error("pause diagnostics", await state(), "label", await page.$eval("#pauseLabel", (el) => el.textContent), "errors", pageErrors);
    throw error;
  }
  assert.equal(await page.$eval("#pauseLabel", (el) => el.textContent), "暂停");

  /* Save a custom-named pose, reset the robot, restore the pose */
  await page.click("#openPoseButton");
  await page.type("#poseName", "抓取准备");
  await page.click("#savePoseButton");
  await waitState(() => window.__armConsoleDebug.getState().poseCount === 1);
  await page.click("#drawerClose");
  await page.click("#resetButton");
  await waitState(() => window.__armConsoleDebug.getState().controls[1].target < 2, 10000);
  await page.click("#openPoseButton");
  await page.click(".pose-restore");
  await waitState(() => window.__armConsoleDebug.getState().controls[1].target > 20, 10000);
  current = await state();
  assert.equal(current.drawer.open, false, "restoring a pose closes the drawer");
  assert.equal(current.controls[0].label, "肩部旋转");

  /* Coordinates drawer */
  await page.click("#openCoordButton");
  await page.waitForSelector("#panel-coords:not([hidden])");
  assert.equal(await page.$$eval("#coordTableBody tr", (rows) => rows.length), 6);
  assert.match(await page.$eval("#coordX", (el) => el.textContent), /^-?\d+\.\d{3}$/);
  await page.click("#drawerClose");

  /* Combined teleoperation: one connection opens both AR Pose and hand
     streams, and detected data auto-starts arm and end-effector control
     without pressing a start button. */
  await page.click('.control-row[data-index="0"] .control-label');
  await waitState(() => window.__armConsoleDebug.getState().selectedIndex === 0);
  await page.click("#openTeleopButton");
  await page.waitForSelector("#panel-teleop:not([hidden])");
  assert.equal(await page.$eval("#panel-teleop h2", (el) => el.textContent), "手机与手势遥操作");
  assert.equal(await page.$eval("#teleopAutoToggle", (el) => el.checked), true, "automatic takeover is on by default");
  await page.$eval("#teleopIp", (el) => { el.value = "demo"; });
  await page.click("#teleopConnectButton");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.phone.state === "open" && current.hand.state === "open"
      && current.phone.hasPose && current.hand.hasHand && current.phone.demo;
  }, 25000);
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.phone.enabled && current.hand.enabled
      && current.teleop?.active === true && current.hand.teleop?.active === true;
  }, 20000);
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.imu.state === "open" && current.imu.hasData
      && current.sensor?.ar === "live" && current.sensor?.imu === "live";
  }, 20000);
  await waitState(() => window.__armConsoleDebug.getState().selectedIndex === -1);
  assert.notEqual(await page.$eval("#sensorArPos", (el) => el.textContent), "—", "the right-side sensor panel should show live AR pose");
  assert.match(await page.$eval("#sensorImuAccel", (el) => el.textContent), /^x .* y .* z /);
  assert.equal(await page.$eval("#teleopConnectButton", (el) => el.textContent), "断开");
  assert.equal(await page.$eval("#teleopModeWarning", (el) => el.hidden), false, "demo mode should be called out in the teleop panel");
  assert.equal(await page.$eval("#control-1", (el) => el.disabled), true, "AR teleop locks the arm without a start click");
  assert.equal(await page.$eval("#control-5", (el) => el.disabled), true, "automatic hand teleop locks the gripper");
  const eeBefore = (await state()).ee.position;
  await page.keyboard.down("ArrowRight");
  await waitState(() => window.__armConsoleDebug.getState().phone.pose?.position[0] > 0.1, 10000);
  await waitState((before) => {
    const ee = window.__armConsoleDebug.getState().ee?.position;
    if (!ee) return false;
    return Math.hypot(ee[0] - before[0], ee[1] - before[1], ee[2] - before[2]) > 0.02;
  }, 12000, eeBefore);
  const teleopNow = (await state()).teleop;
  assert.ok(teleopNow?.active, "AR pose teleop should remain active while phone is held");
  assert.ok(teleopNow.target, "server should publish the IK target pose");
  await page.keyboard.up("ArrowRight");

  /* Phone forward (W) must follow the site's initial camera frame, including
     its downward pitch, rather than moving only in the horizontal plane. */
  await waitState(() => window.__armConsoleDebug.getState().phone.pose?.position[0] < 0.05, 10000);
  const targetZBeforeForward = (await state()).teleop.target.position[2];
  await page.keyboard.down("w");
  await waitState(() => window.__armConsoleDebug.getState().phone.pose?.position[2] < -0.1, 10000);
  await waitState(
    (beforeZ) => window.__armConsoleDebug.getState().teleop?.target?.position?.[2] < beforeZ - 0.015,
    10000,
    targetZBeforeForward,
  );
  await page.keyboard.up("w");

  /* Motion frame selector.  The default camera frame was exercised above;
     switching live to the robot base frame must rebase without a jump and
     make phone-right move the target along base -Y. */
  assert.deepEqual(
    await page.$$eval("#phoneFrame option", (options) => options.map((option) => option.value)),
    ["camera", "base", "tool"],
  );
  await page.select("#phoneFrame", "base");
  await page.evaluate(() => document.activeElement?.blur());
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.phone.frame === "base" && current.teleop?.frame === "base";
  }, 8000);
  await sleep(350);
  const baseStart = await state();
  const basePhoneX = baseStart.phone.pose.position[0];
  const baseTargetY = baseStart.teleop.target.position[1];
  await page.keyboard.down("ArrowRight");
  await waitState((x) => {
    const current = window.__armConsoleDebug.getState();
    return current.phone.pose?.position[0] > x + 0.06;
  }, 10000, basePhoneX);
  await waitState((y) => {
    const current = window.__armConsoleDebug.getState();
    return current.teleop?.target?.position?.[1] < y - 0.012;
  }, 10000, baseTargetY);
  await page.keyboard.up("ArrowRight");
  await page.select("#phoneFrame", "tool");
  await page.evaluate(() => document.activeElement?.blur());
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.phone.frame === "tool" && current.teleop?.frame === "tool";
  }, 8000);
  assert.match(await page.$eval("#phoneFrameHint", (el) => el.textContent), /工具/);
  await page.select("#phoneFrame", "camera");
  await page.evaluate(() => document.activeElement?.blur());
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.phone.frame === "camera" && current.teleop?.frame === "camera";
  }, 8000);

  /* Automatic hand teleop on the integrated SO101 gripper. */
  await page.$eval("#handDemoGrip", (el) => {
    el.value = "1";
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.hand.teleop?.active && current.hand.openness < 0.15 && current.controls[5].target < 10;
  }, 15000);
  await waitState(() => window.__armConsoleDebug.getState().controls[5].actual < 25, 15000);

  /* Turning automatic takeover off stops both teleops and unlocks controls. */
  await page.click("#teleopAutoToggle");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.teleopAuto === false && current.phone.enabled === false
      && current.hand.enabled === false && current.teleop?.active === false
      && current.hand.teleop?.active === false;
  }, 10000);
  assert.equal(await page.$eval("#control-1", (el) => el.disabled), false, "arm unlocks when auto takeover is off");
  assert.equal(await page.$eval("#control-5", (el) => el.disabled), false, "gripper unlocks when auto takeover is off");
  await page.click("#drawerClose");

  /* Sensor history chart: rolling lines are drawn and the series selector works. */
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.sensor?.ar === "live" && current.sensor?.imu === "live";
  });
  await sleep(400);
  const chartInk = await page.evaluate(() => {
    const canvas = document.getElementById("sensorChart");
    const pixels = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
    let ink = 0;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 0) ink += 1;
    return ink;
  });
  assert.ok(chartInk > 100, `the sensor chart should draw the rolling history (ink=${chartInk})`);
  await page.select("#sensorChartMode", "gyro");
  await waitState(() => window.__armConsoleDebug.getState().sensor.chartMode === "gyro");
  await sleep(250);
  await page.select("#sensorChartMode", "ar_vel");
  await waitState(() => window.__armConsoleDebug.getState().sensor.chartMode === "ar_vel");
  await sleep(250);
  await page.select("#sensorChartMode", "accel");
  await waitState(() => window.__armConsoleDebug.getState().sensor.chartMode === "accel");

  /* UR5e attachment menu: bare arm plus Robotiq / Leap hand variants */
  await page.click('.model-card[data-item-id="ur5e"]');
  await waitReady("ur5e", 45000);
  assert.equal(await page.$eval("#attachmentRow", (el) => el.hidden), false);
  assert.deepEqual(
    await page.$$eval("#attachmentSelect option", (options) => options.map((option) => option.textContent)),
    ["无末端", "Robotiq 2F-85", "Leap Hand · 右", "Leap Hand · 左"],
  );
  await page.select("#attachmentSelect", "ur5e_robotiq");
  await waitReady("ur5e_robotiq", 45000);
  current = await state();
  assert.equal(current.controls.length, 7, "UR5e + Robotiq should expose 7 controls");
  assert.equal(current.selectedItemId, "ur5e", "the UR5e rail card stays selected for attachments");
  assert.match(await page.$eval("#stageName", (el) => el.textContent), /UR5e \+ Robotiq/);
  assert.equal(await page.$$eval('.model-card[aria-pressed="true"]', (cards) => cards.length), 1);

  /* The attached Robotiq 2F-85 must also take over from the hand stream. */
  await page.click("#openTeleopButton");
  await page.waitForSelector("#panel-teleop:not([hidden])");
  assert.match(await page.$eval("#handModelKind", (el) => el.textContent), /二指夹爪/);
  await page.$eval("#handDemoGrip", (el) => {
    el.value = "0";
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await page.click("#teleopAutoToggle");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.teleopAuto && current.phone.enabled && current.hand.enabled
      && current.hand.teleop?.active === true;
  }, 15000);
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.hand.teleop?.active && current.hand.openness > 0.85 && current.controls[6].target < 8;
  }, 15000);
  await page.$eval("#handDemoGrip", (el) => {
    el.value = "1";
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.hand.teleop?.active && current.hand.openness < 0.15 && current.controls[6].target > 80;
  }, 15000);
  await waitState(() => window.__armConsoleDebug.getState().controls[6].actual > 30, 15000);
  await page.click("#teleopAutoToggle");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.teleopAuto === false && current.phone.enabled === false
      && current.hand.enabled === false && current.hand.teleop?.active === false;
  }, 10000);
  await page.click("#drawerClose");

  /* Switch to the hardest scene: UR5e + 16DOF Leap Hand */
  await page.select("#attachmentSelect", "ur5e_leap");
  await waitReady("ur5e_leap", 45000);
  current = await state();
  assert.equal(current.controls.length, 22, "UR5e + Leap should expose 22 controls");
  assert.equal(current.activeModel, "ur5e_leap");
  assert.equal(current.selectedItemId, "ur5e");
  assert.match(await page.$eval("#stageName", (el) => el.textContent), /UR5e \+ Leap/);
  const canvasMean = await page.evaluate(() => {
    const canvas = document.getElementById("feed");
    const context = canvas.getContext("2d");
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let total = 0;
    for (let i = 0; i < pixels.length; i += 4) total += pixels[i] + pixels[i + 1] + pixels[i + 2];
    return total / ((pixels.length / 4) * 3);
  });
  assert.ok(canvasMean > 5, `the 3D viewport should not be black (mean=${canvasMean})`);

  /* Re-enable automatic takeover on UR5e + Leap Hand.  The phone and hand
     links stayed open across model switches, so both streams auto-start. */
  await page.$eval("#handDemoGrip", (el) => {
    el.value = "0";
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await page.click("#openTeleopButton");
  await page.waitForSelector("#panel-teleop:not([hidden])");
  assert.equal(await page.$eval("#handModelKind", (el) => el.textContent), "Leap Hand · 右手 · 逐指关节");
  await waitState(() => {
    const hand = window.__armConsoleDebug.getState().hand;
    return hand.state === "open" && hand.hasHand && hand.demo;
  }, 20000);
  await sleep(400);
  assert.equal(await page.$eval("#teleopAutoToggle", (el) => el.checked), false);
  await page.click("#teleopAutoToggle");
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.teleopAuto && current.phone.enabled && current.hand.enabled
      && current.teleop?.active === true && current.hand.teleop?.active === true;
  }, 15000);
  for (const index of [6, 8, 9, 10]) {
    assert.equal(await page.$eval(`#control-${index}`, (el) => el.disabled), true, `Leap finger ${index} locks`);
  }
  assert.equal(await page.$eval("#control-7", (el) => el.disabled), false, "Leap splay stays manual");
  const skeletonInk = await page.evaluate(() => {
    const canvas = document.getElementById("handCanvas");
    const pixels = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
    const daylight = document.documentElement.dataset.theme === "light";
    let ink = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      const sum = pixels[i] + pixels[i + 1] + pixels[i + 2];
      if (daylight ? sum < 420 : sum > 150) ink += 1;
    }
    return ink;
  });
  assert.ok(skeletonInk > 500, `the hand skeleton should be drawn (ink=${skeletonInk})`);
  await page.$eval("#handDemoGrip", (el) => {
    el.value = "1";
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await waitState(() => {
    const current = window.__armConsoleDebug.getState();
    return current.hand.teleop?.active && current.hand.openness < 0.15 && current.controls[6].target > 60;
  }, 15000);
  await waitState(() => window.__armConsoleDebug.getState().controls[6].actual > 30, 15000);
  const leapHand = (await state()).hand;
  assert.equal(leapHand.teleop.side, "right", "UR5e + Leap right should follow the right human hand");
  assert.ok(leapHand.teleop.curls.index > 0.5, "index finger curl should be reported");
  await page.click("#teleopAutoToggle");
  await waitState(() => window.__armConsoleDebug.getState().hand.teleop?.active === false);
  await page.click("#drawerClose");

  assert.deepEqual(pageErrors, [], "no browser errors allowed");
  console.log(`robot console e2e: OK (port ${port})`);
} catch (error) {
  failure = error;
  console.error(error);
  console.error(`--- server log ---\n${serverLog}`);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server.exitCode === null) server.kill("SIGTERM");
}
if (failure) process.exit(1);
