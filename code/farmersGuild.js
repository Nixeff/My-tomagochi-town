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
    produce(currentSeason, currentFood, currentRawFood) {
        let baseProduction = 0;
        if (currentRawFood < this.workers.length) {
            baseProduction = currentRawFood*(1+this.upgradeLevel) ; // Produce as much as raw food allows
            currentRawFood = 0; // Not enough raw food, produce as much as possible
        }else {
            currentRawFood -= this.workers.length; // Consume raw food for production
            baseProduction = this.workers.length*(1+this.upgradeLevel); // Each worker produces 2 units of food, plus bonus from upgrade level
        }
         // Assuming each worker produces 1 unit of food
        const modifier = this.seasonModifiers[currentSeason] || 1;
        return [currentFood + Math.ceil(baseProduction * modifier), currentRawFood]; // Return the new food amount and raw food amount as an array
    }
}