import { fetchPlants } from "./api.js";
import { renderKpis, renderPlants } from "./ui.js";
// Charge les plantes, affiche les cartes
async function initInventory() {
  try {
    const plants = await fetchPlants();

    const referencesInStock = plants.filter((plant) => plant.quantity > 0).length;

    const totalQuantity = plants.reduce((total, plant) => total + plant.quantity, 0);

    const totalValue = plants.reduce((total, plant) => total + plant.quantity * plant.price, 0);

    renderPlants(plants);
    renderKpis(referencesInStock, totalQuantity, totalValue);
  } catch (error) {
    console.error("FloraDesk initialization failed:", error);
  }
}

initInventory();
