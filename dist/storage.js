export const STORAGE_THEME = "sunther-theme";
export const STORAGE_CITY = "sunther-city";
export const STORAGE_WEATHER = "sunther-weather";
export const STORAGE_FORECAST = "sunther-forecast";
export function saveAppData(city, current, forecast) {
    localStorage.setItem(STORAGE_CITY, city);
    localStorage.setItem(STORAGE_WEATHER, JSON.stringify(current));
    localStorage.setItem(STORAGE_FORECAST, JSON.stringify(forecast));
}
export function loadSavedAppData(cityInput, renderWeather, clearWeatherDisplay) {
    const storedCity = localStorage.getItem(STORAGE_CITY);
    const storedWeather = localStorage.getItem(STORAGE_WEATHER);
    const storedForecast = localStorage.getItem(STORAGE_FORECAST);
    if (storedCity && cityInput) {
        cityInput.value = storedCity;
    }
    if (storedWeather) {
        try {
            const weather = JSON.parse(storedWeather);
            const forecast = storedForecast
                ? JSON.parse(storedForecast)
                : null;
            renderWeather(weather, forecast);
        }
        catch {
            clearWeatherDisplay();
        }
    }
}
//# sourceMappingURL=storage.js.map