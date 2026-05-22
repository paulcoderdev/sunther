export declare const STORAGE_THEME = "sunther-theme";
export declare const STORAGE_CITY = "sunther-city";
export declare const STORAGE_WEATHER = "sunther-weather";
export declare const STORAGE_FORECAST = "sunther-forecast";
export type ThemeMode = "light" | "dark";
export declare function setTheme(mode: ThemeMode, themeToggle: HTMLButtonElement | null): void;
export declare function loadTheme(themeToggle: HTMLButtonElement | null): void;
export declare function saveAppData(city: string, current: any, forecast: any[]): void;
//# sourceMappingURL=storage.d.ts.map