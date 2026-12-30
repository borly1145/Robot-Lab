(function () {
  'use strict';

  var IPV4 = /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
  var params = new URLSearchParams(window.location.search);
  var ip = (params.get('ip') || '').trim();

  function isAddress(value) {
    return IPV4.test(value) || value === 'usb' || value.startsWith('usb:');
  }

  if (!isAddress(ip)) {
    window.location.replace('/');
    return;
  }

  function $(id) {
    return document.getElementById(id);
  }

  var exitBtn = $('exitBtn');
  var ipChip = $('ipChip');
  var demoBadge = $('demoBadge');
  var statusAr = $('statusAr');
  var statusImu = $('statusImu');
  var toastEl = $('toast');

  var rgbImg = $('rgbImg');
  var rgbEmpty = $('rgbEmpty');
  var rgbMeta = $('rgbMeta');
  var depthImg = $('depthImg');
  var depthEmpty = $('depthEmpty');
  var depthMeta = $('depthMeta');
  var poseMeta = $('poseMeta');
  var arPosition = $('arPosition');
  var arVelocity = $('arVelocity');
  var arSpeed = $('arSpeed');
  var arIntrinsics = $('arIntrinsics');
  var arFrame = $('arFrame');
  var arSession = $('arSession');

  var imuAccel = $('imuAccel');
  var imuGyro = $('imuGyro');
  var imuMag = $('imuMag');
  var imuGravity = $('imuGravity');
  var imuUserAcc = $('imuUserAcc');
  var imuTime = $('imuTime');
  var imuAttitudeRow = $('imuAttitudeRow');
  var imuAttitude = $('imuAttitude');

  ipChip.textContent = ip;

  // -------------------------------------------------------------------------
  // Formatting helpers
  // -------------------------------------------------------------------------
  function formatNumber(value, digits) {
    var n = Number(value);
    if (!Number.isFinite(n)) return '—';
    return n.toFixed(digits);
  }

  function signed(value, digits) {
    var n = Number(value);
    if (!Number.isFinite(n)) return '—';
    return (n >= 0 ? '+' : '') + n.toFixed(digits);
  }

  function vectorText(values, digits) {
    if (!Array.isArray(values) || values.length < 3) return '—';
    var d = digits === undefined ? 2 : digits;
    return 'x ' + signed(values[0], d) +
      '  y ' + signed(values[1], d) +
      '  z ' + signed(values[2], d);
  }

  function quaternionText(values) {
    if (!Array.isArray(values) || values.length < 4) return '—';
    return 'x ' + signed(values[0], 2) +
      '  y ' + signed(values[1], 2) +
      '  z ' + signed(values[2], 2) +
      '  w ' + signed(values[3], 2);
  }

  function intrinsicsText(values) {
    if (!Array.isArray(values) || values.length < 9) return '—';
    var v = values.slice(0, 9).map(Number);
    if (v.some(function (n) { return !Number.isFinite(n); })) return '—';
    return 'fx ' + v[0].toFixed(1) + '  fy ' + v[4].toFixed(1) +
      '  cx ' + v[6].toFixed(1) + '  cy ' + v[7].toFixed(1);
  }

  function sessionText(value) {
    if (!value) return '—';
    var text = String(value);
    return text.length > 14 ? text.slice(0, 14) + '…' : text;
  }

  function choosePose(data) {
    var local = data.local_pose && Array.isArray(data.local_pose.position) ? data.local_pose : null;
    var globalPose = data.global_pose && Array.isArray(data.global_pose.position) ? data.global_pose : null;
    if (data.global_pose_is_shared && globalPose) {
      return { source: 'global', position: globalPose.position, quaternion: globalPose.quaternion };
    }
    if (local) {
      return { source: 'local', position: local.position, quaternion: local.quaternion };
    }
    if (globalPose) {
      return { source: 'global', position: globalPose.position, quaternion: globalPose.quaternion };
    }
    return null;
  }

  // -------------------------------------------------------------------------
  // Chart drawing
  // -------------------------------------------------------------------------
  function niceStep(range, targetTicks) {
    if (!Number.isFinite(range) || range <= 0) return 1;
    var rough = range / Math.max(1, targetTicks || 4);
    var magnitude = Math.pow(10, Math.floor(Math.log10(rough)));
    var normalized = rough / magnitude;
    var step;
    if (normalized <= 1.5) step = 1;
    else if (normalized <= 3) step = 2;
    else if (normalized <= 7) step = 5;
    else step = 10;
    return step * magnitude;
  }

  function decimalsForStep(step) {
    if (!Number.isFinite(step) || step <= 0 || step >= 1) return 0;
    return Math.min(4, Math.ceil(-Math.log10(step)));
  }

  function formatTick(value, decimals) {
    var v = Number(value);
    if (!Number.isFinite(v)) return '';
    var eps = Math.pow(10, -decimals) / 2;
    if (Math.abs(v) < eps) v = 0;
    return v.toFixed(decimals);
  }

  var MONO_FONT = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  var SANS_FONT = '11px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';

  function placeholder(ctx, cw, ch) {
    ctx.fillStyle = '#5b6b86';
    ctx.font = SANS_FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('等待数据', cw / 2, ch / 2);
  }

  function LineChart(canvasId, options) {
    options = options || {};
    this.canvas = $(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.withSpeed = !!options.withSpeed;
    this.seriesCount = this.withSpeed ? 4 : 3;
    this.colors = options.colors || ['#f87171', '#34d399', '#60a5fa', '#fbbf24'];
    this.dashed = options.dashed || [false, false, false, true];
    this.windowSeconds = options.windowSeconds || 8;
    this.maxPoints = options.maxPoints || 2400;
    this.times = [];
    this.series = [];
    for (var i = 0; i < this.seriesCount; i += 1) this.series.push([]);
    this.start = null;
  }

  LineChart.prototype.push = function (ts, values) {
    if (!Array.isArray(values) || values.length < 3) return;
    var raw = values.slice(0, 3).map(Number);
    if (raw.some(function (n) { return !Number.isFinite(n); })) return;
    var t = Number(ts);
    if (!Number.isFinite(t)) return;
    if (this.start === null) this.start = t;
    this.times.push(t - this.start);
    for (var i = 0; i < 3; i += 1) this.series[i].push(raw[i]);
    if (this.withSpeed) {
      this.series[3].push(Math.hypot(raw[0], raw[1], raw[2]));
    }
    while (this.times.length > this.maxPoints) {
      this.times.shift();
      for (var s = 0; s < this.series.length; s += 1) this.series[s].shift();
    }
    requestDraw();
  };

  LineChart.prototype.draw = function () {
    var canvas = this.canvas;
    if (!canvas) return;
    var rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    var dpr = window.devicePixelRatio || 1;
    var cw = Math.round(rect.width);
    var ch = Math.round(rect.height);
    var targetW = Math.round(cw * dpr);
    var targetH = Math.round(ch * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    var ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    ctx.setLineDash([]);

    var pad = { left: 44, right: 10, top: 10, bottom: 32 };
    var plotLeft = pad.left;
    var plotTop = pad.top;
    var plotW = cw - pad.left - pad.right;
    var plotH = ch - pad.top - pad.bottom;
    if (plotW <= 10 || plotH <= 10) return;

    if (this.times.length === 0) {
      placeholder(ctx, cw, ch);
      return;
    }

    var latest = this.times[this.times.length - 1];
    var xMax = Math.max(latest, this.windowSeconds);
    var xMin = xMax - this.windowSeconds;
    var xRange = Math.max(xMax - xMin, 1e-9);

    var startIdx = 0;
    while (startIdx < this.times.length && this.times[startIdx] < xMin) startIdx += 1;
    if (startIdx >= this.times.length) startIdx = this.times.length - 1;

    var minValue = 0;
    var maxValue = 0;
    var any = false;
    for (var s = 0; s < this.seriesCount; s += 1) {
      var data = this.series[s];
      for (var n = startIdx; n < data.length; n += 1) {
        var value = data[n];
        if (!Number.isFinite(value)) continue;
        if (!any) {
          minValue = Math.min(0, value);
          maxValue = Math.max(0, value);
          any = true;
        } else {
          if (value < minValue) minValue = value;
          if (value > maxValue) maxValue = value;
        }
      }
    }
    if (!any) {
      placeholder(ctx, cw, ch);
      return;
    }
    if (maxValue - minValue < 1e-9) {
      minValue -= 1;
      maxValue += 1;
    }

    var yStep = niceStep(maxValue - minValue, 4);
    var yMin = Math.floor(minValue / yStep) * yStep;
    var yMax = Math.ceil(maxValue / yStep) * yStep;
    if (!(yMax > yMin)) yMax = yMin + yStep;
    var yRange = yMax - yMin;
    var yDecimals = decimalsForStep(yStep);

    // horizontal grid + y labels
    ctx.font = MONO_FONT;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    var yTicks = Math.round(yRange / yStep);
    for (var i = 0; i <= yTicks; i += 1) {
      var tickValue = yMin + i * yStep;
      var ty = plotTop + plotH - ((tickValue - yMin) / yRange) * plotH;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.11)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(plotLeft, ty + 0.5);
      ctx.lineTo(plotLeft + plotW, ty + 0.5);
      ctx.stroke();
      ctx.fillStyle = '#64748b';
      ctx.fillText(formatTick(tickValue, yDecimals), plotLeft - 8, ty);
    }

    // axis frame
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plotLeft, plotTop);
    ctx.lineTo(plotLeft, plotTop + plotH);
    ctx.lineTo(plotLeft + plotW, plotTop + plotH);
    ctx.stroke();

    // x ticks
    var xStep = niceStep(xRange, 5);
    var xDecimals = decimalsForStep(xStep);
    var firstX = Math.ceil(xMin / xStep) * xStep;
    var xTicks = Math.floor((xMax - firstX) / xStep + 1e-9);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (var j = 0; j <= xTicks; j += 1) {
      var xv = firstX + j * xStep;
      var tx = plotLeft + ((xv - xMin) / xRange) * plotW;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
      ctx.beginPath();
      ctx.moveTo(tx + 0.5, plotTop);
      ctx.lineTo(tx + 0.5, plotTop + plotH);
      ctx.stroke();
      ctx.fillStyle = '#64748b';
      ctx.fillText(formatTick(xv, xDecimals), tx, plotTop + plotH + 7);
    }

    // x label
    ctx.fillStyle = '#4f607e';
    ctx.font = '9px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('time (s)', plotLeft + plotW / 2, ch - 1);

    // series
    ctx.save();
    ctx.beginPath();
    ctx.rect(plotLeft, plotTop, plotW, plotH);
    ctx.clip();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    for (var k = 0; k < this.seriesCount; k += 1) {
      var sdata = this.series[k];
      ctx.beginPath();
      var started = false;
      for (var m = startIdx; m < this.times.length; m += 1) {
        var v = sdata[m];
        if (!Number.isFinite(v)) continue;
        var px = plotLeft + ((this.times[m] - xMin) / xRange) * plotW;
        var py = plotTop + plotH - ((v - yMin) / yRange) * plotH;
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      if (!started) continue;
      var dashed = !!(this.dashed && this.dashed[k]);
      ctx.strokeStyle = this.colors[k] || '#38bdf8';
      ctx.lineWidth = dashed ? 1.5 : 1.4;
      ctx.setLineDash(dashed ? [4, 4] : []);
      ctx.stroke();
      ctx.setLineDash([]);

      var lastIndex = this.times.length - 1;
      var lastValue = sdata[lastIndex];
      if (lastIndex >= startIdx && Number.isFinite(lastValue)) {
        var lx = plotLeft + ((this.times[lastIndex] - xMin) / xRange) * plotW;
        var ly = plotTop + plotH - ((lastValue - yMin) / yRange) * plotH;
        if (lx >= plotLeft && lx <= plotLeft + plotW) {
          ctx.fillStyle = this.colors[k] || '#38bdf8';
          ctx.beginPath();
          ctx.arc(lx, ly, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  };

  // -------------------------------------------------------------------------
  // 3D pose view
  // -------------------------------------------------------------------------
  function quaternionMatrix(values) {
    if (!Array.isArray(values) || values.length < 4) return null;
    var q = values.slice(0, 4).map(Number);
    if (q.some(function (n) { return !Number.isFinite(n); })) return null;
    var x = q[0], y = q[1], z = q[2], w = q[3];
    var norm = x * x + y * y + z * z + w * w;
    if (norm < 1e-12) return null;
    var s = 2 / norm;
    return [
      [1 - s * (y * y + z * z), s * (x * y - z * w), s * (x * z + y * w)],
      [s * (x * y + z * w), 1 - s * (x * x + z * z), s * (y * z - x * w)],
      [s * (x * z - y * w), s * (y * z + x * w), 1 - s * (x * x + y * y)]
    ];
  }

  function PoseView(canvasId) {
    this.canvas = $(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.points = [];
    this.quat = null;
    this.source = null;
    this.yaw = 0.65;
    this.pitch = 0.42;
    this.maxPoints = 1600;
  }

  PoseView.prototype.push = function (source, position, quaternion) {
    if (!Array.isArray(position) || position.length < 3) return;
    var p = position.slice(0, 3).map(Number);
    if (p.some(function (n) { return !Number.isFinite(n); })) return;
    if (this.source !== source) {
      this.points = [];
      this.source = source;
    }
    this.points.push(p);
    if (this.points.length > this.maxPoints) this.points.shift();
    if (Array.isArray(quaternion) && quaternion.length >= 4) {
      var q = quaternion.slice(0, 4).map(Number);
      this.quat = q.every(Number.isFinite) ? q : null;
    } else {
      this.quat = null;
    }
    requestDraw();
  };

  PoseView.prototype.draw = function () {
    var canvas = this.canvas;
    if (!canvas) return;
    var rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    var dpr = window.devicePixelRatio || 1;
    var cw = Math.round(rect.width);
    var ch = Math.round(rect.height);
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }
    var ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    ctx.setLineDash([]);

    if (this.points.length === 0) {
      ctx.fillStyle = '#5b6b86';
      ctx.font = SANS_FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('等待 AR 位姿数据', cw / 2, ch / 2);
      return;
    }

    var pad = 20;
    var plotW = cw - pad * 2;
    var plotH = ch - pad * 2;
    var rawMin = [0, 0, 0];
    var rawMax = [0, 0, 0];
    for (var i = 0; i < this.points.length; i += 1) {
      var p = this.points[i];
      for (var a = 0; a < 3; a += 1) {
        if (p[a] < rawMin[a]) rawMin[a] = p[a];
        if (p[a] > rawMax[a]) rawMax[a] = p[a];
      }
    }
    var extent = Math.max(
      rawMax[0] - rawMin[0],
      rawMax[1] - rawMin[1],
      rawMax[2] - rawMin[2]
    ) || 1;
    var axisLen = Math.max(0.25, extent * 0.28);
    var triadLen = axisLen * 0.45;
    var current = this.points[this.points.length - 1];
    var rotation = this.quat ? quaternionMatrix(this.quat) : null;
    var axisEnds = [
      [axisLen, 0, 0],
      [0, axisLen, 0],
      [0, 0, axisLen]
    ];
    var triadEnds = [];
    if (rotation) {
      for (var ax = 0; ax < 3; ax += 1) {
        triadEnds.push([
          current[0] + rotation[0][ax] * triadLen,
          current[1] + rotation[1][ax] * triadLen,
          current[2] + rotation[2][ax] * triadLen
        ]);
      }
    }

    var yaw = this.yaw;
    var pitch = this.pitch;
    var cyaw = Math.cos(yaw);
    var syaw = Math.sin(yaw);
    var cp = Math.cos(pitch);
    var sp = Math.sin(pitch);

    function project(point) {
      var x = point[0];
      var y = point[1];
      var z = point[2];
      var x1 = cyaw * x - syaw * y;
      var y1 = syaw * x + cyaw * y;
      return [x1, sp * y1 + cp * z];
    }

    var all = [[0, 0, 0]].concat(this.points, axisEnds, triadEnds);
    var minU = Infinity;
    var maxU = -Infinity;
    var minV = Infinity;
    var maxV = -Infinity;
    for (var n = 0; n < all.length; n += 1) {
      var projected = project(all[n]);
      if (projected[0] < minU) minU = projected[0];
      if (projected[0] > maxU) maxU = projected[0];
      if (projected[1] < minV) minV = projected[1];
      if (projected[1] > maxV) maxV = projected[1];
    }
    var uRange = Math.max(maxU - minU, 1e-6);
    var vRange = Math.max(maxV - minV, 1e-6);
    var scale = Math.min(plotW / uRange, plotH / vRange);
    var offsetX = pad + (plotW - uRange * scale) / 2;
    var offsetY = pad + (plotH - vRange * scale) / 2;

    function toScreen(point) {
      var uv = project(point);
      return [
        offsetX + (uv[0] - minU) * scale,
        offsetY + (maxV - uv[1]) * scale
      ];
    }

    var colors = ['#f87171', '#34d399', '#60a5fa'];
    var labels = ['X', 'Y', 'Z'];
    var origin = toScreen([0, 0, 0]);

    // world axes
    ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.lineWidth = 1.3;
    for (var ai = 0; ai < 3; ai += 1) {
      var end = toScreen(axisEnds[ai]);
      ctx.strokeStyle = colors[ai];
      ctx.globalAlpha = 0.62;
      ctx.beginPath();
      ctx.moveTo(origin[0], origin[1]);
      ctx.lineTo(end[0], end[1]);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = colors[ai];
      ctx.fillText(labels[ai], end[0] + 4, end[1] - 1);
    }

    // trajectory
    if (this.points.length >= 2) {
      ctx.beginPath();
      var started = false;
      for (var pi = 0; pi < this.points.length; pi += 1) {
        var screenPoint = toScreen(this.points[pi]);
        if (!started) {
          ctx.moveTo(screenPoint[0], screenPoint[1]);
          started = true;
        } else {
          ctx.lineTo(screenPoint[0], screenPoint[1]);
        }
      }
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.9;
      ctx.stroke();
    }

    // current point
    var currentScreen = toScreen(current);
    var glow = ctx.createRadialGradient(
      currentScreen[0], currentScreen[1], 0,
      currentScreen[0], currentScreen[1], 16
    );
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
    glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(currentScreen[0], currentScreen[1], 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(currentScreen[0], currentScreen[1], 3.1, 0, Math.PI * 2);
    ctx.fill();

    // orientation triad
    if (rotation) {
      for (var ti = 0; ti < 3; ti += 1) {
        var tip = toScreen(triadEnds[ti]);
        ctx.strokeStyle = colors[ti];
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(currentScreen[0], currentScreen[1]);
        ctx.lineTo(tip[0], tip[1]);
        ctx.stroke();
      }
    }
  };

  // -------------------------------------------------------------------------
  // Chart instances
  // -------------------------------------------------------------------------
  var charts = {
    vel: new LineChart('velCanvas', {
      withSpeed: true,
      colors: ['#f87171', '#34d399', '#60a5fa', '#fbbf24'],
      dashed: [false, false, false, true]
    }),
    accel: new LineChart('accelCanvas'),
    gyro: new LineChart('gyroCanvas'),
    mag: new LineChart('magCanvas'),
    gravity: new LineChart('gravityCanvas'),
    userAccel: new LineChart('userAccelCanvas')
  };
  var allCharts = Object.values(charts);
  var poseView = new PoseView('poseCanvas');

  var drawQueued = false;
  var lastDraw = 0;

  function requestDraw() {
    if (drawQueued) return;
    drawQueued = true;
    window.requestAnimationFrame(function (now) {
      drawQueued = false;
      if (now - lastDraw < 33) {
        requestDraw();
        return;
      }
      lastDraw = now;
      for (var i = 0; i < allCharts.length; i += 1) allCharts[i].draw();
      poseView.draw();
    });
  }

  // -------------------------------------------------------------------------
  // WebSocket state
  // -------------------------------------------------------------------------
  var ws = null;
  var wsOpen = false;
  var wsClosed = false;
  var exiting = false;
  var lastAr = -Infinity;
  var lastImu = -Infinity;
  var arError = '';
  var imuError = '';
  var toastTimer = null;

  function setStatus(el, kind, text) {
    el.classList.remove('live', 'error');
    if (kind === 'live') el.classList.add('live');
    else if (kind === 'error') el.classList.add('error');
    var label = el.querySelector('.status-text');
    if (label) label.textContent = text;
    else el.textContent = text;
  }

  function updateStatus() {
    if (!wsOpen) {
      if (wsClosed) {
        setStatus(statusAr, 'error', 'AR OFFLINE');
        setStatus(statusImu, 'error', 'IMU OFFLINE');
      } else {
        setStatus(statusAr, '', 'AR WAITING');
        setStatus(statusImu, '', 'IMU WAITING');
      }
      return;
    }
    var now = performance.now();
    var arLive = now - lastAr < 1600;
    var imuLive = now - lastImu < 1600;
    if (arLive) setStatus(statusAr, 'live', 'AR LIVE');
    else if (arError) setStatus(statusAr, 'error', 'AR ERROR');
    else setStatus(statusAr, '', 'AR WAITING');

    if (imuLive) setStatus(statusImu, 'live', 'IMU LIVE');
    else if (imuError) setStatus(statusImu, 'error', 'IMU ERROR');
    else setStatus(statusImu, '', 'IMU WAITING');
  }

  function showToast(message, duration) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, duration || 4200);
  }

  // -------------------------------------------------------------------------
  // Message handlers
  // -------------------------------------------------------------------------
  function handleHello(msg) {
    if (msg.ip) {
      ipChip.textContent = msg.ip;
      document.title = 'AsMagic Live · ' + msg.ip;
    }
    if (msg.demo) demoBadge.hidden = false;
  }

  function handleAR(msg) {
    lastAr = performance.now();
    arError = '';

    if (msg.rgb) {
      rgbImg.src = msg.rgb;
      rgbImg.hidden = false;
      rgbEmpty.hidden = true;
    }
    if (Array.isArray(msg.rgb_size) && msg.rgb_size[0] > 0) {
      rgbMeta.textContent = msg.rgb_size[0] + '×' + msg.rgb_size[1];
    }
    if (msg.depth) {
      depthImg.src = msg.depth;
      depthImg.hidden = false;
      depthEmpty.hidden = true;
    }
    if (Array.isArray(msg.depth_size) && msg.depth_size[0] > 0) {
      var scale = Number(msg.depth_scale);
      depthMeta.textContent = msg.depth_size[0] + '×' + msg.depth_size[1] +
        (Number.isFinite(scale) ? ' · ' + scale + ' m/u' : '');
    }

    var pose = choosePose(msg);
    if (pose) {
      poseView.push(pose.source, pose.position, pose.quaternion);
      poseMeta.textContent = pose.source.toUpperCase();
      arPosition.textContent = vectorText(pose.position);
    } else {
      poseMeta.textContent = '—';
      arPosition.textContent = '—';
    }

    if (Array.isArray(msg.velocity) && msg.velocity.length >= 3) {
      charts.vel.push(msg.ts, msg.velocity);
      arVelocity.textContent = vectorText(msg.velocity);
      arSpeed.textContent = formatNumber(
        Math.hypot(Number(msg.velocity[0]), Number(msg.velocity[1]), Number(msg.velocity[2])),
        2
      );
    } else {
      arVelocity.textContent = '—';
      arSpeed.textContent = '—';
    }

    arIntrinsics.textContent = intrinsicsText(msg.intrinsics);
    arFrame.textContent = (msg.frame_id === undefined || msg.frame_id === null)
      ? '—' : String(msg.frame_id);
    arSession.textContent = sessionText(msg.session);
    requestDraw();
  }

  function handleIMU(msg) {
    lastImu = performance.now();
    imuError = '';

    var ts = Number(msg.ts);
    if (Array.isArray(msg.accel)) charts.accel.push(ts, msg.accel);
    if (Array.isArray(msg.gyro)) charts.gyro.push(ts, msg.gyro);
    if (Array.isArray(msg.mag)) charts.mag.push(ts, msg.mag);
    if (Array.isArray(msg.gravity)) charts.gravity.push(ts, msg.gravity);
    if (Array.isArray(msg.user_accel)) charts.userAccel.push(ts, msg.user_accel);

    imuAccel.textContent = vectorText(msg.accel);
    imuGyro.textContent = vectorText(msg.gyro);
    imuMag.textContent = vectorText(msg.mag, 1);
    imuGravity.textContent = vectorText(msg.gravity);
    imuUserAcc.textContent = vectorText(msg.user_accel);
    imuTime.textContent = Number.isFinite(ts) ? ts.toFixed(3) : '—';

    if (Array.isArray(msg.attitude) && msg.attitude.length >= 4) {
      imuAttitudeRow.hidden = false;
      imuAttitude.textContent = quaternionText(msg.attitude);
    } else {
      imuAttitudeRow.hidden = true;
      imuAttitude.textContent = '—';
    }
    requestDraw();
  }

  function handleError(msg) {
    var text = msg.message || '数据连接出错';
    if (msg.source === 'ar') arError = text;
    else if (msg.source === 'imu') imuError = text;
    showToast(text);
    updateStatus();
  }

  function handleMessage(event) {
    var msg;
    try {
      msg = JSON.parse(event.data);
    } catch (err) {
      return;
    }
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'hello') handleHello(msg);
    else if (msg.type === 'ar') handleAR(msg);
    else if (msg.type === 'imu') handleIMU(msg);
    else if (msg.type === 'error') handleError(msg);
  }

  // -------------------------------------------------------------------------
  // Connection / exit
  // -------------------------------------------------------------------------
  function connect() {
    var protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    var url = protocol + '//' + window.location.host + '/ws?ip=' + encodeURIComponent(ip);
    ws = new WebSocket(url);
    ws.onopen = function () {
      wsOpen = true;
      wsClosed = false;
      updateStatus();
    };
    ws.onmessage = handleMessage;
    ws.onclose = function () {
      wsOpen = false;
      wsClosed = true;
      updateStatus();
      if (!exiting) {
        showToast('数据连接已断开，请点击左上角退出后重试。');
      }
    };
    ws.onerror = function () {
      /* onclose updates the UI */
    };
  }

  function leave() {
    if (exiting) return;
    exiting = true;
    try {
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'exit' }));
      }
    } catch (err) {
      /* ignore */
    }
    try {
      if (ws) ws.close();
    } catch (err) {
      /* ignore */
    }
    try {
      window.sessionStorage.setItem('asmagic.notice', '数据采集已停止');
    } catch (err) {
      /* ignore */
    }
    window.location.replace('/');
  }

  exitBtn.addEventListener('click', leave);
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') leave();
  });
  window.addEventListener('resize', requestDraw);
  window.addEventListener('pagehide', function () {
    if (ws && ws.readyState <= 1) {
      try {
        ws.close();
      } catch (err) {
        /* ignore */
      }
    }
  });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) requestDraw();
  });

  window.setInterval(updateStatus, 400);
  updateStatus();
  requestDraw();
  connect();
})();
