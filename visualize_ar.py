#!/usr/bin/env python3
"""Real-time dashboard for AsMagic AR data (RGB, pose, velocity).

Panels:
  - RGB image (upright, aspect-preserving)
  - 3D pose trajectory (local, or shared global when available)
  - Velocity components over time
  - Telemetry card (pose, velocity, camera intrinsics, frame/session)

Usage:
  python visualize_ar.py                        # live stream at the IP below
  python visualize_ar.py --host usb             # live stream over USB
  python visualize_ar.py --demo                 # synthetic data, no iPhone
  python visualize_ar.py --record ar_log        # also record pose/velocity CSV

Keys:
  q / ESC  quit
  s        save a PNG snapshot of the dashboard
  r        reset trajectory / velocity history
"""

from __future__ import annotations

# ===== 在代码最上端修改 iPhone 的 IP 地址（也可用命令行 --host 覆盖） =====
IP = "192.168.1.41"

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
RGB_CARD = (24, 84, 664, 564)       # 640 x 480
TRAJ_CARD = (680, 84, 1296, 564)    # 616 x 480
VEL_CARD = (24, 580, 804, 780)      # 780 x 200
STATS_CARD = (820, 580, 1296, 780)  # 476 x 200
TRAJ_PLOT = (690, 122, 596, 432)    # x, y, w, h
VEL_PLOT = (34, 618, 760, 152)      # x, y, w, h
CARD_RADIUS = 18

MAX_TRAJ = 4000
MAX_SAMPLES = 600
WINDOW = "asMagic AR Data"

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
C_SPEED = "#FBBF24"
C_TRAJ = "#38BDF8"
COLORS = {"x": C_X, "y": C_Y, "z": C_Z}


# --------------------------------------------------------------------------- #
# AR frame -> plain data
# --------------------------------------------------------------------------- #
@dataclass
class FrameView:
    """The subset of an AR frame needed for display (also used by demo frames)."""

    color_bgr: np.ndarray | None = None
    pos: np.ndarray | None = None
    rot: np.ndarray | None = None
    pose7: np.ndarray | None = None
    velocity: np.ndarray | None = None
    intrinsics: np.ndarray | None = None
    timestamp: float = 0.0
    frame_id: int = 0
    pose_source: str = "local"
    session: str = ""
    rgb_size: tuple[int, int] = (0, 0)


def _pose_matrix(pose) -> np.ndarray | None:
    """Convert [tx, ty, tz, qx, qy, qz, qw] (or a 4x4) into a 4x4 matrix."""
    values = np.asarray(pose, dtype=np.float64)
    if values.size == 16:
        return values.reshape(4, 4)
    if values.size != 7:
        return None
    x, y, z, w = values[3:]
    norm = float(x * x + y * y + z * z + w * w)
    if norm <= 1e-12 or not np.isfinite(norm):
        return None
    s = 2.0 / norm
    m = np.eye(4)
    m[:3, :3] = [
        [1 - s * (y * y + z * z), s * (x * y - z * w), s * (x * z + y * w)],
        [s * (x * y + z * w), 1 - s * (x * x + z * z), s * (y * z - x * w)],
        [s * (x * z - y * w), s * (y * z + x * w), 1 - s * (x * x + y * y)],
    ]
    m[:3, 3] = values[:3]
    return m


def frame_view_from_ar(data) -> FrameView:
    """Extract display data from an asmagic.ARFrame."""
    fv = FrameView()

    try:
        if data.has_color_image:
            rgb = data.color_upright
            if rgb is not None:
                fv.color_bgr = cv2.cvtColor(np.ascontiguousarray(rgb), cv2.COLOR_RGB2BGR)
                fv.rgb_size = (int(rgb.shape[1]), int(rgb.shape[0]))
    except Exception:
        pass

    # Pose: prefer the shared global pose, otherwise the local pose
    pose = None
    source = "local"
    try:
        if getattr(data, "global_pose_is_shared", False):
            g = np.asarray(data.global_pose, dtype=np.float64).ravel()
            if g.size in (7, 16) and np.any(np.abs(g) > 1e-9):
                pose, source = g, "global (shared)"
        if pose is None:
            local = np.asarray(data.local_pose, dtype=np.float64).ravel()
            if local.size in (7, 16):
                pose, source = local, "local"
            else:
                glob = np.asarray(data.global_pose, dtype=np.float64).ravel()
                if glob.size in (7, 16):
                    pose, source = glob, "global"
    except Exception:
        pass
    fv.pose7 = pose
    fv.pose_source = source
    if pose is not None:
        m = _pose_matrix(pose)
        if m is not None:
            fv.pos = m[:3, 3].copy()
            fv.rot = m[:3, :3].copy()

    try:
        v = np.asarray(data.velocity, dtype=np.float64).ravel()
        if v.size >= 3:
            fv.velocity = v[:3].copy()
    except Exception:
        pass

    try:
        k = data.camera_intrinsics_matrix
        if k is not None:
            fv.intrinsics = np.asarray(k, dtype=np.float64)
    except Exception:
        pass

    try:
        fv.timestamp = float(
            getattr(data, "source_timestamp", 0.0) or getattr(data, "timestamp", 0.0) or 0.0
        )
    except Exception:
        pass
    fv.frame_id = int(getattr(data, "frame_id", 0) or 0)
    try:
        fv.session = str(getattr(data, "session_identifier", "") or "")
    except Exception:
        pass
    return fv


# --------------------------------------------------------------------------- #
# Demo data (no iPhone required)
# --------------------------------------------------------------------------- #
def demo_frames():
    """Yield synthetic FrameView objects forever."""
    i = 0
    while True:
        t = i / 30.0
        ang = 0.6 * t
        radius = 1.0 + 0.35 * math.sin(0.35 * t)
        x = radius * math.cos(ang)
        y = radius * math.sin(ang)
        z = 0.6 + 0.35 * math.sin(0.7 * t)
        vx = radius * 0.6 * -math.sin(ang) + 0.35 * 0.35 * math.cos(0.35 * t) * math.cos(ang)
        vy = radius * 0.6 * math.cos(ang) + 0.35 * 0.35 * math.cos(0.35 * t) * math.sin(ang)
        vz = 0.35 * 0.7 * math.cos(0.7 * t)
        yaw = ang + math.pi / 2
        pose = np.array([x, y, z, 0.0, 0.0, math.sin(yaw / 2), math.cos(yaw / 2)])
        m = _pose_matrix(pose)

        yy, xx = np.mgrid[0:480, 0:640]
        color = np.dstack([
            (xx * 255 // 639).astype(np.uint8),
            (yy * 255 // 479).astype(np.uint8),
            np.full(xx.shape, 110, dtype=np.uint8),
        ])
        cx = int(320 + 190 * math.cos(ang))
        cy = int(240 + 120 * math.sin(ang))
        cv2.circle(color, (cx, cy), 46, (255, 255, 255), -1)
        cv2.circle(color, (cx, cy), 46, (60, 60, 60), 3)
        cv2.putText(color, "DEMO RGB", (18, 455), cv2.FONT_HERSHEY_SIMPLEX, 1.0,
                    (30, 30, 30), 3, cv2.LINE_AA)
        cv2.putText(color, "DEMO RGB", (18, 455), cv2.FONT_HERSHEY_SIMPLEX, 1.0,
                    (245, 245, 245), 1, cv2.LINE_AA)

        yield FrameView(
            color_bgr=color,
            pos=m[:3, 3].copy(),
            rot=m[:3, :3].copy(),
            pose7=pose,
            velocity=np.array([vx, vy, vz]),
            intrinsics=np.array([[600.0, 0.0, 320.0], [0.0, 600.0, 240.0], [0.0, 0.0, 1.0]]),
            timestamp=t,
            frame_id=i,
            pose_source="demo",
            session="demo-session",
            rgb_size=(640, 480),
        )
        i += 1


# --------------------------------------------------------------------------- #
# Dashboard
# --------------------------------------------------------------------------- #
class ARDashboard:
    def __init__(self, record_dir: str | None = None, source_label: str = ""):
        self.source_label = source_label or "Live"
        self.latest: FrameView | None = None

        self.pos = deque(maxlen=MAX_TRAJ)
        self.vel = deque(maxlen=MAX_SAMPLES)
        self.times = deque(maxlen=MAX_SAMPLES)
        self.arrivals = deque(maxlen=120)
        self._fps_times = deque(maxlen=120)
        self.rot: np.ndarray | None = None
        self._last_frame_time: float | None = None

        self._record_file = None
        self._record_writer = None
        self.record_dir = Path(record_dir) if record_dir else None
        if self.record_dir is not None:
            self.record_dir.mkdir(parents=True, exist_ok=True)
            self._record_file = open(self.record_dir / "ar_pose_velocity.csv", "w", newline="")
            self._record_writer = csv.writer(self._record_file)
            self._record_writer.writerow([
                "source_timestamp", "frame_id", "pose_source",
                "tx", "ty", "tz", "qx", "qy", "qz", "qw",
                "vx", "vy", "vz",
            ])

        self._font_cache: dict[tuple[int, bool], ImageFont.FreeTypeFont] = {}
        self._setup_plot()
        self._base = self._build_base()
        self._last_graph = 0.0
        self._graph_traj = self._render_traj()
        self._graph_vel = self._render_vel()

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
            ("POSE", y0 + 58),
            ("VELOCITY", y0 + 94),
            ("CAMERA", y0 + 130),
            ("STREAM", y0 + 166),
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

        for box in (RGB_CARD, TRAJ_CARD, VEL_CARD, STATS_CARD):
            d.rounded_rectangle(box, radius=CARD_RADIUS, fill=CARD, outline=BORDER, width=1)

        d.text((28, 18), "AsMagic AR", font=self._font(26, True), fill=TEXT)
        d.text((28, 58), f"Live Dashboard  ·  {self.source_label}",
               font=self._font(12), fill=DIM)

        self._draw_card_title(d, TRAJ_CARD, "POSE TRAJECTORY (m)")
        self._draw_card_title(d, VEL_CARD, "VELOCITY (m/s)")
        self._draw_card_title(d, STATS_CARD, "TELEMETRY")
        self._draw_velocity_legend(d)

        for label, cy in self._telemetry_rows():
            d.text((STATS_CARD[0] + 16, cy), label, font=self._font(9, True),
                   fill=DIM, anchor="lm")
        return base

    def _draw_card_title(self, d, card, text: str) -> None:
        x0, y0, _, _ = card
        cy = y0 + 18
        d.ellipse((x0 + 16, cy - 3, x0 + 22, cy + 3), fill=ACCENT)
        d.text((x0 + 30, cy), text, font=self._font(10, True), fill=DIM, anchor="lm")

    def _draw_velocity_legend(self, d) -> None:
        font = self._font(9)
        y = VEL_CARD[1] + 18
        x = VEL_CARD[2] - 16
        for label, color in reversed((("x", C_X), ("y", C_Y),
                                      ("z", C_Z), ("speed", C_SPEED))):
            tw = d.textlength(label, font=font)
            d.text((x, y), label, font=font, fill=DIM, anchor="rm")
            d.line((x - tw - 22, y, x - tw - 8, y),
                   fill=ImageColor.getrgb(color), width=2)
            x -= tw + 22 + 8 + 14

    # ---- matplotlib ------------------------------------------------------- #
    def _setup_plot(self) -> None:
        traj_w, traj_h = TRAJ_PLOT[2], TRAJ_PLOT[3]
        vel_w, vel_h = VEL_PLOT[2], VEL_PLOT[3]

        self.fig3d = Figure(figsize=(traj_w / 100, traj_h / 100), dpi=100, facecolor=CARD_HEX)
        self.canvas3d = FigureCanvasAgg(self.fig3d)
        self.ax3d = self.fig3d.add_subplot(111, projection="3d")
        self.fig3d.subplots_adjust(left=0.0, right=0.98, bottom=0.0, top=0.98)

        self.figv = Figure(figsize=(vel_w / 100, vel_h / 100), dpi=100, facecolor=CARD_HEX)
        self.canv_v = FigureCanvasAgg(self.figv)
        self.axv = self.figv.add_subplot(111)
        self.figv.subplots_adjust(left=0.05, right=0.99, bottom=0.30, top=0.86)

        self.traj_line, = self.ax3d.plot([], [], [], color=C_TRAJ, lw=1.8)
        self.cur_pt, = self.ax3d.plot([], [], [], "o", color="#F87171", ms=5)
        self.triad = [
            self.ax3d.plot([], [], [], color=c, lw=2)[0]
            for c in (C_X, C_Y, C_Z)
        ]
        for axis in (self.ax3d.xaxis, self.ax3d.yaxis, self.ax3d.zaxis):
            try:
                axis.set_major_locator(MaxNLocator(nbins=4))
            except Exception:
                pass
        try:
            self.ax3d.set_box_aspect((1, 1, 1))
        except Exception:
            pass
        self._style_3d()

        self.v_lines = [
            self.axv.plot([], [], color=COLORS[k], lw=1.4, label=k)[0]
            for k in ("x", "y", "z")
        ]
        self.speed_line, = self.axv.plot([], [], color=C_SPEED, lw=1.8, ls="--",
                                         label="speed")
        self._style_velocity()

        self._traj_note = self.fig3d.text(0.5, 0.5, "Waiting for pose data",
                                          ha="center", va="center", color=DIM_HEX,
                                          fontsize=9, zorder=10)
        self._vel_note = self.figv.text(0.5, 0.58, "Waiting for velocity data",
                                        ha="center", va="center", color=DIM_HEX,
                                        fontsize=8, zorder=10)

    def _style_3d(self) -> None:
        ax = self.ax3d
        ax.set_facecolor(CARD_HEX)
        ax.tick_params(colors=DIM_HEX, labelsize=7)
        for axis in (ax.xaxis, ax.yaxis, ax.zaxis):
            try:
                axis.set_pane_color((0.0, 0.0, 0.0, 0.0))
                axis.line.set_color(GRID_HEX)
                axis._axinfo["grid"]["color"] = GRID_HEX
                axis._axinfo["grid"]["linewidth"] = 0.5
            except Exception:
                pass
            axis.label.set_color(DIM_HEX)
            axis.label.set_fontsize(8)
        try:
            ax.grid(True, color=GRID_HEX, lw=0.5, alpha=0.6)
        except Exception:
            pass

    def _style_velocity(self) -> None:
        ax = self.axv
        ax.set_facecolor(CARD_HEX)
        ax.tick_params(colors=DIM_HEX, labelsize=7)
        try:
            for spine in ("top", "right"):
                ax.spines[spine].set_visible(False)
            for spine in ("left", "bottom"):
                ax.spines[spine].set_color(GRID_HEX)
        except Exception:
            pass
        ax.grid(axis="y", color=GRID_HEX, lw=0.5, alpha=0.5)
        ax.set_xlabel("time (s)", color=DIM_HEX, fontsize=8)
        ax.set_ylabel("m/s", color=DIM_HEX, fontsize=8)
    def _render_traj(self):
        if self.pos:
            pts = np.asarray(self.pos, dtype=float)
            self.traj_line.set_data_3d(pts[:, 0], pts[:, 1], pts[:, 2])
            cur = pts[-1]
            self.cur_pt.set_data_3d([cur[0]], [cur[1]], [cur[2]])

            lo = pts.min(axis=0)
            hi = pts.max(axis=0)
            center = (lo + hi) / 2.0
            radius = max(float(np.max(hi - lo) / 2.0), 0.15) * 1.15
            self.ax3d.set_xlim(center[0] - radius, center[0] + radius)
            self.ax3d.set_ylim(center[1] - radius, center[1] + radius)
            self.ax3d.set_zlim(center[2] - radius, center[2] + radius)

            if self.rot is not None:
                length = radius * 0.22
                for i in range(3):
                    end = cur + self.rot[:, i] * length
                    self.triad[i].set_data_3d(
                        [cur[0], end[0]], [cur[1], end[1]], [cur[2], end[2]]
                    )
            else:
                for line in self.triad:
                    line.set_data_3d([], [], [])
        else:
            self.traj_line.set_data_3d([], [], [])
            self.cur_pt.set_data_3d([], [], [])
            for line in self.triad:
                line.set_data_3d([], [], [])

        self._traj_note.set_visible(not self.pos)
        self.canvas3d.draw()
        arr = np.asarray(self.canvas3d.buffer_rgba())
        return arr[:, :, :3].copy()

    def _render_vel(self):
        if self.vel:
            vel = np.asarray(self.vel, dtype=float)
            times = np.asarray(self.times, dtype=float)
            if times.size >= 2 and np.any(times != 0):
                xs = times - times[0]
            else:
                xs = np.arange(vel.shape[0], dtype=float) / 30.0
            for i in range(3):
                self.v_lines[i].set_data(xs, vel[:, i])
            speed = np.linalg.norm(vel, axis=1)
            self.speed_line.set_data(xs, speed)

            span = float(xs[-1] - xs[0]) if xs.size >= 2 else 0.0
            if span <= 0:
                self.axv.set_xlim(xs[0] - 0.5, xs[0] + 0.5)
            else:
                self.axv.set_xlim(xs[0] - 0.02 * span, xs[-1] + 0.02 * span)
            vmax = max(float(np.max(np.abs(vel))), float(np.max(speed)), 1e-3)
            self.axv.set_ylim(-vmax * 1.1, vmax * 1.1)
        else:
            for line in self.v_lines:
                line.set_data([], [])
            self.speed_line.set_data([], [])

        self._vel_note.set_visible(not self.vel)
        self.canv_v.draw()
        arr = np.asarray(self.canv_v.buffer_rgba())
        return arr[:, :, :3].copy()

    # ---- frame ingestion -------------------------------------------------- #
    def update(self, fv: FrameView) -> None:
        now = time.time()
        self.arrivals.append(now)
        self._last_frame_time = now
        self._fps_times.append(fv.timestamp)
        if fv.pos is not None:
            self.pos.append(fv.pos.copy())
            self.rot = fv.rot
        if fv.velocity is not None:
            self.vel.append(fv.velocity.copy())
            self.times.append(fv.timestamp)
        self.latest = fv
        self._record_row(fv)

    def _record_row(self, fv: FrameView) -> None:
        if self._record_writer is None:
            return
        pose = fv.pose7
        if pose is not None and pose.size in (7, 16):
            if pose.size == 7:
                pose_values = [float(v) for v in pose]
            else:
                mat = pose.reshape(4, 4)
                pose_values = [float(v) for v in mat[:3, 3]] + [float("nan")] * 4
        else:
            pose_values = [float("nan")] * 7
        vel = fv.velocity if fv.velocity is not None and fv.velocity.size >= 3 else None
        vel_values = [float(v) for v in vel[:3]] if vel is not None else [float("nan")] * 3
        self._record_writer.writerow([
            f"{fv.timestamp:.6f}", fv.frame_id, fv.pose_source, *pose_values, *vel_values,
        ])

    # ---- drawing helpers -------------------------------------------------- #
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

    def _paste_rgb(self, img: Image.Image, bgr: np.ndarray) -> None:
        x0, y0, x1, y1 = RGB_CARD
        bw, bh = x1 - x0, y1 - y0
        h, w = bgr.shape[:2]
        scale = min(bw / w, bh / h)
        nw = max(1, int(round(w * scale)))
        nh = max(1, int(round(h * scale)))
        resized = cv2.resize(
            bgr, (nw, nh), interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_LINEAR
        )
        im = Image.fromarray(cv2.cvtColor(resized, cv2.COLOR_BGR2RGB), "RGB")
        mask = Image.new("L", (nw, nh), 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, nw - 1, nh - 1), radius=12, fill=255)
        img.paste(im, (x0 + (bw - nw) // 2, y0 + (bh - nh) // 2), mask)

    def _draw_chip(self, d, text: str) -> None:
        x = RGB_CARD[0] + 14
        y = RGB_CARD[1] + 14
        font = self._font(10, True)
        tw = d.textlength(text, font=font)
        d.rounded_rectangle((x, y, x + 34 + int(tw), y + 26), radius=9,
                            fill=CHIP_BG, outline=(30, 45, 72), width=1)
        d.ellipse((x + 10, y + 11, x + 16, y + 17), fill=ACCENT)
        d.text((x + 22, y + 13), text, font=font, fill=TEXT, anchor="lm")

    def _draw_telemetry(self, d, fv: FrameView | None, fps: float) -> None:
        x0, _, _, _ = STATS_CARD
        vx = x0 + 104
        rows = self._telemetry_rows()

        pose_val, vel_val, cam_val, stream_val = "—", "—", "—", "waiting for AR data"
        pose_col = vel_col = cam_col = DIM
        stream_col = AMBER

        if fv is not None:
            if fv.pos is not None:
                pose_val = (f"{fv.pose_source}  x {fv.pos[0]:+.2f}   y {fv.pos[1]:+.2f}   "
                            f"z {fv.pos[2]:+.2f} m")
                pose_col = TEXT
            if fv.velocity is not None:
                speed = float(np.linalg.norm(fv.velocity))
                vel_val = (f"x {fv.velocity[0]:+.2f}   y {fv.velocity[1]:+.2f}   "
                           f"z {fv.velocity[2]:+.2f} m/s   |v| {speed:.2f}")
                vel_col = TEXT
            if fv.intrinsics is not None and fv.intrinsics.shape == (3, 3):
                k = fv.intrinsics
                cam_val = (f"fx {k[0, 0]:.1f}   fy {k[1, 1]:.1f}   "
                           f"cx {k[0, 2]:.1f}   cy {k[1, 2]:.1f}")
                cam_col = TEXT
            session = fv.session[:8] if fv.session else "—"
            stream_val = f"frame {fv.frame_id}   session {session}"
            stream_col = TEXT

        values = (pose_val, vel_val, cam_val, stream_val)
        colors = (pose_col, vel_col, cam_col, stream_col)
        for (_, cy), val, col in zip(rows, values, colors):
            d.text((vx, cy), val, font=self._font(12), fill=col, anchor="lm")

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

    # ---- render ----------------------------------------------------------- #
    def render(self, force_graph: bool = False) -> np.ndarray:
        now = time.time()
        if force_graph or self._graph_traj is None or now - self._last_graph >= 0.15:
            self._graph_traj = self._render_traj()
            self._graph_vel = self._render_vel()
            self._last_graph = now

        img = self._base.copy()
        d = ImageDraw.Draw(img)
        fv = self.latest

        img.paste(Image.fromarray(self._graph_traj, "RGB"), (TRAJ_PLOT[0], TRAJ_PLOT[1]))
        img.paste(Image.fromarray(self._graph_vel, "RGB"), (VEL_PLOT[0], VEL_PLOT[1]))

        if fv is not None and fv.color_bgr is not None:
            self._paste_rgb(img, fv.color_bgr)
            chip_text = f"RGB  {fv.rgb_size[0]}×{fv.rgb_size[1]}"
        else:
            cx = (RGB_CARD[0] + RGB_CARD[2]) // 2
            cy = (RGB_CARD[1] + RGB_CARD[3]) // 2
            first = "Waiting for AR frames" if fv is None else "No RGB image"
            second = ("Start a Stream on iPhone" if fv is None
                      else "This frame has no color payload")
            d.text((cx, cy - 10), first, font=self._font(15), fill=DIM, anchor="mm")
            d.text((cx, cy + 16), second, font=self._font(11), fill=FAINT, anchor="mm")
            chip_text = "RGB"

        self._draw_chip(d, chip_text)
        # Keep the card outline crisp when the image fills the card.
        d.rounded_rectangle(RGB_CARD, radius=CARD_RADIUS, outline=BORDER, width=1)

        if fv is not None:
            d.text((TRAJ_CARD[2] - 16, TRAJ_CARD[1] + 18), fv.pose_source,
                   font=self._font(10), fill=DIM, anchor="rm")

        self._draw_telemetry(d, fv, self._fps())
        self._draw_header_status(d, self._fps())
        return cv2.cvtColor(np.asarray(img), cv2.COLOR_RGB2BGR)

    # ---- control ---------------------------------------------------------- #
    def reset(self) -> None:
        self.pos.clear()
        self.vel.clear()
        self.times.clear()
        self.arrivals.clear()
        self._fps_times.clear()
        self.rot = None
        self.latest = None
        self._last_frame_time = None
        self._graph_traj = None
        self._graph_vel = None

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
    path = Path.cwd() / f"ar_snapshot_{time.strftime('%Y%m%d_%H%M%S')}.png"
    _imwrite(path, img)
    print(f"Saved snapshot: {path}")
    return path


# --------------------------------------------------------------------------- #
# Entry point
# --------------------------------------------------------------------------- #
def parse_args(argv=None):
    parser = argparse.ArgumentParser(description="Visualize AsMagic AR data in real time.")
    parser.add_argument("--host", default=IP,
                        help="iPhone IP (default: IP at the top of this file) or 'usb' / 'usb:UDID'")
    parser.add_argument("--demo", action="store_true", help="use synthetic data (no iPhone)")
    parser.add_argument("--frames", type=int, default=None, help="stop after N frames")
    parser.add_argument("--timeout", type=float, default=None, help="stop after N seconds")
    parser.add_argument("--headless", action="store_true", help="no window; save final image")
    parser.add_argument("--save", default=None, help="PNG path for --headless output")
    parser.add_argument("--record", default=None, help="directory for pose/velocity CSV")
    parser.add_argument("--no-conflate", action="store_true", help="do not drop old frames")
    args = parser.parse_args(argv)
    if args.frames is not None and args.frames <= 0:
        parser.error("--frames must be positive")
    if args.timeout is not None and args.timeout <= 0:
        parser.error("--timeout must be positive")
    if args.headless and args.frames is None and args.timeout is None:
        if args.demo:
            args.frames = 90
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

    dash = ARDashboard(record_dir=args.record, source_label=source_label)
    sub = None
    gen = None
    last_comp = None
    count = 0
    start = time.time()

    if args.demo:
        gen = demo_frames()
    else:
        from asMagic import ARDataSubscriber

        sub = ARDataSubscriber(args.host, conflate=not args.no_conflate)

    if not args.headless:
        cv2.namedWindow(WINDOW, cv2.WINDOW_NORMAL)
        cv2.resizeWindow(WINDOW, W, H)

    try:
        while True:
            if args.demo:
                fv = next(gen)
            else:
                data = sub.receive(timeout=50)
                fv = frame_view_from_ar(data) if data is not None else None

            if fv is not None:
                dash.update(fv)
                count += 1

            final = (args.frames is not None and count >= args.frames) or (
                args.timeout is not None and time.time() - start >= args.timeout
            )
            comp = dash.render(force_graph=final)
            last_comp = comp

            if args.headless:
                if final:
                    break
                continue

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
            default_name = "ar_demo_preview.png" if args.demo else "ar_preview.png"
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
