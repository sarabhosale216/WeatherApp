// ===============================
// API Configuration
// ===============================

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// ===============================
// Search City
// ===============================

export async function getCoordinates(city) {

    try {

        const response = await fetch(
            `${GEO_URL}?name=${encodeURIComponent(city)}&count=1`
        );

        if (!response.ok) {
            throw new Error("Unable to search city.");
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            throw new Error("City not found.");
        }

        return data.results[0];

    }

    catch (error) {

        throw error;

    }

}

// ===============================
// Current Weather
// ===============================

export async function getWeather(latitude, longitude) {

    const url =
        `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,pressure_msl,cloud_cover` +
        `&hourly=temperature_2m,weather_code` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset` +
        `&timezone=auto`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to fetch weather.");
        }

        return await response.json();

    }

    catch (error) {

        throw error;

    }

}