export async function fetchPlants() {
  const response = await fetch("./data/plants.json");
  if (!response.ok) {
    throw new Error(`Failed to load plants: HTTP ${response.status}`);
  }
  const data = await response.json();
  // console.log("Is data an array?", Array.isArray(data));
  if (Array.isArray(data)) {
    return data;
  }
  if (Array.isArray(data?.plants)) {
    return data.plants;
  }
  throw new Error("Format de plants.json invalide");
}
