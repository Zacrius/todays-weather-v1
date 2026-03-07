import type { WeatherResult } from "../lib/types";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string | undefined;
function toC(kelvin: number) {
  return Math.round((kelvin - 273.15) * 100) / 100;
}

export async function fetchTodayWeather(
  city: string,
  country: string,
): Promise<WeatherResult> {
  if (!API_KEY) throw new Error("Missing VITE_OPENWEATHER_API_KEY");

  const q = `${city},${country}`.trim();
  const url = new URL("https://api.openweathermap.org/data/2.5/weather");
  url.searchParams.set("q", q);
  url.searchParams.set("appid", API_KEY);

  const res = await fetch(url.toString());
  if (!res.ok) {
    if (res.status === 404) throw new Error("Not found");
    throw new Error(`Request failed (${res.status})`);
  }

  const data = await res.json();

  return {
    city: data?.name ?? city,
    country: data?.sys?.country ?? country,
    main: data?.weather?.[0]?.main ?? "-",
    description: data?.weather?.[0]?.description ?? "-",
    tempMinC: toC(data?.main?.temp_min),
    tempMaxC: toC(data?.main?.temp_max),
    humidity: data?.main?.humidity ?? 0,
    timeIso: new Date().toISOString(),
    timezone: data?.timezone ?? 0,
    sunrise: data?.sys?.sunrise ?? 0,
    sunset: data?.sys?.sunset ?? 0,
    current: data?.dt ?? 0,
  };
}
