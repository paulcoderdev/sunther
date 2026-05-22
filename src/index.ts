import {
  fetchWeather,
  fetchForecast,
  renderWeather,
  clearWeatherDisplay,
  showMessage,
  clearMessage,
  ThemeMode
} from "./weather.js";

import {
  saveAppData,
  loadSavedAppData
} from "./storage.js";

const form = document.getElementById("MyForm") as HTMLFormElement | null;
const cityInput = document.getElementById("cityInput") as HTMLInputElement | null;
const themeToggle = document.getElementById("themeToggle") as HTMLButtonElement | null;
const messageContainer = document.getElementById("messageContainer");

const cityNameEl = document.getElementById("cityName");
const localTimeEl = document.getElementById("localTime");
const tempEl = document.getElementById("temp");
const feelsEl = document.getElementById("feelsLike");
const iconEl = document.getElementById("weatherIcon") as HTMLImageElement | null;
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const pressureEl = document.getElementById("pressure");
const todaySummaryEl = document.getElementById("todaySummary");
const forecastEl = document.getElementById("forecast");

function setTheme(mode: ThemeMode) {

  document.body.classList.toggle("theme-dark", mode === "dark");
  document.body.classList.toggle("theme-light", mode === "light");

  if (themeToggle) {
    themeToggle.textContent =
      mode === "dark"
        ? "Light Mode"
        : "Dark Mode";
  }

  localStorage.setItem("sunther-theme", mode);
}

function loadTheme() {

  const stored =
    localStorage.getItem("sunther-theme") as ThemeMode | null;

  setTheme(stored === "dark" ? "dark" : "light");
}

form?.addEventListener("submit", async (event: SubmitEvent) => {

  event.preventDefault();

  const city = cityInput?.value.trim() ?? "";

  if (!city) return;

  clearMessage(messageContainer);

  clearWeatherDisplay(
    cityNameEl,
    localTimeEl,
    tempEl,
    feelsEl,
    todaySummaryEl,
    humidityEl,
    windEl,
    pressureEl,
    iconEl,
    forecastEl
  );

  const API_KEY = "c348426692ea892bd730f95ffdcae2ef";

  const weatherData =
    await fetchWeather(city, API_KEY);

  if (!weatherData) {

    clearWeatherDisplay(
      cityNameEl,
      localTimeEl,
      tempEl,
      feelsEl,
      todaySummaryEl,
      humidityEl,
      windEl,
      pressureEl,
      iconEl,
      forecastEl
    );

    showMessage(
      messageContainer,
      "City not found. Please check your spelling and try again.",
      "danger"
    );

    return;
  }

  const forecastData =
    await fetchForecast(city, API_KEY);

  renderWeather(
    weatherData,
    forecastData,
    cityNameEl,
    localTimeEl,
    tempEl,
    feelsEl,
    todaySummaryEl,
    humidityEl,
    windEl,
    pressureEl,
    iconEl,
    forecastEl
  );

  saveAppData(
    city,
    weatherData,
    forecastData ?? []
  );

  showMessage(
    messageContainer,
    `Weather loaded for ${weatherData.name}.`,
    "success"
  );
});

themeToggle?.addEventListener("click", () => {

  const currentTheme =
    document.body.classList.contains("theme-dark")
      ? "dark"
      : "light";

  setTheme(
    currentTheme === "dark"
      ? "light"
      : "dark"
  );
});

loadTheme();

loadSavedAppData(
  cityInput,
  (weather: any, forecast: any) => {
    renderWeather(
      weather,
      forecast,
      cityNameEl,
      localTimeEl,
      tempEl,
      feelsEl,
      todaySummaryEl,
      humidityEl,
      windEl,
      pressureEl,
      iconEl,
      forecastEl
    );
  },
  () => {
    clearWeatherDisplay(
      cityNameEl,
      localTimeEl,
      tempEl,
      feelsEl,
      todaySummaryEl,
      humidityEl,
      windEl,
      pressureEl,
      iconEl,
      forecastEl
    );
  }
);