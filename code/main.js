import { City } from "./city.js";

const city = new City("My Town", 1000);

var season = "Spring"; // Default season
var seasonDuration = 15; // Duration of each season in seconds
var seasonTimer = 0; // Timer to track the current season duration
var seasonOrder = ["Spring", "Summer", "Autumn", "Winter"]; // Order of seasons

function main() {
    var timer = setInterval(function () {
        city.update();
        updateVisuals();
    }, 1000);
}

function updateVisuals() {
    // Update the visuals of the population and food on the webpage
    document.getElementById("population").innerText = "Population: " + city.getPopulation() + " (Unemployed: " + city.getUnemployed() + ")";
    var foodWarning = city.getFood() < Math.round(city.getPopulation() / 2) ? "!" : "";
    document.getElementById("food").innerText = "Food: " + city.getFood() + foodWarning;
    document.getElementById("growthRate").innerText = "Growth Rate: " + city.getRateOfGrowth();
    document.getElementById("nextGrowth").innerText = "Next Growth: " + Math.round(city.getPopulation() / 3);
}

main();