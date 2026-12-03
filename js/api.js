export async function fetchPlants() {
  const response = await fetch("./data/plants.json");
  if (!response.ok) {
    throw new Error(`Failed to load plants: HTTP ${response.status}`);
  }
  const data = await response.json();
  const plants = data?.plants;
  return plants;
}
export async function createPlant(newPlant) {
  const response = await fetch("http://localhost:3000/plants", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newPlant),
  });
  if (!response.ok) {
    throw new Error(`Failed to save plant: HTTP ${response.status}`);
  }
  return response.json();
}
export async function updatePlant(id, changes) {
  const response = await fetch(`http://localhost:3000/plants/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
  if (!response.ok) {
    throw new Error(`Impossible de modifier la plante ${response.status}`);
  }
  return response.json();
}
export async function deletePlant(id) {
  const response = await fetch(`http://localhost:3000/plants/${id}`, { method: "DELETE" });
  if (!response.ok) {
    throw new Error(`Impossible de supprimer la plante ${response.status}`);
  }
}
// api weather
export async function findCity(city) {
  const params = new URLSearchParams({ name: city, countryCode: "MA" });
  const url = `https://geocoding-api.open-meteo.com/v1/search?${params}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to search city ${response.status}`);
  }
  const data = await response.json();
  // console.log(data);
  return data.results ?? [];
}
export async function fetchWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: "temperature_2m,wind_speed_10m,precipitation",
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Impossible de récupérer la météo : HTTP ${response.status}`);
  }

  const data = await response.json();
  return data.current;
}
