import { Work } from "./work.js";

export class ArtisansGuild extends Work {
    constructor() {
        super();
        this.profession = "artisan";
        this.seasonModifiers = {
            "Spring": 1.2, // 20% more production in Spring
            "Summer": 1.5, // 50% more production in Summer
            "Autumn": 0.8, // 20% less production in Autumn
            "Winter": 0.5  // 50% less production in Winter
        };
        this.progress = 0; // Initialize progress to 0
    }

    getProgress() {
        return this.progress;
    }

    produce(currentSeason, currentMaterial) {
        const modifier = this.seasonModifiers[currentSeason] || 1;
        const potentialProduction = Math.ceil(this.workers.length * modifier);
        let remainingMaterial = currentMaterial;
        if (currentMaterial > potentialProduction * 3) {
            this.progress += potentialProduction;
            remainingMaterial = currentMaterial - (potentialProduction * 3);
        } else {
            this.progress += Math.floor(currentMaterial / 3);
            remainingMaterial = currentMaterial % 3;
        }
        let goodsCreated = 0;
        if (this.progress >= 10) {
            goodsCreated = Math.floor(this.progress / 10);
            this.progress = this.progress % 10; // Reset progress after creating goods
        }
        return [remainingMaterial, goodsCreated];
    }
}