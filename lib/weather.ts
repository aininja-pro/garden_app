export interface WeatherData {
  currentTemp: number;           // °F
  precipitation: number;         // mm in last hour
  weatherCode: number;           // WMO code
  weeklyMinTemp: number;         // lowest min in next 7 days (°F)
  frostRisk: boolean;            // true if any day < 32°F in next 7 days
  frostDate: string | null;      // ISO date of first frost day, if any
  season: "spring" | "summer" | "fall" | "winter";
  summary: string;               // human-readable one-liner for AI prompt
}

export async function getWeather(lat: number, lng: number): Promise<WeatherData> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lat}&longitude=${lng}` +
    `&current=temperature_2m,precipitation,weathercode` +
    `&daily=temperature_2m_min,temperature_2m_max,precipitation_sum` +
    `&temperature_unit=fahrenheit` +
    `&forecast_days=7` +
    `&timezone=auto`;

  const res = await fetch(url, { next: { revalidate: 3600 } }); // cache 1 hour
  if (!res.ok) throw new Error(`Open-Meteo error: ${res.status}`);

  const data = await res.json();

  const currentTemp: number = data.current.temperature_2m;
  const precipitation: number = data.current.precipitation;
  const weatherCode: number = data.current.weathercode;
  const dailyMins: number[] = data.daily.temperature_2m_min;
  const weeklyMinTemp = Math.min(...dailyMins);
  const frostIndex = dailyMins.findIndex((t: number) => t < 32);
  const frostRisk = frostIndex !== -1;
  const frostDate = frostRisk ? data.daily.time[frostIndex] : null;

  const season = getSeason(lat);
  const summary = buildSummary(currentTemp, weatherCode, frostRisk, frostDate);

  return { currentTemp, precipitation, weatherCode, weeklyMinTemp, frostRisk, frostDate, season, summary };
}

function getSeason(lat: number): WeatherData["season"] {
  const month = new Date().getMonth() + 1; // 1-12
  const isNorthern = lat >= 0;
  if (isNorthern) {
    if (month >= 3 && month <= 5) return "spring";
    if (month >= 6 && month <= 8) return "summer";
    if (month >= 9 && month <= 11) return "fall";
    return "winter";
  } else {
    if (month >= 3 && month <= 5) return "fall";
    if (month >= 6 && month <= 8) return "winter";
    if (month >= 9 && month <= 11) return "spring";
    return "summer";
  }
}

function buildSummary(temp: number, code: number, frostRisk: boolean, frostDate: string | null): string {
  const tempStr = `${Math.round(temp)}°F`;
  const conditionStr = wmoCodeToText(code);
  const frostStr = frostRisk
    ? ` Frost expected ${frostDate ? `on ${frostDate}` : "this week"} — protect tender plants.`
    : " No frost risk in the next 7 days.";
  return `Currently ${tempStr}, ${conditionStr}.${frostStr}`;
}

function wmoCodeToText(code: number): string {
  if (code === 0) return "clear skies";
  if (code <= 2) return "partly cloudy";
  if (code === 3) return "overcast";
  if (code <= 49) return "foggy";
  if (code <= 59) return "drizzling";
  if (code <= 69) return "raining";
  if (code <= 79) return "snowing";
  if (code <= 84) return "rain showers";
  if (code <= 94) return "thunderstorms";
  return "severe weather";
}
