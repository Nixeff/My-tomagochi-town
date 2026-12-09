import { Work } from "./work.js";

export class FarmersGuild extends Work {
    constructor() {
        super();
        this.profession = "farmer";
        this.seasonModifiers = {
            "Spring": 1.2, // 20% more production in Spring
            "Summer": 1.5, // 50% more production in Summer
            "Autumn": 0.8, // 20% less production in Autumn
            "Winter": 0.5  // 50% less production in Winter
        };
    }
    produce(currentSeason) {
        const baseProduction = this.workers.length*2; // Assuming each worker produces 1 unit of food
        const modifier = this.seasonModifiers[currentSeason] || 1;
        return Math.ceil(baseProduction * modifier);
    }
}