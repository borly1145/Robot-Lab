#!/usr/bin/env python3
"""Real-time dashboard for AsMagic IMU data.

Panels:
  - Accelerometer / Gyroscope / Magnetometer time series
  - Gravity / User acceleration time series
  - Telemetry card (current values)

Only sensors that are actually present in a frame are shown; missing fields are
reported as absent instead of being drawn as zeros.

Usage:
  python visualize_imu.py                       # live stream at the IP below
  python visualize_imu.py --host usb            # live stream over USB
  python visualize_imu.py --demo                # synthetic data, no iPhone
  python visualize_imu.py --record imu_log      # also record CSV

Keys:
  q / ESC  quit
  s        save a PNG snapshot of the dashboard
  r        reset history
"""

from __future__ import annotations

# ===== 在代码最上端修改 iPhone 的 IP 地址（也可用命令行 --host 覆盖） =====
IP = "192.168.1.10"

import argparse
import csv
import math
import time
from collections import deque
from dataclasses import dataclass
from pathlib import Path

import cv2
import numpy as np
import matplotlib

matplotlib.use("Agg")
from matplotlib.backends.backend_agg import FigureCanvasAgg
from matplotlib.figure import Figure
from matplotlib.ticker import MaxNLocator
from PIL import Image, ImageColor, ImageDraw, ImageFont

# --------------------------------------------------------------------------- #
# Layout / theme
# --------------------------------------------------------------------------- #
W, H = 1320, 800
ACCEL_CARD = (24, 84, 438, 424)       # 414 x 340
GYRO_CARD = (454, 84, 867, 424)       # 413 x 340
MAG_CARD = (883, 84, 1296, 424)       # 413 x 340
GRAV_CARD = (24, 440, 438, 780)       # 414 x 340
UA_CARD = (454, 440, 867, 780)        # 413 x 340
STATS_CARD = (883, 440, 1296, 780)    # 413 x 340

ACCEL_PLOT = (34, 122, 394, 292)      # x, y, w, h
GYRO_PLOT = (464, 122, 393, 292)
MAG_PLOT = (893, 122, 393, 292)
GRAV_PLOT = (34, 478, 394, 292)
UA_PLOT = (464, 478, 393, 292)
CARD_RADIUS = 18

MAX_SAMPLES = 600
WINDOW = "asMagic IMU"

CHART_INTERVAL = 0.20

# RGB colors
BG_TOP = (10, 15, 31)
BG_BOTTOM = (13, 22, 42)
CARD = (18, 28, 49)
BORDER = (34, 48, 77)
TEXT = (232, 238, 249)
DIM = (143, 160, 189)
FAINT = (100, 114, 140)
ACCENT = (56, 189, 248)
GREEN = (52, 211, 153)
AMBER = (251, 191, 36)
CHIP_BG = (10, 16, 29)
LIVE_BG = (16, 44, 38)
LIVE_TXT = (110, 231, 183)
WAIT_BG = (46, 35, 16)
WAIT_TXT = (252, 211, 77)

# hex colors for matplotlib
CARD_HEX = "#121C31"
TEXT_HEX = "#E8EEF9"
DIM_HEX = "#8FA0BD"
GRID_HEX = "#2A3A57"
C_X = "#F87171"
C_Y = "#34D399"
C_Z = "#60A5FA"
COLORS = {"x": C_X, "y": C_Y, "z": C_Z}


# --------------------------------------------------------------------------- #
# IMU frame -> plain data
# --------------------------------------------------------------------------- #
@dataclass
class IMUView:
    """The subset of an IMU frame needed for display (None means not provided)."""

    accel: np.ndarray | None = None
    gyro: np.ndarray | None = None
    mag: np.ndarray | None = None
    gravity: np.ndarray | None = None
    user_accel: np.ndarray | None = None
    attitude: np.ndarray | None = None
    timestamp: float = 0.0


def _quat_to_matrix(q) -> np.ndarray | None:
    """Convert [x, y, z, w] quaternion into a 3x3 rotation matrix."""
    values = np.asarray(q, dtype=np.float64).ravel()
    if values.size != 4:
        return None
    x, y, z, w = values
    norm = float(x * x + y * y + z * z + w * w)
    if norm <= 1e-12 or not np.isfinite(norm):
        return None
    s = 2.0 / norm
    return np.array([
        [1 - s * (y * y + z * z), s * (x * y - z * w), s * (x * z + y * w)],
        [s * (x * y + z * w), 1 - s * (x * x + z * z), s * (y * z - x * w)],
        [s * (x * z - y * w), s * (y * z + x * w), 1 - s * (x * x + y * y)],
    ], dtype=np.float64)


def _quat_from_euler(roll: float, pitch: float, yaw: float) -> np.ndarray:
    """Demo helper: quaternion [x, y, z, w] from roll/pitch/yaw (ZYX order)."""
    cr, sr = math.cos(roll / 2), math.sin(roll / 2)
    cp, sp = math.cos(pitch / 2), math.sin(pitch / 2)
    cy, sy = math.cos(yaw / 2), math.sin(yaw / 2)
    return np.array([
        sr * cp * cy - cr * sp * sy,
        cr * sp * cy + sr * cp * sy,
        cr * cp * sy - sr * sp * cy,
        cr * cp * cy + sr * sp * sy,
    ])


def frame_view_from_imu(data) -> IMUView:
    """Extract display data from an asmagic IMUFrame, honoring has_* flags."""
    fv = IMUView()

    def vec(name: str, has_name: str) -> np.ndarray | None:
        try:
            if not getattr(data, has_name):
                return None
            arr = np.asarray(getattr(data, name), dtype=np.float64).ravel()
            if arr.size < 3 or not np.all(np.isfinite(arr[:3])):
                return None
            return arr[:3].copy()
        except Exception:
            return None

    fv.accel = vec("accelerometer", "has_accelerometer")
    fv.gyro = vec("gyroscope", "has_gyroscope")
    fv.mag = vec("magnetometer", "has_magnetometer")
    fv.gravity = vec("gravity", "has_gravity")
    fv.user_accel = vec("user_acceleration", "has_user_acceleration")

    try:
        if data.has_attitude:
            q = np.asarray(data.attitude, dtype=np.float64).ravel()
            if q.size >= 4 and np.all(np.isfinite(q[:4])):
                q = q[:4]
                norm = float(np.linalg.norm(q))
                if norm > 1e-9:
                    q = q / norm
                    fv.attitude = q.copy()
    except Exception:
        pass

    try:
        fv.timestamp = float(getattr(data, "timestamp", 0.0) or 0.0)
    except Exception:
        pass
    return fv


# --------------------------------------------------------------------------- #
# Demo data (no iPhone required)
# --------------------------------------------------------------------------- #
def demo_frames():
    """Yield synthetic IMUView objects forever (100 Hz)."""
    i = 0
    world_gravity = np.array([0.0, 0.0, -1.0])
    world_mag = np.array([18.0, 0.0, 42.0])
    while True:
        t = i / 100.0
        roll = 0.35 * math.sin(0.6 * t)
        pitch = 0.25 * math.sin(0.45 * t + 0.7)
        yaw = 0.80 * math.sin(0.35 * t)
        q = _quat_from_euler(roll, pitch, yaw)
        r = _quat_to_matrix(q)
        droll = 0.35 * 0.6 * math.cos(0.6 * t)
        dpitch = 0.25 * 0.45 * math.cos(0.45 * t + 0.7)
        dyaw = 0.80 * 0.35 * math.cos(0.35 * t)
        gyro = np.array([droll, dpitch, dyaw])
        gravity = r.T @ world_gravity
        user_accel = np.array([
            0.06 * math.sin(1.3 * t),
            0.05 * math.sin(1.1 * t + 0.5),
            0.03 * math.sin(0.9 * t),
        ])
        accel = gravity + user_accel
        mag = r.T @ world_mag
        yield IMUView(
            accel=accel,
            gyro=gyro,
            mag=mag,
            gravity=gravity,
            user_accel=user_accel,
            attitude=q,
            timestamp=t,
        )
        i += 1


# --------------------------------------------------------------------------- #
# Small matplotlib chart widget
# --------------------------------------------------------------------------- #
class _SeriesChart:
    """One 3-axis time-series plot drawn into a fixed card region."""

    def __init__(self, plot, x_ticklabels: bool, x_label: bool):
        self.plot = plot
        self.times: deque = deque(maxlen=MAX_SAMPLES)
        self.values: deque = deque(maxlen=MAX_SAMPLES)
        self._setup(x_ticklabels, x_label)

    def _setup(self, x_ticklabels: bool, x_label: bool) -> None:
        x, y, w, h = self.plot
        self.fig = Figure(figsize=(w / 100, h / 100), dpi=100, facecolor=CARD_HEX)
        self.canvas = FigureCanvasAgg(self.fig)
        self.ax = self.fig.add_subplot(111)
        bottom = 0.20 if x_label else (0.22 if x_ticklabels else 0.05)
        self.fig.subplots_adjust(left=0.12, right=0.99, bottom=bottom, top=0.94)
        self.lines = [
            self.ax.plot([], [], color=COLORS[k], lw=1.3)[0] for k in ("x", "y", "z")
        ]
        self._style(x_ticklabels, x_label)
        self.note = self.fig.text(
            0.5, 0.58, "", ha="center", va="center", color=DIM_HEX,
            fontsize=9, zorder=10,
        )
        self.note.set_visible(False)

    def _style(self, x_ticklabels: bool, x_label: bool) -> None:
        ax = self.ax
        ax.set_facecolor(CARD_HEX)
        ax.tick_params(colors=DIM_HEX, labelsize=8)
        try:
            ax.xaxis.set_major_locator(MaxNLocator(nbins=5, steps=[1, 2, 5, 10]))
            ax.yaxis.set_major_locator(MaxNLocator(nbins=5, steps=[1, 2, 5, 10]))
        except Exception:
            pass
        if not x_ticklabels:
            ax.tick_params(axis="x", labelbottom=False)
        try:
            for spine in ("top", "right"):
                ax.spines[spine].set_visible(False)
            for spine in ("left", "bottom"):
                ax.spines[spine].set_color(GRID_HEX)
        except Exception:
            pass
        ax.grid(axis="y", color=GRID_HEX, lw=0.5, alpha=0.5)
        if x_label:
            ax.set_xlabel("time (s)", color=DIM_HEX, fontsize=9)

    def append(self, timestamp: float, value: np.ndarray) -> None:
        self.times.append(timestamp)
        self.values.append(value.copy())

    def reset(self) -> None:
        self.times.clear()
        self.values.clear()

    def render(self, t0: float, note_text: str = "waiting for data"):
        if self.values:
            vals = np.asarray(self.values, dtype=float)
            ts = np.asarray(self.times, dtype=float)
            xs = ts - t0
            if xs.size >= 2 and (not np.isfinite(xs).all() or xs[-1] <= xs[0]):
                xs = np.arange(xs.size, dtype=float) / 100.0
            for i in range(3):
                self.lines[i].set_data(xs, vals[:, i])

            if xs.size >= 2:
                span = float(xs[-1] - xs[0])
                if span <= 0:
                    self.ax.set_xlim(xs[0] - 0.5, xs[0] + 0.5)
                else:
                    self.ax.set_xlim(xs[0] - 0.02 * span, xs[-1] + 0.02 * span)
            else:
                self.ax.set_xlim(xs[0] - 0.5, xs[0] + 0.5)
            vmax = max(float(np.max(np.abs(vals))), 1e-3)
            self.ax.set_ylim(-vmax * 1.1, vmax * 1.1)
            self.note.set_visible(False)
        else:
            for line in self.lines:
                line.set_data([], [])
            self.note.set_text(note_text)
            self.note.set_visible(True)

        self.canvas.draw()
        arr = np.asarray(self.canvas.buffer_rgba())
        return arr[:, :, :3].copy()


# --------------------------------------------------------------------------- #
# Dashboard
# --------------------------------------------------------------------------- #
class IMUDashboard:
    def __init__(self, record_dir: str | None = None, source_label: str = ""):
        self.source_label = source_label or "Live"
        self.latest: IMUView | None = None
        self._t0: float | None = None

        self.arrivals = deque(maxlen=120)
        self._fps_times = deque(maxlen=120)
        self._last_frame_time: float | None = None

        self._record_file = None
        self._record_writer = None
        self.record_dir = Path(record_dir) if record_dir else None
        if self.record_dir is not None:
            self.record_dir.mkdir(parents=True, exist_ok=True)
            self._record_file = open(self.record_dir / "imu.csv", "w", newline="")
            self._record_writer = csv.writer(self._record_file)
            self._record_writer.writerow([
                "timestamp",
                "ax", "ay", "az", "gx", "gy", "gz",
                "mx", "my", "mz", "grx", "gry", "grz",
                "ux", "uy", "uz", "qx", "qy", "qz", "qw",
            ])

        self._charts = {
            "accel": _SeriesChart(ACCEL_PLOT, x_ticklabels=True, x_label=True),
            "gyro": _SeriesChart(GYRO_PLOT, x_ticklabels=True, x_label=True),
            "mag": _SeriesChart(MAG_PLOT, x_ticklabels=True, x_label=True),
            "gravity": _SeriesChart(GRAV_PLOT, x_ticklabels=True, x_label=True),
            "user_accel": _SeriesChart(UA_PLOT, x_ticklabels=True, x_label=True),
        }
        self._chart_imgs: dict[str, np.ndarray | None] = {k: None for k in self._charts}
        self._last_chart_time = 0.0

        self._font_cache: dict[tuple[int, bool], ImageFont.FreeTypeFont] = {}
        self._base = self._build_base()

    # ---- fonts / base canvas --------------------------------------------- #
    def _font(self, size: int, bold: bool = False):
        key = (size, bold)
        font = self._font_cache.get(key)
        if font is None:
            candidates = [
                ("/System/Library/Fonts/HelveticaNeue.ttc", 1 if bold else 0),
                ("/System/Library/Fonts/SFNS.ttf", 0),
                ("/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold
                 else "/System/Library/Fonts/Supplemental/Arial.ttf", 0),
            ]
            for path, index in candidates:
                try:
                    font = ImageFont.truetype(path, size, index=index)
                    break
                except Exception:
                    continue
            if font is None:
                font = ImageFont.load_default()
            self._font_cache[key] = font
        return font

    @staticmethod
    def _telemetry_rows():
        x0, y0, _, _ = STATS_CARD
        return [
            ("ACCEL (G)", y0 + 70),
            ("GYRO (rad/s)", y0 + 114),
            ("MAG (μT)", y0 + 158),
            ("GRAVITY (G)", y0 + 202),
            ("USER ACC (G)", y0 + 246),
            ("ATTITUDE", y0 + 290),
        ]

    def _build_base(self) -> Image.Image:
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        t = (yy / (H - 1))[..., None]
        top = np.array(BG_TOP, np.float32)
        bot = np.array(BG_BOTTOM, np.float32)
        bg = top * (1.0 - t) + bot * t

        glow = np.exp(-(((xx - 140) / 520) ** 2 + ((yy + 20) / 240) ** 2))
        bg += glow[..., None] * np.array((7, 14, 30), np.float32)
        glow2 = np.exp(-(((xx - (W - 60)) / 640) ** 2 + ((yy - (H - 10)) / 300) ** 2))
        bg += glow2[..., None] * np.array((4, 8, 18), np.float32)

        base = Image.fromarray(np.clip(bg, 0, 255).astype(np.uint8), "RGB")
        d = ImageDraw.Draw(base)

        for box in (ACCEL_CARD, GYRO_CARD, MAG_CARD,
                    GRAV_CARD, UA_CARD, STATS_CARD):
            d.rounded_rectangle(box, radius=CARD_RADIUS, fill=CARD, outline=BORDER, width=1)

        d.text((28, 18), "AsMagic IMU", font=self._font(26, True), fill=TEXT)
        d.text((28, 58), f"Live Dashboard  ·  {self.source_label}",
               font=self._font(12), fill=DIM)

        self._draw_card_title(d, ACCEL_CARD, "ACCELEROMETER (G)")
        self._draw_card_title(d, GYRO_CARD, "GYROSCOPE (rad/s)")
        self._draw_card_title(d, MAG_CARD, "MAGNETOMETER (μT)")
        self._draw_card_title(d, GRAV_CARD, "GRAVITY (G)")
        self._draw_card_title(d, UA_CARD, "USER ACCEL (G)")
        self._draw_card_title(d, STATS_CARD, "TELEMETRY")

        for card in (ACCEL_CARD, GYRO_CARD, MAG_CARD, GRAV_CARD, UA_CARD):
            self._draw_xyz_legend(d, card)

        for label, cy in self._telemetry_rows():
            d.text((STATS_CARD[0] + 16, cy), label, font=self._font(9, True),
                   fill=DIM, anchor="lm")
        return base

    def _draw_card_title(self, d, card, text: str) -> None:
        x0, y0, _, _ = card
        cy = y0 + 18
        d.ellipse((x0 + 16, cy - 3, x0 + 22, cy + 3), fill=ACCENT)
        d.text((x0 + 30, cy), text, font=self._font(10, True), fill=DIM, anchor="lm")

    def _draw_xyz_legend(self, d, card) -> None:
        font = self._font(9)
        y = card[1] + 18
        x = card[2] - 16
        for label, color in reversed((("x", C_X), ("y", C_Y), ("z", C_Z))):
            tw = d.textlength(label, font=font)
            d.text((x, y), label, font=font, fill=DIM, anchor="rm")
            d.line((x - tw - 22, y, x - tw - 8, y),
                   fill=ImageColor.getrgb(color), width=2)
            x -= tw + 22 + 8 + 14

    # ---- frame ingestion -------------------------------------------------- #
    def update(self, fv: IMUView) -> None:
        now = time.time()
        self.arrivals.append(now)
        self._last_frame_time = now
        self._fps_times.append(fv.timestamp)
        if self._t0 is None and np.isfinite(fv.timestamp):
            self._t0 = float(fv.timestamp)

        mapping = (
            ("accel", fv.accel),
            ("gyro", fv.gyro),
            ("mag", fv.mag),
            ("gravity", fv.gravity),
            ("user_accel", fv.user_accel),
        )
        for key, value in mapping:
            if value is not None:
                self._charts[key].append(fv.timestamp, value)

        self.latest = fv
        self._record_row(fv)

    def _record_row(self, fv: IMUView) -> None:
        if self._record_writer is None:
            return
        nan3 = [float("nan")] * 3
        nan4 = [float("nan")] * 4

        def v3(arr):
            return [float(x) for x in arr] if arr is not None else nan3

        q = [float(x) for x in fv.attitude] if fv.attitude is not None else nan4
        self._record_writer.writerow([
            f"{fv.timestamp:.6f}",
            *v3(fv.accel), *v3(fv.gyro), *v3(fv.mag),
            *v3(fv.gravity), *v3(fv.user_accel), *q,
        ])

    # ---- header / telemetry ---------------------------------------------- #
    def _fps(self) -> float:
        if len(self._fps_times) >= 2:
            t0, t1 = self._fps_times[0], self._fps_times[-1]
            if t1 > t0:
                return (len(self._fps_times) - 1) / (t1 - t0)
        if len(self.arrivals) >= 2:
            dt = self.arrivals[-1] - self.arrivals[0]
            if dt > 0:
                return (len(self.arrivals) - 1) / dt
        return 0.0

    def _draw_header_status(self, d, fps: float) -> None:
        px1 = W - 24
        px0 = px1 - 84
        py0, py1 = 17, 45
        live = (
            self.latest is not None
            and self._last_frame_time is not None
            and (time.time() - self._last_frame_time) < 1.5
        )
        if live:
            bg, dot, fg, text = LIVE_BG, GREEN, LIVE_TXT, "LIVE"
        else:
            bg, dot, fg, text = WAIT_BG, AMBER, WAIT_TXT, "WAITING"

        cy = (py0 + py1) // 2
        d.rounded_rectangle((px0, py0, px1, py1), radius=14, fill=bg)
        d.ellipse((px0 + 13, cy - 4, px0 + 21, cy + 4), fill=dot)
        d.text((px0 + 29, cy), text, font=self._font(10, True), fill=fg, anchor="lm")
        d.text((px0 - 12, cy), f"{fps:.1f} fps", font=self._font(12), fill=DIM, anchor="rm")

    def _draw_telemetry(self, d, fv: IMUView | None) -> None:
        x0 = STATS_CARD[0]
        vx = x0 + 104
        rows = self._telemetry_rows()
        values = ["—"] * 6
        colors = [DIM] * 6
        stamp = "t —"

        if fv is not None:
            stamp = f"t {fv.timestamp:.3f} s"
            if fv.accel is not None:
                a = fv.accel
                values[0] = f"x {a[0]:+.2f}  y {a[1]:+.2f}  z {a[2]:+.2f}"
                colors[0] = TEXT
            if fv.gyro is not None:
                g = fv.gyro
                values[1] = f"x {g[0]:+.2f}  y {g[1]:+.2f}  z {g[2]:+.2f}"
                colors[1] = TEXT
            if fv.mag is not None:
                m = fv.mag
                values[2] = f"x {m[0]:+.1f}  y {m[1]:+.1f}  z {m[2]:+.1f}"
                colors[2] = TEXT
            if fv.gravity is not None:
                gv = fv.gravity
                values[3] = f"x {gv[0]:+.2f}  y {gv[1]:+.2f}  z {gv[2]:+.2f}"
                colors[3] = TEXT
            if fv.user_accel is not None:
                u = fv.user_accel
                values[4] = f"x {u[0]:+.2f}  y {u[1]:+.2f}  z {u[2]:+.2f}"
                colors[4] = TEXT
            if fv.attitude is not None:
                q = fv.attitude
                values[5] = (f"x {q[0]:+.2f}  y {q[1]:+.2f}  "
                             f"z {q[2]:+.2f}  w {q[3]:+.2f}")
                colors[5] = TEXT

        for (_, cy), value, color in zip(rows, values, colors):
            d.text((vx, cy), value, font=self._font(12), fill=color, anchor="lm")

        d.text((STATS_CARD[2] - 16, STATS_CARD[1] + 18), stamp,
               font=self._font(9), fill=DIM, anchor="rm")

    # ---- render ----------------------------------------------------------- #
    def render(self, force_graph: bool = False) -> np.ndarray:
        now = time.time()

        if force_graph or now - self._last_chart_time >= CHART_INTERVAL:
            for key, chart in self._charts.items():
                note = "waiting for data" if self.latest is None else "not provided"
                self._chart_imgs[key] = chart.render(self._t0 or 0.0, note)
            self._last_chart_time = now

        img = self._base.copy()
        d = ImageDraw.Draw(img)

        for key, chart in self._charts.items():
            graph = self._chart_imgs.get(key)
            if graph is not None:
                img.paste(Image.fromarray(graph, "RGB"),
                          (chart.plot[0], chart.plot[1]))

        self._draw_telemetry(d, self.latest)
        self._draw_header_status(d, self._fps())
        return cv2.cvtColor(np.asarray(img), cv2.COLOR_RGB2BGR)

    # ---- control ---------------------------------------------------------- #
    def reset(self) -> None:
        for chart in self._charts.values():
            chart.reset()
        self.arrivals.clear()
        self._fps_times.clear()
        self.latest = None
        self._t0 = None
        self._last_frame_time = None
        self._chart_imgs = {k: None for k in self._charts}
        self._last_chart_time = 0.0

    def close(self) -> None:
        if self._record_file is not None:
            try:
                self._record_file.close()
            finally:
                self._record_file = None
                self._record_writer = None


def _imwrite(path: Path, img) -> bool:
    """Write an image, tolerating non-ASCII paths."""
    try:
        if cv2.imwrite(str(path), img):
            return True
    except Exception:
        pass
    ext = path.suffix or ".png"
    ok, buf = cv2.imencode(ext, img)
    if ok:
        buf.tofile(str(path))
    return bool(ok)


def _save_snapshot(img) -> Path:
    path = Path.cwd() / f"imu_snapshot_{time.strftime('%Y%m%d_%H%M%S')}.png"
    _imwrite(path, img)
    print(f"Saved snapshot: {path}")
    return path


# --------------------------------------------------------------------------- #
# Entry point
# --------------------------------------------------------------------------- #
def parse_args(argv=None):
    parser = argparse.ArgumentParser(description="Visualize AsMagic IMU data in real time.")
    parser.add_argument("--host", default=IP,
                        help="iPhone IP (default: IP at the top of this file) or 'usb' / 'usb:UDID'")
    parser.add_argument("--demo", action="store_true", help="use synthetic data (no iPhone)")
    parser.add_argument("--frames", type=int, default=None, help="stop after N frames")
    parser.add_argument("--timeout", type=float, default=None, help="stop after N seconds")
    parser.add_argument("--headless", action="store_true", help="no window; save final image")
    parser.add_argument("--save", default=None, help="PNG path for --headless output")
    parser.add_argument("--record", default=None, help="directory for imu.csv")
    parser.add_argument("--no-conflate", action="store_true", help="do not drop old frames")
    args = parser.parse_args(argv)
    if args.frames is not None and args.frames <= 0:
        parser.error("--frames must be positive")
    if args.timeout is not None and args.timeout <= 0:
        parser.error("--timeout must be positive")
    if args.headless and args.frames is None and args.timeout is None:
        if args.demo:
            args.frames = 120
        else:
            args.timeout = 10.0
    return args


def main(argv=None) -> int:
    args = parse_args(argv)
    if args.demo:
        source_label = "Demo mode"
    elif args.host.startswith("usb"):
        source_label = f"USB · {args.host}"
    else:
        source_label = f"Wi-Fi · {args.host}"

    dash = IMUDashboard(record_dir=args.record, source_label=source_label)
    sub = None
    gen = None
    last_comp = None
    count = 0
    start = time.time()
    last_draw = 0.0

    if args.demo:
        gen = demo_frames()
    else:
        from asMagic import IMUDataSubscriber

        sub = IMUDataSubscriber(args.host, conflate=not args.no_conflate)

    if not args.headless:
        cv2.namedWindow(WINDOW, cv2.WINDOW_NORMAL)
        cv2.resizeWindow(WINDOW, W, H)

    try:
        while True:
            if args.demo:
                fv = next(gen)
            else:
                data = sub.receive(timeout=50)
                fv = frame_view_from_imu(data) if data is not None else None

            if fv is not None:
                dash.update(fv)
                count += 1

            now = time.time()
            final = (args.frames is not None and count >= args.frames) or (
                args.timeout is not None and now - start >= args.timeout
            )

            if args.headless:
                if not final:
                    continue
            elif fv is not None and not final and now - last_draw < 1.0 / 30.0:
                continue

            comp = dash.render(force_graph=final)
            last_comp = comp
            last_draw = now

            if args.headless:
                break

            cv2.imshow(WINDOW, comp)
            key = cv2.waitKey(1) & 0xFF
            if key in (ord("q"), 27):
                break
            if key == ord("s"):
                _save_snapshot(comp)
            elif key == ord("r"):
                dash.reset()
            if final:
                break

        if args.headless:
            default_name = "imu_demo_preview.png" if args.demo else "imu_preview.png"
            out = Path(args.save) if args.save else Path(default_name)
            if last_comp is not None and _imwrite(out, last_comp):
                print(f"Saved dashboard to {out.resolve()}")
            else:
                print("Failed to save dashboard")
                return 1
    except KeyboardInterrupt:
        print("\nStopped by user")
    finally:
        if sub is not None:
            sub.close()
        if not args.headless:
            cv2.destroyAllWindows()
        dash.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
