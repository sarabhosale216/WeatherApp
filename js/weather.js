// ===============================
// Display Current Weather
// ===============================

import { getWeatherIcon } from "./icons.js";

export function displayWeather(city, data) {

    // City
    document.getElementById("placeName").textContent = city.name;

    // Temperature
    document.getElementById("temp").textContent =
        Math.round(data.current.temperature_2m) + "°C";

    // Weather Condition
    document.getElementById("condition").textContent =
        getWeatherCondition(data.current.weather_code);

    // Weather Icon
    document.querySelector(".weather-icon").innerHTML =
        getWeatherIcon(data.current.weather_code);

    // Humidity
    document.getElementById("humidity").textContent =
        data.current.relative_humidity_2m + "%";

    // Wind
    document.getElementById("wind").textContent =
        data.current.wind_speed_10m + " km/h";

    // Pressure
    document.getElementById("pressure").textContent =
        data.current.pressure_msl + " hPa";

    // Cloud Cover
    document.getElementById("cloud").textContent =
        data.current.cloud_cover + "%";
}

// ===============================
// Weather Code → Text
// ===============================

function getWeatherCondition(code){

    if(code===0) return "Clear Sky";

    if(code<=3) return "Partly Cloudy";

    if(code<=48) return "Fog";

    if(code<=57) return "Drizzle";

    if(code<=67) return "Rain";

    if(code<=77) return "Snow";

    if(code<=82) return "Rain Showers";

    if(code<=86) return "Snow Showers";

    if(code<=99) return "Thunderstorm";

    return "Unknown";

}