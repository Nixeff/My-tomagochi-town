import { City } from "./city.js";
import { Season } from "./season.js";

const season = new Season();
const city = new City("My Town", 10, season);


document.getElementById("feedButton").addEventListener("click", () => {
    city.feedCity(100);
    updateVisuals();
});

document.querySelectorAll("[data-profession]").forEach(button => {
    button.addEventListener("click", () => {
        employCitizen(button.dataset.profession);
        updateVisuals();
    });
});

document.querySelectorAll("[data-profession-upgrade]").forEach(button => {
    button.addEventListener("click", () => {
        upgradeProfession(button.dataset.professionUpgrade);
        updateVisuals();
    });
});

function main() {
    var timer = setInterval(function () {
        city.update();
        season.progressSeason();
        updateVisuals();
    }, 1000);
}

function employCitizen(profession) {
    const unemployedCitizens = city.population.filter(citizen => citizen.profession === "unemployed");
    if (unemployedCitizens.length > 0) {
        const citizen = unemployedCitizens[0];
        city.employCitizen(citizen, profession);
    }
}

function upgradeProfession(profession) {
    console.log("Upgrading profession: " + profession);
    city.upgradeGuild(profession);
}

function updateVisuals() {
    // Update the visuals of the population and food on the webpage
    document.getElementById("population").innerText = "Population: " + city.getPopulation() + " (Unemployed: " + city.getUnemployed() + " , Children: " + city.getChildren() + ")";
    var foodWarning = city.getFood() < Math.ceil(city.getPopulation() / 2) ? "!" : "";
    document.getElementById("food").innerText = "Food: " + city.getFood() + foodWarning + " ( " + city.getPredictedFoodConsumption() + ")";
    document.getElementById("growthRate").innerText = "Growth Rate: " + city.getRateOfGrowth();
    document.getElementById("nextGrowth").innerText = "Next Growth: " + Math.ceil(city.getPopulation() / 3);
    document.getElementById("season").innerText = "Season: " + season.getCurrentSeason().timer + ", " + season.getCurrentSeason().season;
    document.querySelector("#farmer p").innerText = "Farmers: " + city.farmersGuild.workers.length + " (Upgrade Level: " + city.farmersGuild.getUpgradeLevel() + ", Upgrade Cost: " + city.farmersGuild.getUpgradeCost() + ")";
    document.querySelector("#artisans p").innerText = "Artisans: " + city.artisansGuild.workers.length + " (Upgrade Level: " + city.artisansGuild.getUpgradeLevel() + ", Upgrade Cost: " + city.artisansGuild.getUpgradeCost() + ")";
    document.querySelector("#traders p").innerText = "Traders: " + city.tradersGuild.workers.length + " (Upgrade Level: " + city.tradersGuild.getUpgradeLevel() + ", Upgrade Cost: " + city.tradersGuild.getUpgradeCost() + ")";
    document.querySelector("#gatherers p").innerText = "Gatherers: " + city.gatherersGuild.workers.length + " (Upgrade Level: " + city.gatherersGuild.getUpgradeLevel() + ", Upgrade Cost: " + city.gatherersGuild.getUpgradeCost() + ")";
    document.getElementById("rawFood").innerText = "Raw Food: " + city.rawFood;
    document.getElementById("material").innerText = "Material: " + city.material;
    document.getElementById("goods").innerText = "Goods: " + city.goods + " (" + city.artisansGuild.getProgress() + "/10)";
    document.getElementById("gold").innerText = "Gold: " + city.gold;
    document.getElementById("citizenTable").innerHTML = city.population.map(citizen => `<tr><td>${citizen.fname} ${citizen.lname}</td><td>${citizen.age}</td><td>${citizen.profession}</td></tr>`).join("");
}

updateVisuals();
main();