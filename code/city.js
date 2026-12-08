export class City {
    constructor(name, population) {
        this.name = name;
        this.population = population;
        this.unemployed = population;
        this.food = 500;
        this.rateOfGrowth = 1; // Initialize growth rate to 1
    }

    getPopulation() {
        return this.population;
    }
    getUnemployed() {
        return this.unemployed;
    }
    getFood() {
        return this.food;
    }
    getRateOfGrowth() {
        return this.rateOfGrowth;
    }
    growPopulation() {
        this.population += Math.round(this.population / 3);
        this.unemployed = this.population - (this.population - this.unemployed);
    }
    consumeFood() {
        this.food -= Math.round(0.01 * this.population);
    }
    feedCity(amount) {
        this.food += amount;
    }

    losePopulation(amount) {
        this.population -= amount;
        if (this.unemployed > amount) {
            this.unemployed -= amount;
        } else {
            this.unemployed = 0;
        }
    }

    update() {
        if (this.population <= 0) {
            clearInterval(timer);
            return;
        }
        if (this.food <= 0) {
            this.population = Math.round(this.population / 2);
            this.feedCity(this.population); // The city conveniently find human shaped food in the wilderness
        } else {
            this.consumeFood();
        } 
        if (this.rateOfGrowth == 60 ) {
            if (this.food >= Math.round(this.population / 2)) {
                this.growPopulation();
            }
            this.rateOfGrowth = 1; // Reset growth rate if it's below or equal to 1 and there's enough food
        } else if (this.rateOfGrowth < 60) {
            this.rateOfGrowth += 1; // Increase growth rate if it's above 1
        }
    }       
}