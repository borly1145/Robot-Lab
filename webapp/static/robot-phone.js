// asMagic AR Pose link for the robot console.
// The lightweight pose-only stream is provided by webapp/server.py as
// /ws?ip=<phone>&streams=pose.  The robot console uses local_pose (the
// camera pose relative to the device's AR-session starting point) and falls
// back to global_pose when a local pose is not available.

export class PhoneLink {
  constructor({ onHello, onPose, onError, onStatus, onClose } = {}) {
    this.onHello = onHello;
    this.onPose = onPose;
    this.onError = onError;
    this.onStatus = onStatus;
    this.onClose = onClose;
    this.ws = null;
    this.state = "idle";
    this.intentional = false;
    this.ip = "";
    this.demo = false;
    this.lastHello = null;
    this._token = 0;
  }

  connect(ip) {
    this.close(true);
    this.intentional = false;
    this.ip = ip;
    this.demo = false;
    this.lastHello = null;
    const token = ++this._token;
    this.state = "connecting";
    this._status("connecting");

    let ws;
    try {
      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const url = `${protocol}//${window.location.host}/ws?ip=${encodeURIComponent(ip)}&streams=pose`;
      ws = new WebSocket(url);
    } catch (_) {
      this.state = "error";
      this.onError?.("无法创建 AR Pose 连接");
      return;
    }
    this.ws = ws;
    ws.onopen = () => {
      if (token !== this._token) {
        try { ws.close(); } catch (_) { /* ignore */ }
        return;
      }
      this.state = "open";
      this._status("open");
    };
    ws.onmessage = (event) => {
      if (token !== this._token) return;
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch (_) {
        return;
      }
      if (msg.type === "hello") {
        this.lastHello = msg;
        this.demo = Boolean(msg.demo);
        if (msg.ip) this.ip = msg.ip;
        this.onHello?.(msg);
      } else if (msg.type === "pose") {
        this.onPose?.(msg);
      } else if (msg.type === "error") {
        this._error(msg.message || "AR Pose 连接失败");
      }
    };
    ws.onerror = () => {
      if (token !== this._token) return;
      this._error("无法连接到手机 AR Pose 数据流");
    };
    ws.onclose = () => {
      if (token !== this._token) return;
      const intentional = this.intentional;
      const previous = this.state;
      this.state = intentional ? "idle" : "closed";
      this.ws = null;
      this._status("closed");
      if (!intentional && previous !== "error") {
        this._error("手机 AR Pose 连接已断开");
      }
      this.onClose?.({ intentional });
    };
  }

  send(payload) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        this.ws.send(JSON.stringify(payload));
        return true;
      } catch (_) {
        return false;
      }
    }
    return false;
  }

  sendDemo(input = {}) {
    return this.send({
      type: "demo_input",
      x: Number(input.x) || 0,
      y: Number(input.y) || 0,
      z: Number(input.z) || 0,
      yaw: Number(input.yaw) || 0,
    });
  }

  close(intentional = true) {
    this.intentional = intentional;
    this._token += 1;
    this.state = "idle";
    if (this.ws) {
      try { this.ws.close(); } catch (_) { /* ignore */ }
      this.ws = null;
    }
    this._status("closed");
  }

  _status(status) {
    this.onStatus?.(status);
  }

  _error(message) {
    this.state = "error";
    this.onError?.(message);
  }
}
