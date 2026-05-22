export declare function formatLocalTime(timestampUtc: number, timezoneOffsetSec: number): string;
export declare function createSunIcon(): string;
export declare function getWeatherIconUrl(weatherMain: string, description: string, iconCode: string | undefined): string;
export declare function fetchWeather(city: string, apiKey: string): Promise<any>;
export declare function fetchForecast(city: string, apiKey: string): Promise<any>;
//# sourceMappingURL=weather.d.ts.map