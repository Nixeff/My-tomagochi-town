export class Season {
    constructor() {
        this.season = "Spring"; // Default season
        this.seasonDuration = 16; // Duration of each season in seconds
        this.seasonTimer = 1; // Timer to track the current season duration
        this.seasonOrder = ["Spring", "Summer", "Autumn", "Winter"]; // Order of seasons
        this.year = 0;
    }
    progressSeason() {
        this.seasonTimer++;
        if (this.seasonTimer >= this.seasonDuration) {
            if (this.season == "Winter"){
                this.year += 1;
            }
            this.seasonTimer = 1;
            const currentIndex = this.seasonOrder.indexOf(this.season);
            const nextIndex = (currentIndex + 1) % this.seasonOrder.length;
            this.season = this.seasonOrder[nextIndex];
        }
    }
    getCurrentSeason() {
        return { timer: this.seasonTimer, season: this.season , year: this.year};
    }
}