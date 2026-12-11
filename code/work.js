export class Work {
    constructor() {
        this.workers = [];
        this.upgradeLevel = 1; // Initialize upgrade level to 1
        this.upgradeCost = 100; // Set a base upgrade cost
    }

    getUpgradeLevel() {
        return this.upgradeLevel;
    }
    getUpgradeCost() {
        return this.upgradeCost * this.upgradeLevel; // Upgrade cost increases with each level
    }

    upgrade() {
        this.upgradeLevel += 1; // Increase the upgrade level by 1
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