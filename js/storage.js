// ==========================================
// Local Storage Manager
// ==========================================

const RECENT_KEY = "weather_recent";
const FAVORITE_KEY = "weather_favorites";

// ==========================================
// Recent Searches
// ==========================================

export function saveRecentCity(city) {

    let recent = getRecentCities();

    // Remove duplicate
    recent = recent.filter(item => item !== city);

    // Add new city at the beginning
    recent.unshift(city);

    // Keep only last 5
    recent = recent.slice(0, 5);

    localStorage.setItem(
        RECENT_KEY,
        JSON.stringify(recent)
    );

}

export function getRecentCities() {

    return JSON.parse(
        localStorage.getItem(RECENT_KEY)
    ) || [];

}

// ==========================================
// Favorite Cities
// ==========================================

export function saveFavorite(city) {

    let favorites = getFavorites();

    if (!favorites.includes(city)) {

        favorites.push(city);

        localStorage.setItem(
            FAVORITE_KEY,
            JSON.stringify(favorites)
        );

    }

}

export function removeFavorite(city) {

    let favorites = getFavorites();

    favorites = favorites.filter(item => item !== city);

    localStorage.setItem(
        FAVORITE_KEY,
        JSON.stringify(favorites)
    );

}

export function getFavorites() {

    return JSON.parse(
        localStorage.getItem(FAVORITE_KEY)
    ) || [];

}

export function isFavorite(city) {

    return getFavorites().includes(city);

}