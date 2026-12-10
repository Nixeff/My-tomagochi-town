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
    }
    produce(currentSeason, currentMaterial) {
        const baseProduction = super.produce();
        const modifier = this.seasonModifiers[currentSeason] || 1;
        return [currentMaterial + Math.ceil(baseProduction * modifier), 0]; // Return the new material amount and any remaining resources as an array
    }
}