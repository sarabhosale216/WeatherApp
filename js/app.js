// ===============================
// Imports
// ===============================

import { getCoordinates, getWeather } from "./api.js";
import { displayWeather } from "./weather.js";
import {
    displayHourlyForecast,
    displayWeeklyForecast,
    displaySunTimes
} from "./forecast.js";

// ===============================
// DOM Elements
// ===============================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const geoBtn = document.getElementById("geoBtn");
const status = document.getElementById("status");

// ===============================
// Search Weather by City
// ===============================

async function searchCity() {

    const cityName = cityInput.value.trim();

    if (cityName === "") {
        status.textContent = "Please enter a city name.";
        return;
    }

    status.textContent = "Loading weather...";

    try {

        const city = await getCoordinates(cityName);

        const weather = await getWeather(
            city.latitude,
            city.longitude
        );

        displayWeather(city, weather);

        displayHourlyForecast(weather);

        displayWeeklyForecast(weather);

        displaySunTimes(weather);

        status.textContent = "";

    }

    catch (error) {

        status.textContent = error.message;

    }

}

// ===============================
// Search Using Current Location
// ===============================

async function getCurrentLocation() {

    if (!navigator.geolocation) {

        status.textContent = "Geolocation is not supported.";

        return;

    }

    status.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            try {

                const weather = await getWeather(

                    position.coords.latitude,

                    position.coords.longitude

                );

                const city = {

                    name: "Your Location"

                };

                displayWeather(city, weather);

                displayHourlyForecast(weather);

                displayWeeklyForecast(weather);

                displaySunTimes(weather);

                status.textContent = "";

            }

            catch (error) {

                status.textContent = error.message;

            }

        },

        () => {

            status.textContent =

                "Unable to access your location.";

        }

    );

}

// ===============================
// Event Listeners
// ===============================

searchBtn.addEventListener("click", searchCity);

geoBtn.addEventListener("click", getCurrentLocation);

cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        searchCity();

    }

});

// ===============================
// Default Weather on Page Load
// ===============================

window.addEventListener("load", () => {

    cityInput.value = "Mumbai";

    searchCity();

});