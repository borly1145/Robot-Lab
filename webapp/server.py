#!/usr/bin/env python3
"""AsMagic AR + IMU dashboard, Tilt Maze and MuJoCo robot-arm console server.

Run:
    .venv/bin/python webapp/server.py
    .venv/bin/python webapp/server.py --demo      # synthetic preview data
Then open http://127.0.0.1:8787/robot for the robot-arm console.

WebSocket streams:
    /ws                      full AR frames (RGB/depth/pose) + IMU for dashboard
    /ws?streams=imu          IMU only, used by Tilt Maze and the old phone demo
    /ws?streams=pose         lightweight AR pose only, used by robot teleoperation
    /ws?streams=hand         asMagic 2D hand joints for gripper / Leap Hand teleop
"""

from __future__ import annotations

# ---- server settings (edit here) -------------------------------------------
HOST = "127.0.0.1"
PORT = 8787
# ---------------------------------------------------------------------------

import argparse
import asyncio
import base64
import ipaddress
import json
import math
import threading
import time
from pathlib import Path

import cv2
import numpy as np
from aiohttp import WSMsgType, web

try:
    from arm_console import robot_ws, robots_api
    from hand_retarget import synthetic_hand_frame
except ImportError:  # imported as the webapp.server module
    from webapp.arm_console import robot_ws, robots_api
    from webapp.hand_retarget import synthetic_hand_frame

AR_INTERVAL = 0.09          # seconds between full AR frames sent to the browser
POSE_INTERVAL = 0.033        # seconds between AR pose-only samples for robot teleop
HAND_INTERVAL = 0.02         # seconds between hand-tracking samples for robot teleop
IMU_INTERVAL = 0.02         # seconds between IMU samples sent to the browser
RGB_MAX_SIDE = 720
DEPTH_MAX_SIDE = 360
JPEG_QUALITY = 78

# The game maps a 16-degree phone tilt to the full range of platform tilt.
PHONE_TILT_MAX_SIN = math.sin(math.radians(16.0))

ROOT = Path(__file__).resolve().parent
STATIC_DIR = ROOT / "static"
ACTIVE_SESSIONS = 0


# --------------------------------------------------------------------------- #
# Helpers
# --------------------------------------------------------------------------- #
def validate_address(raw: str) -> str:
    if not isinstance(raw, str):
        raise ValueError("请输入 IP 地址")
    value = raw.strip()
    if not value:
        raise ValueError("请输入 IP 地址")
    if value == "usb" or value.startswith("usb:"):
        return value
    try:
        ipaddress.IPv4Address(value)
    except ValueError as exc:
        raise ValueError("IP 地址格式不正确，例如 192.168.1.100") from exc
    return value


def _encode_jpeg(img_bgr, max_side: int, quality: int) -> str | None:
    if img_bgr is None:
        return None
    h, w = img_bgr.shape[:2]
    if h <= 0 or w <= 0:
        return None
    scale = min(1.0, float(max_side) / float(max(h, w)))
    if scale < 1.0:
        img_bgr = cv2.resize(
            img_bgr,
            (max(1, int(round(w * scale))), max(1, int(round(h * scale)))),
            interpolation=cv2.INTER_AREA,
        )
    ok, buf = cv2.imencode(".jpg", img_bgr, [int(cv2.IMWRITE_JPEG_QUALITY), quality])
    if not ok:
        return None
    return "data:image/jpeg;base64," + base64.b64encode(buf.tobytes()).decode("ascii")


def _vec3(values):
    try:
        arr = np.asarray(values, dtype=np.float64).ravel()
    except Exception:
        return None
    if arr.size >= 3 and np.isfinite(arr[:3]).all():
        return [float(v) for v in arr[:3]]
    return None


def _quat4(values):
    try:
        arr = np.asarray(values, dtype=np.float64).ravel()
    except Exception:
        return None
    if arr.size < 4 or not np.isfinite(arr[:4]).all():
        return None
    q = arr[:4]
    norm = float(np.linalg.norm(q))
    if norm <= 1e-12:
        return None
    q = q / norm
    return [float(v) for v in q]


def _quat_mul(a, b):
    """Multiply [x, y, z, w] quaternions (a * b)."""
    ax, ay, az, aw = (float(v) for v in a)
    bx, by, bz, bw = (float(v) for v in b)
    return [
        aw * bx + ax * bw + ay * bz - az * by,
        aw * by - ax * bz + ay * bw + az * bx,
        aw * bz + ax * by - ay * bx + az * bw,
        aw * bw - ax * bx - ay * by - az * bz,
    ]


def _matrix_to_quat(rot):
    m = np.asarray(rot, dtype=np.float64)
    if m.shape != (3, 3) or not np.isfinite(m).all():
        return None
    trace = m[0, 0] + m[1, 1] + m[2, 2]
    if trace > 0:
        s = math.sqrt(trace + 1.0) * 2
        w = 0.25 * s
        x = (m[2, 1] - m[1, 2]) / s
        y = (m[0, 2] - m[2, 0]) / s
        z = (m[1, 0] - m[0, 1]) / s
    elif m[0, 0] > m[1, 1] and m[0, 0] > m[2, 2]:
        s = math.sqrt(1.0 + m[0, 0] - m[1, 1] - m[2, 2]) * 2
        w = (m[2, 1] - m[1, 2]) / s
        x = 0.25 * s
        y = (m[0, 1] + m[1, 0]) / s
        z = (m[0, 2] + m[2, 0]) / s
    elif m[1, 1] > m[2, 2]:
        s = math.sqrt(1.0 + m[1, 1] - m[0, 0] - m[2, 2]) * 2
        w = (m[0, 2] - m[2, 0]) / s
        x = (m[0, 1] + m[1, 0]) / s
        y = 0.25 * s
        z = (m[1, 2] + m[2, 1]) / s
    else:
        s = math.sqrt(1.0 + m[2, 2] - m[0, 0] - m[1, 1]) * 2
        w = (m[1, 0] - m[0, 1]) / s
        x = (m[0, 2] + m[2, 0]) / s
        y = (m[1, 2] + m[2, 1]) / s
        z = 0.25 * s
    q = np.array([x, y, z, w], dtype=np.float64)
    norm = float(np.linalg.norm(q))
    if norm <= 1e-12 or not np.isfinite(norm):
        return None
    q /= norm
    return [float(v) for v in q]


def _pose_obj(values):
    try:
        arr = np.asarray(values, dtype=np.float64).ravel()
    except Exception:
        return None
    if arr.size == 7 and np.isfinite(arr).all():
        return {
            "position": [float(v) for v in arr[:3]],
            "quaternion": [float(v) for v in arr[3:7]],
        }
    if arr.size == 16:
        matrix = arr.reshape(4, 4)
        quat = _matrix_to_quat(matrix[:3, :3])
        if quat is not None:
            return {
                "position": [float(v) for v in matrix[:3, 3]],
                "quaternion": quat,
            }
    return None


# --------------------------------------------------------------------------- #
# Stream payload builders (run in worker threads)
# --------------------------------------------------------------------------- #
def build_ar_payload(data) -> dict:
    payload: dict = {"type": "ar"}

    timestamp = float(getattr(data, "timestamp", 0.0) or 0.0)
    source_timestamp = float(getattr(data, "source_timestamp", 0.0) or 0.0)
    payload["ts"] = source_timestamp if source_timestamp > 0 else timestamp
    payload["wall_ts"] = timestamp
    payload["frame_id"] = int(getattr(data, "frame_id", 0) or 0)

    payload["local_pose"] = _pose_obj(getattr(data, "local_pose", []))
    payload["global_pose"] = _pose_obj(getattr(data, "global_pose", []))
    payload["global_pose_is_shared"] = bool(getattr(data, "global_pose_is_shared", False))
    payload["velocity"] = _vec3(getattr(data, "velocity", []))

    try:
        intr = np.asarray(data.camera_intrinsics, dtype=np.float64).ravel()
        payload["intrinsics"] = ([float(v) for v in intr[:9]] if intr.size >= 9 else None)
    except Exception:
        payload["intrinsics"] = None

    payload["session"] = str(getattr(data, "session_identifier", "") or "")
    payload["shared_world"] = str(getattr(data, "shared_world_identifier", "") or "")
    payload["rotation_turns"] = int(
        getattr(data, "image_rotation_quarter_turns_clockwise", 0) or 0
    )
    payload["rgb_size"] = [
        int(getattr(data, "rgb_width", 0) or 0),
        int(getattr(data, "rgb_height", 0) or 0),
    ]
    payload["depth_size"] = [
        int(getattr(data, "depth_width", 0) or 0),
        int(getattr(data, "depth_height", 0) or 0),
    ]
    scale = float(getattr(data, "depth_meters_per_unit", 0.0) or 0.0)
    payload["depth_scale"] = scale if scale > 0 else 0.0001

    rgb_data = None
    try:
        if data.has_color_image:
            rgb = data.color_upright
            if rgb is not None:
                bgr = cv2.cvtColor(np.ascontiguousarray(rgb), cv2.COLOR_RGB2BGR)
                rgb_data = _encode_jpeg(bgr, RGB_MAX_SIDE, JPEG_QUALITY)
    except Exception:
        rgb_data = None
    payload["rgb"] = rgb_data

    depth_data = None
    try:
        if data.has_depth_image:
            depth = data.depth_upright
            if depth is not None:
                depth_m = depth.astype(np.float32) * payload["depth_scale"]
                norm = np.clip(depth_m / 5.0, 0.0, 1.0)
                u8 = (norm * 255.0).astype(np.uint8)
                img = cv2.applyColorMap(u8, cv2.COLORMAP_JET)
                img[(depth <= 0) | (depth >= 65535)] = 0
                depth_data = _encode_jpeg(img, DEPTH_MAX_SIDE, 75)
    except Exception:
        depth_data = None
    payload["depth"] = depth_data

    return payload


def build_pose_payload(data) -> dict:
    """AR pose only: no RGB/depth encoding, for low-latency robot teleop."""
    payload: dict = {"type": "pose"}
    timestamp = float(getattr(data, "timestamp", 0.0) or 0.0)
    source_timestamp = float(getattr(data, "source_timestamp", 0.0) or 0.0)
    payload["ts"] = source_timestamp if source_timestamp > 0 else timestamp
    payload["wall_ts"] = timestamp
    payload["frame_id"] = int(getattr(data, "frame_id", 0) or 0)
    payload["local_pose"] = _pose_obj(getattr(data, "local_pose", []))
    payload["global_pose"] = _pose_obj(getattr(data, "global_pose", []))
    payload["global_pose_is_shared"] = bool(getattr(data, "global_pose_is_shared", False))
    payload["velocity"] = _vec3(getattr(data, "velocity", []))
    payload["rotation_turns"] = int(
        getattr(data, "image_rotation_quarter_turns_clockwise", 0) or 0
    )
    payload["session"] = str(getattr(data, "session_identifier", "") or "")
    payload["shared_world"] = str(getattr(data, "shared_world_identifier", "") or "")
    return payload


def build_imu_payload(data) -> dict:
    payload: dict = {
        "type": "imu",
        "ts": float(getattr(data, "timestamp", 0.0) or 0.0),
    }
    for key, attr, flag in (
        ("accel", "accelerometer", "has_accelerometer"),
        ("gyro", "gyroscope", "has_gyroscope"),
        ("mag", "magnetometer", "has_magnetometer"),
        ("gravity", "gravity", "has_gravity"),
        ("user_accel", "user_acceleration", "has_user_acceleration"),
    ):
        value = None
        try:
            if getattr(data, flag):
                value = _vec3(getattr(data, attr))
        except Exception:
            value = None
        payload[key] = value

    attitude = None
    try:
        if data.has_attitude:
            attitude = _quat4(data.attitude)
    except Exception:
        attitude = None
    payload["attitude"] = attitude
    return payload


def build_hand_payload(data) -> dict:
    """Hand joints only: at most two hands x 21 normalized 2D joints.

    ``asmagic.HandPoseDataSubscriber`` returns a ``HandPoseFrame`` with
    anatomical left/right hands.  Missing hands and joints are omitted so the
    browser and the retargeter only reason about joints that were actually
    detected.  Coordinates stay normalized to the raw (unrotated, unmirrored)
    camera image, origin top-left; this stream carries no depth.
    """
    def joint_list(hand):
        if hand is None:
            return None
        joints = {}
        raw = getattr(hand, "joints", None) or {}
        try:
            items = raw.items()
        except Exception:
            items = ()
        for name, joint in items:
            try:
                x = float(joint.x)
                y = float(joint.y)
                confidence = float(getattr(joint, "confidence", 1.0))
            except (TypeError, ValueError):
                continue
            if not all(math.isfinite(value) for value in (x, y, confidence)):
                continue
            joints[str(name)] = [round(x, 5), round(y, 5), round(confidence, 3)]
        if not joints:
            return None
        return {
            "confidence": round(float(getattr(hand, "confidence", 0.0) or 0.0), 3),
            "side": str(getattr(getattr(hand, "side", ""), "value", getattr(hand, "side", "")) or ""),
            "joints": joints,
        }

    protobuf = getattr(data, "protobuf", None)
    orientation = str(getattr(protobuf, "image_orientation", "") or "") if protobuf is not None else ""
    payload = {
        "type": "hand",
        "ts": float(getattr(data, "timestamp", 0.0) or 0.0),
        "wall_ts": time.time(),
        "frame_id": int(getattr(data, "frame_id", 0) or 0),
        "image": {
            "width": int(getattr(data, "image_width", 0) or 0),
            "height": int(getattr(data, "image_height", 0) or 0),
            "orientation": orientation,
        },
        "left": joint_list(getattr(data, "left_hand", None)),
        "right": joint_list(getattr(data, "right_hand", None)),
        "unknown_hand_count": int(getattr(data, "unknown_hand_count", 0) or 0),
    }
    return payload


# --------------------------------------------------------------------------- #
# Demo data
# --------------------------------------------------------------------------- #
_DEMO_XX, _DEMO_YY = np.meshgrid(np.arange(640), np.arange(480))
_DEMO_BASE = np.dstack([
    (_DEMO_XX * 255 // 639).astype(np.uint8),
    (_DEMO_YY * 255 // 479).astype(np.uint8),
    np.full((480, 640), 110, dtype=np.uint8),
])
_DEMO_DEPTH_XX, _DEMO_DEPTH_YY = np.meshgrid(np.arange(256), np.arange(192))


def _demo_ar_payload(i: int) -> dict:
    t = i * AR_INTERVAL
    ang = 0.6 * t
    radius = 1.0 + 0.35 * math.sin(0.35 * t)
    x = radius * math.cos(ang)
    y = radius * math.sin(ang)
    z = 0.6 + 0.35 * math.sin(0.7 * t)
    vx = radius * 0.6 * -math.sin(ang) + 0.35 * 0.35 * math.cos(0.35 * t) * math.cos(ang)
    vy = radius * 0.6 * math.cos(ang) + 0.35 * 0.35 * math.cos(0.35 * t) * math.sin(ang)
    vz = 0.35 * 0.7 * math.cos(0.7 * t)
    yaw = ang + math.pi / 2
    quat = [0.0, 0.0, math.sin(yaw / 2), math.cos(yaw / 2)]

    img = _DEMO_BASE.copy()
    cx = int(320 + 190 * math.cos(ang))
    cy = int(240 + 120 * math.sin(ang))
    cv2.circle(img, (cx, cy), 46, (255, 255, 255), -1)
    cv2.circle(img, (cx, cy), 46, (60, 60, 60), 3)
    cv2.putText(img, "DEMO", (18, 455), cv2.FONT_HERSHEY_SIMPLEX, 1.0,
                (30, 30, 30), 3, cv2.LINE_AA)
    cv2.putText(img, "DEMO", (18, 455), cv2.FONT_HERSHEY_SIMPLEX, 1.0,
                (245, 245, 245), 1, cv2.LINE_AA)

    depth = (0.4 + 4.2 * (_DEMO_DEPTH_XX / 255.0)
             + 0.25 * np.sin(_DEMO_DEPTH_YY / 18.0)).astype(np.float32)
    depth[0:8, :] = 0.0
    u8 = (np.clip(depth / 5.0, 0.0, 1.0) * 255.0).astype(np.uint8)
    depth_img = cv2.applyColorMap(u8, cv2.COLORMAP_JET)
    depth_img[depth <= 0] = 0

    pose = {"position": [x, y, z], "quaternion": quat}
    return {
        "type": "ar",
        "ts": t,
        "wall_ts": time.time(),
        "frame_id": i,
        "local_pose": pose,
        "global_pose": pose,
        "global_pose_is_shared": False,
        "velocity": [vx, vy, vz],
        "intrinsics": [600.0, 0.0, 0.0, 0.0, 600.0, 0.0, 320.0, 240.0, 1.0],
        "session": "demo-session",
        "shared_world": "",
        "rotation_turns": 0,
        "rgb_size": [640, 480],
        "depth_size": [256, 192],
        "depth_scale": 0.0001,
        "rgb": _encode_jpeg(img, RGB_MAX_SIDE, JPEG_QUALITY),
        "depth": _encode_jpeg(depth_img, DEPTH_MAX_SIDE, 75),
    }


def _demo_game_imu_payload(i: int, t: float, axes: dict) -> dict:
    """Synthetic, deterministic IMU data for the maze preview.

    The browser controls these axes through ``demo_input`` messages.  With
    zero axes the synthetic phone lies perfectly flat, so the same calibration
    and lift-detection code paths are exercised as with a real iPhone.
    """
    x = float(axes.get("x", 0.0))
    y = float(axes.get("y", 0.0))
    gx = PHONE_TILT_MAX_SIN * x + 0.0011 * math.sin(1.9 * t)
    gy = PHONE_TILT_MAX_SIN * y + 0.0011 * math.sin(1.4 * t + 0.7)
    gz = -math.sqrt(max(0.05, 1.0 - gx * gx - gy * gy))
    gnorm = math.sqrt(gx * gx + gy * gy + gz * gz) or 1.0
    gravity = [gx / gnorm, gy / gnorm, gz / gnorm]
    motion = [0.002 * math.sin(2.1 * t), 0.002 * math.cos(1.7 * t), 0.001 * math.sin(1.1 * t)]
    return {
        "type": "imu",
        "ts": t,
        "accel": [gravity[0] + motion[0], gravity[1] + motion[1], gravity[2] + motion[2]],
        "gyro": [0.12 * y, -0.12 * x, 0.03 * math.sin(0.8 * t)],
        "mag": [22.0 + 3.0 * math.sin(0.5 * t), -8.0 + 2.5 * math.cos(0.7 * t), 42.0],
        "gravity": gravity,
        "user_accel": motion,
        "attitude": None,
    }


def _demo_imu_payload(i: int) -> dict:
    t = i * IMU_INTERVAL
    accel = [
        0.18 * math.sin(1.3 * t),
        -0.36 + 0.12 * math.sin(0.9 * t + 0.4),
        -0.91 + 0.10 * math.sin(1.1 * t),
    ]
    gravity = [0.18 * math.sin(1.3 * t), -0.36 + 0.04 * math.sin(0.9 * t + 0.4), -0.91]
    user_accel = [
        accel[0] - gravity[0],
        accel[1] - gravity[1],
        accel[2] - gravity[2],
    ]
    return {
        "type": "imu",
        "ts": t,
        "accel": accel,
        "gyro": [
            0.20 * math.cos(0.8 * t),
            0.10 * math.cos(1.1 * t + 0.4),
            0.30 * math.sin(0.6 * t),
        ],
        "mag": [
            22.0 + 4.0 * math.sin(0.5 * t),
            -8.0 + 5.0 * math.sin(0.7 * t + 0.5),
            42.0 + 3.0 * math.cos(0.4 * t),
        ],
        "gravity": gravity,
        "user_accel": user_accel,
        "attitude": None,
    }


# --------------------------------------------------------------------------- #
# Worker threads
# --------------------------------------------------------------------------- #
def _enqueue_latest(loop, queue: asyncio.Queue, payload: dict) -> None:
    def _put():
        try:
            queue.put_nowait(payload)
        except asyncio.QueueFull:
            try:
                queue.get_nowait()
            except asyncio.QueueEmpty:
                pass
            try:
                queue.put_nowait(payload)
            except asyncio.QueueFull:
                pass

    try:
        loop.call_soon_threadsafe(_put)
    except RuntimeError:
        pass


def ar_worker(ip: str, loop, queue, stop_event: threading.Event) -> None:
    sub = None
    try:
        from asMagic import ARDataSubscriber

        sub = ARDataSubscriber(ip, conflate=True)
    except Exception as exc:
        _enqueue_latest(loop, queue, {
            "type": "error", "source": "ar", "message": f"AR 连接失败：{exc}",
        })
        return

    try:
        while not stop_event.is_set():
            try:
                data = sub.receive(timeout=80)
            except StopIteration:
                break
            except Exception as exc:
                _enqueue_latest(loop, queue, {
                    "type": "error", "source": "ar", "message": f"AR 接收失败：{exc}",
                })
                break
            if data is None:
                continue
            try:
                payload = build_ar_payload(data)
            except Exception:
                continue
            _enqueue_latest(loop, queue, payload)
            stop_event.wait(AR_INTERVAL)
    finally:
        try:
            sub.close()
        except Exception:
            pass


def pose_worker(ip: str, loop, queue, stop_event: threading.Event) -> None:
    """Stream only ARData pose fields at teleoperation rate."""
    sub = None
    try:
        from asMagic import ARDataSubscriber

        sub = ARDataSubscriber(ip, conflate=True)
    except Exception as exc:
        _enqueue_latest(loop, queue, {
            "type": "error", "source": "pose", "message": f"AR Pose 连接失败：{exc}",
        })
        return

    try:
        while not stop_event.is_set():
            try:
                data = sub.receive(timeout=80)
            except StopIteration:
                break
            except Exception as exc:
                _enqueue_latest(loop, queue, {
                    "type": "error", "source": "pose", "message": f"AR Pose 接收失败：{exc}",
                })
                break
            if data is None:
                continue
            try:
                payload = build_pose_payload(data)
            except Exception:
                continue
            _enqueue_latest(loop, queue, payload)
            stop_event.wait(POSE_INTERVAL)
    finally:
        try:
            sub.close()
        except Exception:
            pass


def imu_worker(ip: str, loop, queue, stop_event: threading.Event) -> None:
    sub = None
    try:
        from asMagic import IMUDataSubscriber

        sub = IMUDataSubscriber(ip, conflate=True)
    except Exception as exc:
        _enqueue_latest(loop, queue, {
            "type": "error", "source": "imu", "message": f"IMU 连接失败：{exc}",
        })
        return

    try:
        while not stop_event.is_set():
            try:
                data = sub.receive(timeout=80)
            except StopIteration:
                break
            except Exception as exc:
                _enqueue_latest(loop, queue, {
                    "type": "error", "source": "imu", "message": f"IMU 接收失败：{exc}",
                })
                break
            if data is None:
                continue
            try:
                payload = build_imu_payload(data)
            except Exception:
                continue
            _enqueue_latest(loop, queue, payload)
            stop_event.wait(IMU_INTERVAL)
    finally:
        try:
            sub.close()
        except Exception:
            pass


def hand_worker(ip: str, loop, queue, stop_event: threading.Event) -> None:
    """Stream only the 2D hand pose fields used by end-effector teleop."""
    sub = None
    try:
        from asMagic import HandPoseDataSubscriber

        sub = HandPoseDataSubscriber(ip, conflate=True)
    except Exception as exc:
        _enqueue_latest(loop, queue, {
            "type": "error", "source": "hand", "message": f"手部跟踪连接失败：{exc}",
        })
        return

    try:
        while not stop_event.is_set():
            try:
                data = sub.receive(timeout=80)
            except StopIteration:
                break
            except Exception as exc:
                _enqueue_latest(loop, queue, {
                    "type": "error", "source": "hand", "message": f"手部跟踪接收失败：{exc}",
                })
                break
            if data is None:
                continue
            try:
                payload = build_hand_payload(data)
            except Exception:
                continue
            _enqueue_latest(loop, queue, payload)
            stop_event.wait(HAND_INTERVAL)
    finally:
        try:
            sub.close()
        except Exception:
            pass


def demo_ar_worker(loop, queue, stop_event: threading.Event) -> None:
    i = 0
    while not stop_event.is_set():
        started = time.monotonic()
        _enqueue_latest(loop, queue, _demo_ar_payload(i))
        i += 1
        stop_event.wait(max(0.0, AR_INTERVAL - (time.monotonic() - started)))


def _demo_pose_payload(i: int, position, yaw: float, t: float) -> dict:
    x, y, z = position
    # Simulate a portrait iPhone: ARKit's camera pose axes are fixed to the
    # landscape sensor, so the native quaternion includes a -90 degree roll
    # relative to the upright display frame.  The one clockwise image quarter
    # turn (portrait) is sent alongside it, exactly like real ARData.
    upright = [0.0, math.sin(yaw / 2.0), 0.0, math.cos(yaw / 2.0)]
    native = _quat_mul(upright, [0.0, 0.0, -math.sin(math.pi / 4.0), math.cos(math.pi / 4.0)])
    pose = {"position": [float(x), float(y), float(z)], "quaternion": native}
    return {
        "type": "pose",
        "ts": t,
        "wall_ts": time.time(),
        "frame_id": i,
        "local_pose": pose,
        "global_pose": pose,
        "global_pose_is_shared": False,
        "velocity": [0.0, 0.0, 0.0],
        "rotation_turns": 1,
        "session": "demo-pose-session",
        "shared_world": "",
    }


def demo_pose_worker(loop, queue, stop_event: threading.Event, control: dict) -> None:
    """Synthetic AR pose stream for robot teleop preview.

    The browser drives control axes with keyboard input.  Positions are in
    metres relative to the session origin, which is exactly what the robot
    console needs for phone-relative end-effector mapping.
    """
    i = 0
    x = y = z = yaw = 0.0
    last = time.monotonic()
    while not stop_event.is_set():
        started = time.monotonic()
        dt = min(0.2, max(0.0, started - last))
        last = started
        tx = float(control.get("x", 0.0)) * 0.35
        ty = float(control.get("y", 0.0)) * 0.35
        tz = float(control.get("z", 0.0)) * 0.35
        tyaw = float(control.get("yaw", 0.0)) * 0.85
        alpha = 1.0 - math.exp(-dt / 0.065)
        x += (tx - x) * alpha
        y += (ty - y) * alpha
        z += (tz - z) * alpha
        yaw += (tyaw - yaw) * alpha
        _enqueue_latest(
            loop, queue, _demo_pose_payload(i, (x, y, z), yaw, i * POSE_INTERVAL)
        )
        i += 1
        stop_event.wait(max(0.0, POSE_INTERVAL - (time.monotonic() - started)))


def _demo_hand_payload(i: int, openness: float, t: float) -> dict:
    payload = synthetic_hand_frame(openness)
    return {
        "type": "hand",
        "ts": t,
        "wall_ts": time.time(),
        "frame_id": i,
        "image": payload["image"],
        "left": payload.get("left"),
        "right": payload.get("right"),
        "unknown_hand_count": 0,
        "demo": True,
    }


def demo_hand_worker(loop, queue, stop_event: threading.Event, control: dict) -> None:
    """Synthetic hand stream: the browser drives ``grip`` (1 = fist)."""
    i = 0
    openness = 1.0
    last = time.monotonic()
    while not stop_event.is_set():
        started = time.monotonic()
        dt = min(0.2, max(0.0, started - last))
        last = started
        target = 1.0 - max(0.0, min(1.0, float(control.get("grip", 0.0))))
        alpha = 1.0 - math.exp(-dt / 0.035)
        openness += (target - openness) * alpha
        _enqueue_latest(
            loop, queue,
            _demo_hand_payload(i, openness, i * HAND_INTERVAL),
        )
        i += 1
        stop_event.wait(max(0.0, HAND_INTERVAL - (time.monotonic() - started)))


def demo_imu_worker(loop, queue, stop_event: threading.Event) -> None:
    i = 0
    while not stop_event.is_set():
        started = time.monotonic()
        _enqueue_latest(loop, queue, _demo_imu_payload(i))
        i += 1
        stop_event.wait(max(0.0, IMU_INTERVAL - (time.monotonic() - started)))


def demo_game_imu_worker(loop, queue, stop_event: threading.Event, control: dict) -> None:
    """Demo IMU stream for /ws?streams=imu: flat until the browser drives it."""
    i = 0
    x = 0.0
    y = 0.0
    last = time.monotonic()
    while not stop_event.is_set():
        started = time.monotonic()
        dt = min(0.2, max(0.0, started - last))
        last = started
        tx = float(control.get("x", 0.0))
        ty = float(control.get("y", 0.0))
        alpha = 1.0 - math.exp(-dt / 0.075)
        x += (tx - x) * alpha
        y += (ty - y) * alpha
        _enqueue_latest(loop, queue, _demo_game_imu_payload(i, i * IMU_INTERVAL, {"x": x, "y": y}))
        i += 1
        stop_event.wait(max(0.0, IMU_INTERVAL - (time.monotonic() - started)))


# --------------------------------------------------------------------------- #
# WebSocket session
# --------------------------------------------------------------------------- #
async def reader_loop(ws, stop_event: threading.Event, demo_control=None) -> None:
    try:
        async for msg in ws:
            if msg.type == WSMsgType.TEXT:
                try:
                    payload = json.loads(msg.data)
                except Exception:
                    payload = None
                if not isinstance(payload, dict):
                    continue
                kind = payload.get("type")
                if kind == "exit":
                    break
                if demo_control is not None and kind == "demo_input":
                    values = {}
                    try:
                        for key in ("x", "y", "z", "yaw", "grip"):
                            values[key] = float(payload.get(key, 0.0))
                    except (TypeError, ValueError):
                        continue
                    if all(math.isfinite(value) for value in values.values()):
                        for key, value in values.items():
                            demo_control[key] = max(-1.0, min(1.0, value))
            elif msg.type == WSMsgType.ERROR:
                break
    except Exception:
        pass
    finally:
        stop_event.set()


async def sender_loop(queue: asyncio.Queue, ws, lock: asyncio.Lock) -> None:
    while True:
        payload = await queue.get()
        if payload is None:
            break
        if ws.closed:
            break
        try:
            async with lock:
                await ws.send_json(payload)
        except Exception:
            break


async def ws_handler(request: web.Request) -> web.StreamResponse:
    app = request.app
    demo = bool(app["demo"])
    streams = request.query.get("streams", "")
    imu_only = streams == "imu"
    pose_only = streams == "pose"
    hand_only = streams == "hand"
    raw_ip = request.query.get("ip", "").strip()
    if demo:
        ip = raw_ip or "demo"
    else:
        try:
            ip = validate_address(raw_ip)
        except ValueError as exc:
            return web.json_response({"error": str(exc)}, status=400)

    global ACTIVE_SESSIONS
    ws = web.WebSocketResponse(heartbeat=15.0, autoping=True)
    await ws.prepare(request)
    ACTIVE_SESSIONS += 1

    loop = asyncio.get_running_loop()
    stop_event = threading.Event()
    if pose_only:
        queues = {"pose": asyncio.Queue(maxsize=8)}
    elif hand_only:
        queues = {"hand": asyncio.Queue(maxsize=8)}
    else:
        queues = {"imu": asyncio.Queue(maxsize=8)}
        if not imu_only:
            queues["ar"] = asyncio.Queue(maxsize=8)
    demo_control = (
        {"x": 0.0, "y": 0.0, "z": 0.0, "yaw": 0.0, "grip": 0.0}
        if (demo and (imu_only or pose_only or hand_only)) else None
    )
    threads: list[threading.Thread] = []

    if demo:
        # The dashboard/demo uses synthetic AR + IMU.  Synthetic pose and IMU
        # workers can both be driven by keyboard demo_input messages.
        if pose_only:
            threads.append(threading.Thread(
                target=demo_pose_worker,
                args=(loop, queues["pose"], stop_event, demo_control),
                daemon=True,
            ))
        elif hand_only:
            threads.append(threading.Thread(
                target=demo_hand_worker,
                args=(loop, queues["hand"], stop_event, demo_control),
                daemon=True,
            ))
        elif imu_only:
            threads.append(threading.Thread(
                target=demo_game_imu_worker,
                args=(loop, queues["imu"], stop_event, demo_control),
                daemon=True,
            ))
        else:
            threads.append(threading.Thread(
                target=demo_ar_worker, args=(loop, queues["ar"], stop_event), daemon=True,
            ))
            threads.append(threading.Thread(
                target=demo_imu_worker, args=(loop, queues["imu"], stop_event), daemon=True,
            ))
    else:
        if pose_only:
            threads.append(threading.Thread(
                target=pose_worker, args=(ip, loop, queues["pose"], stop_event), daemon=True,
            ))
        elif hand_only:
            threads.append(threading.Thread(
                target=hand_worker, args=(ip, loop, queues["hand"], stop_event), daemon=True,
            ))
        else:
            threads.append(threading.Thread(
                target=imu_worker, args=(ip, loop, queues["imu"], stop_event), daemon=True,
            ))
            if not imu_only:
                threads.append(threading.Thread(
                    target=ar_worker, args=(ip, loop, queues["ar"], stop_event), daemon=True,
                ))
    for thread in threads:
        thread.start()

    send_lock = asyncio.Lock()
    tasks: list[asyncio.Task] = []
    try:
        await ws.send_json({
            "type": "hello",
            "ip": ip,
            "demo": demo,
            "streams": ("pose" if pose_only else ("hand" if hand_only else ("imu" if imu_only else "ar+imu"))),
        })
        tasks.append(asyncio.create_task(reader_loop(ws, stop_event, demo_control)))
        for queue in queues.values():
            tasks.append(asyncio.create_task(sender_loop(queue, ws, send_lock)))
        await asyncio.wait(tasks, return_when=asyncio.FIRST_COMPLETED)
    except Exception:
        pass
    finally:
        stop_event.set()
        for task in tasks:
            task.cancel()
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)
        for thread in threads:
            await asyncio.to_thread(thread.join, 1.5)
        ACTIVE_SESSIONS -= 1
        if not ws.closed:
            await ws.close()
    return ws


# --------------------------------------------------------------------------- #
# HTTP handlers / app
# --------------------------------------------------------------------------- #
@web.middleware
async def no_cache(request: web.Request, handler):
    response = await handler(request)
    if not isinstance(response, web.WebSocketResponse):
        response.headers["Cache-Control"] = "no-store"
    return response


async def index(request: web.Request) -> web.FileResponse:
    return web.FileResponse(STATIC_DIR / "index.html")


async def dashboard(request: web.Request) -> web.FileResponse:
    return web.FileResponse(STATIC_DIR / "dashboard.html")


async def maze(request: web.Request) -> web.FileResponse:
    return web.FileResponse(STATIC_DIR / "maze.html")


async def robot(request: web.Request) -> web.FileResponse:
    return web.FileResponse(STATIC_DIR / "robot.html")



async def health(request: web.Request) -> web.Response:
    return web.json_response({
        "ok": True,
        "demo": bool(request.app["demo"]),
        "sessions": ACTIVE_SESSIONS,
    })


def create_app(demo: bool = False) -> web.Application:
    app = web.Application(middlewares=[no_cache])
    app["demo"] = demo
    app.router.add_get("/", index)
    app.router.add_get("/dashboard", dashboard)
    app.router.add_get("/maze", maze)
    app.router.add_get("/robot", robot)
    app.router.add_get("/robot/ws", robot_ws)
    app.router.add_get("/api/robots", robots_api)
    app.router.add_get("/ws", ws_handler)
    app.router.add_get("/api/health", health)
    app.router.add_static("/static", STATIC_DIR, name="static")
    return app


def parse_args(argv=None):
    parser = argparse.ArgumentParser(
        description="AsMagic AR + IMU dashboard, 3D tilt maze and MuJoCo robot-arm console"
    )
    parser.add_argument("--host", default=HOST, help=f"bind address (default {HOST})")
    parser.add_argument("--port", type=int, default=PORT, help=f"port (default {PORT})")
    parser.add_argument("--demo", action="store_true", help="serve synthetic preview data")
    args = parser.parse_args(argv)
    if not (1 <= args.port <= 65535):
        parser.error("--port must be between 1 and 65535")
    return args


def main(argv=None) -> None:
    args = parse_args(argv)
    app = create_app(demo=args.demo)
    print(f"AR + IMU dashboard: http://{args.host}:{args.port}", flush=True)
    print(f"3D Tilt Maze:       http://{args.host}:{args.port}/maze", flush=True)
    print(f"Robot Arm Console:  http://{args.host}:{args.port}/robot", flush=True)
    if args.demo:
        print("Demo mode: synthetic data is available without an iPhone.", flush=True)
    web.run_app(app, host=args.host, port=args.port, print=None)


if __name__ == "__main__":
    main()
