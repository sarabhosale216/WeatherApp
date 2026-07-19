let lastData = null;

async function fetchWeather(lat, lon, label){

    const url =
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

    try{

        document.getElementById("status").textContent="Loading...";

        const response = await fetch(url);

        const data = await response.json();

        lastData=data;

        displayWeather(data,label);

        displayForecast(data);

        document.getElementById("status").textContent="";

    }

    catch(error){

        document.getElementById("status").textContent=
        "Unable to load weather.";

    }

}

function displayWeather(data,label){

    document.getElementById("placeName").textContent=label;

    document.getElementById("temp").textContent=
    "Temperature : "+data.current.temperature_2m+" °C";

    document.getElementById("humidity").textContent=
    "Humidity : "+data.current.relative_humidity_2m+"%";

    document.getElementById("condition").textContent=
    "Condition : "+getConditionLabel(data.current.weather_code);

}

function displayForecast(data){

    const forecast=document.getElementById("forecast");

    forecast.innerHTML="";

    data.daily.time.forEach((date,index)=>{

        const day=document.createElement("div");

        day.className="day";

        day.innerHTML=`
        <strong>${date}</strong><br>
        Max : ${data.daily.temperature_2m_max[index]}°<br>
        Min : ${data.daily.temperature_2m_min[index]}°
        `;

        forecast.appendChild(day);

    });

}

function getConditionLabel(code){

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

async function searchCity(city){

    if(city===""){

        document.getElementById("status").textContent=
        "Enter a city name.";

        return;

    }

    const geoUrl=
`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

    try{

        const response=await fetch(geoUrl);

        const data=await response.json();

        if(!data.results){

            document.getElementById("status").textContent=
            "City not found.";

            return;

        }

        const place=data.results[0];

        fetchWeather(
            place.latitude,
            place.longitude,
            place.name
        );

    }

    catch(error){

        document.getElementById("status").textContent=
        "Search failed.";

    }

}

document.getElementById("searchBtn").addEventListener("click",()=>{

    const city=document.getElementById("cityInput").value;

    searchCity(city);

});

document.getElementById("geoBtn").addEventListener("click",()=>{

    navigator.geolocation.getCurrentPosition(

        (position)=>{

            fetchWeather(

                position.coords.latitude,

                position.coords.longitude,

                "Your Location"

            );

        },

        ()=>{

            document.getElementById("status").textContent=
            "Location permission denied.";

        }

    );

});