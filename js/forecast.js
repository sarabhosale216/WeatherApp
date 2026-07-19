// ===============================
// Forecast Functions
// ===============================

// -------- Hourly Forecast --------

export function displayHourlyForecast(data) {

    const hourlyContainer = document.getElementById("hourlyForecast");

    hourlyContainer.innerHTML = "";

    // Show next 24 hours
    for (let i = 0; i < 24; i++) {

        const hour = new Date(data.hourly.time[i]);

        const card = document.createElement("div");

        card.className = "hour-card";

        card.innerHTML = `
            <h4>${hour.getHours()}:00</h4>

            <div style="font-size:35px;">
                ${getHourlyIcon(data.hourly.weather_code[i])}
            </div>

            <p>${Math.round(data.hourly.temperature_2m[i])}°C</p>
        `;

        hourlyContainer.appendChild(card);

    }

}

// -------- Weekly Forecast --------

export function displayWeeklyForecast(data) {

    const forecast = document.getElementById("forecast");

    forecast.innerHTML = "";

    data.daily.time.forEach((day, index) => {

        const date = new Date(day);

        const weekday = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h3>${weekday}</h3>

            <div style="font-size:40px;">
                ${getHourlyIcon(data.daily.weather_code[index])}
            </div>

            <p>
                ${Math.round(data.daily.temperature_2m_max[index])}°
                /
                ${Math.round(data.daily.temperature_2m_min[index])}°
            </p>
        `;

        forecast.appendChild(card);

    });

}

// -------- Sunrise & Sunset --------

export function displaySunTimes(data){

    document.getElementById("sunrise").textContent =
        formatTime(data.daily.sunrise[0]);

    document.getElementById("sunset").textContent =
        formatTime(data.daily.sunset[0]);

}

// -------- Helpers --------

function formatTime(time){

    return new Date(time).toLocaleTimeString([],{

        hour:"2-digit",

        minute:"2-digit"

    });

}

function getHourlyIcon(code){

    if(code===0) return "☀️";

    if(code<=3) return "🌤";

    if(code<=48) return "🌫";

    if(code<=67) return "🌧";

    if(code<=77) return "❄️";

    if(code<=99) return "⛈";

    return "☁️";

}