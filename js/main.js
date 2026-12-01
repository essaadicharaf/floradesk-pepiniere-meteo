import { fetchPlants } from "./api.js";
import { renderKpis, renderPlants } from "./ui.js";
// Charge les plantes, affiche les cartes
let plants = [];
async function initInventory() {
  const feedback = document.getElementById("plants-feedback");
  try {
    feedback.textContent = "Chargement…";
    feedback.classList.remove("hidden");
    plants = await fetchPlants();
    console.log(plants.length, plants[0]);
    const referencesInStock = plants.filter((plant) => plant.quantity > 0).length;
    const totalQuantity = plants.reduce((total, plant) => total + plant.quantity, 0);
    const totalValue = plants.reduce((total, plant) => total + plant.quantity * plant.price, 0);
    renderPlants(plants);
    renderKpis(referencesInStock, totalQuantity, totalValue);
    if (plants.length === 0) {
      feedback.textContent = "Aucune plante dans l’inventaire";
      feedback.classList.remove("hidden");
    } else {
      feedback.classList.add("hidden");
    }
  } catch (error) {
    console.error("FloraDesk initialization failed:", error);
    feedback.classList.remove("hidden");
    feedback.textContent = "Impossible de charger l’inventaire";
  }
}
initInventory();
