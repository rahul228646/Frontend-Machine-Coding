class HackerNewsConstats {
  static GET_JOB_IDS = "https://hacker-news.firebaseio.com/v0/jobstories.json";
  static GET_JOB_DETAILS = "https://hacker-news.firebaseio.com/v0/item/";
  static PAGE_SIZE = 6;
}

export const HackerNewsEvents = {
  LOADING: "LOADING",
  UPDATE_JD: "UPDATE_JD",
  SHOW_MORE: "SHOW_MORE",
};

export class HackerNewsController {
  constructor() {
    if (!this.instance) {
      this.instance = this;
      this.currentPage = 0;
      this.jobIds = [];
      this.jobDetails = [];
      this.currentPage = 0;
      this.startIndex = 0;
      this.offSet = this.startIndex + HackerNewsConstats.PAGE_SIZE;
      this.listener = new Map();
    }
    return this.instance;
  }

  async init() {
    await this.fetchJobIds();
    await this.fetchJobDetails();
  }

  subscribe(eventName, listener = () => {}) {
    this.listener.set(eventName, listener.bind(this));
    return () => {
      this.clearEvent(eventName);
    };
  }

  clearEvent(eventName) {
    this.listener.delete(eventName);
  }

  notify(eventName, ...args) {
    this.listener.get(eventName)?.(...args);
  }

  isLastPage() {
    return this.offSet >= this.jobIds.length;
  }

  updatePagination() {
    this.currentPage++;
    this.startIndex = this.currentPage * HackerNewsConstats.PAGE_SIZE;
    this.offSet = this.startIndex + HackerNewsConstats.PAGE_SIZE;
  }

  async fetchJobIds() {
    const res = await fetch(`${HackerNewsConstats.GET_JOB_IDS}`);
    const result = await res.json();
    this.jobIds = result;
    return this.jobIds;
  }

  async fetchJobDetailById(id) {
    const res = await fetch(`${HackerNewsConstats.GET_JOB_DETAILS}/${id}.json`);
    const result = await res.json();
    return result;
  }

  async fetchJobDetails() {
    const promiseArray = [];
    const currentPageJobIds = this.jobIds.slice(this.startIndex, this.offSet);
    for (let id of currentPageJobIds) {
      promiseArray.push(this.fetchJobDetailById(id));
    }
    const result = await Promise.all(promiseArray);
    this.jobDetails = [...this.jobDetails, ...result];
    const pageDetails = this.jobDetails.slice(this.startIndex, this.offSet);

    this.notify(HackerNewsEvents.UPDATE_JD, pageDetails);
    this.notify(HackerNewsEvents.SHOW_MORE, !this.isLastPage());
    this.updatePagination();
    return pageDetails;
  }
}
