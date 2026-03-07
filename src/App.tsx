import { useState } from "react";
import WeatherPage from "./pages/WeatherPage";
import bgLight from "./assets/bg-light.png";
import bgDark from "./assets/bg-dark.png";
import { Sun, Moon, SunMoon } from "lucide-react";

type ThemeMode = "light" | "dark" | "auto";

export default function App() {
  const [mode, setMode] = useState<ThemeMode>("light");
  const [autoDark, setAutoDark] = useState(false);
  const dark = mode === "dark" || (mode === "auto" && autoDark);
  return (
    <div className={dark ? "dark" : ""}>
      <div
        className="min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url(${dark ? bgDark : bgLight})`,
        }}
      >
        <div className="flex justify-center pt-6">
          <div className="flex gap-1 rounded-full bg-white/25 dark:bg-white/10 p-1 backdrop-blur border border-white/40">
            <button
              onClick={() => setMode("light")}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm ${
                mode === "light" ? "bg-white text-slate-900" : "text-white/80"
              }`}
            >
              <Sun size={16} />
              Light
            </button>

            <button
              onClick={() => setMode("auto")}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm ${
                mode === "auto" ? "bg-white text-slate-900" : "text-white/80"
              }`}
            >
              <SunMoon size={16} />
              Auto
            </button>

            <button
              onClick={() => setMode("dark")}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm ${
                mode === "dark" ? "bg-white text-slate-900" : "text-white/80"
              }`}
            >
              <Moon size={16} />
              Dark
            </button>
          </div>
        </div>

        <WeatherPage mode={mode} setAutoDark={setAutoDark} />
      </div>
    </div>
  );
}
