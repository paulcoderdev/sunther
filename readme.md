# Sunther Weather App

A fully functional weather application built with TypeScript. Search any city to get current weather conditions, 5-day forecast, and persistent preferences (theme + last searched city) using localStorage.

## Features

- **Search any city** — real-time weather data from OpenWeatherMap API
- **Current conditions** — temperature, feels like, humidity, wind speed, pressure, and weather description
- **Local time display** — adjusts to city's timezone
- **5-day forecast** — shows daily high temperatures with weather icons
- **Dark / Light mode** — toggle theme, preference saved to localStorage
- **Last city saved** — automatically loads last searched city on page refresh
- **Error handling** — clear message when city is not found
- **TypeScript** — full type safety for API responses and DOM elements

## Technologies Used

- TypeScript
- HTML5 / CSS3 (Bootstrap for layout)
- OpenWeatherMap API
- LocalStorage API

## live link
`https://sunther.vercel.app/`

## How to Run Locally

1. Clone this repository
2. Open `index.html` in your browser (or use Live Server in VS Code)
3. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
4. Replace `API_KEY` in the JavaScript with your own key
5. Search for any city

## API Reference

Uses OpenWeatherMap Current Weather Data API and 5-Day Forecast API.

- `weather` endpoint — current conditions
- `forecast` endpoint — 5-day forecast (12:00 PM daily readings)

## What I Learned

- TypeScript interfaces for API responses
- Async/await with error handling
- LocalStorage for user preferences and data persistence
- Dynamic theme toggling (dark/light mode)
- DOM manipulation with type-safe element casting
- Working with external APIs (fetch, response handling)
- UTC to local time conversion using timezone offsets

## Future Improvements

- Geolocation (get weather for user's current location)
- Auto-refresh weather data every 10 minutes
- Add hourly forecast

## Author

Ajayi Paul Kehinde   
SIWES Student — Information Science & Media Studies

## Contact Info
ajayipaul1353@gmail.com
## Date

May 2026