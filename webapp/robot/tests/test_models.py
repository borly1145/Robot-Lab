"""Backend integrity tests for all robot scenes.

Run:
    .venv/bin/python -m unittest webapp.robot.tests.test_models
"""

from __future__ import annotations

import math
import sys
import time
import types
import unittest
from pathlib import Path

import numpy as np

WEBAPP_DIR = Path(__file__).resolve().parents[2]
if str(WEBAPP_DIR) not in sys.path:
    sys.path.insert(0, str(WEBAPP_DIR))

import mujoco  # noqa: E402

from arm_console import (  # noqa: E402
    ITEMS,
    MODEL_SPECS,
    RobotWorker,
    _view_basis,
    public_catalog,
)
from hand_retarget import (  # noqa: E402
    HandRetargeter,
    gripper_target_percent,
    synthetic_hand_frame,
)
import server as web_server  # noqa: E402


class RobotSceneTests(unittest.TestCase):
    def test_every_scene_loads_and_supports_controls(self):
        self.assertEqual(set(MODEL_SPECS), {item["id"] for item in ITEMS})
        worker = RobotWorker()
        try:
            for model_id in MODEL_SPECS:
                with self.subTest(model=model_id):
                    worker.command({"type": "load", "model": model_id, "width": 640, "height": 480})
                    event = worker.tick()
                    self.assertEqual(event["type"], "model", event)
                    meta = event["meta"]
                    self.assertGreaterEqual(len(meta["controls"]), 1)
                    self.assertGreater(meta["core"]["mass"], 0)
                    self.assertEqual(len(worker._highlight_sets), len(meta["controls"]))
                    self.assertTrue(all(worker._highlight_sets), "every joint must highlight a part")

                    # Selecting a joint must recolor at least one geom.
                    worker.command({"type": "select", "index": 0})
                    frame = worker.tick()
                    self.assertEqual(frame["type"], "frame")
                    self.assertEqual(frame["state"]["selected"], 0)
                    self.assertTrue(worker._highlighted_ids)
                    self.assertIsNotNone(frame["state"]["ee"]["position"])

                    # The /ws batch restore path.
                    values = [control["value"] for control in meta["controls"]]
                    expected = [float(value) for value in values]
                    worker.command({"type": "controls", "values": values})
                    worker.tick()
                    for index, value in enumerate(expected):
                        self.assertAlmostEqual(worker._controls[index].value, value, places=2)

                    # Attachments keep the parent rail identity while exposing
                    # the composed scene's actual controls.
                    if model_id.startswith("ur5e_"):
                        self.assertEqual(meta["itemId"], "ur5e", model_id)
                        self.assertEqual(meta["categoryLabel"], "末端装配")
                    else:
                        self.assertEqual(meta["itemId"], model_id)
        finally:
            worker.close()

    def test_catalog_separates_ur5e_attachments_from_rail(self):
        catalog = public_catalog()
        self.assertEqual(len(catalog["items"]), 7)
        self.assertEqual(
            {item["id"] for item in catalog["items"]},
            {"so_arm100", "so101", "rebot_devarm", "ur5e",
             "robotiq_2f85", "leap_hand_right", "leap_hand_left"},
        )
        ur5e = next(item for item in catalog["items"] if item["id"] == "ur5e")
        attachments = {entry["modelId"]: entry["label"] for entry in ur5e["attachments"]}
        self.assertEqual(attachments, {
            "ur5e": "无末端",
            "ur5e_robotiq": "Robotiq 2F-85",
            "ur5e_leap": "Leap Hand · 右",
            "ur5e_leap_left": "Leap Hand · 左",
        })
        for model_id in attachments:
            self.assertIn(model_id, MODEL_SPECS)

    def test_teleop_flags_for_arm_and_standalone_models(self):
        worker = RobotWorker()
        try:
            expected = {
                "so_arm100": (True, False),
                "so101": (True, False),
                "rebot_devarm": (True, True),
                "ur5e": (True, True),
                "ur5e_robotiq": (True, True),
                "ur5e_leap": (True, True),
                "ur5e_leap_left": (True, True),
                "robotiq_2f85": (False, False),
                "leap_hand_right": (False, False),
                "leap_hand_left": (False, False),
            }
            for model_id, (available, orientation) in expected.items():
                with self.subTest(model=model_id):
                    worker.command({"type": "load", "model": model_id, "width": 320, "height": 240})
                    event = worker.tick()
                    self.assertEqual(event["type"], "model", event)
                    teleop = event["meta"]["teleop"]
                    self.assertEqual(teleop["available"], available)
                    self.assertEqual(teleop["orientationAvailable"], orientation)
        finally:
            worker.close()

    def test_integrated_arms_reset_to_teleop_ready_pose(self):
        """OpenArm / SO101 / reBot must not reset to their shipped singular pose."""
        worker = RobotWorker()
        try:
            for model_id in ("so_arm100", "so101", "rebot_devarm"):
                with self.subTest(model=model_id):
                    worker.command({"type": "load", "model": model_id, "width": 320, "height": 240})
                    event = worker.tick()
                    self.assertEqual(event["type"], "model")
                    home = MODEL_SPECS[model_id]["home"]
                    actual = [
                        math.degrees(float(worker._data.qpos[entry["qpos_index"]]))
                        for entry in worker._teleop_arm
                    ]
                    for got, want in zip(actual, home):
                        self.assertAlmostEqual(got, want, places=1)
                    # Keep a usable distance from the kinematic singularities.
                    jacp, _ = worker._ee_jacobians(worker._data)
                    dofs = [entry["dof_index"] for entry in worker._teleop_arm]
                    singular = np.linalg.svd(jacp[:, dofs], compute_uv=False)
                    self.assertGreater(float(singular[-1]), 0.07,
                                       f"{model_id} reset pose is nearly singular: {singular}")
        finally:
            worker.close()

    def test_integrated_arms_teleop_direction_matches_phone(self):
        """Phone right/up/back must move OpenArm / SO101 / reBot the same way.

        UR5e has a bent, well-conditioned home pose; the integrated arms used
        to start at a singular pose and then slide sideways when a commanded
        direction was close to their reach limit.  This is the regression for
        that.
        """
        worker = RobotWorker()
        try:
            basis = _view_basis(135.0, -20.0)
            identity = {"position": [0.0, 0.0, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]}
            for model_id in ("so_arm100", "so101", "rebot_devarm"):
                with self.subTest(model=model_id):
                    worker.command({"type": "load", "model": model_id, "width": 320, "height": 240})
                    worker.tick()
                    for direction in ((1.0, 0.0, 0.0), (0.0, 1.0, 0.0), (0.0, 0.0, 1.0)):
                        worker.command({
                            "type": "teleop_start", "pose": identity,
                            "scale": 1.0, "followOrientation": False,
                        })
                        worker.tick()
                        start = np.asarray(worker._ee_pose(worker._data)[0]).copy()
                        desired = basis @ (np.asarray(direction) * 0.12)
                        worker.command({
                            "type": "teleop_update",
                            "pose": {"position": (basis.T @ desired).tolist(),
                                     "quaternion": [0.0, 0.0, 0.0, 1.0]},
                            "scale": 1.0, "followOrientation": False,
                        })
                        for _ in range(30):
                            time.sleep(0.03)
                            worker.tick()
                        actual = np.asarray(worker._ee_pose(worker._data)[0]) - start
                        cosine = float(np.dot(actual, desired) / max(
                            float(np.linalg.norm(actual)) * float(np.linalg.norm(desired)), 1e-9
                        ))
                        self.assertGreater(
                            cosine, math.cos(math.radians(10.0)),
                            f"{model_id} moved {actual} for a phone move along {direction}",
                        )
                        worker.command({"type": "teleop_stop"})
                        worker.tick()
        finally:
            worker.close()

    def test_six_dof_teleop_keeps_position_at_a_singular_pose(self):
        """A 6D solve must not trade the phone's direction for tool orientation."""
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "rebot_devarm", "width": 320, "height": 240})
            worker.tick()
            # Go back to the shipped straight pose: a wrist singularity.
            for entry in worker._teleop_arm:
                worker._data.qpos[entry["qpos_index"]] = 0.0
                actuator = worker._controls[entry["control_index"]].actuators[0]
                worker._data.ctrl[actuator] = 0.0
                worker._controls[entry["control_index"]].value = 0.0
            mujoco.mj_forward(worker._model, worker._data)

            basis = _view_basis(135.0, -20.0)
            identity = {"position": [0.0, 0.0, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]}
            for direction in ((1.0, 0.0, 0.0), (0.0, 1.0, 0.0), (0.0, 0.0, 1.0)):
                worker.command({
                    "type": "teleop_start", "pose": identity,
                    "scale": 1.0, "followOrientation": False,
                })
                worker.tick()
                start = np.asarray(worker._ee_pose(worker._data)[0]).copy()
                desired = basis @ (np.asarray(direction) * 0.12)
                worker.command({
                    "type": "teleop_update",
                    "pose": {"position": (basis.T @ desired).tolist(),
                             "quaternion": [0.0, 0.0, 0.0, 1.0]},
                    "scale": 1.0, "followOrientation": False,
                })
                for _ in range(30):
                    time.sleep(0.03)
                    worker.tick()
                actual = np.asarray(worker._ee_pose(worker._data)[0]) - start
                cosine = float(np.dot(actual, desired) / max(
                    float(np.linalg.norm(actual)) * float(np.linalg.norm(desired)), 1e-9
                ))
                self.assertGreater(cosine, math.cos(math.radians(10.0)),
                                   f"singular reBot moved {actual} for direction {direction}")
                worker.command({"type": "teleop_stop"})
                worker.tick()
        finally:
            worker.close()

    def test_leap_hand_wrist_mount_is_ergonomic(self):
        """The Leap hand must attach at its wrist, fingers following the arm."""
        model_root = WEBAPP_DIR.parent / "mujoco_menagerie"
        for model_id in ("ur5e_leap", "ur5e_leap_left"):
            with self.subTest(model=model_id):
                scene = model_root / MODEL_SPECS[model_id]["scene"]
                model = mujoco.MjModel.from_xml_path(str(scene))
                data = mujoco.MjData(model)
                mujoco.mj_forward(model, data)

                palm = model.body("lh_palm").id
                flange = data.site_xpos[model.site("attachment_site").id]
                gesture_rotation = data.site_xmat[model.site("attachment_site").id].reshape(3, 3)
                palm_position = data.xpos[palm]
                palm_rotation = data.xmat[palm].reshape(3, 3)

                # The proximal palm face (wrist end) is at local -x.
                geom_id = model.geom("lh_palm_visual").id
                mesh_id = int(model.geom_dataid[geom_id])
                start = int(model.mesh_vertadr[mesh_id])
                count = int(model.mesh_vertnum[mesh_id])
                vertices = model.mesh_vert[start:start + count]
                world_vertices = (
                    data.geom_xmat[geom_id].reshape(3, 3) @ vertices.T
                ).T + data.geom_xpos[geom_id]
                local_vertices = (palm_rotation.T @ (world_vertices - palm_position).T).T
                wrist_vertices = local_vertices[np.abs(local_vertices[:, 0] - local_vertices[:, 0].min()) < 1e-4]
                wrist_center = wrist_vertices.mean(0)
                wrist_world = palm_position + palm_rotation @ wrist_center
                np.testing.assert_allclose(
                    wrist_world, flange, atol=1e-5,
                    err_msg=f"{model_id} wrist face should sit on the UR5e flange",
                )

                # Fingers point along tool +z (the arm), and the dorsal palm
                # normal follows tool +y so the hand hangs like a human hand.
                np.testing.assert_allclose(palm_rotation[:, 0], gesture_rotation[:, 2], atol=1e-5)
                np.testing.assert_allclose(palm_rotation[:, 2], gesture_rotation[:, 1], atol=1e-5)
                self.assertEqual(model.body(model.body_parentid[palm]).name, "wrist_3_link")

    def test_day_theme_switches_studio_and_restores(self):
        """The day/night switch must change the actual studio render."""
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "so101", "width": 320, "height": 240})
            worker.tick()
            dark_sky = np.array(worker._model.tex(0).data, copy=True)
            dark_floor = np.array(worker._model.tex(1).data, copy=True)
            worker.command({"type": "theme", "value": "light"})
            frame = worker.tick()
            self.assertEqual(worker._theme, "light")
            self.assertEqual(frame["type"], "frame")
            self.assertIsNotNone(worker._renderer)
            light_sky = np.array(worker._model.tex(0).data, copy=True)
            light_floor = np.array(worker._model.tex(1).data, copy=True)
            self.assertGreater(float(light_sky.mean()), float(dark_sky.mean()) + 80.0)
            self.assertGreater(float(light_floor.mean()), float(dark_floor.mean()) + 60.0)

            worker.command({"type": "theme", "value": "dark"})
            frame = worker.tick()
            self.assertEqual(worker._theme, "dark")
            np.testing.assert_allclose(worker._model.tex(0).data, dark_sky)
            np.testing.assert_allclose(worker._model.tex(1).data, dark_floor)
        finally:
            worker.close()

    def test_ar_pose_teleop_moves_end_effector_not_one_slider(self):
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "ur5e", "width": 640, "height": 480})
            worker.tick()
            frame = worker.tick()
            start_position = frame["state"]["ee"]["position"]
            start_controls = [control["v"] for control in frame["state"]["controls"]]
            identity = {"position": [0.0, 0.0, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]}
            worker.command({
                "type": "teleop_start",
                "pose": identity,
                "scale": 1.0,
                "followOrientation": False,
            })
            frame = worker.tick()
            self.assertTrue(frame["state"]["teleop"]["active"])
            self.assertEqual(frame["state"]["teleop"]["followOrientation"], False)

            worker.command({
                "type": "teleop_update",
                "pose": {"position": [0.08, 0.0, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]},
                "scale": 1.0,
                "followOrientation": False,
            })
            for _ in range(34):
                time.sleep(0.03)
                frame = worker.tick()
            target = frame["state"]["teleop"]["target"]["position"]
            expected = np.asarray(_view_basis(135.0, -20.0)) @ np.array([0.08, 0.0, 0.0])
            for got, want, base in zip(target, expected, start_position):
                self.assertAlmostEqual(float(got), float(base) + float(want), places=3)

            end_position = frame["state"]["ee"]["position"]
            displacement = [end - start for end, start in zip(end_position, start_position)]
            self.assertGreater(displacement[0] + displacement[1], 0.03,
                               f"end effector moved only {displacement}")
            # The IK must drive every arm joint target, not just the selected one.
            changed = sum(
                1 for index, before in enumerate(start_controls)
                if abs(worker._controls[index].value - before) > 0.5
            )
            self.assertGreaterEqual(changed, 2, "teleop should change multiple arm joints")

            # Manual arm sliders are ignored while the end effector is active.
            worker.command({"type": "control", "index": 1, "value": 12.3})
            worker.command({"type": "teleop_stop"})
            frame = worker.tick()
            self.assertFalse(frame["state"]["teleop"]["active"])
        finally:
            worker.close()

    def test_teleop_orientation_follow_and_stop(self):
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "ur5e", "width": 640, "height": 480})
            worker.tick()
            frame = worker.tick()
            start_yaw = frame["state"]["ee"]["rpy"][2]
            identity = {"position": [0.0, 0.0, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]}
            worker.command({
                "type": "teleop_start",
                "pose": identity,
                "scale": 1.0,
                "followOrientation": True,
            })
            worker.tick()
            yaw = 0.24
            worker.command({
                "type": "teleop_update",
                "pose": {
                    "position": [0.0, 0.0, 0.0],
                    "quaternion": [0.0, math.sin(yaw / 2.0), 0.0, math.cos(yaw / 2.0)],
                },
                "scale": 1.0,
                "followOrientation": True,
            })
            for _ in range(38):
                time.sleep(0.03)
                frame = worker.tick()
            target_yaw = frame["state"]["teleop"]["target"]["rpy"][2]
            self.assertGreater(abs(target_yaw - start_yaw), 8.0,
                               f"phone yaw should rotate the end effector target: {target_yaw}")
            self.assertTrue(frame["state"]["teleop"]["active"])

            worker.command({"type": "teleop_stop"})
            frame = worker.tick()
            self.assertFalse(frame["state"]["teleop"]["active"])
            self.assertIsNone(frame["state"]["teleop"]["target"])

            worker.command({"type": "teleop_start", "pose": identity, "scale": 1.0,
                            "followOrientation": True})
            worker.tick()
            worker.command({"type": "pause", "value": True})
            worker.tick()
            self.assertFalse(worker._teleop_active, "pause must stop AR teleop")
        finally:
            worker.close()

    def test_phone_control_frame_matches_initial_site_camera(self):
        azimuth = math.radians(135.0)
        elevation = math.radians(-20.0)
        forward = np.array([
            math.cos(azimuth) * math.cos(elevation),
            math.sin(azimuth) * math.cos(elevation),
            math.sin(elevation),
        ])
        right = np.cross(forward, [0.0, 0.0, 1.0])
        right = right / np.linalg.norm(right)
        up = np.cross(right, forward)
        basis = _view_basis(135.0, -20.0)
        np.testing.assert_allclose(basis @ np.array([1.0, 0.0, 0.0]), right, atol=1e-8)
        np.testing.assert_allclose(basis @ np.array([0.0, 1.0, 0.0]), up, atol=1e-8)
        # Phone forward is -Z; it must map into the camera's forward direction,
        # including the initial downward pitch rather than the horizontal plane.
        np.testing.assert_allclose(basis @ np.array([0.0, 0.0, -1.0]), forward, atol=1e-8)
        self.assertLess(float(forward[2]), -0.30)

        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "ur5e", "width": 320, "height": 240})
            worker.tick()
            # A user-rotated inspection view must not alter the teleop reference.
            worker.command({"type": "camera", "azimuth": 12.0, "elevation": -70.0})
            worker.tick()
            worker.command({
                "type": "teleop_start",
                "pose": {"position": [0.0, 0.0, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]},
                "scale": 1.0,
                "followOrientation": False,
            })
            worker.tick()
            np.testing.assert_allclose(worker._teleop_view_basis, basis, atol=1e-8)
        finally:
            worker.close()

    def test_teleop_motion_frame_base_tool_and_live_rebase(self):
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "ur5e", "width": 320, "height": 240})
            worker.tick()
            identity = {"position": [0.0, 0.0, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]}
            base_basis = _view_basis(0.0, 0.0)
            np.testing.assert_allclose(base_basis @ np.array([1.0, 0.0, 0.0]), [0.0, -1.0, 0.0], atol=1e-8)
            np.testing.assert_allclose(base_basis @ np.array([0.0, 1.0, 0.0]), [0.0, 0.0, 1.0], atol=1e-8)
            np.testing.assert_allclose(base_basis @ np.array([0.0, 0.0, -1.0]), [1.0, 0.0, 0.0], atol=1e-8)

            # Base / world motion frame: phone right/up/back map to -Y/+Z/-X.
            worker.command({
                "type": "teleop_start",
                "pose": identity,
                "frame": "base",
                "scale": 1.0,
                "followOrientation": False,
            })
            frame = worker.tick()
            self.assertEqual(frame["state"]["teleop"]["frame"], "base")
            np.testing.assert_allclose(worker._teleop_view_basis, base_basis, atol=1e-8)
            base_start = np.asarray(worker._teleop_ee_ref_position)
            worker.command({
                "type": "teleop_update",
                "pose": {"position": [0.08, 0.0, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]},
                "frame": "base",
                "scale": 1.0,
                "followOrientation": False,
            })
            for _ in range(34):
                time.sleep(0.03)
                frame = worker.tick()
            base_target = np.asarray(frame["state"]["teleop"]["target"]["position"])
            np.testing.assert_allclose(
                base_target, base_start + base_basis @ np.array([0.08, 0.0, 0.0]), atol=2e-3
            )

            # Orientation follows the same frame: phone yaw around its local
            # up axis becomes a base-frame rotation around world +Z.
            yaw = 0.24
            local_yaw = np.array([
                [math.cos(yaw), 0.0, math.sin(yaw)],
                [0.0, 1.0, 0.0],
                [-math.sin(yaw), 0.0, math.cos(yaw)],
            ])
            base_ref_rotation = np.asarray(worker._teleop_ee_ref_rotation).copy()
            worker.command({
                "type": "teleop_update",
                "pose": {
                    "position": [0.08, 0.0, 0.0],
                    "quaternion": [0.0, math.sin(yaw / 2.0), 0.0, math.cos(yaw / 2.0)],
                },
                "frame": "base",
                "scale": 1.0,
                "followOrientation": True,
            })
            for _ in range(34):
                time.sleep(0.03)
                frame = worker.tick()
            np.testing.assert_allclose(
                worker._teleop_target_rotation,
                base_basis @ local_yaw @ base_basis.T @ base_ref_rotation,
                atol=5e-3,
            )

            # Switching frames while teleoperation is active must rebase and
            # must not jump the target away from the current end effector.
            ee_position, ee_rotation = worker._ee_pose(worker._data)
            worker.command({
                "type": "teleop_update",
                "pose": {
                    "position": [0.08, 0.0, 0.0],
                    "quaternion": [0.0, math.sin(yaw / 2.0), 0.0, math.cos(yaw / 2.0)],
                },
                "frame": "tool",
                "scale": 1.0,
                "followOrientation": True,
            })
            worker.tick()
            np.testing.assert_allclose(worker._teleop_target_position, ee_position, atol=1e-6)
            np.testing.assert_allclose(worker._teleop_view_basis, ee_rotation, atol=1e-8)
            np.testing.assert_allclose(worker._teleop_ee_ref_rotation, ee_rotation, atol=1e-8)
            self.assertEqual(worker._teleop_frame, "tool")
            tool_start = np.asarray(worker._teleop_ee_ref_position)
            tool_basis = worker._teleop_view_basis.copy()
            worker.command({
                "type": "teleop_update",
                "pose": {
                    "position": [0.16, 0.0, 0.0],
                    "quaternion": [0.0, math.sin(yaw / 2.0), 0.0, math.cos(yaw / 2.0)],
                },
                "frame": "tool",
                "scale": 1.0,
                "followOrientation": False,
            })
            for _ in range(34):
                time.sleep(0.03)
                frame = worker.tick()
            tool_target = np.asarray(frame["state"]["teleop"]["target"]["position"])
            # The reference phone orientation is the yaw captured at the
            # tool-frame switch, so a world +X phone translation is rotated
            # into the phone reference frame before the tool basis applies.
            np.testing.assert_allclose(
                tool_target,
                tool_start + tool_basis @ local_yaw.T @ np.array([0.08, 0.0, 0.0]),
                atol=2e-3,
            )

            # Unknown frame names fall back to the original camera frame.
            worker.command({
                "type": "teleop_start",
                "pose": identity,
                "frame": "not-a-frame",
                "scale": 1.0,
                "followOrientation": False,
            })
            frame = worker.tick()
            self.assertEqual(frame["state"]["teleop"]["frame"], "camera")
            np.testing.assert_allclose(worker._teleop_view_basis, _view_basis(135.0, -20.0), atol=1e-8)
        finally:
            worker.close()

    def test_portrait_arkit_camera_axes_are_rotated_upright(self):
        """A portrait iPhone reports ARKit sensor axes (landscape); right is +local Y.

        Moving the phone physically right must therefore move the robot toward
        screen-right after applying the one-quarter image rotation, not screen-up.
        """
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "ur5e", "width": 640, "height": 480})
            worker.tick()
            frame = worker.tick()
            start_position = frame["state"]["ee"]["position"]
            identity = {"position": [0.0, 0.0, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]}
            worker.command({
                "type": "teleop_start",
                "pose": identity,
                "rotationTurns": 1,
                "scale": 1.0,
                "followOrientation": False,
            })
            worker.tick()
            worker.command({
                "type": "teleop_update",
                "pose": {"position": [0.0, 0.08, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]},
                "scale": 1.0,
                "followOrientation": False,
            })
            for _ in range(34):
                time.sleep(0.03)
                frame = worker.tick()
            target = frame["state"]["teleop"]["target"]["position"]
            expected = np.asarray(_view_basis(135.0, -20.0))[:, 0] * 0.08
            for got, want, base in zip(target, expected, start_position):
                self.assertAlmostEqual(float(got), float(base) + float(want), places=3)
        finally:
            worker.close()

    def test_coordinate_axes_are_injected_into_the_visual_scene(self):
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "so101", "width": 640, "height": 480})
            worker.tick()
            renderer = worker._renderer
            self.assertIsNotNone(renderer)
            renderer.update_scene(worker._data, camera=worker._camera)
            before = int(renderer.scene.ngeom)
            worker._add_scene_axes()
            after = int(renderer.scene.ngeom)
            self.assertGreaterEqual(after, before + 6, "world + tool axes should add six arrows")
            self.assertEqual(int(renderer.scene.geoms[before].type), int(mujoco.mjtGeom.mjGEOM_ARROW))

            worker.command({"type": "axes", "value": False})
            frame = worker.tick()
            self.assertFalse(frame["state"]["axes"])
            self.assertFalse(worker._axes_visible)
            worker.command({"type": "axes", "value": True})
            frame = worker.tick()
            self.assertTrue(frame["state"]["axes"])
        finally:
            worker.close()

    def test_unknown_model_is_reported(self):
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "missing", "width": 640, "height": 480})
            event = worker.tick()
            self.assertEqual(event["type"], "error")
            self.assertIn("missing", event["message"])
        finally:
            worker.close()


class HandTeleopTests(unittest.TestCase):
    """Gripper openness and Leap Hand flexion retargeting."""

    HAND_META = {
        "so_arm100": ("gripper", None, 100.0),
        "so101": ("gripper", None, 100.0),
        "rebot_devarm": ("gripper", None, 100.0),
        "ur5e": (None, None, None),
        "ur5e_robotiq": ("gripper", None, 0.0),
        "ur5e_leap": ("dexterous", "right", None),
        "ur5e_leap_left": ("dexterous", "left", None),
        "robotiq_2f85": ("gripper", None, 0.0),
        "leap_hand_right": ("dexterous", "right", None),
        "leap_hand_left": ("dexterous", "left", None),
    }

    def _pump_hand(self, worker, frame, ticks=20, dt=0.015):
        for _ in range(ticks):
            time.sleep(dt)
            worker.command({"type": "hand_teleop_update", "hand": frame})
            worker.tick()

    def test_hand_metadata_for_every_model(self):
        worker = RobotWorker()
        try:
            for model_id, (kind, side, open_percent) in self.HAND_META.items():
                with self.subTest(model=model_id):
                    worker.command({"type": "load", "model": model_id, "width": 320, "height": 240})
                    meta = worker.tick()["meta"]
                    hand = meta["hand"]
                    self.assertEqual(hand["available"], kind is not None)
                    self.assertEqual(hand["kind"], kind)
                    self.assertEqual(hand["side"], side)
                    self.assertEqual(hand["gripperOpenPercent"], open_percent)
                    if kind == "gripper":
                        self.assertEqual(len(hand["mappedControls"]), 1)
                        self.assertEqual(meta["controls"][hand["mappedControls"][0]]["group"], "gripper")
                    elif kind == "dexterous":
                        # 13 driven flexion/opposition joints; the three Leap
                        # side-splay ("rot") joints stay manual.
                        self.assertEqual(len(hand["mappedControls"]), 13)
                        for index in hand["mappedControls"]:
                            self.assertNotEqual(meta["controls"][index]["label"], "侧摆 ROT")
                    else:
                        self.assertEqual(hand["mappedControls"], [])
        finally:
            worker.close()

    def test_openness_is_monotonic_and_gripper_direction_follows_model(self):
        frames = {value: synthetic_hand_frame(value) for value in (1.0, 0.75, 0.5, 0.25, 0.0)}
        retargeter = HandRetargeter("gripper")
        self.assertIsNotNone(retargeter.start(frames[1.0]))
        openness = [retargeter.update(frames[value]).openness for value in (1.0, 0.75, 0.5, 0.25, 0.0)]
        self.assertGreater(openness[0], 0.95)
        self.assertLess(openness[-1], 0.05)
        self.assertEqual(openness, sorted(openness, reverse=True), openness)
        for value in openness:
            self.assertGreaterEqual(value, 0.0)
            self.assertLessEqual(value, 1.0)

        # SO-ARM100 / SO101 / reBot: 0% closed, 100% open.
        self.assertAlmostEqual(gripper_target_percent(1.0, 100.0), 100.0)
        self.assertAlmostEqual(gripper_target_percent(0.0, 100.0), 0.0)
        # Robotiq 2F-85: 0% open, 100% closed.
        self.assertAlmostEqual(gripper_target_percent(1.0, 0.0), 0.0)
        self.assertAlmostEqual(gripper_target_percent(0.0, 0.0), 100.0)
        self.assertAlmostEqual(gripper_target_percent(0.5, 30.0), 50.0)

    def test_confidence_gate_and_side_selection(self):
        left_only = synthetic_hand_frame(1.0, sides=("left",))
        right_only = synthetic_hand_frame(1.0, sides=("right",))
        both = synthetic_hand_frame(1.0)

        retargeter = HandRetargeter("dexterous", robot_side="right")
        self.assertEqual(retargeter.start(both).side, "right")
        retargeter = HandRetargeter("dexterous", robot_side="left")
        self.assertEqual(retargeter.start(both).side, "left")
        # Auto falls back to the only visible hand.
        retargeter = HandRetargeter("dexterous", robot_side="right")
        self.assertEqual(retargeter.start(left_only).side, "left")
        # Explicit choices never fall back.
        self.assertIsNone(
            HandRetargeter("dexterous", robot_side="right", preference="right")
            .start(left_only)
        )
        self.assertEqual(
            HandRetargeter("gripper", preference="left").start(both).side, "left"
        )
        self.assertIsNone(
            HandRetargeter("gripper", preference="right").start(left_only)
        )
        # A low-confidence frame is treated as "no hand" by the server.
        low = synthetic_hand_frame(1.0)
        low["left"]["confidence"] = 0.1
        low["right"]["confidence"] = 0.1
        self.assertIsNone(HandRetargeter("gripper").start(low))

    def test_leap_retarget_maps_flexion_and_thumb_opposition(self):
        retargeter = HandRetargeter("dexterous", robot_side="right")
        start = retargeter.start(synthetic_hand_frame(1.0))
        self.assertIsNotNone(start)
        for finger in ("index", "middle", "ring", "thumb"):
            self.assertIn(finger, start.fingers)
            for value in start.fingers[finger].values():
                self.assertAlmostEqual(value, 0.0, places=6)

        closed = retargeter.update(synthetic_hand_frame(0.0))
        self.assertIsNotNone(closed)
        self.assertEqual(closed.side, "right")
        for finger in ("index", "middle", "ring"):
            self.assertEqual(set(closed.fingers[finger]), {"mcp", "pip", "dip"})
            for value in closed.fingers[finger].values():
                self.assertGreater(value, 0.5)
        self.assertEqual(set(closed.fingers["thumb"]), {"cmc", "axl", "mcp", "ipl"})
        for value in closed.fingers["thumb"].values():
            self.assertGreater(value, 0.5)
        for value in closed.curls.values():
            self.assertGreater(value, 0.5)

        # No selected hand in a later frame must not emit a new target.
        retargeter = HandRetargeter("dexterous", robot_side="right")
        retargeter.start(synthetic_hand_frame(1.0))
        empty = {"left": None, "right": None, "image": {"width": 640, "height": 480}}
        self.assertIsNone(retargeter.update(empty))

    def test_leap_baseline_relaxes_when_user_opens_hand(self):
        # Automatic takeover can begin while the user is already holding a
        # closed hand.  Opening the hand must re-zero the baseline so a later
        # fist drives the robot fingers again.
        retargeter = HandRetargeter("dexterous", robot_side="right")
        start = retargeter.start(synthetic_hand_frame(0.0))
        self.assertIsNotNone(start)
        for finger in ("index", "middle", "ring", "thumb"):
            for value in start.fingers[finger].values():
                self.assertAlmostEqual(value, 0.0, places=6)

        opened = retargeter.update(synthetic_hand_frame(1.0))
        for finger in ("index", "middle", "ring", "thumb"):
            for value in opened.fingers[finger].values():
                self.assertAlmostEqual(value, 0.0, places=6)
        for value in opened.curls.values():
            self.assertAlmostEqual(value, 0.0, places=6)

        closed = retargeter.update(synthetic_hand_frame(0.0))
        self.assertGreater(closed.fingers["index"]["mcp"], 1.5)
        self.assertGreater(closed.fingers["thumb"]["axl"], 1.5)
        self.assertGreater(closed.curls["index"], 0.5)

    def test_ur5e_attachment_hand_mapping_and_side_selection(self):
        worker = RobotWorker()
        try:
            cases = (
                ("ur5e", None, 6, None, 0, None),
                ("ur5e_robotiq", "gripper", 7, "二指夹爪", 1, None),
                ("ur5e_leap", "dexterous", 22, "Leap Hand · 右手", 13, "right"),
                ("ur5e_leap_left", "dexterous", 22, "Leap Hand · 左手", 13, "left"),
            )
            for model_id, kind, control_count, label, mapped_count, side in cases:
                with self.subTest(model=model_id):
                    worker.command({"type": "load", "model": model_id, "width": 320, "height": 240})
                    meta = worker.tick()["meta"]
                    hand = meta["hand"]
                    self.assertEqual(hand["kind"], kind)
                    self.assertEqual(hand["label"], label)
                    self.assertEqual(hand["side"], side)
                    self.assertEqual(len(meta["controls"]), control_count)
                    self.assertEqual(len(hand["mappedControls"]), mapped_count)

            # Automatic side selection follows the mounted Leap side.
            worker.command({"type": "load", "model": "ur5e_leap_left", "width": 320, "height": 240})
            worker.tick()
            worker.command({"type": "hand_teleop_start", "hand": synthetic_hand_frame(1.0)})
            frame = worker.tick()
            self.assertTrue(frame["state"]["handTeleop"]["active"])
            self.assertEqual(frame["state"]["handTeleop"]["side"], "left")
            worker.command({"type": "hand_teleop_update", "hand": synthetic_hand_frame(0.0)})
            frame = worker.tick()
            self.assertGreater(worker._controls[6].value, 20.0)
        finally:
            worker.close()

    def test_worker_gripper_teleop_uses_model_open_direction(self):
        worker = RobotWorker()
        try:
            for model_id, expected_closed in (("so101", 0.0), ("ur5e_robotiq", 100.0)):
                with self.subTest(model=model_id):
                    worker.command({"type": "load", "model": model_id, "width": 320, "height": 240})
                    meta = worker.tick()["meta"]
                    hand = meta["hand"]
                    gripper_index = hand["mappedControls"][0]
                    worker.command({
                        "type": "hand_teleop_start",
                        "hand": synthetic_hand_frame(1.0),
                    })
                    frame = worker.tick()
                    self.assertTrue(frame["state"]["handTeleop"]["active"])
                    self._pump_hand(worker, synthetic_hand_frame(0.0), ticks=35)
                    self.assertAlmostEqual(
                        worker._controls[gripper_index].value, expected_closed, delta=4.0
                    )
                    # The mapped gripper slider is locked while gesture
                    # teleoperation is active.
                    worker.command({"type": "control", "index": gripper_index, "value": 50.0})
                    worker.tick()
                    self.assertNotAlmostEqual(worker._controls[gripper_index].value, 50.0, delta=1.0)
                    worker.command({"type": "hand_teleop_stop"})
                    frame = worker.tick()
                    self.assertFalse(frame["state"]["handTeleop"]["active"])
                    worker.command({"type": "control", "index": gripper_index, "value": 37.0})
                    worker.tick()
                    self.assertAlmostEqual(worker._controls[gripper_index].value, 37.0, delta=0.2)
        finally:
            worker.close()

    def test_hand_to_gripper_response_is_fast(self):
        """Closing the hand should reach the gripper target promptly."""
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "so101", "width": 320, "height": 240})
            worker.tick()
            worker.command({"type": "hand_teleop_start", "hand": synthetic_hand_frame(1.0)})
            worker.tick()
            self.assertTrue(worker._hand_active)
            self._pump_hand(worker, synthetic_hand_frame(1.0), ticks=6)
            open_value = worker._controls[5].value
            worker.command({"type": "hand_teleop_update", "hand": synthetic_hand_frame(0.0)})
            for _ in range(6):
                time.sleep(0.02)
                worker.tick()
            # 0.025 s filter + 30 Hz physics: after ~120 ms the gripper target
            # should be essentially fully closed (old 70 ms filter left ~18%).
            self.assertGreater(open_value, 90.0)
            self.assertLess(worker._controls[5].value, 8.0)
        finally:
            worker.close()

    def test_worker_leap_teleop_drives_fingers_but_not_splay_or_arm(self):
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "ur5e_leap", "width": 320, "height": 240})
            meta = worker.tick()["meta"]
            hand = meta["hand"]
            mapped = set(hand["mappedControls"])
            self.assertEqual(len(mapped), 13)
            rot_indices = [
                index for index, control in enumerate(meta["controls"])
                if control["label"] == "侧摆 ROT"
            ]
            self.assertEqual(len(rot_indices), 3)
            self.assertTrue(set(rot_indices).isdisjoint(mapped))
            arm_values = [worker._controls[index].value for index in range(6)]

            # Manual splay is still accepted while hand teleop is active.
            worker.command({"type": "hand_teleop_start", "hand": synthetic_hand_frame(1.0)})
            worker.tick()
            worker.command({"type": "control", "index": rot_indices[0], "value": 25.0})
            worker.tick()
            self.assertAlmostEqual(worker._controls[rot_indices[0]].value, 25.0, delta=0.2)

            self._pump_hand(worker, synthetic_hand_frame(0.0), ticks=35)
            frame = worker.tick()
            self.assertTrue(frame["state"]["handTeleop"]["active"])
            self.assertGreater(worker._controls[mapped and sorted(mapped)[0]].value, 30.0)
            # ur5e_leap controls: 6 arm joints, then index/middle/ring/thumb.
            self.assertGreater(worker._controls[6].value, 80.0)
            self.assertGreater(worker._controls[8].value, 60.0)
            self.assertAlmostEqual(worker._controls[rot_indices[0]].value, 25.0, delta=0.2)
            for index, value in enumerate(arm_values):
                self.assertAlmostEqual(worker._controls[index].value, value, places=3)

            # Pause stops gesture teleoperation (like AR pose teleoperation).
            worker.command({"type": "pause", "value": True})
            frame = worker.tick()
            self.assertFalse(frame["state"]["handTeleop"]["active"])
        finally:
            worker.close()

    def test_arm_pose_and_hand_teleop_run_together(self):
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "ur5e_leap", "width": 320, "height": 240})
            worker.tick()
            identity = {"position": [0.0, 0.0, 0.0], "quaternion": [0.0, 0.0, 0.0, 1.0]}
            worker.command({"type": "teleop_start", "pose": identity})
            worker.command({"type": "hand_teleop_start", "hand": synthetic_hand_frame(1.0)})
            frame = worker.tick()
            self.assertTrue(frame["state"]["teleop"]["active"])
            self.assertTrue(frame["state"]["handTeleop"]["active"])

            worker.command({"type": "teleop_update", "pose": identity})
            worker.command({"type": "hand_teleop_update", "hand": synthetic_hand_frame(0.0)})
            time.sleep(0.02)
            frame = worker.tick()
            self.assertTrue(frame["state"]["teleop"]["active"])
            self.assertTrue(frame["state"]["handTeleop"]["active"])
            # Stopping the arm teleop must not stop finger teleop.
            worker.command({"type": "teleop_stop"})
            frame = worker.tick()
            self.assertFalse(frame["state"]["teleop"]["active"])
            self.assertTrue(frame["state"]["handTeleop"]["active"])
            worker.command({"type": "hand_teleop_stop"})
            frame = worker.tick()
            self.assertFalse(frame["state"]["handTeleop"]["active"])
        finally:
            worker.close()

    def test_suspend_and_resume_stop_and_restart_rendering(self):
        worker = RobotWorker()
        try:
            worker.command({"type": "load", "model": "so101", "width": 320, "height": 240})
            event = worker.tick()
            self.assertEqual(event["type"], "model")
            self.assertEqual(worker.tick()["type"], "frame")
            worker.command({"type": "suspend"})
            self.assertIsNone(worker.tick(), "suspended worker should not produce frames")
            # Commands still work while the hidden robot is suspended.
            worker.command({"type": "control", "index": 1, "value": 12.0})
            self.assertIsNone(worker.tick())
            self.assertAlmostEqual(worker._controls[1].value, 12.0, delta=0.2)
            worker.command({"type": "resume"})
            self.assertEqual(worker.tick()["type"], "frame")
        finally:
            worker.close()

    def test_demo_and_real_hand_payload_shapes(self):
        demo = web_server._demo_hand_payload(3, 0.25, 0.1)
        self.assertEqual(demo["type"], "hand")
        self.assertEqual(demo["frame_id"], 3)
        self.assertEqual(demo["image"]["width"], 640)
        self.assertEqual(demo["image"]["height"], 480)
        for side in ("left", "right"):
            self.assertEqual(len(demo[side]["joints"]), 21)
            self.assertIn("wrist", demo[side]["joints"])
            self.assertGreater(demo[side]["confidence"], 0.9)

        without_hands = web_server._demo_hand_payload(4, 0.0, 0.0)
        self.assertIsNotNone(without_hands["left"])
        self.assertIsNotNone(without_hands["right"])

        joint = types.SimpleNamespace(x=0.421, y=0.173, confidence=0.87)
        hand = types.SimpleNamespace(
            confidence=0.93,
            side="right",
            joints={"wrist": joint, "index_mcp": types.SimpleNamespace(x=0.5, y=0.3, confidence=0.9)},
        )
        frame = types.SimpleNamespace(
            source_timestamp=12.5,
            timestamp=12.5,
            image_width=1280,
            image_height=720,
            unknown_hand_count=0,
            left_hand=None,
            right_hand=hand,
            protobuf=None,
        )
        payload = web_server.build_hand_payload(frame)
        self.assertEqual(payload["type"], "hand")
        self.assertIsNone(payload["left"])
        self.assertEqual(payload["image"], {"width": 1280, "height": 720, "orientation": ""})
        self.assertEqual(payload["right"]["side"], "right")
        self.assertAlmostEqual(payload["right"]["joints"]["wrist"][0], 0.421)
        self.assertAlmostEqual(payload["right"]["joints"]["wrist"][2], 0.87)
        self.assertEqual(payload["ts"], 12.5)
        self.assertEqual(payload["unknown_hand_count"], 0)


if __name__ == "__main__":
    unittest.main()
