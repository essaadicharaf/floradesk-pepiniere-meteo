const lastWeather = "floradesk-last-weather";

export function saveLastWeather(resultat) {
  const text = JSON.stringify(resultat);
  localStorage.setItem(lastWeather, text);
}
export function getLastWeather() {
  const text = localStorage.getItem(lastWeather);
  if (text === null) return null;
  return JSON.parse(text);
}
