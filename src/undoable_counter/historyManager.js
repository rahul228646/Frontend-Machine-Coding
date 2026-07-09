class HistoryManager {
  static instance = null;

  constructor(value, maxSize = 50) {
    if (!HistoryManager.instance) {
      HistoryManager.instance = this;
      this.currentValue = value;
      this.historyQueue = [];
      this.redoQueue = [];
      this.maxSize = maxSize;
      return HistoryManager.instance;
    }
  }

  logAction(prev, number, curr) {
    this.value = curr;
    this.historyQueue.unshift({
      number: number,
      prev,
      curr,
    });
    return {
      value: this.value,
      qeue: this.historyQueue,
    };
  }

  undoAction() {
    if (this.historyQueue.length == 0) return;
    const lastAction = this.historyQueue.shift();
    this.redoQueue.unshift(lastAction);
    this.value = lastAction.prev;
    return {
      value: this.value,
      queue: this.historyQueue,
      disableRedo: this.redoQueue.length === 0,
    };
  }

  redoAction() {
    if (this.redoQueue.length == 0) return;
    const lastAction = this.redoQueue.shift();
    this.historyQueue.unshift(lastAction);
    this.value = lastAction.curr;
    return {
      value: this.value,
      queue: this.historyQueue,
    };
  }
}

export default HistoryManager;
