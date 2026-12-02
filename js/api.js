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
