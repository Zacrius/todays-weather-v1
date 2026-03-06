export function fmtTime(iso: string) {
  const d = new Date(iso);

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
