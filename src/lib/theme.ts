export function isNight(current: number, sunrise: number, sunset: number) {
  return current < sunrise || current > sunset;
}
