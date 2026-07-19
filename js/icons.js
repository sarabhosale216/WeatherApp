// ===============================
// Weather Icons
// ===============================

export function getWeatherIcon(code){

    if(code===0){

        return "☀️";

    }

    if(code<=3){

        return "🌤";

    }

    if(code<=48){

        return "🌫";

    }

    if(code<=67){

        return "🌧";

    }

    if(code<=77){

        return "❄️";

    }

    if(code<=99){

        return "⛈";

    }

    return "☁️";

}