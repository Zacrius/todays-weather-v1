// Format date object to display DD-MM-YYYY HH:MMam/pm
export function formatDate(d: Date) {
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, "0");

  const ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12 || 12;

  const hourStr = String(hours).padStart(2, "0");

  return `${day}-${month}-${year} ${hourStr}:${minutes}${ampm}`;
}

// Format local time
export function formatLocalTime(iso: string) {
  return formatDate(new Date(iso));
}

// Format searched country/city time using timezone offset
export function formatCityTime(iso: string, timezone: number) {
  const utc = new Date(iso).getTime() + new Date().getTimezoneOffset() * 60000;

  const cityTime = new Date(utc + timezone * 1000);

  return formatDate(cityTime);
}
