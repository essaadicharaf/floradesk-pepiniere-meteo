import { createPlant, fetchPlants } from "./api.js";
import { afficherErreurChamp, renderKpis, renderPlants } from "./ui.js";
import { validerPlante } from "./validation.js";
let plants = [];
const hostname = window.location.hostname;
const isLocal = hostname === "localhost" || hostname === "127.0.0.1";
function calculerKpis(liste) {
  const totalReferences = liste.length;
  const totalQuantity = liste.reduce((total, plant) => total + plant.quantity, 0);
  const totalValue = liste.reduce((total, plant) => total + plant.quantity * plant.price, 0);
  return { totalReferences, totalQuantity, totalValue };
}
// affiche plantes 1er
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
// create new plants
const plantForm = document.getElementById("plant-form");
const plantName = document.getElementById("plant-name");
const plantScientific = document.getElementById("plant-scientific");
const plantCategory = document.getElementById("plant-category");
const plantExposition = document.getElementById("plant-exposition");
const plantWatering = document.getElementById("plant-watering");
const plantQuantity = document.getElementById("plant-quantity");
const plantPrice = document.getElementById("plant-price");
const plantImage = document.getElementById("plant-image");
plantForm.addEventListener("submit", async (event) => {
  const plantSaveFeedback = document.getElementById("plant-save-feedback");
  event.preventDefault();
  if (!isLocal) return;
  plantSaveFeedback.textContent = "";
  plantSaveFeedback.classList.add("hidden");
  const newPlant = {
    name: plantName.value.trim(),
    scientificName: plantScientific.value.trim(),
    category: plantCategory.value,
    exposition: plantExposition.value,
    watering: plantWatering.value,
    quantity: plantQuantity.value,
    price: plantPrice.value,
    image: plantImage.value.trim(),
  };
  const erreurs = validerPlante(newPlant);
  afficherErreurChamp("name", erreurs.name);
  afficherErreurChamp("quantity", erreurs.quantity);
  afficherErreurChamp("category", erreurs.category);
  afficherErreurChamp("exposition", erreurs.exposition);
  afficherErreurChamp("watering", erreurs.watering);
  afficherErreurChamp("price", erreurs.price);
  afficherErreurChamp("image", erreurs.image);
  if (Object.keys(erreurs).length > 0) {
    return;
  }
  newPlant.id = crypto.randomUUID();
  newPlant.quantity = Number(newPlant.quantity);
  newPlant.price = newPlant.price.replace(",", ".");
  newPlant.price = Number(newPlant.price);
  // console.log(newPlant);
  try {
    const savedPlant = await createPlant(newPlant);
    plants = [...plants, savedPlant];
    const kpis = calculerKpis(plants);
    renderPlants(plants);
    renderKpis(kpis.totalReferences, kpis.totalQuantity, kpis.totalValue);
    plantForm.reset();
    plantSaveFeedback.textContent = "Plante ajoutée.";
    plantSaveFeedback.classList.remove("hidden", "bg-red-50", "border-red-300", "text-red-800");
    plantSaveFeedback.classList.add("bg-green-50", "border-green-300", "text-green-800");
  } catch (error) {
    console.error(error);

    plantSaveFeedback.textContent = "Impossible d’enregistrer la plante";
    plantSaveFeedback.classList.add("bg-red-50", "border-red-300", "text-red-800");
    plantSaveFeedback.classList.remove("hidden", "bg-green-50", "border-green-300", "text-green-800");
  }
});
