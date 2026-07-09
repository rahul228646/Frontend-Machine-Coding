class CleverTab {
  static instance = null;

  constructor(deviceInfo, regId) {
    if (CleverTab.instance) {
      return CleverTab.instance;
    }

    this.deviceInfo = deviceInfo;

    this.regId = regId;

    this.eventsInfo = [];

    this.intervalId = null;

    CleverTab.instance = this;
  }

  sendLog(eventName, payLoad) {
    this.eventsInfo.push({
      eventName: eventName,
      ...payLoad,
      timeStamp: new Date(),
    });
  }

  callApi() {
    if (this.eventsInfo.length > 0) {
      //call an API
      this.eventsInfo = [];
    }
  }

  startSendingInfo() {
    setInterval(() => {
      callApi();
    }, 20000);
  }
  onBackGround() {
    clearInterval();
    this.sendLog("APP BACKGROUND", "");
    callApi();
  }

  onForeGround() {
    startSendingInfo();
  }

  onAppKill() {
    clearInterval();
  }
}
