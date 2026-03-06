import { useState } from "react";
import WeatherPage from "./pages/WeatherPage";
import bgLight from "./assets/bg-light.png";
import bgDark from "./assets/bg-dark.png";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div
        className="min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url(${dark ? bgDark : bgLight})`,
        }}
      >
        <div className="flex justify-center pt-6">
          <button
            onClick={() => setDark((prev) => !prev)}
            className="relative w-14 h-8 rounded-full border border-white/40 dark:border-white/20 bg-white/25 dark:bg-white/10 backdrop-blur flex items-center transition"
            aria-label="Toggle theme"
          >
            <span
              className={`absolute w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out ${
                dark ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <WeatherPage />
      </div>
    </div>
  );
}
