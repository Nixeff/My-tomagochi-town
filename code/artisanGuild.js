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
        const modifier = this.seasonModifiers[currentSeason] || 1;
        const goodsCapacity = Math.ceil(this.workers.length * modifier);
        const availableGoods = Math.floor(currentMaterial / 3);
        const goodsCreated = Math.min(goodsCapacity, availableGoods);

        const remainingMaterial = currentMaterial - (goodsCreated * 3);
        return [remainingMaterial, goodsCreated];
    }
}