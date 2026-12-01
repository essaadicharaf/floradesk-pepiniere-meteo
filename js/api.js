export async function fetchPlants() {
  const response = await fetch("./data/plants.json");

  if (!response.ok) {
    throw new Error(`Failed to load plants: HTTP ${response.status}`);
  }

  const data = await response.json();
  // const plants = Array.isArray(data) ? data : data?.plants;
  const plants = data?.plants;

  // if (!Array.isArray(plants)) {
  //   throw new Error("Format de plants.json invalide.");
  // }

  // return plants.map((plant) => ({
  //   id: plant.id,
  //   name: plant.name ?? plant.nom,
  //   scientificName: plant.scientificName ?? "",
  //   category: plant.category ?? plant.categorie,
  //   exposition: plant.exposition,
  //   watering: plant.watering ?? "",
  //   quantity: plant.quantity ?? plant.quantite,
  //   price: plant.price ?? plant.prix,
  //   image: plant.image ?? "",
  // }));
  return plants;
}
