"""Retarget asMagic 2D hand tracking onto a gripper or a Leap Hand.

asMagic's ``Phone.HandPoseFrame`` (received with
``asmagic.HandPoseDataSubscriber``) contains up to 21 named joints per hand
in normalized, unrotated 2D image coordinates plus confidence.  There is no
depth, so the robot console only uses the stream to drive *end-effector
closure*:

* A two-finger gripper is driven by a scalar human-hand openness value
  (0 = closed, 1 = open).
* A Leap Hand is driven by per-finger flexion deltas relative to the
  finger pose captured when hand teleoperation starts.  Index, middle and
  ring fingers drive MCP / PIP / DIP flexion; the thumb drives CMC / MCP /
  IPL flexion and thumb opposition.  The three Leap ``rot`` (splay) joints
  are deliberately left to the manual sliders because 2D joints do not
  give a reliable splay sign.

All angles here are measured in the image plane.  That keeps the mapping
independent of where the hand appears or how the camera is rotated, and
it is why the Leap mapping is relative to a baseline: a straight human
finger maps to a straight robot finger even when the 2D projection adds a
constant offset.
"""

from __future__ import annotations

import math
from dataclasses import dataclass, field
from typing import Any, Mapping, Optional, Sequence


HAND_JOINT_NAMES = (
    "wrist",
    "thumb_cmc", "thumb_mp", "thumb_ip", "thumb_tip",
    "index_mcp", "index_pip", "index_dip", "index_tip",
    "middle_mcp", "middle_pip", "middle_dip", "middle_tip",
    "ring_mcp", "ring_pip", "ring_dip", "ring_tip",
    "little_mcp", "little_pip", "little_dip", "little_tip",
)

HAND_FINGERS = ("thumb", "index", "middle", "ring", "little")
LEAP_FINGERS = ("thumb", "index", "middle", "ring")

HAND_CONFIDENCE_MIN = 0.4
JOINT_CONFIDENCE_MIN = 0.3
# Automatic hand subjects may be shown in a non-open pose when a session
# starts.  Relaxing the baseline toward any more-extended pose lets the hand
# calibrate itself as soon as the user opens it, without a manual reset.
BASELINE_RELAX_DEG = 2.0
BASELINE_RELAX_OPENNESS = 0.02

# Human flexion (degrees) that corresponds to a fully curled robot joint.
# A 2D projection rarely reaches anatomical maxima, and the Leap joints have
# generous positive ranges, so these are intentionally a little optimistic.
HUMAN_FULL_FLEX_DEG: dict[tuple[str, str], float] = {
    ("index", "mcp"): 85.0,
    ("index", "pip"): 100.0,
    ("index", "dip"): 75.0,
    ("middle", "mcp"): 85.0,
    ("middle", "pip"): 100.0,
    ("middle", "dip"): 75.0,
    ("ring", "mcp"): 85.0,
    ("ring", "pip"): 100.0,
    ("ring", "dip"): 75.0,
    ("thumb", "cmc"): 55.0,
    ("thumb", "mp"): 65.0,
    ("thumb", "ip"): 75.0,
}

# Positive flexion travel (radians) of each driven Leap joint.  They match
# the joint ranges in mujoco_menagerie/leap_hand/right_hand.xml; the rest
# pose of the hand is joint angle 0.
LEAP_FLEX_LIMITS: dict[tuple[str, str], float] = {
    ("index", "mcp"): 2.23,
    ("index", "pip"): 1.885,
    ("index", "dip"): 2.042,
    ("middle", "mcp"): 2.23,
    ("middle", "pip"): 1.885,
    ("middle", "dip"): 2.042,
    ("ring", "mcp"): 2.23,
    ("ring", "pip"): 1.885,
    ("ring", "dip"): 2.042,
    ("thumb", "cmc"): 2.094,
    ("thumb", "axl"): 2.094,
    ("thumb", "mcp"): 2.443,
    ("thumb", "ipl"): 1.88,
}

# What a human finger joint drives on the robot.  The human thumb MP joint
# maps to the Leap thumb MCP; human thumb IP maps to Leap thumb IPL.
LEAP_HUMAN_JOINTS: dict[str, tuple[tuple[str, str], ...]] = {
    "index": (("mcp", "mcp"), ("pip", "pip"), ("dip", "dip")),
    "middle": (("mcp", "mcp"), ("pip", "pip"), ("dip", "dip")),
    "ring": (("mcp", "mcp"), ("pip", "pip"), ("dip", "dip")),
    "thumb": (("cmc", "cmc"), ("mp", "mcp"), ("ip", "ipl")),
}

# Openness thresholds (ratios are relative to the wrist-to-middle-MCP palm
# length).  An open hand has a thumb/index tip gap of roughly 1.0-1.3 palm
# lengths and fingertips about 1.5-1.8 palm lengths from the wrist; a closed
# fist has a gap near 0.3 and fingertips near 1.0.
GAP_CLOSED = 0.22
GAP_OPEN = 1.24
EXT_CLOSED = 0.80
EXT_OPEN = 1.85


def _finite(value: Any) -> Optional[float]:
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    return number if math.isfinite(number) else None


def _clamp(value: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, value))


def _point(value: Any) -> Optional[tuple[float, float]]:
    """Read one ``[x, y, confidence]`` (or dict) joint and gate confidence."""
    if value is None:
        return None
    if isinstance(value, Mapping):
        x = _finite(value.get("x"))
        y = _finite(value.get("y"))
        confidence = _finite(value.get("confidence", 1.0))
    elif isinstance(value, Sequence) and not isinstance(value, (str, bytes)):
        if len(value) < 2:
            return None
        x = _finite(value[0])
        y = _finite(value[1])
        confidence = _finite(value[2]) if len(value) >= 3 else 1.0
    else:
        return None
    if x is None or y is None or confidence is None:
        return None
    if confidence < JOINT_CONFIDENCE_MIN:
        return None
    return x, y


def _sub(a: tuple[float, float], b: tuple[float, float]) -> tuple[float, float]:
    return a[0] - b[0], a[1] - b[1]


def _length(vector: tuple[float, float]) -> float:
    return math.hypot(vector[0], vector[1])


def _bend_deg(
    joints: Mapping[str, tuple[float, float]],
    base: str,
    middle: str,
    end: str,
) -> Optional[float]:
    """Unsigned angle at ``middle`` between its two finger segments."""
    a, b, c = joints.get(base), joints.get(middle), joints.get(end)
    if a is None or b is None or c is None:
        return None
    v1 = _sub(b, a)
    v2 = _sub(c, b)
    n1, n2 = _length(v1), _length(v2)
    if n1 < 1e-6 or n2 < 1e-6:
        return None
    cosine = max(-1.0, min(1.0, (v1[0] * v2[0] + v1[1] * v2[1]) / (n1 * n2)))
    return math.degrees(math.acos(cosine))


def finger_angles(joints: Mapping[str, tuple[float, float]]) -> dict[str, dict[str, Optional[float]]]:
    """Return flexion angles in degrees for the four tracked human fingers."""
    angles: dict[str, dict[str, Optional[float]]] = {}
    for finger in ("index", "middle", "ring", "little"):
        angles[finger] = {
            "mcp": _bend_deg(joints, "wrist", f"{finger}_mcp", f"{finger}_pip"),
            "pip": _bend_deg(joints, f"{finger}_mcp", f"{finger}_pip", f"{finger}_dip"),
            "dip": _bend_deg(joints, f"{finger}_pip", f"{finger}_dip", f"{finger}_tip"),
        }
    angles["thumb"] = {
        "cmc": _bend_deg(joints, "wrist", "thumb_cmc", "thumb_mp"),
        "mp": _bend_deg(joints, "thumb_cmc", "thumb_mp", "thumb_ip"),
        "ip": _bend_deg(joints, "thumb_mp", "thumb_ip", "thumb_tip"),
    }
    return angles


def hand_openness(joints: Mapping[str, tuple[float, float]]) -> Optional[float]:
    """A 0..1 human-hand openness (1 = open hand, 0 = closed / pinch).

    Uses the thumb-to-index tip gap and average fingertip extension relative
    to the palm length, so the result does not depend on hand size, image
    resolution or position.
    """
    wrist = joints.get("wrist")
    palm_point = joints.get("middle_mcp")
    if wrist is None or palm_point is None:
        return None
    palm = _length(_sub(palm_point, wrist))
    if palm < 1e-6:
        return None

    gap: Optional[float] = None
    thumb_tip, index_tip = joints.get("thumb_tip"), joints.get("index_tip")
    if thumb_tip is not None and index_tip is not None:
        gap = _clamp(
            (_length(_sub(thumb_tip, index_tip)) / palm - GAP_CLOSED)
            / (GAP_OPEN - GAP_CLOSED),
            0.0, 1.0,
        )

    extensions = []
    for finger in ("index", "middle", "ring", "little"):
        tip = joints.get(f"{finger}_tip")
        if tip is not None:
            extensions.append(_length(_sub(tip, wrist)) / palm)
    extension = None
    if extensions:
        mean = sum(extensions) / len(extensions)
        extension = _clamp((mean - EXT_CLOSED) / (EXT_OPEN - EXT_CLOSED), 0.0, 1.0)

    if gap is None and extension is None:
        return None
    if gap is None:
        return extension
    if extension is None:
        return gap
    return 0.6 * gap + 0.4 * extension


@dataclass
class HandObservation:
    side: str
    confidence: float
    joints: dict[str, tuple[float, float]] = field(default_factory=dict)
    angles: dict[str, dict[str, Optional[float]]] = field(default_factory=dict)
    openness: Optional[float] = None


def _observation(hand_payload: Any, side: str) -> Optional[HandObservation]:
    if not isinstance(hand_payload, Mapping):
        return None
    confidence = _finite(hand_payload.get("confidence", 0.0))
    if confidence is None or confidence < HAND_CONFIDENCE_MIN:
        return None
    raw_joints = hand_payload.get("joints")
    if not isinstance(raw_joints, Mapping):
        return None
    joints: dict[str, tuple[float, float]] = {}
    for name in HAND_JOINT_NAMES:
        point = _point(raw_joints.get(name))
        if point is not None:
            joints[name] = point
    if "wrist" not in joints:
        return None
    return HandObservation(
        side=side,
        confidence=confidence,
        joints=joints,
        angles=finger_angles(joints),
        openness=hand_openness(joints),
    )


def _pick_hand(
    payload: Any,
    preference: str = "auto",
    robot_side: Optional[str] = None,
) -> Optional[HandObservation]:
    """Pick an anatomical hand from a hand payload.

    ``preference`` is ``auto``, ``left`` or ``right``.  In automatic mode a
    dexterous hand prefers the matching human hand; a gripper prefers the
    right hand, then the left.  Explicit choices never fall back.
    """
    if not isinstance(payload, Mapping):
        return None
    observations = {}
    for side in ("left", "right"):
        observation = _observation(payload.get(side), side)
        if observation is not None:
            observations[side] = observation
    if not observations:
        return None
    if preference in ("left", "right"):
        return observations.get(preference)
    if robot_side in observations:
        return observations[robot_side]
    return observations.get("right") or observations.get("left")


@dataclass
class HandResult:
    side: str
    openness: Optional[float]
    fingers: dict[str, dict[str, float]] = field(default_factory=dict)
    curls: dict[str, float] = field(default_factory=dict)


class HandRetargeter:
    """Stateful retargeter for one hand teleoperation session.

    ``start`` picks a hand and records finger baselines; ``update`` keeps
    using that same anatomical side so the robot does not jump when the
    other hand enters the frame.  The state is intentionally small and
    serialisable-adjacent, which keeps the model-side integration easy to
    test without a real iPhone.
    """

    def __init__(
        self,
        kind: str,
        *,
        robot_side: Optional[str] = None,
        gripper_open_percent: float = 100.0,
        preference: str = "auto",
    ) -> None:
        if kind not in ("gripper", "dexterous"):
            raise ValueError(f"unsupported hand kind: {kind}")
        if preference not in ("auto", "left", "right"):
            raise ValueError(f"unsupported hand preference: {preference}")
        self.kind = kind
        self.robot_side = robot_side if robot_side in ("left", "right") else None
        self.gripper_open_percent = float(gripper_open_percent)
        self.preference = preference
        self.side: Optional[str] = None
        self._baseline_angles: dict[tuple[str, str], float] = {}
        self._baseline_openness: Optional[float] = None

    def start(self, payload: Any) -> Optional[HandResult]:
        observation = _pick_hand(payload, self.preference, self.robot_side)
        if observation is None:
            return None
        self.side = observation.side
        self._baseline_angles = {}
        for finger in LEAP_FINGERS:
            for human_joint, _leap_joint in LEAP_HUMAN_JOINTS[finger]:
                angle = observation.angles[finger].get(human_joint)
                if angle is not None:
                    self._baseline_angles[(finger, human_joint)] = angle
        self._baseline_openness = observation.openness
        return self._result(observation)

    def update(self, payload: Any) -> Optional[HandResult]:
        if self.side is None:
            return None
        observation = _observation(payload.get(self.side) if isinstance(payload, Mapping) else None, self.side)
        if observation is None:
            return None
        return self._result(observation)

    def _result(self, observation: HandObservation) -> HandResult:
        result = HandResult(side=observation.side, openness=observation.openness)
        if self.kind != "dexterous":
            return result
        for finger in LEAP_FINGERS:
            targets: dict[str, float] = {}
            curls: list[float] = []
            for human_joint, leap_joint in LEAP_HUMAN_JOINTS[finger]:
                current = observation.angles[finger].get(human_joint)
                if current is None:
                    continue
                baseline = self._baseline_angles.get((finger, human_joint))
                if baseline is None or current < baseline - BASELINE_RELAX_DEG:
                    # Either the joint became usable after start, or the user
                    # opened the hand further than before.  Use this more
                    # extended pose as the new zero instead of saturating the
                    # robot finger.
                    self._baseline_angles[(finger, human_joint)] = current
                    baseline = current
                delta = max(0.0, current - baseline)
                full = HUMAN_FULL_FLEX_DEG[(finger, human_joint)]
                curl = _clamp(delta / full, 0.0, 1.0)
                targets[leap_joint] = curl * LEAP_FLEX_LIMITS[(finger, leap_joint)]
                curls.append(curl)
            if finger == "thumb":
                # Thumb opposition is driven by how much the hand has closed
                # relative to the enabled pose.  Thumb-index gap and finger
                # extension both contribute to ``openness``.
                if observation.openness is not None:
                    if self._baseline_openness is None:
                        self._baseline_openness = observation.openness
                    elif observation.openness > self._baseline_openness + BASELINE_RELAX_OPENNESS:
                        self._baseline_openness = observation.openness
                    closure = _clamp(
                        (self._baseline_openness - observation.openness)
                        / max(self._baseline_openness, 0.35),
                        0.0, 1.0,
                    )
                    targets["axl"] = closure * LEAP_FLEX_LIMITS[("thumb", "axl")]
                    curls.append(closure)
            if targets:
                result.fingers[finger] = targets
            if curls:
                result.curls[finger] = max(curls)
        return result


def gripper_target_percent(openness: Optional[float], open_percent: float) -> Optional[float]:
    """Map 0..1 hand openness to the model's gripper slider percentage.

    ``open_percent`` is the slider value at which the physical gripper is
    fully open (100 for SO-ARM100 / SO101 / reBot, 0 for Robotiq, verified
    from the Menagerie joint ranges and pad separation).
    """
    if openness is None:
        return None
    open_percent = float(open_percent)
    closed_percent = 100.0 - open_percent
    return _clamp(closed_percent + openness * (open_percent - closed_percent), 0.0, 100.0)


# --------------------------------------------------------------------------- #
# Synthetic hand frames for --demo and tests
# --------------------------------------------------------------------------- #
def _rotate(vector: tuple[float, float], degrees: float) -> tuple[float, float]:
    """Rotate in screen coordinates (x right, y down); positive = clockwise."""
    radians = math.radians(degrees)
    cosine, sine = math.cos(radians), math.sin(radians)
    x, y = vector
    return x * cosine - y * sine, x * sine + y * cosine


def _normalize(vector: tuple[float, float]) -> tuple[float, float]:
    length = _length(vector)
    if length < 1e-9:
        return 0.0, -1.0
    return vector[0] / length, vector[1] / length


_SYNTHETIC_LENGTHS = {
    "index": (0.058, 0.040, 0.030),
    "middle": (0.063, 0.044, 0.032),
    "ring": (0.058, 0.040, 0.030),
    "little": (0.048, 0.033, 0.025),
}
_SYNTHETIC_X = {"index": -0.040, "middle": -0.008, "ring": 0.024, "little": 0.052}


def _synthetic_hand(
    center_x: float,
    *,
    openness: float,
    mirror: bool,
    side: str,
) -> dict[str, Any]:
    """Build a plausible 21-joint 2D hand that opens/closes with ``openness``.

    The geometry is generated in a palm-centered frame and then mirrored for
    the left hand.  Finger flexion is applied in the image plane so the same
    angle extraction code can drive the demo just like a real hand stream.
    """
    openness = _clamp(float(openness), 0.0, 1.0)
    closure = 1.0 - openness
    wrist = (0.0, 0.0)
    mcp_y = -0.150
    joints: dict[str, tuple[float, float]] = {"wrist": wrist}

    def mirror_point(point: tuple[float, float]) -> tuple[float, float]:
        return (-point[0] if mirror else point[0], point[1])

    # Fingers.
    for finger, x in _SYNTHETIC_X.items():
        mcp = (x, mcp_y)
        base = _normalize((mcp[0] - wrist[0], mcp[1] - wrist[1]))
        side_sign = 1.0 if x <= 0.0 else -1.0
        mcp_flex = 78.0 * closure
        pip_flex = 95.0 * closure
        dip_flex = 70.0 * closure
        joints[f"{finger}_mcp"] = mcp
        direction = _rotate(base, side_sign * mcp_flex)
        pip = (mcp[0] + direction[0] * _SYNTHETIC_LENGTHS[finger][0],
               mcp[1] + direction[1] * _SYNTHETIC_LENGTHS[finger][0])
        joints[f"{finger}_pip"] = pip
        direction = _rotate(base, side_sign * (mcp_flex + pip_flex))
        dip = (pip[0] + direction[0] * _SYNTHETIC_LENGTHS[finger][1],
               pip[1] + direction[1] * _SYNTHETIC_LENGTHS[finger][1])
        joints[f"{finger}_dip"] = dip
        direction = _rotate(base, side_sign * (mcp_flex + pip_flex + dip_flex))
        tip = (dip[0] + direction[0] * _SYNTHETIC_LENGTHS[finger][2],
               dip[1] + direction[1] * _SYNTHETIC_LENGTHS[finger][2])
        joints[f"{finger}_tip"] = tip

    # Thumb chain.  It starts near the wrist on the index side and swings
    # toward the curled index finger as the hand closes.
    thumb_base = (-0.058, -0.040)
    base = _normalize((thumb_base[0] - wrist[0], thumb_base[1] - wrist[1]))
    cmc_flex = 35.0 * closure
    mp_flex = 55.0 * closure
    ip_flex = 65.0 * closure
    joints["thumb_cmc"] = thumb_base
    direction = _rotate(base, cmc_flex)
    mp = (thumb_base[0] + direction[0] * 0.048,
          thumb_base[1] + direction[1] * 0.048)
    joints["thumb_mp"] = mp
    direction = _rotate(base, cmc_flex + mp_flex)
    ip = (mp[0] + direction[0] * 0.036, mp[1] + direction[1] * 0.036)
    joints["thumb_ip"] = ip
    direction = _rotate(base, cmc_flex + mp_flex + ip_flex)
    tip = (ip[0] + direction[0] * 0.028, ip[1] + direction[1] * 0.028)
    joints["thumb_tip"] = tip

    # Place the palm in normalized image coordinates (origin top-left).
    placed = {}
    for name, (x, y) in joints.items():
        px, py = mirror_point((x, y))
        placed[name] = [
            round(center_x + px + 0.0, 5),
            round(0.80 + py, 5),
            0.97,
        ]
    return {
        "confidence": 0.97,
        "side": side,
        "joints": placed,
    }


def synthetic_hand_frame(
    openness: float = 1.0,
    *,
    sides: Sequence[str] = ("left", "right"),
    image_width: int = 640,
    image_height: int = 480,
) -> dict[str, Any]:
    """Return a hand-frame payload with a left and/or right synthetic hand.

    Both hands share the same openness.  This is what ``--demo`` serves over
    ``/ws?streams=hand`` so the console can be evaluated without an iPhone.
    """
    frame: dict[str, Any] = {
        "image": {
            "width": int(image_width),
            "height": int(image_height),
            "orientation": "up",
        },
        "unknown_hand_count": 0,
    }
    centers = {"left": 0.30, "right": 0.70}
    for side in sides:
        if side not in centers:
            continue
        frame[side] = _synthetic_hand(
            centers[side],
            openness=openness,
            mirror=side == "left",
            side=side,
        )
    return frame
