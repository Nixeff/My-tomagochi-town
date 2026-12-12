import { City } from "./city.js";
import { Season } from "./season.js";

const season = new Season();
const city = new City("My Town", 10, season);
let renderedCitizens = [];


document.getElementById("feedButton").addEventListener("click", () => {
    city.feedCity(100);
    updateVisuals();
});

document.querySelectorAll("[data-profession]").forEach(button => {
    button.addEventListener("click", () => {
        employCitizen(button.dataset.profession);
        updateVisuals();
        updateCitizenTableIfChanged();
    });
});

document.querySelectorAll("[data-profession-upgrade]").forEach(button => {
    button.addEventListener("click", () => {
        upgradeProfession(button.dataset.professionUpgrade);
        updateVisuals();
    });
});

document.querySelector("#citizenTable tbody").addEventListener("change", event => {
    if (event.target.matches("[data-citizen-profession]")) {
        const citizen = city.population[Number(event.target.dataset.citizenIndex)];
        if (citizen) {
            city.setCitizenProfession(citizen, event.target.value);
            updateVisuals();
            updateCitizenTableIfChanged();
        }
    }
});

function main() {
    var timer = setInterval(function () {
        city.update();
        season.progressSeason();
        updateVisuals();
        updateCitizenTableIfChanged();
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
    document.getElementById("season").innerText = "Date: " + season.getCurrentSeason().timer + ", " + season.getCurrentSeason().season+". "+ season.getCurrentSeason().year;
    document.querySelector("#farmer p").innerText = "Farmers: " + city.farmersGuild.workers.length + " (Upgrade Level: " + city.farmersGuild.getUpgradeLevel() + ", Upgrade Cost: " + city.farmersGuild.getUpgradeCost() + ")";
    document.querySelector("#artisans p").innerText = "Artisans: " + city.artisansGuild.workers.length + " (Upgrade Level: " + city.artisansGuild.getUpgradeLevel() + ", Upgrade Cost: " + city.artisansGuild.getUpgradeCost() + ")";
    document.querySelector("#traders p").innerText = "Traders: " + city.tradersGuild.workers.length + " (Upgrade Level: " + city.tradersGuild.getUpgradeLevel() + ", Upgrade Cost: " + city.tradersGuild.getUpgradeCost() + ")";
    document.querySelector("#gatherers p").innerText = "Gatherers: " + city.gatherersGuild.workers.length + " (Upgrade Level: " + city.gatherersGuild.getUpgradeLevel() + ", Upgrade Cost: " + city.gatherersGuild.getUpgradeCost() + ")";
    document.getElementById("rawFood").innerText = "Raw Food: " + city.rawFood;
    document.getElementById("material").innerText = "Material: " + city.material;
    document.getElementById("goods").innerText = "Goods: " + city.goods + " (" + city.artisansGuild.getProgress() + "/10)";
    document.getElementById("gold").innerText = "Gold: " + city.gold;
}

function updateCitizenTableIfChanged() {
    const hasChanged = city.population.length !== renderedCitizens.length ||
        city.population.some((citizen, index) => {
            const previous = renderedCitizens[index];
            return !previous ||
                previous.citizen !== citizen ||
                previous.fname !== citizen.fname ||
                previous.lname !== citizen.lname ||
                previous.gender !== citizen.gender ||
                previous.age !== citizen.age ||
                previous.profession !== citizen.profession;
        });

    if (!hasChanged) {
        return;
    }

    document.querySelector("#citizenTable tbody").innerHTML = city.population.map((citizen, index) => {
        const professions = citizen.age < 2
            ? ["child"]
            : ["unemployed", "farmer", "artisan", "trader", "gatherer"];
        const options = professions.map(profession =>
            `<option value="${profession}"${citizen.profession === profession ? " selected" : ""}>${profession}</option>`
        ).join("");
        return `<tr>
            <td>${citizen.fname}</td>
            <td>${citizen.lname}</td>
            <td>${citizen.gender}</td>
            <td>${citizen.age}</td>
            <td><select data-citizen-profession data-citizen-index="${index}"${citizen.age < 2 ? " disabled" : ""}>${options}</select></td>
        </tr>`;
    }).join("");
    renderedCitizens = city.population.map(citizen => ({
        citizen,
        fname: citizen.fname,
        lname: citizen.lname,
        gender: citizen.gender,
        age: citizen.age,
        profession: citizen.profession,
    }));
}

updateVisuals();
updateCitizenTableIfChanged();
main();