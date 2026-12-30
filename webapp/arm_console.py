"""MuJoCo robot-arm console backend.

The browser receives a live JPEG stream rendered offscreen from server-side
MuJoCo physics.  Real MJCF mass, inertia, gravity, contacts and friction are
used by ``mj_step``; joint position actuators are driven by slider messages,
and asMagic AR pose teleoperation drives the arm through a damped
least-squares end-effector IK controller.  A separate asMagic hand stream
drives only end-effector closure: a gripper's open/close value or the Leap
Hand's finger flexion joints.  Keeping the simulation server-side
also leaves a clean place to attach a real-robot bridge later.

Routes registered by ``server.py``:
    GET /api/robots  - catalog metadata
    GET /robot/ws    - frames and controls
"""

from __future__ import annotations

import asyncio
import base64
import gc
import json
import math
import re
import threading
import time
from collections import deque
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import cv2
import mujoco
import numpy as np
from aiohttp import WSMsgType, web

try:  # imported as a top-level module by server.py and the tests
    from hand_retarget import HandRetargeter, gripper_target_percent
except ImportError:  # imported as webapp.arm_console
    from webapp.hand_retarget import HandRetargeter, gripper_target_percent

WEBAPP_DIR = Path(__file__).resolve().parent
ROOT_DIR = WEBAPP_DIR.parent
MODEL_DIR = ROOT_DIR / "mujoco_menagerie"

MENAGERIE_URL = "https://github.com/google-deepmind/mujoco_menagerie"
MENAGERIE_COMMIT = "0b8773ab17a2472e819ac366cd9f73d4df352435"
MENAGERIE_COMMIT_SHORT = MENAGERIE_COMMIT[:7]
RETRIEVED = "2026-12-28"

TARGET_FPS = 30.0
MAX_RENDER_PIXELS = 620_000
MAX_RENDER_SIDE = 1280
MIN_RENDER_SIDE = 240
JPEG_QUALITY = 82
DEFAULT_RENDER_SIZE = (960, 720)
DEFAULT_AZIMUTH = 135.0
DEFAULT_ELEVATION = -20.0
CAMERA_FIT_MARGIN = 0.88
TELEOP_POSITION_TAU = 0.085   # seconds; low-pass for the phone pose target
TELEOP_IK_ITERATIONS = 4
TELEOP_IK_DAMPING = 0.032
TELEOP_IK_MAX_STEP = 0.16     # radians per IK iteration
TELEOP_IK_POSITION_TOLERANCE = 0.002   # metres; 6D IK falls back to position-only above this
TELEOP_IK_POSITION_ITERATIONS = 4      # extra position-only iterations for the fallback
TELEOP_ORIENTATION_WEIGHT = 1.0
TELEOP_POSITION_SCALE_MIN = 0.2
TELEOP_POSITION_SCALE_MAX = 2.0
TELEOP_DEFAULT_SCALE = 1.0
# Day-theme studio: bright skybox/floor textures and a softer daylight rig.
LIGHT_SKY_TOP = np.array([0.78, 0.88, 0.98], dtype=np.float64)
LIGHT_SKY_BOTTOM = np.array([0.965, 0.975, 0.99], dtype=np.float64)
LIGHT_FLOOR_LOW = np.array([0.74, 0.79, 0.86], dtype=np.float64)
LIGHT_FLOOR_HIGH = np.array([0.97, 0.98, 0.995], dtype=np.float64)
LIGHT_HEADLIGHT_AMBIENT = (0.42, 0.45, 0.49)
LIGHT_HEADLIGHT_DIFFUSE = (0.58, 0.60, 0.64)
LIGHT_HEADLIGHT_SPECULAR = (0.10, 0.10, 0.10)
LIGHT_DIFFUSE_1 = (0.40, 0.42, 0.46)
LIGHT_DIFFUSE_2 = (0.20, 0.22, 0.26)
HAND_SMOOTHING_TAU = 0.025    # seconds; low-pass for gripper/finger targets (fast response)
HAND_TELEOP_STALE = 1.0       # seconds without a usable hand frame before stop
HAND_ACTUATOR_RE = re.compile(r"(?:^|_)(if|mf|rf|th)_(mcp|rot|pip|dip|cmc|axl|ipl)_act$")
HAND_FINGER_PREFIX = {"if": "index", "mf": "middle", "rf": "ring", "th": "thumb"}
HIGHLIGHT_RGBA = (0.08, 0.70, 1.0, 1.0)
AXIS_COLORS = (
    (0.98, 0.24, 0.32, 1.0),   # X red
    (0.20, 0.86, 0.48, 1.0),   # Y green
    (0.24, 0.54, 1.00, 1.0),   # Z blue
)

# --------------------------------------------------------------------------- #
# Catalog
# --------------------------------------------------------------------------- #
CATALOG_GROUPS = [
    {"id": "integrated", "label": "机械臂 · 自带夹爪"},
    {"id": "arm", "label": "机械臂 · 无夹爪"},
    {"id": "combo", "label": "末端装配"},
    {"id": "effector", "label": "末端执行器"},
]

GROUP_LABELS = {
    "arm": "机械臂",
    "gripper": "夹爪",
    "index": "食指",
    "middle": "中指",
    "ring": "无名指",
    "thumb": "拇指",
}

ITEMS: list[dict[str, Any]] = [
    {
        "id": "so_arm100",
        "modelId": "so_arm100",
        "name": "Standard Open Arm-100",
        "shortName": "OpenArm",
        "railTag": "5DOF · v1.3",
        "tagline": "5DOF · Version 1.3",
        "maker": "The Robot Studio",
        "category": "integrated",
        "specs": ["5+1 DOF", "集成夹爪"],
        "description": "开源 5 自由度桌面机械臂，末端集成平行夹爪，结构轻巧，适合入门实验与遥操作。",
        "thumb": "so_arm100.jpg",
    },
    {
        "id": "so101",
        "modelId": "so101",
        "name": "The Robot Studio SO101",
        "shortName": "SO101",
        "railTag": "6DOF · 夹爪",
        "tagline": "6DOF · 腕部集成夹爪",
        "maker": "The Robot Studio",
        "category": "integrated",
        "specs": ["6 DOF", "集成夹爪"],
        "description": "The Robot Studio 的开源桌面机械臂，腕部集成夹爪并预留相机安装位。",
        "thumb": "so101.jpg",
    },
    {
        "id": "rebot_devarm",
        "modelId": "rebot_devarm",
        "name": "Seeed Studio reBot DevArm",
        "shortName": "reBot",
        "railTag": "6DOF · 准直驱",
        "tagline": "6DOF · 准直驱关节",
        "maker": "Seeed Studio",
        "category": "integrated",
        "specs": ["6+2 DOF", "准直驱"],
        "description": "Seeed Studio 基于 RobStride 准直驱电机的 6 自由度机械臂，集成二指平行夹爪。",
        "thumb": "rebot_devarm.jpg",
    },
    {
        "id": "ur5e",
        "modelId": "ur5e",
        "name": "Universal Robots UR5e",
        "shortName": "UR5e",
        "railTag": "6DOF · 无末端",
        "tagline": "6DOF · 不含末端",
        "maker": "Universal Robots",
        "category": "arm",
        "specs": ["6 DOF", "协作机械臂"],
        "description": "Universal Robots 经典 6 自由度协作机械臂。此模型不包含末端执行器；选中后可通过「末端装配」菜单加装 Robotiq 夹爪或 Leap Hand。",
        "thumb": "ur5e.jpg",
    },
    {
        "id": "ur5e_robotiq",
        "modelId": "ur5e_robotiq",
        "name": "UR5e + Robotiq 2F-85",
        "shortName": "UR5e+夹爪",
        "railTag": "6DOF + 2F85",
        "tagline": "机械臂 + 自适应夹爪",
        "maker": "Universal Robots × Robotiq",
        "category": "combo",
        "rail": False,
        "itemId": "ur5e",
        "attachmentLabel": "Robotiq 2F-85",
        "specs": ["6+1 DOF", "抓取组合"],
        "description": "UR5e 法兰安装 Robotiq 2F-85 v4 二指自适应夹爪，构成完整的抓取末端。",
        "thumb": "ur5e_robotiq.jpg",
    },
    {
        "id": "ur5e_leap",
        "modelId": "ur5e_leap",
        "name": "UR5e + Leap Hand",
        "shortName": "UR5e+Leap",
        "railTag": "6DOF + Leap",
        "tagline": "机械臂 + 灵巧手",
        "maker": "Universal Robots × LEAP",
        "category": "combo",
        "rail": False,
        "itemId": "ur5e",
        "attachmentLabel": "Leap Hand · 右",
        "specs": ["6+16 DOF", "灵巧操作"],
        "description": "UR5e 法兰安装 CMU LEAP 高自由度灵巧手，每根手指独立驱动。",
        "thumb": "ur5e_leap.jpg",
    },
    {
        "id": "ur5e_leap_left",
        "modelId": "ur5e_leap_left",
        "name": "UR5e + Leap Hand · 左手",
        "shortName": "UR5e+Leap左",
        "railTag": "6DOF + Leap",
        "tagline": "机械臂 + 左手灵巧手",
        "maker": "Universal Robots × LEAP",
        "category": "combo",
        "rail": False,
        "itemId": "ur5e",
        "attachmentLabel": "Leap Hand · 左",
        "specs": ["6+16 DOF", "灵巧操作"],
        "description": "UR5e 法兰安装 CMU LEAP 左手高自由度灵巧手，每根手指独立驱动。",
        "thumb": "ur5e_leap_left.jpg",
    },
    {
        "id": "robotiq_2f85",
        "modelId": "robotiq_2f85",
        "name": "Robotiq 2F-85 v4",
        "shortName": "2F-85",
        "railTag": "二指 · 85mm",
        "tagline": "二指 · 自适应夹爪",
        "maker": "Robotiq",
        "category": "effector",
        "specs": ["1 执行器", "85 mm 行程"],
        "description": "Robotiq 2F-85 v4 二指自适应夹爪，85 mm 行程，单执行器通过联动机构驱动。",
        "thumb": "robotiq_2f85.jpg",
    },
    {
        "id": "leap_hand_right",
        "modelId": "leap_hand_right",
        "name": "Leap Hand · 右手",
        "shortName": "Leap 右",
        "railTag": "16DOF · 右手",
        "tagline": "16DOF · 右手",
        "maker": "Carnegie Mellon University",
        "category": "effector",
        "specs": ["16 DOF", "右手"],
        "description": "CMU 开源的高自由度灵巧手，右手版本，16 个关节由 16 个执行器独立驱动。",
        "thumb": "leap_hand_right.jpg",
    },
    {
        "id": "leap_hand_left",
        "modelId": "leap_hand_left",
        "name": "Leap Hand · 左手",
        "shortName": "Leap 左",
        "railTag": "16DOF · 左手",
        "tagline": "16DOF · 左手",
        "maker": "Carnegie Mellon University",
        "category": "effector",
        "specs": ["16 DOF", "左手"],
        "description": "CMU 开源的高自由度灵巧手，左手版本，16 个关节由 16 个执行器独立驱动。",
        "thumb": "leap_hand_left.jpg",
    },
]
ITEMS_BY_ID = {item["id"]: item for item in ITEMS}
ATTACHMENTS_BY_ITEM = {
    "ur5e": [
        {"modelId": "ur5e", "label": "无末端"},
        {"modelId": "ur5e_robotiq", "label": "Robotiq 2F-85"},
        {"modelId": "ur5e_leap", "label": "Leap Hand · 右"},
        {"modelId": "ur5e_leap_left", "label": "Leap Hand · 左"},
    ],
}
GROUPS_BY_ID = {group["id"]: group for group in CATALOG_GROUPS}


def _control(names, label, *, group="arm", kind="angle"):
    return {
        "names": [names] if isinstance(names, str) else list(names),
        "label": label,
        "group": group,
        "kind": kind,
    }


def _arm_controls():
    entries = [
        ("shoulder_pan", "基座旋转"),
        ("shoulder_lift", "大臂抬升"),
        ("elbow", "肘部弯曲"),
        ("wrist_1", "腕部 1"),
        ("wrist_2", "腕部 2"),
        ("wrist_3", "腕部 3"),
    ]
    return [_control(name, label) for name, label in entries]


HAND_LAYOUT = [
    ("index", "食指", [("mcp", "掌指 MCP"), ("rot", "侧摆 ROT"), ("pip", "近端 PIP"), ("dip", "指尖 DIP")]),
    ("middle", "中指", [("mcp", "掌指 MCP"), ("rot", "侧摆 ROT"), ("pip", "近端 PIP"), ("dip", "指尖 DIP")]),
    ("ring", "无名指", [("mcp", "掌指 MCP"), ("rot", "侧摆 ROT"), ("pip", "近端 PIP"), ("dip", "指尖 DIP")]),
    ("thumb", "拇指", [("cmc", "根部 CMC"), ("axl", "外展 AXL"), ("mcp", "掌指 MCP"), ("ipl", "指尖 IPL")]),
]
HAND_ACTUATOR_PREFIX = {"index": "if", "middle": "mf", "ring": "rf", "thumb": "th"}


def _hand_controls(prefix=""):
    controls = []
    for finger, _label, joints in HAND_LAYOUT:
        for joint_name, label in joints:
            controls.append(
                _control(
                    f"{prefix}{HAND_ACTUATOR_PREFIX[finger]}_{joint_name}_act",
                    label,
                    group=finger,
                )
            )
    return controls


def _gripper_hand(open_percent: float) -> dict[str, Any]:
    return {"kind": "gripper", "gripperOpenPercent": float(open_percent)}


def _dexterous_hand(side: str) -> dict[str, Any]:
    return {"kind": "dexterous", "side": side}


MODEL_SPECS: dict[str, dict[str, Any]] = {
    "so_arm100": {
        "scene": "trs_so_arm100/scene_console.xml",
        "package": "trs_so_arm100",
        "license": "Apache-2.0",
        "controls": [
            _control("Rotation", "底座旋转"),
            _control("Pitch", "大臂俯仰"),
            _control("Elbow", "肘部弯曲"),
            _control("Wrist_Pitch", "腕部俯仰"),
            _control("Wrist_Roll", "腕部旋转"),
            _control("Jaw", "夹爪", group="gripper", kind="percent"),
        ],
        "ee_pos": [("body", "Fixed_Jaw"), ("body", "Moving_Jaw")],
        "ee_ori": ("body", "Fixed_Jaw"),
        # Well-conditioned reset pose (arm joints, degrees) so the 5DOF wrist is
        # not parked on a joint limit and the teleop workspace has margin.
        "home": [18.7, -158.1, 148.0, -11.2, 126.1],
        "camera_az": 135.0,
        "camera_el": -20.0,
        "hand": _gripper_hand(100.0),
    },
    "so101": {
        "scene": "robotstudio_so101/scene_console.xml",
        "package": "robotstudio_so101",
        "license": "Apache-2.0",
        "controls": [
            _control("shoulder_pan", "肩部旋转"),
            _control("shoulder_lift", "大臂抬升"),
            _control("elbow_flex", "肘部弯曲"),
            _control("wrist_flex", "腕部俯仰"),
            _control("wrist_roll", "腕部旋转"),
            _control("gripper", "夹爪", group="gripper", kind="percent"),
        ],
        "ee_pos": [("site", "gripperframe")],
        "ee_ori": ("site", "gripperframe"),
        "home": [-12.0, -31.5, -9.9, 77.5, -102.9],
        "camera_az": 135.0,
        "camera_el": -20.0,
        "hand": _gripper_hand(100.0),
    },
    "rebot_devarm": {
        "scene": "seeed_rebot_devarm/scene_console.xml",
        "package": "seeed_rebot_devarm",
        "license": "MIT",
        "controls": [
            _control("joint1", "关节 1 · 基座"),
            _control("joint2", "关节 2 · 大臂"),
            _control("joint3", "关节 3 · 肘部"),
            _control("joint4", "关节 4 · 腕部"),
            _control("joint5", "关节 5 · 腕部"),
            _control("joint6", "关节 6 · 法兰"),
            _control(["joint_left", "joint_right"], "夹爪", group="gripper", kind="percent"),
        ],
        "ee_pos": [("body", "gripper_end")],
        "ee_ori": ("body", "gripper_end"),
        "home": [50.8, -71.3, -42.0, -24.7, -41.5, 5.7],
        "camera_az": 135.0,
        "camera_el": -20.0,
        "hand": _gripper_hand(100.0),
    },
    "ur5e": {
        "scene": "universal_robots_ur5e/scene_console.xml",
        "package": "universal_robots_ur5e",
        "license": "BSD-3-Clause",
        "controls": _arm_controls(),
        "ee_pos": [("site", "attachment_site")],
        "ee_ori": ("site", "attachment_site"),
        "camera_az": 135.0,
        "camera_el": -20.0,
        "hand": {"kind": None},
    },
    "ur5e_robotiq": {
        "scene": "universal_robots_ur5e/ur5e_robotiq_scene.xml",
        "package": "universal_robots_ur5e",
        "license": "BSD-3-Clause / BSD-2-Clause",
        "controls": _arm_controls() + [_control("rq_fingers_actuator", "夹爪", group="gripper", kind="percent")],
        "ee_pos": [("body", "rq_left_pad"), ("body", "rq_right_pad")],
        "ee_ori": ("site", "attachment_site"),
        "camera_az": 135.0,
        "camera_el": -20.0,
        "hand": _gripper_hand(0.0),
    },
    "ur5e_leap": {
        "scene": "universal_robots_ur5e/ur5e_leap_scene.xml",
        "package": "universal_robots_ur5e",
        "license": "BSD-3-Clause / MIT",
        "controls": _arm_controls() + _hand_controls("lh_"),
        "ee_pos": [
            ("body", "lh_if_ds"),
            ("body", "lh_mf_ds"),
            ("body", "lh_rf_ds"),
            ("body", "lh_th_ds"),
        ],
        "ee_ori": ("body", "lh_palm"),
        "camera_az": 135.0,
        "camera_el": -20.0,
        "hand": _dexterous_hand("right"),
    },
    "ur5e_leap_left": {
        "scene": "universal_robots_ur5e/ur5e_leap_left_scene.xml",
        "package": "universal_robots_ur5e",
        "license": "BSD-3-Clause / MIT",
        "controls": _arm_controls() + _hand_controls("lh_"),
        "ee_pos": [
            ("body", "lh_if_ds"),
            ("body", "lh_mf_ds"),
            ("body", "lh_rf_ds"),
            ("body", "lh_th_ds"),
        ],
        "ee_ori": ("body", "lh_palm"),
        "camera_az": 135.0,
        "camera_el": -20.0,
        "hand": _dexterous_hand("left"),
    },
    "robotiq_2f85": {
        "scene": "robotiq_2f85_v4/scene_console.xml",
        "package": "robotiq_2f85_v4",
        "license": "BSD-2-Clause",
        "controls": [_control("fingers_actuator", "夹爪", group="gripper", kind="percent")],
        "ee_pos": [("body", "left_pad"), ("body", "right_pad")],
        "ee_ori": ("body", "base"),
        "camera_az": 60.0,
        "camera_el": -18.0,
        "hand": _gripper_hand(0.0),
    },
    "leap_hand_right": {
        "scene": "leap_hand/scene_console_right.xml",
        "package": "leap_hand",
        "license": "MIT",
        "controls": _hand_controls(),
        "ee_pos": [
            ("body", "if_ds"),
            ("body", "mf_ds"),
            ("body", "rf_ds"),
            ("body", "th_ds"),
        ],
        "ee_ori": ("body", "palm"),
        "camera_az": 135.0,
        "camera_el": -20.0,
        "hand": _dexterous_hand("right"),
    },
    "leap_hand_left": {
        "scene": "leap_hand/scene_console_left.xml",
        "package": "leap_hand",
        "license": "MIT",
        "controls": _hand_controls(),
        "ee_pos": [
            ("body", "if_ds"),
            ("body", "mf_ds"),
            ("body", "rf_ds"),
            ("body", "th_ds"),
        ],
        "ee_ori": ("body", "palm"),
        "camera_az": 135.0,
        "camera_el": -20.0,
        "hand": _dexterous_hand("left"),
    },
}


TELEOP_MAX_OFFSET: dict[str, float] = {
    "so_arm100": 0.18,
    "so101": 0.22,
    "rebot_devarm": 0.28,
    "ur5e": 0.45,
    "ur5e_robotiq": 0.45,
    "ur5e_leap": 0.45,
    "ur5e_leap_left": 0.45,
}


def public_catalog() -> dict[str, Any]:
    items = []
    for item in ITEMS:
        if not item.get("rail", True):
            continue
        category = GROUPS_BY_ID[item["category"]]
        entry = {
            **item,
            "itemId": item.get("itemId", item["id"]),
            "categoryLabel": category["label"],
            "thumb": f"/static/robot/thumbs/{item['thumb']}",
        }
        attachments = ATTACHMENTS_BY_ITEM.get(item["id"])
        if attachments:
            entry["attachments"] = [dict(attachment) for attachment in attachments]
        items.append(entry)
    return {
        "groups": CATALOG_GROUPS,
        "items": items,
        "source": {
            "repo": MENAGERIE_URL,
            "name": "Google DeepMind MuJoCo Menagerie",
            "commit": MENAGERIE_COMMIT,
            "commitShort": MENAGERIE_COMMIT_SHORT,
            "retrieved": RETRIEVED,
            "mujocoVersion": getattr(mujoco, "__version__", ""),
        },
    }


# --------------------------------------------------------------------------- #
# Utilities
# --------------------------------------------------------------------------- #
def _clamp(value: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, value))


def _clamp_vector_norm(vector: np.ndarray, max_norm: float) -> np.ndarray:
    arr = np.asarray(vector, dtype=np.float64)
    norm = float(np.linalg.norm(arr))
    if max_norm <= 0.0 or norm <= max_norm or norm <= 1e-12:
        return arr
    return arr * (max_norm / norm)


def _round(value: float, decimals: int = 3) -> float:
    return float(f"{value:.{decimals}f}")


def _render_dimensions(width: Any, height: Any) -> tuple[int, int]:
    try:
        w = float(width)
        h = float(height)
    except (TypeError, ValueError):
        return DEFAULT_RENDER_SIZE
    if not (math.isfinite(w) and math.isfinite(h)) or w <= 0 or h <= 0:
        return DEFAULT_RENDER_SIZE
    if w * h > MAX_RENDER_PIXELS:
        scale = math.sqrt(MAX_RENDER_PIXELS / (w * h))
        w *= scale
        h *= scale
    if max(w, h) > MAX_RENDER_SIDE:
        scale = MAX_RENDER_SIDE / max(w, h)
        w *= scale
        h *= scale
    if min(w, h) < MIN_RENDER_SIDE:
        scale = MIN_RENDER_SIDE / min(w, h)
        w *= scale
        h *= scale
    w = max(2, int(round(w / 2)) * 2)
    h = max(2, int(round(h / 2)) * 2)
    if w * h > MAX_RENDER_PIXELS:
        scale = math.sqrt(MAX_RENDER_PIXELS / (w * h))
        w = max(2, int(round(w * scale / 2)) * 2)
        h = max(2, int(round(h * scale / 2)) * 2)
    return w, h


def _mat_to_rpy_deg(matrix) -> list[float]:
    m = np.asarray(matrix, dtype=np.float64).reshape(3, 3)
    # R = Rz(yaw) Ry(pitch) Rx(roll)
    cy = math.sqrt(max(0.0, m[0, 0] * m[0, 0] + m[1, 0] * m[1, 0]))
    pitch = math.atan2(-m[2, 0], cy)
    if cy > 1e-7:
        roll = math.atan2(m[2, 1], m[2, 2])
        yaw = math.atan2(m[1, 0], m[0, 0])
    else:
        roll = math.atan2(-m[1, 2], m[1, 1])
        yaw = 0.0
    return [_round(math.degrees(roll), 2), _round(math.degrees(pitch), 2), _round(math.degrees(yaw), 2)]


def _quat_normalize(values) -> np.ndarray | None:
    try:
        q = np.asarray(values, dtype=np.float64).ravel()[:4]
    except Exception:
        return None
    if q.size < 4 or not np.isfinite(q).all():
        return None
    norm = float(np.linalg.norm(q))
    if norm <= 1e-12:
        return None
    return q / norm


def _quat_to_matrix(quat) -> np.ndarray | None:
    q = _quat_normalize(quat)
    if q is None:
        return None
    x, y, z, w = q
    return np.array(
        [
            [1.0 - 2.0 * (y * y + z * z), 2.0 * (x * y - z * w), 2.0 * (x * z + y * w)],
            [2.0 * (x * y + z * w), 1.0 - 2.0 * (x * x + z * z), 2.0 * (y * z - x * w)],
            [2.0 * (x * z - y * w), 2.0 * (y * z + x * w), 1.0 - 2.0 * (x * x + y * y)],
        ],
        dtype=np.float64,
    )


def _matrix_to_quat(matrix) -> np.ndarray | None:
    m = np.asarray(matrix, dtype=np.float64).reshape(3, 3)
    trace = m[0, 0] + m[1, 1] + m[2, 2]
    if trace > 0.0:
        s = math.sqrt(trace + 1.0) * 2.0
        w = 0.25 * s
        x = (m[2, 1] - m[1, 2]) / s
        y = (m[0, 2] - m[2, 0]) / s
        z = (m[1, 0] - m[0, 1]) / s
    elif m[0, 0] > m[1, 1] and m[0, 0] > m[2, 2]:
        s = math.sqrt(1.0 + m[0, 0] - m[1, 1] - m[2, 2]) * 2.0
        w = (m[2, 1] - m[1, 2]) / s
        x = 0.25 * s
        y = (m[0, 1] + m[1, 0]) / s
        z = (m[0, 2] + m[2, 0]) / s
    elif m[1, 1] > m[2, 2]:
        s = math.sqrt(1.0 + m[1, 1] - m[0, 0] - m[2, 2]) * 2.0
        w = (m[0, 2] - m[2, 0]) / s
        x = (m[0, 1] + m[1, 0]) / s
        y = 0.25 * s
        z = (m[1, 2] + m[2, 1]) / s
    else:
        s = math.sqrt(1.0 + m[2, 2] - m[0, 0] - m[1, 1]) * 2.0
        w = (m[1, 0] - m[0, 1]) / s
        x = (m[0, 2] + m[2, 0]) / s
        y = (m[1, 2] + m[2, 1]) / s
        z = 0.25 * s
    return _quat_normalize([x, y, z, w])


def _quat_slerp(a, b, alpha: float) -> np.ndarray | None:
    qa = _quat_normalize(a)
    qb = _quat_normalize(b)
    if qa is None or qb is None:
        return qa if qa is not None else qb
    dot = float(np.dot(qa, qb))
    if dot < 0.0:
        qb = -qb
        dot = -dot
    if dot > 0.9995:
        return _quat_normalize(qa + (qb - qa) * alpha)
    theta0 = math.acos(_clamp(dot, -1.0, 1.0))
    sin0 = math.sin(theta0)
    if sin0 <= 1e-8:
        return qa
    theta = theta0 * alpha
    s0 = math.sin(theta0 - theta) / sin0
    s1 = math.sin(theta) / sin0
    return _quat_normalize(s0 * qa + s1 * qb)


def _matrix_slerp(a, b, alpha: float) -> np.ndarray | None:
    qa = _matrix_to_quat(a)
    qb = _matrix_to_quat(b)
    q = _quat_slerp(qa, qb, alpha) if qa is not None and qb is not None else None
    return _quat_to_matrix(q) if q is not None else None


def _quarter_turn_matrix(turns: Any) -> np.ndarray:
    """Rotation from ARKit's landscape sensor axes to the upright screen axes.

    ARKit's camera pose axes are fixed to the device's native landscape camera
    sensor.  asMagic sends ``image_rotation_quarter_turns_clockwise`` so the
    image can be stood upright; the same rotation applies to the camera axes.
    Portrait is one clockwise quarter turn, landscape is zero/two, and so on.
    """
    try:
        count = int(turns) % 4
    except (TypeError, ValueError):
        count = 0
    angle = count * math.pi / 2.0
    c, s = math.cos(angle), math.sin(angle)
    return np.array(
        [[c, -s, 0.0], [s, c, 0.0], [0.0, 0.0, 1.0]],
        dtype=np.float64,
    )


def _view_basis(azimuth_deg: float, elevation_deg: float = 0.0) -> np.ndarray:
    """Right-handed camera view frame for the site's initial 3D camera.

    Columns are screen-right, screen-up and towards-viewer (camera backwards).
    The phone's camera-local x/y/z axes are mapped to this frame.  With the
    phone held upright and its rear camera pointed at the screen, a phone
    move right/up/back moves the end effector right/up/back in the initial
    website view; phone forward (-z) moves into the screen.  The initial
    camera elevation is included so screen-aligned up/forward really match
    the website image, not just the horizontal world plane.
    """
    az = math.radians(azimuth_deg)
    el = math.radians(elevation_deg)
    forward = np.array(
        [math.cos(az) * math.cos(el), math.sin(az) * math.cos(el), math.sin(el)],
        dtype=np.float64,
    )
    world_up = np.array([0.0, 0.0, 1.0], dtype=np.float64)
    right = np.cross(forward, world_up)
    norm = float(np.linalg.norm(right))
    if norm > 1e-8:
        right /= norm
    up = np.cross(right, forward)
    norm = float(np.linalg.norm(up))
    if norm > 1e-8:
        up /= norm
    return np.column_stack([right, up, -forward])


# Canonical front view of the robot base: phone/controller screen right maps to
# base -Y, screen up to +Z, and screen back (toward the operator) to -X.  This
# is the "base" motion frame; the camera frame instead follows the website's
# initial viewing direction.
_TELEOP_BASE_BASIS = _view_basis(0.0, 0.0)
TELEOP_FRAME_IDS = ("camera", "base", "tool")


def _normalize_theme(value: object) -> str:
    text = str(value).strip().lower() if value is not None else "dark"
    return "light" if text in ("light", "day", "white") else "dark"


def _normalize_teleop_frame(value: object) -> str:
    """Return one of camera/base/tool; unknown or missing values mean camera."""
    text = str(value).strip().lower() if value is not None else "camera"
    if text in ("base", "world", "robot", "robot_base"):
        return "base"
    if text in ("tool", "ee", "end_effector", "end-effector"):
        return "tool"
    return "camera"


# --------------------------------------------------------------------------- #
# Control + worker
# --------------------------------------------------------------------------- #
@dataclass
class Control:
    label: str
    group: str
    kind: str
    actuators: list[int]
    ranges: list[tuple[float, float]]
    ui_min: float
    ui_max: float
    value: float
    actual: float
    decimals: int
    step: float
    unit: str
    force_unit: str

    def to_meta(self, index: int) -> dict[str, Any]:
        return {
            "index": index,
            "label": self.label,
            "group": self.group,
            "kind": self.kind,
            "actuators": self.actuators,
            "min": self.ui_min,
            "max": self.ui_max,
            "step": self.step,
            "decimals": self.decimals,
            "unit": self.unit,
            "forceUnit": self.force_unit,
            "value": _round(self.value, self.decimals),
            "actual": _round(self.actual, self.decimals),
        }


class RobotWorker:
    """Owns one MuJoCo model/renderer on its executor thread."""

    def __init__(self) -> None:
        self._command_lock = threading.Lock()
        self._commands: deque[dict[str, Any]] = deque()
        self._size = DEFAULT_RENDER_SIZE
        self._model_id: str | None = None
        self._model: mujoco.MjModel | None = None
        self._data: mujoco.MjData | None = None
        self._renderer: mujoco.Renderer | None = None
        self._camera = mujoco.MjvCamera()
        self._controls: list[Control] = []
        self._actuator_ids: dict[str, int] = {}
        self._joint_ids: dict[str, int] = {}
        self._ee_pos_refs: list[tuple[str, int]] = []
        self._ee_ori_ref: tuple[str, int] | None = None
        self._highlight_sets: list[list[int]] = []
        self._highlighted_ids: list[int] = []
        self._base_rgba: np.ndarray | None = None
        self._selected_control: int | None = None
        self._last_time = time.monotonic()
        self._ik_data: mujoco.MjData | None = None
        self._teleop_arm: list[dict[str, Any]] = []
        self._teleop_supported = False
        self._teleop_orientation_available = False
        self._teleop_max_offset = 0.0
        self._teleop_active = False
        self._teleop_frame = "camera"
        self._teleop_scale = TELEOP_DEFAULT_SCALE
        self._teleop_follow_orientation = False
        self._teleop_phone_ref_position: np.ndarray | None = None
        self._teleop_phone_ref_rotation: np.ndarray | None = None
        self._teleop_ee_ref_position: np.ndarray | None = None
        self._teleop_ee_ref_rotation: np.ndarray | None = None
        self._teleop_view_basis: np.ndarray | None = None
        self._teleop_phone_position: np.ndarray | None = None
        self._teleop_phone_rotation: np.ndarray | None = None
        self._teleop_phone_axis_rotation: np.ndarray | None = None
        self._teleop_target_position: np.ndarray | None = None
        self._teleop_target_rotation: np.ndarray | None = None
        self._teleop_phone_updated_at = 0.0
        self._teleop_active_since = 0.0
        # Hand tracking drives only end-effector closure (gripper or Leap
        # fingers); it never competes with the phone's arm IK.
        self._hand_kind: str | None = None
        self._hand_robot_side: str | None = None
        self._hand_gripper_open_percent = 100.0
        self._hand_gripper_control: int | None = None
        self._hand_finger_controls: dict[tuple[str, str], int] = {}
        self._hand_control_indices: set[int] = set()
        self._hand_retargeter: HandRetargeter | None = None
        self._hand_active = False
        self._hand_side: str | None = None
        self._hand_openness: float | None = None
        self._hand_curls: dict[str, float] = {}
        self._hand_targets: dict[int, float] = {}
        self._hand_last_update = 0.0
        self._suspended = False
        self._theme = "dark"
        self._theme_textures: list[tuple[int, str, np.ndarray]] = []
        self._theme_lights: dict[str, np.ndarray] = {}
        self._theme_headlight: dict[str, np.ndarray] = {}
        self._axes_visible = True
        self._accumulator = 0.0
        self._paused = False
        self._meta: dict[str, Any] | None = None
        self._lookat = np.zeros(3)
        self._bounds_half = np.array([0.3, 0.3, 0.3])
        self._distance = 1.0
        self._distance_fit = 1.0
        self._min_distance = 0.2
        self._max_distance = 4.0
        self._azimuth = DEFAULT_AZIMUTH
        self._elevation = DEFAULT_ELEVATION
        self._last_error: str | None = None
        self._frame_ms = 0.0

    # -- thread-safe command API ------------------------------------------- #
    def command(self, payload: dict[str, Any]) -> None:
        with self._command_lock:
            self._commands.append(payload)

    def tick(self) -> dict[str, Any] | None:
        with self._command_lock:
            commands = list(self._commands)
            self._commands.clear()

        for command in commands:
            kind = command.get("type")
            if kind == "load":
                self._load(
                    str(command.get("model") or ""),
                    command.get("width"),
                    command.get("height"),
                    command.get("theme"),
                )
                if self._last_error:
                    return {"type": "error", "message": self._last_error}
                return {"type": "model", "meta": self._meta}
            if kind == "resize":
                self._resize(command.get("width"), command.get("height"))
            elif kind == "control":
                self._set_control(command.get("index"), command.get("value"))
            elif kind == "controls":
                self._set_controls(command.get("values"))
            elif kind == "select":
                self._set_selected(command.get("index"))
            elif kind == "teleop_start":
                self._start_teleop(command)
            elif kind == "teleop_update":
                self._update_teleop(command)
            elif kind == "teleop_stop":
                self._stop_teleop()
            elif kind == "hand_teleop_start":
                self._start_hand_teleop(command)
            elif kind == "hand_teleop_update":
                self._update_hand_teleop(command)
            elif kind == "hand_teleop_stop":
                self._stop_hand_teleop()
            elif kind == "suspend":
                self._set_suspended(True)
            elif kind == "resume":
                self._set_suspended(False)
            elif kind == "theme":
                self._set_theme(command.get("value"))
            elif kind == "axes":
                self._axes_visible = bool(command.get("value", True))
            elif kind == "pause":
                self._set_paused(bool(command.get("value")))
            elif kind == "reset":
                self._reset()
            elif kind == "camera":
                self._set_camera(command)
            elif kind == "camera_reset":
                self._reset_camera()

        if self._suspended:
            self._last_time = time.monotonic()
            self._accumulator = 0.0
            return None
        if self._model is None or self._data is None or self._renderer is None:
            return None
        now = time.monotonic()
        elapsed = min(max(now - self._last_time, 0.0), 0.12)
        self._last_time = now
        if self._hand_active and now - self._hand_last_update > HAND_TELEOP_STALE:
            self._stop_hand_teleop()
        if not self._paused:
            if self._teleop_active:
                self._update_teleop_target(elapsed)
                self._apply_teleop_ik()
            if self._hand_active:
                self._smooth_hand_controls(elapsed)
            self._accumulator += elapsed
            step = float(self._model.opt.timestep)
            steps = 0
            while self._accumulator >= step and steps < 180:
                mujoco.mj_step(self._model, self._data)
                self._accumulator -= step
                steps += 1
            if steps == 180:
                self._accumulator = 0.0
        else:
            self._accumulator = 0.0

        started = time.perf_counter()
        image = self._render()
        self._frame_ms = (time.perf_counter() - started) * 1000.0
        return {"type": "frame", "image": image, "state": self._snapshot()}

    def close(self) -> None:
        self._close_renderer()
        self._model = None
        self._data = None

    # -- loading ------------------------------------------------------------ #
    def _load(self, model_id: str, width: Any = None, height: Any = None,
              theme: Any = None) -> None:
        spec = MODEL_SPECS.get(model_id)
        if spec is None:
            self._last_error = f"未知模型：{model_id}"
            return
        if theme is not None:
            self._theme = _normalize_theme(theme)
        self._size = _render_dimensions(
            width if width is not None else self._size[0],
            height if height is not None else self._size[1],
        )
        try:
            self._close_renderer()
            self._model = None
            self._data = None
            self._theme_textures = []
            self._theme_lights = {}
            self._theme_headlight = {}
            gc.collect()
            model = mujoco.MjModel.from_xml_path(str(MODEL_DIR / spec["scene"]))
            data = mujoco.MjData(model)
            w, h = self._size
            model.vis.global_.offwidth = max(int(model.vis.global_.offwidth), w)
            model.vis.global_.offheight = max(int(model.vis.global_.offheight), h)
            self._model = model
            self._data = data
            self._model_id = model_id
            self._paused = False
            self._selected_control = None
            self._stop_teleop()
            self._stop_hand_teleop()
            self._last_time = time.monotonic()
            self._accumulator = 0.0
            self._init_indexes(spec)
            self._reset()
            self._reset_camera()
            # Apply the studio theme before creating the GL renderer so its
            # texture uploads use the requested day/night images.
            self._capture_theme_baseline()
            self._apply_theme()
            self._renderer = mujoco.Renderer(model, height=self._size[1], width=self._size[0])
            self._meta = self._build_meta(spec)
            self._last_error = None
        except Exception as exc:  # pragma: no cover - defensive
            self._last_error = f"{model_id}: {exc}"
            self._close_renderer()
            self._model_id = None
            self._model = None
            self._data = None
            self._meta = None

    def _capture_theme_baseline(self) -> None:
        """Snapshot the dark studio so light mode can be toggled without a reload."""
        model = self._model
        if model is None:
            return
        self._theme_textures = []
        for index in range(model.ntex):
            texture = model.tex(index)
            if int(texture.type[0]) == int(mujoco.mjtTexture.mjTEXTURE_SKYBOX):
                kind = "skybox"
            elif texture.name == "studio_floor":
                kind = "floor"
            else:
                continue
            self._theme_textures.append((index, kind, np.array(texture.data, copy=True)))
        self._theme_lights = {
            "diffuse": np.array(model.light_diffuse, copy=True),
            "specular": np.array(model.light_specular, copy=True),
            "ambient": np.array(model.light_ambient, copy=True),
        }
        self._theme_headlight = {
            "ambient": np.array(model.vis.headlight.ambient, copy=True),
            "diffuse": np.array(model.vis.headlight.diffuse, copy=True),
            "specular": np.array(model.vis.headlight.specular, copy=True),
        }

    @staticmethod
    def _light_skybox(data: np.ndarray) -> np.ndarray:
        height = data.shape[0]
        width = data.shape[1]
        rows = np.linspace(0.0, 1.0, height)[:, None, None]
        gradient = (
            LIGHT_SKY_TOP[None, None, :] * (1.0 - rows)
            + LIGHT_SKY_BOTTOM[None, None, :] * rows
        )
        gradient = np.broadcast_to(gradient, (height, width, 3))
        return np.clip(gradient * 255.0, 0, 255).astype(np.uint8)

    @staticmethod
    def _light_floor(data: np.ndarray, original: np.ndarray) -> np.ndarray:
        source = original.astype(np.float64) / 255.0
        if source.ndim != 3 or source.shape[2] < 3:
            return data
        luminance = 0.2126 * source[..., 0] + 0.7152 * source[..., 1] + 0.0722 * source[..., 2]
        low, high = float(luminance.min()), float(luminance.max())
        pattern = (luminance - low) / max(high - low, 1e-9)
        rgb = LIGHT_FLOOR_LOW[None, None, :] + pattern[..., None] * (
            LIGHT_FLOOR_HIGH - LIGHT_FLOOR_LOW
        )[None, None, :]
        return np.clip(rgb * 255.0, 0, 255).astype(np.uint8)

    def _set_theme(self, value: Any) -> None:
        theme = _normalize_theme(value)
        changed = theme != self._theme
        self._theme = theme
        if changed and self._model is not None and self._theme_textures:
            self._apply_theme()
            # The renderer caches studio textures at creation; recreate it so
            # a live day/night switch updates the uploaded skybox and floor.
            if self._renderer is not None:
                self._close_renderer()
                self._renderer = mujoco.Renderer(
                    self._model, height=self._size[1], width=self._size[0]
                )

    def _apply_theme(self) -> None:
        model = self._model
        if model is None or not self._theme_textures:
            return
        if self._theme == "light":
            for index, kind, original in self._theme_textures:
                texture = model.tex(index).data
                if kind == "skybox":
                    texture[:] = self._light_skybox(original)
                else:
                    texture[:] = self._light_floor(original, original)
            model.vis.headlight.ambient[:] = LIGHT_HEADLIGHT_AMBIENT
            model.vis.headlight.diffuse[:] = LIGHT_HEADLIGHT_DIFFUSE
            model.vis.headlight.specular[:] = LIGHT_HEADLIGHT_SPECULAR
            if model.nlight > 0:
                model.light_diffuse[0] = LIGHT_DIFFUSE_1
            if model.nlight > 1:
                model.light_diffuse[1] = LIGHT_DIFFUSE_2
            return
        for index, kind, original in self._theme_textures:
            model.tex(index).data[:] = original
        if self._theme_lights:
            model.light_diffuse[:] = self._theme_lights["diffuse"]
            model.light_specular[:] = self._theme_lights["specular"]
            model.light_ambient[:] = self._theme_lights["ambient"]
        if self._theme_headlight:
            model.vis.headlight.ambient[:] = self._theme_headlight["ambient"]
            model.vis.headlight.diffuse[:] = self._theme_headlight["diffuse"]
            model.vis.headlight.specular[:] = self._theme_headlight["specular"]

    def _init_indexes(self, spec: dict[str, Any]) -> None:
        model = self._model
        assert model is not None
        self._actuator_ids = {model.actuator(i).name: i for i in range(model.nu)}
        self._joint_ids = {model.joint(i).name: i for i in range(model.njnt)}
        self._base_rgba = model.geom_rgba.copy()
        self._highlighted_ids = []
        self._controls = []
        for control in spec["controls"]:
            actuator_ids: list[int] = []
            ranges: list[tuple[float, float]] = []
            for name in control["names"]:
                if name not in self._actuator_ids:
                    raise ValueError(f"找不到执行器：{name}")
                actuator_id = self._actuator_ids[name]
                actuator_ids.append(actuator_id)
                ranges.append(self._actuator_range(actuator_id))
            kind = control["kind"]
            if kind == "angle":
                ui_min = _round(math.degrees(ranges[0][0]), 2)
                ui_max = _round(math.degrees(ranges[0][1]), 2)
                decimals, step, unit = 1, 0.5, "°"
            else:
                ui_min, ui_max = 0.0, 100.0
                decimals, step, unit = 0, 1.0, "%"
            first_joint = self._actuator_joint_id(actuator_ids[0])
            if first_joint is not None:
                joint_type = int(model.joint(first_joint).type[0])
                force_unit = "N·m" if joint_type == int(mujoco.mjtJoint.mjJNT_HINGE) else "N"
            else:
                force_unit = "N"
            self._controls.append(
                Control(
                    label=control["label"],
                    group=control["group"],
                    kind=kind,
                    actuators=actuator_ids,
                    ranges=ranges,
                    ui_min=ui_min,
                    ui_max=ui_max,
                    value=ui_min,
                    actual=ui_min,
                    decimals=decimals,
                    step=step,
                    unit=unit,
                    force_unit=force_unit,
                )
            )
        self._ee_pos_refs = []
        for kind, name in spec.get("ee_pos", []):
            ref = self._lookup_ref(kind, name)
            if ref is not None:
                self._ee_pos_refs.append((kind, ref))
        self._ee_ori_ref = None
        if spec.get("ee_ori"):
            kind, name = spec["ee_ori"]
            ref = self._lookup_ref(kind, name)
            if ref is not None:
                self._ee_ori_ref = (kind, ref)
        self._highlight_sets = [self._highlight_for_control(control) for control in self._controls]

        # End-effector teleoperation needs a controlled arm chain plus one
        # position point and an orientation frame.  The arm joints are the
        # controls in the "arm" group; gripper/finger controls stay manual.
        self._teleop_arm = []
        self._ik_data = None
        self._teleop_supported = False
        self._teleop_orientation_available = False
        self._teleop_max_offset = 0.0
        self._teleop_frame = "camera"
        self._teleop_scale = TELEOP_DEFAULT_SCALE
        self._teleop_active = False
        self._teleop_phone_position = None
        self._teleop_phone_rotation = None
        self._teleop_phone_axis_rotation = None
        self._teleop_target_position = None
        self._teleop_target_rotation = None
        if self._ee_pos_refs and self._ee_ori_ref is not None:
            arm_entries: list[dict[str, Any]] = []
            usable = True
            for control_index, control in enumerate(self._controls):
                if control.group != "arm":
                    continue
                if control.kind != "angle" or len(control.actuators) != 1:
                    usable = False
                    break
                joint_id = self._actuator_joint_id(control.actuators[0])
                if joint_id is None:
                    usable = False
                    break
                joint = model.joint(joint_id)
                if int(joint.type[0]) != int(mujoco.mjtJoint.mjJNT_HINGE):
                    usable = False
                    break
                if bool(joint.limited):
                    lo, hi = float(joint.range[0]), float(joint.range[1])
                else:
                    lo, hi = -2.0 * math.pi, 2.0 * math.pi
                arm_entries.append({
                    "control_index": control_index,
                    "joint_id": joint_id,
                    "qpos_index": int(model.jnt_qposadr[joint_id]),
                    "dof_index": int(model.jnt_dofadr[joint_id]),
                    "lo": lo,
                    "hi": hi,
                })
            if usable and arm_entries:
                self._teleop_arm = arm_entries
                self._teleop_supported = True
                self._teleop_orientation_available = len(arm_entries) >= 6
                self._teleop_max_offset = float(TELEOP_MAX_OFFSET.get(self._model_id or "", 0.25))
                self._ik_data = mujoco.MjData(model)
        self._configure_hand(spec)

    def _configure_hand(self, spec: dict[str, Any]) -> None:
        """Discover which gripper or Leap joints hand tracking may drive."""
        self._stop_hand_teleop()
        self._hand_kind = None
        self._hand_robot_side = None
        self._hand_gripper_open_percent = 100.0
        self._hand_gripper_control = None
        self._hand_finger_controls = {}
        self._hand_control_indices = set()
        model = self._model
        if model is None:
            return
        meta = spec.get("hand") or {}
        wanted = meta.get("kind")
        if wanted == "gripper":
            gripper = next((i for i, control in enumerate(self._controls)
                            if control.group == "gripper"), None)
            if gripper is not None:
                self._hand_kind = "gripper"
                self._hand_gripper_control = gripper
                self._hand_gripper_open_percent = _clamp(
                    float(meta.get("gripperOpenPercent", 100.0)), 0.0, 100.0
                )
                self._hand_control_indices = {gripper}
        elif wanted == "dexterous":
            mapping: dict[tuple[str, str], int] = {}
            for index, control in enumerate(self._controls):
                if control.group not in GROUP_LABELS or control.group == "gripper":
                    continue
                if control.group not in ("index", "middle", "ring", "thumb"):
                    continue
                try:
                    actuator_name = model.actuator(control.actuators[0]).name
                except Exception:
                    continue
                match = HAND_ACTUATOR_RE.search(actuator_name)
                if not match:
                    continue
                finger = HAND_FINGER_PREFIX[match.group(1)]
                joint = match.group(2)
                if finger != control.group or joint == "rot":
                    # The 2D hand stream has no reliable splay sign, so the
                    # three Leap rot joints remain manual.
                    continue
                mapping[(finger, joint)] = index
            if mapping:
                self._hand_kind = "dexterous"
                side = meta.get("side")
                self._hand_robot_side = side if side in ("left", "right") else None
                self._hand_finger_controls = mapping
                self._hand_control_indices = set(mapping.values())

    def _lookup_ref(self, kind: str, name: str) -> int | None:
        model = self._model
        assert model is not None
        try:
            if kind == "body":
                return model.body(name).id
            if kind == "site":
                return model.site(name).id
        except Exception:
            return None
        return None

    def _actuator_range(self, actuator_id: int) -> tuple[float, float]:
        model = self._model
        assert model is not None
        actuator = model.actuator(actuator_id)
        if bool(actuator.ctrllimited):
            lo, hi = float(actuator.ctrlrange[0]), float(actuator.ctrlrange[1])
            if hi > lo:
                return lo, hi
        joint_id = self._actuator_joint_id(actuator_id)
        if joint_id is not None:
            joint = model.joint(joint_id)
            if bool(joint.limited):
                return float(joint.range[0]), float(joint.range[1])
            if int(joint.type[0]) == int(mujoco.mjtJoint.mjJNT_HINGE):
                return -math.pi, math.pi
            return -1.0, 1.0
        return -1.0, 1.0

    def _actuator_joint_id(self, actuator_id: int) -> int | None:
        model = self._model
        assert model is not None
        if int(model.actuator_trntype[actuator_id]) == int(mujoco.mjtTrn.mjTRN_JOINT):
            joint_id = int(model.actuator_trnid[actuator_id, 0])
            if 0 <= joint_id < model.njnt:
                return joint_id
        return None

    # -- highlight ---------------------------------------------------------- #
    def _body_geoms(self, body_id: int) -> list[int]:
        model = self._model
        assert model is not None
        geoms = [
            geom_id
            for geom_id in range(model.ngeom)
            if int(model.geom_bodyid[geom_id]) == body_id
            and int(model.geom_group[geom_id]) in (1, 2)
        ]
        if not geoms:
            geoms = [geom_id for geom_id in range(model.ngeom) if int(model.geom_bodyid[geom_id]) == body_id]
        return geoms

    @staticmethod
    def _fingerish_body(name: str) -> bool:
        lower = name.lower()
        tokens = lower.replace("-", "_").split("_")
        if any(token in {"jaw", "gripper", "finger", "pad"} for token in tokens):
            return True
        return any(token in {"left", "right"} for token in tokens) and "base" not in tokens

    def _highlight_for_control(self, control: Control) -> list[int]:
        model = self._model
        assert model is not None
        body_ids: list[int] = []
        for actuator_id in control.actuators:
            joint_id = self._actuator_joint_id(actuator_id)
            if joint_id is not None:
                body_id = int(model.jnt_bodyid[joint_id])
                if body_id not in body_ids:
                    body_ids.append(body_id)
        if control.group == "gripper":
            for body_id in range(1, model.nbody):
                name = model.body(body_id).name
                if self._fingerish_body(name) and body_id not in body_ids:
                    body_ids.append(body_id)
        geoms: list[int] = []
        for body_id in body_ids:
            for geom_id in self._body_geoms(body_id):
                if geom_id not in geoms:
                    geoms.append(geom_id)
        return geoms

    def _restore_highlight(self) -> None:
        if self._model is None or self._base_rgba is None:
            return
        for geom_id in self._highlighted_ids:
            self._model.geom_rgba[geom_id] = self._base_rgba[geom_id]
        self._highlighted_ids = []

    def _set_selected(self, index: Any) -> None:
        if index is None:
            selected = None
        else:
            try:
                selected = int(index)
            except (TypeError, ValueError):
                return
            if selected < 0 or selected >= len(self._controls):
                selected = None
        self._selected_control = selected
        self._restore_highlight()
        if selected is not None and self._model is not None:
            for geom_id in self._highlight_sets[selected]:
                self._model.geom_rgba[geom_id] = HIGHLIGHT_RGBA
                self._highlighted_ids.append(geom_id)

    # -- AR-pose end-effector teleoperation --------------------------------- #
    @staticmethod
    def _parse_phone_pose(payload: Any) -> tuple[np.ndarray, np.ndarray] | None:
        if not isinstance(payload, dict):
            return None
        try:
            position = np.asarray(payload.get("position"), dtype=np.float64).ravel()
        except Exception:
            return None
        if position.size < 3 or not np.isfinite(position[:3]).all():
            return None
        rotation = _quat_to_matrix(payload.get("quaternion"))
        if rotation is None:
            return None
        return position[:3].copy(), rotation

    def _ee_pose(self, data: mujoco.MjData) -> tuple[np.ndarray, np.ndarray]:
        positions = [
            data.xpos[ref_id] if kind == "body" else data.site_xpos[ref_id]
            for kind, ref_id in self._ee_pos_refs
        ]
        position = np.mean(np.asarray(positions, dtype=np.float64), axis=0)
        assert self._ee_ori_ref is not None
        kind, ref_id = self._ee_ori_ref
        rotation = data.xmat[ref_id] if kind == "body" else data.site_xmat[ref_id]
        return position.copy(), np.asarray(rotation, dtype=np.float64).reshape(3, 3).copy()

    def _ee_jacobians(self, data: mujoco.MjData) -> tuple[np.ndarray, np.ndarray]:
        model = self._model
        assert model is not None
        nv = int(model.nv)
        jacp = np.zeros((3, nv), dtype=np.float64)
        reference_count = len(self._ee_pos_refs)
        for kind, ref_id in self._ee_pos_refs:
            part = np.zeros((3, nv), dtype=np.float64)
            if kind == "body":
                mujoco.mj_jacBody(model, data, part, None, ref_id)
            else:
                mujoco.mj_jacSite(model, data, part, None, ref_id)
            jacp += part / max(reference_count, 1)
        assert self._ee_ori_ref is not None
        kind, ref_id = self._ee_ori_ref
        jacr = np.zeros((3, nv), dtype=np.float64)
        if kind == "body":
            mujoco.mj_jacBody(model, data, None, jacr, ref_id)
        else:
            mujoco.mj_jacSite(model, data, None, jacr, ref_id)
        return jacp, jacr

    def _stop_teleop(self) -> None:
        self._teleop_active = False
        self._teleop_frame = "camera"
        self._teleop_phone_position = None
        self._teleop_phone_rotation = None
        self._teleop_phone_axis_rotation = None
        self._teleop_phone_ref_position = None
        self._teleop_phone_ref_rotation = None
        self._teleop_ee_ref_position = None
        self._teleop_ee_ref_rotation = None
        self._teleop_view_basis = None
        self._teleop_target_position = None
        self._teleop_target_rotation = None
        self._teleop_phone_updated_at = 0.0

    # -- hand-tracking end-effector teleoperation -------------------------- #
    def _hand_meta(self) -> dict[str, Any]:
        kind = self._hand_kind
        label = None
        if kind == "gripper":
            label = "二指夹爪"
        elif kind == "dexterous":
            label = "Leap Hand · " + ("右手" if self._hand_robot_side == "right" else "左手")
        return {
            "available": kind is not None,
            "kind": kind,
            "side": self._hand_robot_side,
            "label": label,
            "mappedControls": sorted(self._hand_control_indices),
            "gripperOpenPercent": (
                _round(self._hand_gripper_open_percent, 1) if kind == "gripper" else None
            ),
        }

    def _stop_hand_teleop(self) -> None:
        self._hand_active = False
        self._hand_retargeter = None
        self._hand_side = None
        self._hand_openness = None
        self._hand_curls = {}
        self._hand_targets = {}
        self._hand_last_update = 0.0

    def _hand_result_targets(self, result) -> dict[int, float]:
        """Convert retargeter output into control-slider units."""
        targets: dict[int, float] = {}
        if self._hand_kind == "gripper" and self._hand_gripper_control is not None:
            percent = gripper_target_percent(result.openness, self._hand_gripper_open_percent)
            if percent is None:
                return targets
            control = self._controls[self._hand_gripper_control]
            targets[self._hand_gripper_control] = _clamp(percent, control.ui_min, control.ui_max)
            return targets
        if self._hand_kind == "dexterous":
            for finger, joints in result.fingers.items():
                for joint, radians in joints.items():
                    index = self._hand_finger_controls.get((finger, joint))
                    if index is None:
                        continue
                    control = self._controls[index]
                    if control.kind != "angle":
                        continue
                    targets[index] = _clamp(
                        math.degrees(float(radians)), control.ui_min, control.ui_max
                    )
        return targets

    def _start_hand_teleop(self, command: dict[str, Any]) -> None:
        self._stop_hand_teleop()
        if self._hand_kind is None or self._paused or self._data is None:
            return
        preference = command.get("side", "auto")
        if preference not in ("auto", "left", "right"):
            preference = "auto"
        try:
            retargeter = HandRetargeter(
                self._hand_kind,
                robot_side=self._hand_robot_side,
                gripper_open_percent=self._hand_gripper_open_percent,
                preference=preference,
            )
        except ValueError:
            return
        result = retargeter.start(command.get("hand"))
        if result is None:
            return
        self._hand_retargeter = retargeter
        self._hand_active = True
        self._hand_side = result.side
        self._hand_openness = result.openness
        self._hand_curls = dict(result.curls)
        self._hand_targets = self._hand_result_targets(result)
        self._hand_last_update = time.monotonic()

    def _update_hand_teleop(self, command: dict[str, Any]) -> None:
        if not self._hand_active or self._hand_retargeter is None:
            return
        result = self._hand_retargeter.update(command.get("hand"))
        if result is None:
            return
        self._hand_side = result.side
        self._hand_openness = result.openness
        self._hand_curls = dict(result.curls)
        self._hand_targets = self._hand_result_targets(result)
        self._hand_last_update = time.monotonic()

    def _smooth_hand_controls(self, elapsed: float) -> None:
        if not self._hand_active or not self._hand_targets:
            return
        alpha = 1.0 - math.exp(-max(elapsed, 0.0) / HAND_SMOOTHING_TAU)
        if alpha <= 0.0:
            return
        for index, target in self._hand_targets.items():
            if index < 0 or index >= len(self._controls):
                continue
            control = self._controls[index]
            value = control.value + (target - control.value) * alpha
            self._apply_control_value(index, value)

    def _hand_snapshot(self) -> dict[str, Any]:
        return {
            "active": self._hand_active,
            "side": self._hand_side,
            "openness": (
                _round(self._hand_openness, 3) if self._hand_openness is not None else None
            ),
            "curls": {key: _round(value, 3) for key, value in self._hand_curls.items()},
        }

    def _start_teleop(self, command: dict[str, Any]) -> None:
        self._stop_teleop()
        if not self._teleop_supported or self._data is None:
            return
        parsed = self._parse_phone_pose(command.get("pose"))
        if parsed is None:
            return
        phone_position, phone_rotation = parsed
        axis_rotation = _quarter_turn_matrix(command.get("rotationTurns", 0))
        phone_rotation = phone_rotation @ axis_rotation
        self._teleop_phone_axis_rotation = axis_rotation
        ee_position, ee_rotation = self._ee_pose(self._data)
        self._teleop_phone_ref_position = phone_position
        self._teleop_phone_ref_rotation = phone_rotation
        self._teleop_ee_ref_position = ee_position
        self._teleop_ee_ref_rotation = ee_rotation
        frame = _normalize_teleop_frame(command.get("frame"))
        self._teleop_frame = frame
        self._teleop_view_basis = self._teleop_basis_for_frame(frame, ee_rotation)
        self._teleop_phone_position = phone_position
        self._teleop_phone_rotation = phone_rotation
        self._teleop_target_position = ee_position.copy()
        self._teleop_target_rotation = ee_rotation.copy()
        try:
            scale = float(command.get("scale", TELEOP_DEFAULT_SCALE))
        except (TypeError, ValueError):
            scale = TELEOP_DEFAULT_SCALE
        self._teleop_scale = _clamp(scale, TELEOP_POSITION_SCALE_MIN, TELEOP_POSITION_SCALE_MAX)
        follow = bool(command.get("followOrientation"))
        self._teleop_follow_orientation = follow and self._teleop_orientation_available
        self._teleop_phone_updated_at = time.monotonic()
        self._teleop_active_since = self._teleop_phone_updated_at
        self._teleop_active = True

    def _teleop_basis_for_frame(self, frame: str, ee_rotation: np.ndarray) -> np.ndarray:
        """Resolve the fixed motion frame captured at takeover.

        camera: the website's initial view basis (screen right/up/back).
        base:   the robot base/world frame (X forward, Y left, Z up).
        tool:   the end-effector frame at the moment the frame is captured.
        """
        if frame == "base":
            return np.asarray(_TELEOP_BASE_BASIS, dtype=np.float64).copy()
        if frame == "tool":
            return np.asarray(ee_rotation, dtype=np.float64).copy()
        spec = MODEL_SPECS.get(self._model_id or "", {})
        return _view_basis(
            float(spec.get("camera_az", DEFAULT_AZIMUTH)),
            float(spec.get("camera_el", DEFAULT_ELEVATION)),
        )

    def _rebase_teleop(self, frame: str) -> None:
        """Change the motion frame without jumping the end-effector target."""
        if (self._data is None or self._teleop_phone_position is None
                or self._teleop_phone_rotation is None):
            self._teleop_frame = frame
            return
        ee_position, ee_rotation = self._ee_pose(self._data)
        self._teleop_frame = frame
        self._teleop_view_basis = self._teleop_basis_for_frame(frame, ee_rotation)
        self._teleop_phone_ref_position = self._teleop_phone_position.copy()
        self._teleop_phone_ref_rotation = self._teleop_phone_rotation.copy()
        self._teleop_ee_ref_position = ee_position.copy()
        self._teleop_ee_ref_rotation = ee_rotation.copy()
        self._teleop_target_position = ee_position.copy()
        self._teleop_target_rotation = ee_rotation.copy()

    def _update_teleop(self, command: dict[str, Any]) -> None:
        if not self._teleop_active:
            return
        parsed = self._parse_phone_pose(command.get("pose"))
        if parsed is None:
            return
        phone_position, phone_rotation = parsed
        if self._teleop_phone_axis_rotation is not None:
            phone_rotation = phone_rotation @ self._teleop_phone_axis_rotation
        self._teleop_phone_position = phone_position
        self._teleop_phone_rotation = phone_rotation
        if "frame" in command:
            frame = _normalize_teleop_frame(command.get("frame"))
            if frame != self._teleop_frame:
                self._rebase_teleop(frame)
        if "scale" in command:
            try:
                scale = float(command.get("scale"))
            except (TypeError, ValueError):
                scale = self._teleop_scale
            self._teleop_scale = _clamp(scale, TELEOP_POSITION_SCALE_MIN, TELEOP_POSITION_SCALE_MAX)
        if "followOrientation" in command:
            self._teleop_follow_orientation = (
                bool(command.get("followOrientation")) and self._teleop_orientation_available
            )
        self._teleop_phone_updated_at = time.monotonic()

    def _update_teleop_target(self, elapsed: float) -> None:
        """Map the relative AR pose to a robot-view-frame end-effector target.

        Phone reference and end-effector reference are both captured when
        teleoperation starts, so the phone only drives motion relative to that
        moment.  The phone pose is ``local_pose`` from asMagic/ARKit:
        x=right, y=up, z=back.  Its initial local axes are aligned with the
        visible 3D camera frame (right, up, toward the viewer); translation
        therefore moves the end effector right/up/back on screen, and rotation
        rotates it around those same screen axes.
        """
        if (not self._teleop_active
                or self._teleop_phone_position is None
                or self._teleop_phone_rotation is None
                or self._teleop_phone_ref_position is None
                or self._teleop_phone_ref_rotation is None
                or self._teleop_ee_ref_position is None
                or self._teleop_ee_ref_rotation is None
                or self._teleop_view_basis is None):
            return
        basis = self._teleop_view_basis
        phone_ref_rotation = self._teleop_phone_ref_rotation
        phone_delta = self._teleop_phone_position - self._teleop_phone_ref_position
        phone_delta_local = phone_ref_rotation.T @ phone_delta
        world_delta = basis @ phone_delta_local * self._teleop_scale
        offset = _clamp_vector_norm(world_delta, self._teleop_max_offset)
        raw_position = self._teleop_ee_ref_position + offset

        # For six-DOF arms we always solve orientation: either follow the
        # phone's relative rotation, or hold the start orientation.  For
        # five-DOF arms the solver uses position only.
        raw_rotation = self._teleop_ee_ref_rotation.copy()
        if self._teleop_orientation_available:
            if self._teleop_follow_orientation:
                relative_local = phone_ref_rotation.T @ self._teleop_phone_rotation
                relative_view = basis @ relative_local @ basis.T
                raw_rotation = relative_view @ self._teleop_ee_ref_rotation

        if self._teleop_target_position is None or self._teleop_target_rotation is None:
            self._teleop_target_position = raw_position.copy()
            self._teleop_target_rotation = raw_rotation.copy()
            return
        alpha = 1.0 - math.exp(-max(elapsed, 0.0) / TELEOP_POSITION_TAU)
        if alpha <= 0.0:
            return
        smoothed = _matrix_slerp(self._teleop_target_rotation, raw_rotation, alpha)
        if smoothed is not None:
            self._teleop_target_rotation = smoothed
        self._teleop_target_position = (
            self._teleop_target_position + (raw_position - self._teleop_target_position) * alpha
        )

    def _solve_teleop_ik(self, ik_data: mujoco.MjData, dofs: list[int],
                         use_orientation: bool, iterations: int) -> None:
        """Run damped least-squares iterations from the current ``ik_data`` pose."""
        model = self._model
        if (model is None
                or self._teleop_target_position is None
                or self._teleop_target_rotation is None):
            return
        weights = np.array(
            [1.0, 1.0, 1.0, TELEOP_ORIENTATION_WEIGHT, TELEOP_ORIENTATION_WEIGHT,
             TELEOP_ORIENTATION_WEIGHT]
            if use_orientation else [1.0, 1.0, 1.0],
            dtype=np.float64,
        )[:, None]
        for _ in range(iterations):
            current_position, current_rotation = self._ee_pose(ik_data)
            position_error = self._teleop_target_position - current_position
            if use_orientation:
                delta = self._teleop_target_rotation @ current_rotation.T
                orientation_error = 0.5 * np.array(
                    [
                        delta[2, 1] - delta[1, 2],
                        delta[0, 2] - delta[2, 0],
                        delta[1, 0] - delta[0, 1],
                    ],
                    dtype=np.float64,
                )
                error = np.concatenate([position_error, orientation_error])
            else:
                error = position_error
            jacp, jacr = self._ee_jacobians(ik_data)
            if use_orientation:
                jacobian = np.vstack([jacp[:, dofs], jacr[:, dofs]])
            else:
                jacobian = jacp[:, dofs]
            weighted_error = weights[:, 0] * error
            weighted_jacobian = weights * jacobian
            lhs = weighted_jacobian.T @ weighted_jacobian + (TELEOP_IK_DAMPING ** 2) * np.eye(len(dofs))
            rhs = weighted_jacobian.T @ weighted_error
            try:
                delta_q = np.linalg.solve(lhs, rhs)
            except np.linalg.LinAlgError:
                delta_q = np.linalg.lstsq(lhs, rhs, rcond=None)[0]
            norm = float(np.linalg.norm(delta_q))
            if norm > TELEOP_IK_MAX_STEP:
                delta_q *= TELEOP_IK_MAX_STEP / norm
            if norm < 1e-7:
                break
            for entry, change in zip(self._teleop_arm, delta_q):
                index = entry["qpos_index"]
                ik_data.qpos[index] = _clamp(float(ik_data.qpos[index]) + float(change), entry["lo"], entry["hi"])
            mujoco.mj_forward(model, ik_data)

    def _apply_teleop_ik(self) -> None:
        model, live_data, ik_data = self._model, self._data, self._ik_data
        if (not self._teleop_active or not self._teleop_supported
                or model is None or live_data is None or ik_data is None
                or not self._teleop_arm
                or self._teleop_target_position is None
                or self._teleop_target_rotation is None):
            return
        ik_data.qpos[:] = live_data.qpos
        mujoco.mj_forward(model, ik_data)
        dofs = [entry["dof_index"] for entry in self._teleop_arm]
        use_orientation = self._teleop_orientation_available
        self._solve_teleop_ik(ik_data, dofs, use_orientation, TELEOP_IK_ITERATIONS)
        if use_orientation:
            current_position, _ = self._ee_pose(ik_data)
            if (np.linalg.norm(self._teleop_target_position - current_position)
                    > TELEOP_IK_POSITION_TOLERANCE):
                # Near a wrist singularity the 6D solve can give up position in
                # order to hold the tool orientation.  Position is what the
                # phone's movement maps to, so refine the reachable part again
                # with orientation dropped instead of letting the end effector
                # drift in a direction the operator did not ask for.
                self._solve_teleop_ik(ik_data, dofs, False, TELEOP_IK_POSITION_ITERATIONS)
        for entry in self._teleop_arm:
            angle = math.degrees(float(ik_data.qpos[entry["qpos_index"]]))
            self._apply_control_value(entry["control_index"], angle)

    # -- reset / control ---------------------------------------------------- #
    def _reset(self) -> None:
        model, data = self._model, self._data
        if model is None or data is None:
            return
        key_id = next((i for i in range(model.nkey) if model.key(i).name == "home"), None)
        if key_id is not None:
            mujoco.mj_resetDataKeyframe(model, data, key_id)
        else:
            mujoco.mj_resetData(model, data)
        for i in range(model.nu):
            lo, hi = self._actuator_range(i)
            data.ctrl[i] = _clamp(float(data.ctrl[i]), lo, hi)
        # OpenArm / SO101 / reBot ship with a zero/rest pose that sits on or
        # near a kinematic singularity or a joint limit.  Give them the same
        # kind of bent, well-conditioned reset pose UR5e has, so teleop starts
        # with workspace margin in every direction.
        home = MODEL_SPECS.get(self._model_id or "", {}).get("home")
        if home:
            for entry, angle in zip(self._teleop_arm, home):
                value = float(angle)
                data.qpos[entry["qpos_index"]] = _clamp(
                    math.radians(value), entry["lo"], entry["hi"]
                )
                self._apply_control_value(entry["control_index"], value)
        mujoco.mj_forward(model, data)
        self._accumulator = 0.0
        self._last_time = time.monotonic()
        self._stop_teleop()
        self._stop_hand_teleop()
        self._refresh_targets_from_ctrl()
        self._refresh_actuals()
        self._restore_highlight()
        if self._selected_control is not None and self._model is not None:
            for geom_id in self._highlight_sets[self._selected_control]:
                self._model.geom_rgba[geom_id] = HIGHLIGHT_RGBA
                self._highlighted_ids.append(geom_id)

    def _set_suspended(self, suspended: bool) -> None:
        """Stop producing frames while the client shows another scene.

        The MJCF stays loaded, so resuming does not pay the compile cost.  A
        suspended worker still processes commands; it simply skips physics and
        rendering.  Teleoperation is released because the hidden arm should
        not keep tracking input while another scene is in front.
        """
        self._suspended = bool(suspended)
        self._last_time = time.monotonic()
        self._accumulator = 0.0
        if self._suspended:
            self._stop_teleop()
            self._stop_hand_teleop()

    def _set_paused(self, paused: bool) -> None:
        self._paused = paused
        self._last_time = time.monotonic()
        self._accumulator = 0.0
        if paused:
            self._stop_teleop()
            self._stop_hand_teleop()

    def _set_control(self, index: Any, value: Any) -> None:
        try:
            control_index = int(index)
            numeric = float(value)
        except (TypeError, ValueError):
            return
        if control_index < 0 or control_index >= len(self._controls):
            return
        if not math.isfinite(numeric):
            return
        if self._teleop_active and self._controls[control_index].group == "arm":
            return
        if self._hand_active and control_index in self._hand_control_indices:
            return
        self._apply_control_value(control_index, numeric)

    def _set_controls(self, values: Any) -> None:
        if not isinstance(values, (list, tuple)):
            return
        for index, value in enumerate(values):
            if index >= len(self._controls):
                break
            try:
                numeric = float(value)
            except (TypeError, ValueError):
                continue
            if not math.isfinite(numeric):
                continue
            if self._teleop_active and self._controls[index].group == "arm":
                continue
            if self._hand_active and index in self._hand_control_indices:
                continue
            self._apply_control_value(index, numeric)

    def _apply_control_value(self, control_index: int, value: float) -> None:
        model, data = self._model, self._data
        if model is None or data is None:
            return
        control = self._controls[control_index]
        value = _clamp(value, control.ui_min, control.ui_max)
        control.value = value
        for actuator_id, (lo, hi) in zip(control.actuators, control.ranges):
            if control.kind == "angle":
                raw = math.radians(value)
            else:
                raw = lo + (value / 100.0) * (hi - lo)
            data.ctrl[actuator_id] = _clamp(raw, lo, hi)

    def _refresh_targets_from_ctrl(self) -> None:
        model, data = self._model, self._data
        if model is None or data is None:
            return
        for control in self._controls:
            raw = float(data.ctrl[control.actuators[0]])
            control.value = self._raw_to_ui(control, raw, 0)

    def _raw_to_ui(self, control: Control, raw: float, position: int = 0) -> float:
        if control.kind == "angle":
            return math.degrees(raw)
        lo, hi = control.ranges[position]
        return (raw - lo) / max(hi - lo, 1e-9) * 100.0

    def _actual_raw(self, control: Control, position: int) -> float | None:
        model, data = self._model, self._data
        if model is None or data is None:
            return None
        joint_id = self._actuator_joint_id(control.actuators[position])
        if joint_id is None:
            return None
        return float(data.qpos[int(model.jnt_qposadr[joint_id])])

    def _refresh_actuals(self) -> None:
        if self._data is None:
            return
        for control in self._controls:
            values: list[float] = []
            for position, (lo, hi) in enumerate(control.ranges):
                raw = self._actual_raw(control, position)
                if raw is None:
                    raw = float(self._data.ctrl[control.actuators[position]])
                if control.kind == "angle":
                    values.append(math.degrees(raw))
                else:
                    values.append((raw - lo) / max(hi - lo, 1e-9) * 100.0)
            control.actual = _clamp(sum(values) / len(values), control.ui_min, control.ui_max)

    # -- camera ------------------------------------------------------------- #
    def _aspect(self) -> float:
        w, h = self._size
        return max(w, 1) / max(h, 1)

    def _update_bounds(self) -> None:
        model, data = self._model, self._data
        if model is None or data is None:
            return
        centers: list[np.ndarray] = []
        radii: list[float] = []
        for geom_id in range(model.ngeom):
            if int(model.geom_bodyid[geom_id]) == 0:
                continue
            if int(model.geom_type[geom_id]) == int(mujoco.mjtGeom.mjGEOM_PLANE):
                continue
            if int(model.geom_group[geom_id]) not in (1, 2):
                continue
            centers.append(np.asarray(data.geom_xpos[geom_id], dtype=np.float64))
            radii.append(float(model.geom_rbound[geom_id]))
        if not centers:
            self._lookat[:] = model.stat.center
            self._bounds_half[:] = max(float(model.stat.extent) * 0.5, 0.05)
            return
        centers_arr = np.asarray(centers, dtype=np.float64)
        radii_arr = np.asarray(radii, dtype=np.float64)[:, None]
        low = np.min(centers_arr - radii_arr, axis=0)
        high = np.max(centers_arr + radii_arr, axis=0)
        self._lookat[:] = (low + high) * 0.5
        self._bounds_half[:] = np.maximum((high - low) * 0.5, 0.02)

    def _fit_distance_for(self, azimuth: float, elevation: float, aspect: float) -> float:
        model = self._model
        if model is None:
            return 1.0
        vfov = math.radians(float(model.vis.global_.fovy))
        tan_v = max(math.tan(vfov / 2.0), 1e-4)
        tan_h = max(tan_v * aspect, 1e-4)
        az = math.radians(azimuth)
        el = math.radians(elevation)
        forward = np.array(
            [math.cos(az) * math.cos(el), math.sin(az) * math.cos(el), math.sin(el)]
        )
        right = np.cross(forward, np.array([0.0, 0.0, 1.0]))
        norm = float(np.linalg.norm(right))
        if norm > 1e-8:
            right /= norm
        up = np.cross(right, forward)
        half = self._bounds_half
        distance = 0.0
        for sx in (-1.0, 1.0):
            for sy in (-1.0, 1.0):
                for sz in (-1.0, 1.0):
                    point = np.array([sx * half[0], sy * half[1], sz * half[2]])
                    depth_shift = float(np.dot(forward, point))
                    distance = max(
                        distance,
                        abs(float(np.dot(right, point))) / tan_h - depth_shift,
                        abs(float(np.dot(up, point))) / tan_v - depth_shift,
                    )
        return max(distance * CAMERA_FIT_MARGIN, 0.1)

    def _reset_camera(self) -> None:
        spec = MODEL_SPECS.get(self._model_id or "", {})
        self._update_bounds()
        self._azimuth = float(spec.get("camera_az", DEFAULT_AZIMUTH))
        self._elevation = float(spec.get("camera_el", DEFAULT_ELEVATION))
        self._distance_fit = self._fit_distance_for(self._azimuth, self._elevation, self._aspect())
        self._min_distance = max(0.06, self._distance_fit * 0.2)
        self._max_distance = max(1.0, self._distance_fit * 4.5)
        self._distance = _clamp(self._distance_fit, self._min_distance, self._max_distance)

    def _set_camera(self, payload: dict[str, Any]) -> None:
        if "azimuth" in payload:
            self._azimuth = float(payload["azimuth"]) % 360.0
        if "elevation" in payload:
            self._elevation = _clamp(float(payload["elevation"]), -86.0, -4.0)
        if "distance" in payload:
            self._distance = _clamp(float(payload["distance"]), self._min_distance, self._max_distance)

    def _resize(self, width: Any, height: Any) -> None:
        new_size = _render_dimensions(width, height)
        if self._model is None:
            self._size = new_size
            return
        if new_size == self._size:
            return
        old_aspect = self._aspect()
        old_fit = self._fit_distance_for(self._azimuth, self._elevation, old_aspect)
        self._size = new_size
        new_fit = self._fit_distance_for(self._azimuth, self._elevation, self._aspect())
        if old_fit > 1e-6:
            self._distance = _clamp(self._distance * (new_fit / old_fit), self._min_distance, self._max_distance)
        self._distance_fit = new_fit
        try:
            self._close_renderer()
            self._model.vis.global_.offwidth = max(int(self._model.vis.global_.offwidth), new_size[0])
            self._model.vis.global_.offheight = max(int(self._model.vis.global_.offheight), new_size[1])
            self._renderer = mujoco.Renderer(self._model, height=new_size[1], width=new_size[0])
        except Exception as exc:  # pragma: no cover
            self._last_error = f"resize: {exc}"
            self._model_id = None

    def _close_renderer(self) -> None:
        if self._renderer is not None:
            try:
                self._renderer.close()
            except Exception:
                pass
            self._renderer = None

    def _add_scene_arrow(self, scene, start: np.ndarray, end: np.ndarray,
                         rgba: tuple[float, float, float, float], width: float) -> None:
        if scene.ngeom >= scene.maxgeom:
            return
        geom = scene.geoms[scene.ngeom]
        start = np.asarray(start, dtype=np.float64).reshape(3)
        end = np.asarray(end, dtype=np.float64).reshape(3)
        mujoco.mjv_initGeom(
            geom,
            int(mujoco.mjtGeom.mjGEOM_ARROW),
            np.zeros(3, dtype=np.float64),
            start,
            np.eye(3, dtype=np.float64).flatten(),
            np.asarray(rgba, dtype=np.float32),
        )
        mujoco.mjv_connector(
            geom,
            int(mujoco.mjtGeom.mjGEOM_ARROW),
            float(width),
            start,
            end,
        )
        scene.ngeom += 1

    def _add_scene_axes(self) -> None:
        """Draw a world frame and a moving end-effector frame in the render.

        The axes are injected into the MuJoCo visual scene each frame, so they
        are true 3D objects: they rotate/zoom with the camera, are occluded by
        the robot, and the tool frame follows the actual end-effector pose.
        """
        renderer = self._renderer
        if renderer is None or self._model is None or self._data is None:
            return
        scene = renderer.scene
        if self._teleop_supported:
            world_length = max(0.18, self._teleop_max_offset * 0.8)
            tool_length = max(0.055, world_length * 0.45)
        else:
            world_length = 0.12
            tool_length = 0.05
        world_origin = np.array([0.0, 0.0, 0.02], dtype=np.float64)
        for axis_id, color in enumerate(AXIS_COLORS):
            direction = np.zeros(3, dtype=np.float64)
            direction[axis_id] = world_length
            self._add_scene_arrow(
                scene,
                world_origin,
                world_origin + direction,
                color,
                world_length * 0.032,
            )
        if self._ee_pos_refs and self._ee_ori_ref is not None:
            ee_position, ee_rotation = self._ee_pose(self._data)
            for axis_id, color in enumerate(AXIS_COLORS):
                end = ee_position + ee_rotation[:, axis_id] * tool_length
                self._add_scene_arrow(
                    scene,
                    ee_position,
                    end,
                    color,
                    tool_length * 0.04,
                )

    def _render(self) -> str:
        assert self._renderer is not None and self._data is not None
        self._camera.lookat[:] = self._lookat
        self._camera.distance = self._distance
        self._camera.azimuth = self._azimuth
        self._camera.elevation = self._elevation
        self._renderer.update_scene(self._data, camera=self._camera)
        if self._axes_visible:
            self._add_scene_axes()
        image = self._renderer.render()
        bgr = cv2.cvtColor(image, cv2.COLOR_RGB2BGR)
        ok, buffer = cv2.imencode(".jpg", bgr, [int(cv2.IMWRITE_JPEG_QUALITY), JPEG_QUALITY])
        if not ok:
            raise RuntimeError("JPEG 编码失败")
        return "data:image/jpeg;base64," + base64.b64encode(buffer.tobytes()).decode("ascii")

    # -- metadata / state --------------------------------------------------- #
    def _build_meta(self, spec: dict[str, Any]) -> dict[str, Any]:
        model = self._model
        data = self._data
        item = ITEMS_BY_ID[self._model_id or ""]
        controls = [control.to_meta(i) for i, control in enumerate(self._controls)]
        category_label = (item.get("categoryLabel")
                          or GROUPS_BY_ID.get(item["category"], {}).get("label", item["category"]))
        groups: list[dict[str, str]] = []
        for control in self._controls:
            if not any(group["id"] == control.group for group in groups):
                groups.append({"id": control.group, "label": GROUP_LABELS.get(control.group, control.group)})
        return {
            "id": self._model_id,
            "itemId": item.get("itemId", item["id"]),
            "attachmentLabel": item.get("attachmentLabel"),
            "name": item["name"],
            "shortName": item["shortName"],
            "tagline": item["tagline"],
            "maker": item["maker"],
            "category": item["category"],
            "categoryLabel": category_label,
            "specs": item["specs"],
            "description": item["description"],
            "license": spec["license"],
            "package": spec["package"],
            "sourceUrl": f"{MENAGERIE_URL}/tree/{MENAGERIE_COMMIT}/{spec['package']}",
            "core": {
                "nq": int(model.nq),
                "nv": int(model.nv),
                "nu": int(model.nu),
                "nbody": int(model.nbody),
                "timestep": _round(float(model.opt.timestep), 6),
                "mass": _round(float(np.sum(model.body_mass)), 3),
            },
            "groups": groups,
            "controls": controls,
            "axes": self._axes_visible,
            "teleop": {
                "available": self._teleop_supported,
                "orientationAvailable": self._teleop_orientation_available,
                "maxOffset": _round(self._teleop_max_offset, 3),
            },
            "hand": self._hand_meta(),
            "camera": {
                "azimuth": _round(self._azimuth, 2),
                "elevation": _round(self._elevation, 2),
                "distance": _round(self._distance, 4),
                "minDistance": _round(self._min_distance, 4),
                "maxDistance": _round(self._max_distance, 4),
                "fitDistance": _round(self._distance_fit, 4),
            },
            "source": {
                "repo": MENAGERIE_URL,
                "commit": MENAGERIE_COMMIT_SHORT,
                "retrieved": RETRIEVED,
            },
        }

    def _ee_snapshot(self) -> dict[str, Any] | None:
        data = self._data
        if data is None or not self._ee_pos_refs:
            return None
        positions = []
        for kind, ref_id in self._ee_pos_refs:
            positions.append(data.xpos[ref_id] if kind == "body" else data.site_xpos[ref_id])
        position = np.mean(np.asarray(positions, dtype=np.float64), axis=0)
        orientation = None
        if self._ee_ori_ref is not None:
            kind, ref_id = self._ee_ori_ref
            matrix = data.xmat[ref_id] if kind == "body" else data.site_xmat[ref_id]
            orientation = _mat_to_rpy_deg(matrix)
        return {
            "position": [_round(float(v), 4) for v in position],
            "rpy": orientation or [0.0, 0.0, 0.0],
        }

    def _teleop_snapshot(self) -> dict[str, Any]:
        target = None
        if self._teleop_target_position is not None and self._teleop_target_rotation is not None:
            target = {
                "position": [_round(float(v), 4) for v in self._teleop_target_position],
                "rpy": _mat_to_rpy_deg(self._teleop_target_rotation),
            }
        return {
            "supported": self._teleop_supported,
            "orientationAvailable": self._teleop_orientation_available,
            "active": self._teleop_active,
            "frame": self._teleop_frame,
            "followOrientation": self._teleop_follow_orientation,
            "scale": _round(self._teleop_scale, 2),
            "target": target,
        }

    def _snapshot(self) -> dict[str, Any]:
        model, data = self._model, self._data
        assert model is not None and data is not None
        self._refresh_actuals()
        controls = [
            {"v": _round(control.value, control.decimals), "a": _round(control.actual, control.decimals)}
            for control in self._controls
        ]
        selected_force = None
        if self._selected_control is not None:
            control = self._controls[self._selected_control]
            selected_force = _round(float(sum(data.actuator_force[i] for i in control.actuators)), 3)
        return {
            "t": _round(float(data.time), 3),
            "paused": self._paused,
            "theme": self._theme,
            "ncon": int(data.ncon),
            "step_ms": _round(self._frame_ms, 1),
            "selected": -1 if self._selected_control is None else self._selected_control,
            "selectedForce": selected_force,
            "controls": controls,
            "ee": self._ee_snapshot(),
            "axes": self._axes_visible,
            "teleop": self._teleop_snapshot(),
            "handTeleop": self._hand_snapshot(),
            "camera": {
                "azimuth": _round(self._azimuth, 2),
                "elevation": _round(self._elevation, 2),
                "distance": _round(self._distance, 4),
            },
        }


# --------------------------------------------------------------------------- #
# aiohttp handlers
# --------------------------------------------------------------------------- #
async def robots_api(request: web.Request) -> web.Response:
    return web.json_response(public_catalog())


async def robot_ws(request: web.Request) -> web.WebSocketResponse:
    ws = web.WebSocketResponse(heartbeat=20.0, max_msg_size=1024 * 1024)
    await ws.prepare(request)

    loop = asyncio.get_running_loop()
    executor = ThreadPoolExecutor(max_workers=1, thread_name_prefix="arm-sim")
    worker = await loop.run_in_executor(executor, RobotWorker)
    send_lock = asyncio.Lock()

    async def send(payload: dict[str, Any]) -> None:
        async with send_lock:
            if not ws.closed:
                await ws.send_json(payload)

    async def reader() -> None:
        async for message in ws:
            if message.type != WSMsgType.TEXT:
                continue
            try:
                payload = json.loads(message.data)
            except json.JSONDecodeError:
                await send({"type": "error", "message": "消息格式错误"})
                continue
            if isinstance(payload, dict):
                worker.command(payload)

    async def sender() -> None:
        period = 1.0 / TARGET_FPS
        while not ws.closed:
            started = time.monotonic()
            try:
                payload = await loop.run_in_executor(executor, worker.tick)
            except Exception as exc:  # pragma: no cover
                await send({"type": "error", "message": str(exc)})
                await asyncio.sleep(0.2)
                continue
            if payload is not None:
                await send(payload)
            elapsed = time.monotonic() - started
            if payload is None or payload.get("type") != "frame":
                await asyncio.sleep(0.02)
            else:
                await asyncio.sleep(max(0.0, period - elapsed))

    reader_task = asyncio.create_task(reader())
    sender_task = asyncio.create_task(sender())
    try:
        done, pending = await asyncio.wait(
            {reader_task, sender_task}, return_when=asyncio.FIRST_COMPLETED
        )
        for task in pending:
            task.cancel()
        if pending:
            await asyncio.gather(*pending, return_exceptions=True)
    finally:
        for task in (reader_task, sender_task):
            if not task.done():
                task.cancel()
        await asyncio.gather(reader_task, sender_task, return_exceptions=True)
        try:
            await loop.run_in_executor(executor, worker.close)
        except Exception:
            pass
        executor.shutdown(wait=False, cancel_futures=True)
        if not ws.closed:
            await ws.close()
    return ws
