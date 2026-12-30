# Robot Lab — web application

This directory contains the single `aiohttp` server and the browser applications it serves:

- [`server.py`](server.py) — pages, static files, AR / IMU / pose / hand WebSocket streams, and the
  robot console WebSocket.
- [`arm_console.py`](arm_console.py) — the MuJoCo worker, physics, offscreen rendering, and the
  `/robot/ws` protocol.
- [`hand_retarget.py`](hand_retarget.py) — 2D hand joints to gripper / Leap Hand targets.
- [`static/`](static/) — the Robot Console, the standalone Tilt Maze, the landing page, the live
  AR/IMU dashboard, and the built maze bundles.
- [`robot/`](robot/) and [`maze/`](maze/) — backend and browser tests.

Run it from the repository root:

```bash
source .venv/bin/activate
python webapp/server.py            # or add --demo for synthetic data
```

Then open <http://127.0.0.1:8787/robot> for the Robot Console,
<http://127.0.0.1:8787/maze> for the 3D Tilt Maze, or <http://127.0.0.1:8787/> for the landing page.

Installation, teleoperation setup, the embedded maze, tests, inspection commands, and
troubleshooting are documented in the repository-level [README](../README.md).
