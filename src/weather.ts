export type ThemeMode = "light" | "dark";

export function formatLocalTime(timestampUtc: number, timezoneOffsetSec: number) {
  const localMs = (timestampUtc + timezoneOffsetSec) * 1000;
  const d = new Date(localMs);

  return d.toLocaleString(undefined, {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
}

export function showMessage(
  messageContainer: HTMLElement | null,
  message: string,
  type: "success" | "danger" | "info" = "info"
) {

  if (!messageContainer) return;

  messageContainer.innerHTML =
    `<div class="alert alert-${type} mb-0" role="alert">${message}</div>`;
}

export function clearMessage(messageContainer: HTMLElement | null) {

  if (!messageContainer) return;

  messageContainer.innerHTML = "";
}

export function clearWeatherDisplay(
  cityNameEl: HTMLElement | null,
  localTimeEl: HTMLElement | null,
  tempEl: HTMLElement | null,
  feelsEl: HTMLElement | null,
  todaySummaryEl: HTMLElement | null,
  humidityEl: HTMLElement | null,
  windEl: HTMLElement | null,
  pressureEl: HTMLElement | null,
  iconEl: HTMLImageElement | null,
  forecastEl: HTMLElement | null
) {

  cityNameEl && (cityNameEl.textContent = "Weather App");
  localTimeEl && (localTimeEl.textContent = "—");
  tempEl && (tempEl.textContent = "--°");
  feelsEl && (feelsEl.textContent = "Feels like --");
  todaySummaryEl && (todaySummaryEl.textContent = "—");
  humidityEl && (humidityEl.textContent = "Humidity: --");
  windEl && (windEl.textContent = "Wind: --");
  pressureEl && (pressureEl.textContent = "Pressure: --");

  if (iconEl) {
    iconEl.src = "";
    iconEl.alt = "weather icon";
  }

  if (forecastEl) {
    forecastEl.innerHTML = "";
  }
}

export function createSunIcon() {

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="14" fill="#FFD700"/>
    <g stroke="#FFD700" stroke-width="4" stroke-linecap="round">
      <line x1="32" y1="2" x2="32" y2="14"/>
      <line x1="32" y1="50" x2="32" y2="62"/>
      <line x1="2" y1="32" x2="14" y2="32"/>
      <line x1="50" y1="32" x2="62" y2="32"/>
    </g>
  </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function getWeatherIconUrl(
  weatherMain: string,
  description: string,
  iconCode: string | undefined
) {

  const normalized =
    `${weatherMain} ${description}`.toLowerCase();

  if (
    normalized.includes("clear") ||
    normalized.includes("sunny")
  ) {
    return createSunIcon();
  }

  return iconCode
    ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
    : "";
}

export function renderForecast(
  forecastEl: HTMLElement | null,
  forecastItems: any[]
) {

  if (!forecastEl) return;

  forecastEl.innerHTML = "";

  forecastItems.forEach((item) => {

    const date = new Date(item.dt * 1000);

    const dayName = date.toLocaleDateString(undefined, {
      weekday: "short"
    });

    const iconUrl =
      item.weather?.[0]?.icon
        ? `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`
        : "";

    const temp = Math.round(item.main.temp);

    const node = document.createElement("div");

    node.className = "day";

    node.innerHTML = `
      <div class="fw-bold">${dayName}</div>
      <img src="${iconUrl}" width="42" height="42">
      <div>${temp}°</div>
    `;

    forecastEl.appendChild(node);

  });
}

export function renderWeather(
  data: any,
  forecastData: any[] | null,
  cityNameEl: HTMLElement | null,
  localTimeEl: HTMLElement | null,
  tempEl: HTMLElement | null,
  feelsEl: HTMLElement | null,
  todaySummaryEl: HTMLElement | null,
  humidityEl: HTMLElement | null,
  windEl: HTMLElement | null,
  pressureEl: HTMLElement | null,
  iconEl: HTMLImageElement | null,
  forecastEl: HTMLElement | null
) {

  cityNameEl &&
    (cityNameEl.textContent =
      `${data.name}, ${data.sys?.country ?? ""}`);

  localTimeEl &&
    (localTimeEl.textContent =
      formatLocalTime(
        Math.floor(Date.now() / 1000),
        data.timezone ?? 0
      ));

  tempEl &&
    (tempEl.textContent =
      `${Math.round(data.main.temp)}°`);

  feelsEl &&
    (feelsEl.textContent =
      `Feels like ${Math.round(data.main.feels_like)}°`);

  todaySummaryEl &&
    (todaySummaryEl.textContent =
      data.weather?.[0]?.description ?? "");

  humidityEl &&
    (humidityEl.textContent =
      `Humidity: ${data.main.humidity}%`);

  windEl &&
    (windEl.textContent =
      `Wind: ${Math.round((data.wind?.speed ?? 0) * 3.6)} km/h`);

  pressureEl &&
    (pressureEl.textContent =
      `Pressure: ${data.main.pressure} hPa`);

  if (iconEl) {

    iconEl.src = getWeatherIconUrl(
      data.weather?.[0]?.main ?? "",
      data.weather?.[0]?.description ?? "",
      data.weather?.[0]?.icon
    );

    iconEl.alt =
      data.weather?.[0]?.description ?? "weather icon";
  }

  if (forecastData) {
    renderForecast(forecastEl, forecastData);
  }
}

export async function fetchWeather(city: string, apiKey: string) {

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
  );

  if (!response.ok) return null;

  return response.json();
}

export async function fetchForecast(city: string, apiKey: string) {

  try {

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) return null;

    const data = await response.json();

    const days: any[] = [];

    for (const item of data.list) {

      if (item.dt_txt?.includes("12:00:00")) {
        days.push(item);
      }

      if (days.length >= 5) break;
    }

    if (days.length === 0) {

      for (let i = 0; i < Math.min(5, data.list.length); i++) {
        days.push(data.list[i]);
      }

    }

    return days;

  } catch {

    return null;

  }
}