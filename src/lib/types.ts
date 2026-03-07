export type WeatherResult = {
  city: string;
  country: string;
  main: string;
  description: string;
  tempMinC: number;
  tempMaxC: number;
  humidity: number;
  timeIso: string;
  timezone: number;
  sunrise: number;
  sunset: number;
  current: number;
};

export type HistoryItem = {
  id: string;
  city: string;
  country: string;
  searchedAtIso: string;
};
