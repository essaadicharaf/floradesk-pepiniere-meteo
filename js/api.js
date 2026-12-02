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
