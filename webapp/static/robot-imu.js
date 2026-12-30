// asMagic IMU link for the robot console.
// The lightweight IMU-only stream is provided by webapp/server.py as
// /ws?ip=<phone>&streams=imu.  It feeds the right-side sensor panel and the
// embedded Tilt Maze's phone-tilt controller.

export class ImuLink {
  constructor({ onHello, onImu, onError, onStatus, onClose } = {}) {
    this.onHello = onHello;
    this.onImu = onImu;
    this.onError = onError;
    this.onStatus = onStatus;
    this.onClose = onClose;
    this.ws = null;
    this.state = "idle";
    this.intentional = false;
    this.ip = "";
    this.demo = false;
    this.lastHello = null;
    this.lastImuAt = 0;
    this._token = 0;
  }

  connect(ip) {
    this.close(true);
    this.intentional = false;
    this.ip = ip;
    this.demo = false;
    this.lastHello = null;
    this.lastImuAt = 0;
    const token = ++this._token;
    this.state = "connecting";
    this._status("connecting");

    let ws;
    try {
      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const url = `${protocol}//${window.location.host}/ws?ip=${encodeURIComponent(ip)}&streams=imu`;
      ws = new WebSocket(url);
    } catch (_) {
      this.state = "error";
      this.onError?.("无法创建 IMU 连接");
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
      } else if (msg.type === "imu") {
        this.lastImuAt = performance.now();
        this.onImu?.(msg);
      } else if (msg.type === "error") {
        this._error(msg.message || "IMU 连接失败");
      }
    };
    ws.onerror = () => {
      if (token !== this._token) return;
      this._error("无法连接到手机 IMU 数据流");
    };
    ws.onclose = () => {
      if (token !== this._token) return;
      const intentional = this.intentional;
      const previous = this.state;
      this.state = intentional ? "idle" : "closed";
      this.ws = null;
      this._status("closed");
      if (!intentional && previous !== "error") {
        this._error("手机 IMU 连接已断开");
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
    this._status("idle");
  }

  _status(status) {
    this.onStatus?.(status);
  }

  _error(message) {
    this.state = "error";
    this.onError?.(message);
  }
}
