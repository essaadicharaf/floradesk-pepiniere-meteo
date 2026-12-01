import { fetchPlants } from "./api.js";
import { renderKpis, renderPlants } from "./ui.js";

let plants = [];

function calculerKpis(liste) {
  const totalReferences = liste.length;
  const totalQuantity = liste.reduce((total, plant) => total + plant.quantity, 0);
  const totalValue = liste.reduce((total, plant) => total + plant.quantity * plant.price, 0);

  return { totalReferences, totalQuantity, totalValue };
}

async function initInventory() {
  const feedback = document.getElementById("plants-feedback");

  try {
    feedback.textContent = "Chargement…";
    feedback.classList.remove("hidden");

    plants = await fetchPlants();
    const kpis = calculerKpis(plants);

    renderPlants(plants);
    renderKpis(kpis.totalReferences, kpis.totalQuantity, kpis.totalValue);
  } catch (error) {
    console.error("FloraDesk initialization failed:", error);
    feedback.textContent = "Impossible de charger l’inventaire";
    feedback.classList.remove("hidden");
  }
}

initInventory();
