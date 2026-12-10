export class Work {
    constructor() {
        this.workers = [];
    }

    removeWorker(worker = 0) {
        if (this.workers.length > 0) {
            this.workers.splice(worker, 1);
        }
    }

    produce(currentSeason) {
        // Logic for producing resources based on the number of workers and current season
        return 0;
    }
}