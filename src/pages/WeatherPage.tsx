import { useEffect, useMemo, useState } from "react";
import { fetchTodayWeather } from "../services/weatherApi";
import type { HistoryItem, WeatherResult } from "../lib/types";
import { loadHistory, saveHistory } from "../lib/storage";

import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import HistoryList from "../components/HistoryList";
import { isNight } from "../lib/theme";

function uid() {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

type Props = {
  mode: "light" | "dark" | "auto";
  setAutoDark: (dark: boolean) => void;
};

export default function WeatherPage({ mode, setAutoDark }: Props) {
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [weather, setWeather] = useState<WeatherResult | null>(null);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const canSearch = useMemo(
    () => city.trim().length > 0 && country.trim().length > 0,
    [city, country],
  );

  async function runSearch(
    nextCity: string,
    nextCountry: string,
    addToHistory: boolean,
  ) {
    setError(null);
    setLoading(true);

    try {
      const result = await fetchTodayWeather(
        nextCity.trim(),
        nextCountry.trim(),
      );

      setWeather(result);

      if (mode === "auto") {
        const night = isNight(result.current, result.sunrise, result.sunset);
        setAutoDark(night);
      }

      if (addToHistory) {
        const item: HistoryItem = {
          id: uid(),
          city: nextCity.trim(),
          country: nextCountry.trim(),
          searchedAtIso: new Date().toISOString(),
        };

        setHistory((prev) => [item, ...prev].slice(0, 20));
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Something went wrong";

      setError(
        msg === "Not found" ? "Not found. Please check city/country." : msg,
      );

      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  function onSearch() {
    if (!canSearch) {
      setError("Please enter both city and country.");
      return;
    }

    runSearch(city, country, true);
  }

  function onClear() {
    setCity("");
    setCountry("");
    setWeather(null);
    setError(null);
  }

  function onSearchHistoryItem(it: HistoryItem) {
    setCity(it.city);
    setCountry(it.country);
    runSearch(it.city, it.country, false);
  }

  function onDeleteHistoryItem(id: string) {
    setHistory((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <div className="min-h-screen flex justify-center items-start p-6 text-slate-900 dark:text-white bg-cover bg-center">
      <div className="w-full max-w-md md:max-w-2xl">
        <SearchBar
          city={city}
          country={country}
          setCity={setCity}
          setCountry={setCountry}
          onSearch={onSearch}
          onClear={onClear}
          loading={loading}
        />

        {error && (
          <div className="mt-4 rounded-xl border border-red-300/30 bg-red-500/15 px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <div className="mt-20 rounded-[40px] bg-white/20 dark:bg-white/10 backdrop-blur-[20px] border border-white/50 dark:border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
          {!weather && (
            <div className="mt-6 md:mt-12 text-center text-slate-700/70 dark:text-white/70">
              Search a city and country to view today's weather.
            </div>
          )}
          {weather && <WeatherCard weather={weather} />}

          <div className="px-4 md:px-8 pb-8 pt-4">
            <div className="rounded-3xl bg-white/15 dark:bg-white/10 border border-white/20 dark:border-white/10 backdrop-blur-xl p-6">
              <h2 className="mb-4 text-base font-semibold text-slate-900/80 dark:text-white/80">
                Search History
              </h2>

              <HistoryList
                items={history}
                onSearchItem={onSearchHistoryItem}
                onDeleteItem={onDeleteHistoryItem}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
