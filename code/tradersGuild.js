import { Work } from "./work.js";

export class TradersGuild extends Work {
    constructor() {
        super();
        this.profession = "trader";
        this.seasonModifiers = {
            "Spring": 1.2, // 20% more production in Spring
            "Summer": 1.5, // 50% more production in Summer
            "Autumn": 0.8, // 20% less production in Autumn
            "Winter": 0.5  // 50% less production in Winter
        };
    }
    produce(currentSeason, currentGold, currentGoods) {
        const modifier = this.seasonModifiers[currentSeason] || 1;
        const goodsCapacity = Math.ceil(this.workers.length * modifier);
        const goodsSold = Math.min(goodsCapacity, currentGoods);

        const remainingGoods = currentGoods - goodsSold;
        const newGold = currentGold + (goodsSold * 10);
        return [newGold, remainingGoods];
    }
}