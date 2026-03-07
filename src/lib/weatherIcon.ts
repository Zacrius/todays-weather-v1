import dayIcon from "../assets/weather/day.svg";
import nightIcon from "../assets/weather/night.svg";
import cloudIcon from "../assets/weather/cloud.png";
import rainIcon from "../assets/weather/clear-cloud.png";
import clearCloudIcon from "../assets/weather/clear-cloud.png";

// To add more weather icons to main weather conditions
const weatherMap: Record<string, string> = {
  Clouds: cloudIcon,
  Rain: rainIcon,
  Drizzle: rainIcon,
  Thunderstorm: rainIcon,
};

// Resolve weather icon based on main weather condition and time of day
export function resolveWeatherIcon(main: string, isNight: boolean) {
  if (main === "Clear") {
    return isNight ? nightIcon : dayIcon;
  }

  return weatherMap[main] ?? clearCloudIcon;
}
