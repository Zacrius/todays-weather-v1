import type { WeatherResult } from "../lib/types";
import { formatCityTime } from "../lib/time";
import cloudIcon from "../assets/weather/cloud.png";
import { resolveWeatherIcon } from "../lib/weatherIcon";
import { isNight } from "../lib/theme";

type Props = {
  weather: WeatherResult | null;
};

export default function WeatherCard({ weather }: Props) {
  const temp = weather ? Math.round(weather.tempMaxC) : null;
  const hi = weather ? Math.round(weather.tempMaxC) : null;
  const lo = weather ? Math.round(weather.tempMinC) : null;

  const night = weather
    ? isNight(weather.current, weather.sunrise, weather.sunset)
    : false;

  const iconSrc = weather ? resolveWeatherIcon(weather.main, night) : cloudIcon;

  return (
    <div className="relative p-8 mb-6">
      <img
        src={iconSrc}
        className="absolute -top-12 md:-top-16 right-0 md:right-10 w-44 md:w-52 pointer-events-none select-none"
        alt="weather icon"
      />

      <div className="flex justify-between md:block">
        <div>
          <div className="text-md font-medium text-slate-800/80 dark:text-white/80">
            Today's Weather
          </div>

          <div className="mt-2 text-[80px] leading-none font-bold tracking-tight text-violet-700 dark:text-white">
            {temp !== null ? `${temp}°` : "--"}
          </div>

          <div className="mt-2 text-sm text-slate-900/80 font-semibold dark:text-white/70">
            H: {hi !== null ? `${hi}°` : "--"} L:{" "}
            {lo !== null ? `${lo}°` : "--"}
          </div>

          <div className="text-slate-700/80 dark:text-white/85 mt-1">
            {weather ? `${weather.city}, ${weather.country}` : "—"}
          </div>
        </div>

        <div className="flex flex-col items-end text-right text-sm text-slate-700/80 dark:text-white/70 md:hidden mt-26">
          <div className="font-medium text-slate-900/70 dark:text-white/80">
            {weather ? weather.main : "—"}
          </div>

          <div>
            Humidity:{" "}
            <span className="font-semibold text-slate-700/80 dark:text-white/85">
              {weather ? `${weather.humidity}%` : "--"}
            </span>
          </div>

          <div>
            {weather ? formatCityTime(weather.timeIso, weather.timezone) : "—"}
          </div>
        </div>

        <div className="hidden md:flex md:items-center md:gap-10 mt-4 text-sm text-slate-700/80 dark:text-white/70">
          <div className="font-semibold text-slate-700/80 dark:text-white/85">
            {weather ? `${weather.city}, ${weather.country}` : "—"}
          </div>

          <div>
            {weather ? formatCityTime(weather.timeIso, weather.timezone) : "—"}
          </div>

          <div>
            Humidity:{" "}
            <span className="font-semibold text-slate-900/80 dark:text-white/85">
              {weather ? `${weather.humidity}%` : "--"}
            </span>
          </div>

          <div className="font-medium text-slate-900/70 dark:text-white/80">
            {weather ? weather.main : "—"}
          </div>
        </div>
      </div>
    </div>
  );
}
