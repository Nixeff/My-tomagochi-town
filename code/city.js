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
            const age = Math.floor(Math.random() * 30) + 3;
            this.population.push(new Citizen(age));
        }
        this.food = 100;
        this.rawFood = 0;
        this.material = 0;
        this.goods = 0;
        this.gold = 100;
        this.rateOfGrowth = 1; // Initialize growth rate to 1
        this.season = season;
        this.farmersGuild = new FarmersGuild();
        this.artisansGuild = new ArtisansGuild();
        this.tradersGuild = new TradersGuild();
        this.gatherersGuild = new GatherersGuild();
    }

    getFarmersGuild() {
        return this.farmersGuild;
    }
    getArtisansGuild() {
        return this.artisansGuild;
    }
    getTradersGuild() {
        return this.tradersGuild;
    }
    getGatherersGuild() {
        return this.gatherersGuild;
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

    upgradeGuild(guild) {
        switch (guild) {
            case "farmer":
                if (this.gold >= this.farmersGuild.getUpgradeCost()) {
                    this.gold -= this.farmersGuild.getUpgradeCost();
                    this.farmersGuild.upgrade();
                }
                break;
            case "artisan":
                if (this.gold >= this.artisansGuild.getUpgradeCost()) {
                    this.gold -= this.artisansGuild.getUpgradeCost();
                    this.artisansGuild.upgrade();
                }
                break;
            case "trader":
                if (this.gold >= this.tradersGuild.getUpgradeCost()) {
                    this.gold -= this.tradersGuild.getUpgradeCost();
                    this.tradersGuild.upgrade();
                }
                break;
            case "gatherer":
                if (this.gold >= this.gatherersGuild.getUpgradeCost()) {
                    this.gold -= this.gatherersGuild.getUpgradeCost();
                    this.gatherersGuild.upgrade();
                }
                break;
        }
    }

    growPopulation() {
        const newCitizens = Math.ceil((this.population.length - this.population.filter(citizen => citizen.profession === "child").length) / 3);
        for (let i = 0; i < newCitizens; i++) {
            const age = 1; // New citizens start at age 1
            this.population.push(new Citizen(age));
        }
    }

    getPredictedFoodConsumption(){
        const requiredFood = Math.ceil(1 * this.population.filter(citizen => citizen.profession !== "child").length + 0.5 * this.population.filter(citizen => citizen.profession === "child").length);
        let [newFood, remainingRawFood] = this.farmersGuild.produce(this.season.getCurrentSeason().season, this.food, this.rawFood);
        let predictedConsumption = newFood - this.food - requiredFood;
        if (predictedConsumption < 0) {
            return predictedConsumption;
        } else {
            return "+"+predictedConsumption;
        }
    }

    consumeFood() {
        const requiredFood = Math.ceil(1 * this.population.filter(citizen => citizen.profession !== "child").length + 0.5 * this.population.filter(citizen => citizen.profession === "child").length);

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
        if (!this.setCitizenProfession(citizen, profession)) {
            console.log(`Profession ${profession} is not recognized or cannot be assigned.`);
        }
    }

    setCitizenProfession(citizen, profession) {
        const guilds = {
            farmer: this.farmersGuild,
            artisan: this.artisansGuild,
            trader: this.tradersGuild,
            gatherer: this.gatherersGuild,
        };
        const validProfessions = ["unemployed", "child", ...Object.keys(guilds)];

        if (!this.population.includes(citizen) ||
            !validProfessions.includes(profession) ||
            (profession === "child" && citizen.age >= 2) ||
            (profession !== "child" && citizen.age < 2)) {
            return false;
        }

        Object.values(guilds).forEach(guild => {
            guild.workers = guild.workers.filter(worker => worker !== citizen);
        });

        citizen.profession = profession;
        if (guilds[profession]) {
            guilds[profession].workers.push(citizen);
        }
        return true;
    }

    losePopulation(amount) {
        amount = Math.max(0, Math.ceil(amount));

        if (amount >= this.population.length) {
            console.log("All citizens have been lost due to starvation.");
            this.population = [];
            this.farmersGuild.workers = [];
            this.artisansGuild.workers = [];
            this.tradersGuild.workers = [];
            this.gatherersGuild.workers = [];
            return;
        }

        const priorities = [
            citizen => citizen.profession === "unemployed",
            citizen => citizen.profession === "child",
            citizen => citizen.profession !== "unemployed" && citizen.profession !== "child" && citizen.profession !== "farmer",
            citizen => citizen.profession === "farmer",
        ];

        for (const matchesPriority of priorities) {
            
            for (let i = 0; i < this.population.length && amount > 0;) {
                if (matchesPriority(this.population[i])) {
                    switch (this.population[i].profession) {
                        case "farmer":
                            console.log("farmer lost");
                            this.farmersGuild.removeWorker(0);
                            break;
                        case "artisan":
                            console.log("artisan lost");
                            this.artisansGuild.removeWorker(0);
                            break;
                        case "trader":
                            console.log("trader lost");
                            this.tradersGuild.removeWorker(0);
                            break;
                        case "gatherer":
                            console.log("gatherer lost");
                            this.gatherersGuild.removeWorker(0);
                            break;
                    }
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

        let newFood, remainingRawFood, newMaterial, newGoods, newGold, newRawFood;

        [newFood, remainingRawFood] = this.farmersGuild.produce(this.season.getCurrentSeason().season, this.food, this.rawFood);
        this.food = newFood;
        this.rawFood = remainingRawFood;

        [newMaterial, newGoods] = this.artisansGuild.produce(this.season.getCurrentSeason().season, this.material);
        this.material = newMaterial;
        this.goods += newGoods;

        [newGold, newGoods] = this.tradersGuild.produce(this.season.getCurrentSeason().season, this.gold, this.goods);
        this.gold = newGold;
        this.goods = newGoods;

        [newRawFood, newMaterial] = this.gatherersGuild.produce(this.season.getCurrentSeason().season, this.rawFood, this.material);
        this.rawFood = newRawFood;
        this.material = newMaterial;

        if (this.rateOfGrowth == 60 ) {
            for (let i = 0; i < this.population.length; i++) {
                this.population[i].ageOneYear();
            }
            if (this.food >= Math.ceil(this.population.length / 2)) {
                this.growPopulation();
            }
            this.rateOfGrowth = 1; // Reset growth rate if it's below or equal to 1 and there's enough food
        } else if (this.rateOfGrowth < 60) {
            this.rateOfGrowth += 1; // Increase growth rate if it's above 1
        }
    }       
}