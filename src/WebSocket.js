class SocketConnection {
  constructor(url = "wss://echo.websocket.events", retryDelay = 3000) {
    this.url = url;
    this.retryDelay = retryDelay;

    this.ws = null;
    this.reconnectTimer = null;
    this.shouldReconnect = true;

    this.connect();
  }

  logger(message, level = "INFO") {
    console.log(`[${level}]`, message);
  }

  connect() {
    if (
      this.ws &&
      (this.ws.readyState === WebSocket.OPEN ||
        this.ws.readyState === WebSocket.CONNECTING)
    ) {
      return;
    }

    this.logger(`Connecting to ${this.url}`);

    this.ws = new WebSocket(this.url);

    this.ws.addEventListener("open", this.onOpen.bind(this));
    this.ws.addEventListener("message", this.onMessage.bind(this));
    this.ws.addEventListener("close", this.onClose.bind(this));
    this.ws.addEventListener("error", this.onError.bind(this));
  }

  onOpen() {
    this.logger("Connected");
  }

  onMessage(event) {
    try {
      const data = JSON.parse(event.data);
      this.logger("Received:");
      console.log(data);
    } catch {
      this.logger("Received non-JSON message", "WARN");
      console.log(event.data);
    }
  }

  onClose(event) {
    this.logger(
      `Socket Closed (code=${event.code}, reason=${event.reason})`,
      "WARN",
    );

    if (!this.shouldReconnect) return;

    clearTimeout(this.reconnectTimer);

    this.reconnectTimer = setTimeout(() => {
      this.logger("Reconnecting...");
      this.connect();
    }, this.retryDelay);
  }

  onError(error) {
    this.logger("Socket Error", "ERROR");
    console.error(error);

    // close() will eventually trigger onClose()
    this.ws.close();
  }

  send(data) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      this.logger("Socket not connected", "WARN");
      return;
    }

    const message = typeof data === "string" ? data : JSON.stringify(data);

    this.ws.send(message);

    this.logger(`Sent: ${message}`);
  }

  disconnect() {
    this.shouldReconnect = false;

    clearTimeout(this.reconnectTimer);

    if (this.ws) {
      this.ws.close(1000, "Client disconnected");
    }
  }
}

const socket = new SocketConnection();