import { Work } from "./work.js";

export class GatherersGuild extends Work {
    constructor() {
        super();
        this.profession = "gatherer";
        this.seasonModifiers = {
            "Spring": 1.2, // 20% more production in Spring
            "Summer": 1.5, // 50% more production in Summer
            "Autumn": 0.8, // 20% less production in Autumn
            "Winter": 0.5  // 50% less production in Winter
        };
    }
    produce(currentSeason, currentRawFood, currentMaterial) {
        for (let i = 0; i < this.workers.length; i++) {
            if (Math.random() < 0.5) { // 50% chance to gather raw food
                currentRawFood += 2;
            } else { // 50% chance to gather material
                currentMaterial += 2;
            }
        }
        const modifier = this.seasonModifiers[currentSeason] || 1;
        return [currentRawFood, currentMaterial]; // Return both updated values as an array
    }
}