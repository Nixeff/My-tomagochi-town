import { Citizen } from "./citizen.js";
import { FarmersGuild } from "./farmersGuild.js";
import { ArtisansGuild } from "./artisanGuild.js";
import { TradersGuild } from "./tradersGuild.js";
import { GatherersGuild } from "./gatheringGuild.js";

export class City {
    constructor(name, startingPopulation, season) {
        this.name = name;
        this.population = [];
        for (let i = 0; i < startingPopulation; i++) {
            const age = Math.floor(Math.random() * 100);
            this.population.push(new Citizen(age));
        }
        this.food = 100;
        this.rateOfGrowth = 1; // Initialize growth rate to 1
        this.season = season;
        this.farmersGuild = new FarmersGuild();
        this.artisansGuild = new ArtisansGuild();
        this.tradersGuild = new TradersGuild();
        this.gatherersGuild = new GatherersGuild();
    }

    getPopulation() {
        return this.population.length;
    }
    getUnemployed() {
        return this.population.filter(citizen => citizen.profession === "unemployed").length;
    }
    getChildren() {
        return this.population.filter(citizen => citizen.profession === "child").length;
    }
    getFood() {
        return this.food;
    }
    getRateOfGrowth() {
        return this.rateOfGrowth;
    }
    growPopulation() {
        const newCitizens = Math.ceil((this.population.length - this.population.filter(citizen => citizen.profession === "child").length) / 3);
        for (let i = 0; i < newCitizens; i++) {
            const age = 1; // New citizens start at age 1
            this.population.push(new Citizen(age));
        }
    }

    consumeFood() {
        const requiredFood = Math.ceil(0.01 * this.population.length);

        if (this.food >= requiredFood) {
            this.food -= requiredFood;
            return 0;
        }

        const missingFood = requiredFood - this.food;
        this.food = 0;
        this.losePopulation(missingFood);
        return missingFood;
    }

    feedCity(amount) {
        this.food += amount;
    }

    employCitizen(citizen, profession) {
        switch (profession) {
            case "farmer":
                this.farmersGuild.workers.push(citizen);
                citizen.employ("farmer");
                break;
            default:
                console.log(`Profession ${profession} is not recognized.`);
        }
    }

    losePopulation(amount) {
        amount = Math.max(0, Math.ceil(amount));

        if (amount >= this.population.length) {
            this.population = [];
            return;
        }

        const priorities = [
            citizen => citizen.profession === "unemployed",
            citizen => citizen.profession === "child",
            citizen => citizen.profession !== "unemployed" && citizen.profession !== "child"
        ];

        for (const matchesPriority of priorities) {
            for (let i = 0; i < this.population.length && amount > 0;) {
                if (matchesPriority(this.population[i])) {
                    this.population.splice(i, 1);
                    amount--;
                } else {
                    i++;
                }
            }
        }
    }

    update() {
        if (this.population.length <= 0) {
            return;
        }

        this.consumeFood();

        this.food += this.farmersGuild.produce(this.season.getCurrentSeason().season); // Call produce to simulate resource production
        this.artisansGuild.produce(this.season.getCurrentSeason().season);
        this.tradersGuild.produce(this.season.getCurrentSeason().season);
        this.gatherersGuild.produce(this.season.getCurrentSeason().season);

        if (this.rateOfGrowth == 60 ) {
            if (this.food >= Math.ceil(this.population.length / 2)) {
                this.growPopulation();
            }
            this.rateOfGrowth = 1; // Reset growth rate if it's below or equal to 1 and there's enough food
        } else if (this.rateOfGrowth < 60) {
            this.rateOfGrowth += 1; // Increase growth rate if it's above 1
        }
    }       
}