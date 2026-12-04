import { createPlant, deletePlant, fetchPlants, fetchWeather, findCity, updatePlant } from "./api.js";
import { getLastWeather, saveLastWeather } from "./storage.js";
import { afficherErreurChamp, renderKpis, renderPlants } from "./ui.js";
import { validerPlante } from "./validation.js";
const mobileNav = document.getElementById("mobile-nav");
mobileNav?.querySelector("nav")?.addEventListener("click", (event) => {
  if (event.target.closest("a[href^='#']")) {
    mobileNav.open = false;
  }
});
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
    applyFilters();
    renderKpis(kpis.totalReferences, kpis.totalQuantity, kpis.totalValue);
  } catch (error) {
    console.error("FloraDesk initialization failed:", error);
    feedback.textContent = "Impossible de charger l’inventaire";
    feedback.classList.remove("hidden");
  }
}
// create new plants
const plantForm = document.getElementById("plant-form");
const plantId = document.getElementById("plant-id");
const plantName = document.getElementById("plant-name");
const plantScientific = document.getElementById("plant-scientific");
const plantCategory = document.getElementById("plant-category");
const plantExposition = document.getElementById("plant-exposition");
const plantWatering = document.getElementById("plant-watering");
const plantQuantity = document.getElementById("plant-quantity");
const plantPrice = document.getElementById("plant-price");
const plantImage = document.getElementById("plant-image");
const submitPlantBtn = document.getElementById("submit-plant-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
//validation inputs
const champsValides = ["name", "category", "exposition", "quantity", "price", "image"];
plantForm.addEventListener("input", (event) => {
  const champ = event.target.name;
  if (!champsValides.includes(champ)) return;
  const donnees = Object.fromEntries(new FormData(plantForm));
  const erreurs = validerPlante(donnees);
  if (champ === "name") verifierNomUnique(donnees, erreurs);
  afficherErreurChamp(champ, erreurs[champ]);
});
//
function verifierNomUnique(donnees, erreurs) {
  if (erreurs.name) return;
  const nom = donnees.name.trim().toLowerCase();
  const idEnCours = plantId.value;
  const nomExiste = plants.some((plant) => String(plant.id) !== idEnCours && plant.name.trim().toLowerCase() === nom);
  if (nomExiste) {
    erreurs.name = "Une plante porte déjà ce nom.";
  }
}
//validation form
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
  verifierNomUnique(newPlant, erreurs);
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
  //edit
  const editId = plantId.value;
  newPlant.quantity = Number(newPlant.quantity);
  newPlant.price = newPlant.price.replace(",", ".");
  newPlant.price = Number(newPlant.price);
  // console.log(newPlant);
  try {
    //edit
    if (editId !== "") {
      const savedPlant = await updatePlant(editId, newPlant);
      plants = plants.map((plant) => {
        if (String(plant.id) === editId) {
          return { ...plant, ...savedPlant };
        }
        return plant;
      });
      // create
    } else {
      newPlant.id = crypto.randomUUID();
      const savedPlant = await createPlant(newPlant);
      plants = [...plants, savedPlant];
    }
    const kpis = calculerKpis(plants);
    applyFilters();
    renderKpis(kpis.totalReferences, kpis.totalQuantity, kpis.totalValue);
    plantForm.reset();
    plantId.value = "";
    submitPlantBtn.textContent = "Enregistrer la plante";
    plantSaveFeedback.textContent = editId !== "" ? "Plante modifiée." : "Plante ajoutée.";
    plantSaveFeedback.classList.remove("hidden", "bg-red-50", "border-red-300", "text-red-800");
    plantSaveFeedback.classList.add("bg-green-50", "border-green-300", "text-green-800");
    cancelEditBtn.classList.add("hidden");
  } catch (error) {
    console.error(error);
    plantSaveFeedback.textContent = "Impossible d’enregistrer la plante";
    plantSaveFeedback.classList.add("bg-red-50", "border-red-300", "text-red-800");
    plantSaveFeedback.classList.remove("hidden", "bg-green-50", "border-green-300", "text-green-800");
  }
});
// cancel editing
cancelEditBtn.addEventListener("click", () => {
  plantId.value = "";
  submitPlantBtn.textContent = "Enregistrer la plante";
  cancelEditBtn.classList.add("hidden");
  plantForm.reset();
});
// edit + delete plant
const plantsGrid = document.getElementById("plants-grid");
const deleteFeedback = document.getElementById("plant-delete-feedback");
const deleteDialog = document.getElementById("plant-delete-dialog");
const deleteMessage = document.getElementById("plant-delete-message");
function confirmerSuppression(nom) {
  deleteMessage.textContent = `Supprimer « ${nom} » de l’inventaire ?`;
  deleteDialog.returnValue = "";
  deleteDialog.showModal();
  return new Promise((resolve) => {
    deleteDialog.addEventListener("close", () => resolve(deleteDialog.returnValue === "confirm"), { once: true });
  });
}
plantsGrid.addEventListener("click", async (e) => {
  const button = e.target.closest("[data-action]");
  if (button === null) return;
  const card = button.closest("[data-id]");
  if (card === null) return;
  const id = card.dataset.id;
  const selectedPlant = plants.find((plant) => String(plant.id) === id);
  if (!selectedPlant) return;
  if (button.dataset.action === "edit") {
    plantId.value = selectedPlant.id;
    plantName.value = selectedPlant.name;
    plantScientific.value = selectedPlant.scientificName ?? "";
    plantCategory.value = selectedPlant.category;
    plantExposition.value = selectedPlant.exposition;
    plantWatering.value = selectedPlant.watering || "";
    plantQuantity.value = selectedPlant.quantity;
    plantPrice.value = selectedPlant.price;
    plantImage.value = selectedPlant.image || "";
    submitPlantBtn.textContent = "Enregistrer la modification";
    cancelEditBtn.classList.remove("hidden");
    const formulairePlante = document.getElementById("formulaire-plante");
    formulairePlante.scrollIntoView({ behavior: "smooth", block: "start" });
    plantName.focus({ preventScroll: true });
  }
  //delete
  if (button.dataset.action === "delete") {
    if (!isLocal) return;
    const confirmed = await confirmerSuppression(selectedPlant.name);
    if (!confirmed) return;
    try {
      await deletePlant(id);
      plants = plants.filter((plant) => String(plant.id) !== id);
      const kpis = calculerKpis(plants);
      applyFilters();
      renderKpis(kpis.totalReferences, kpis.totalQuantity, kpis.totalValue);
      deleteFeedback.textContent = "Plante supprimée.";
      deleteFeedback.classList.remove("hidden", "bg-red-50", "border-red-300", "text-red-800");
      deleteFeedback.classList.add("bg-green-50", "border-green-300", "text-green-800");
      deleteFeedback.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (error) {
      console.error(error);
      deleteFeedback.textContent = error.message;
      deleteFeedback.classList.remove("hidden", "bg-green-50", "border-green-300", "text-green-800");
      deleteFeedback.classList.add("bg-red-50", "border-red-300", "text-red-800");
      deleteFeedback.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
});
// search by name
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");
function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const filteredPlants = plants.filter((plant) => {
    const name = plant.name.toLowerCase();
    const scientificName = (plant.scientificName ?? "").toLowerCase();
    const queryName = name.includes(query) || scientificName.includes(query);
    const queryCategory = selectedCategory === "all" || plant.category === selectedCategory;
    return queryName && queryCategory;
  });
  // sorting
  const selectedSort = sortSelect.value;
  if (selectedSort === "name-asc") {
    filteredPlants.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  } else if (selectedSort === "name-desc") {
    filteredPlants.sort((a, b) => b.name.localeCompare(a.name, "fr"));
  } else if (selectedSort === "price-asc") {
    filteredPlants.sort((a, b) => a.price - b.price);
  } else if (selectedSort === "price-desc") {
    filteredPlants.sort((a, b) => b.price - a.price);
  } else if (selectedSort === "quantity-asc") {
    filteredPlants.sort((a, b) => a.quantity - b.quantity);
  } else if (selectedSort === "quantity-desc") {
    filteredPlants.sort((a, b) => b.quantity - a.quantity);
  }
  if (plants.length > 0 && filteredPlants.length === 0) {
    renderPlants(filteredPlants, "Aucune plante ne correspond à votre recherche.");
  } else {
    renderPlants(filteredPlants);
  }
}
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);
//weather
const weatherForm = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const btnVerify = document.getElementById("btn-verify");
const weatherError = document.getElementById("weather-error");
function afficherMeteo(resultat) {
  document.getElementById("weather-city").textContent = resultat.city;
  document.getElementById("weather-temperature").textContent = `${resultat.temperature} °C`;
  document.getElementById("weather-details").textContent =
    `Vent : ${resultat.wind} km/h · Précipitations : ${resultat.precipitation} mm`;
  document.getElementById("weather-advice").textContent = resultat.advice;
}
const resultatSauvegarde = getLastWeather();
if (resultatSauvegarde) {
  cityInput.value = resultatSauvegarde.city;
  afficherMeteo(resultatSauvegarde);
}
weatherForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim().toLowerCase();
  if (city === "") {
    weatherError.textContent = "Veuillez saisir une ville";
    weatherError.classList.remove("hidden");
    cityInput.setAttribute("aria-invalid", "true");
    return;
  }
  weatherError.textContent = "";
  weatherError.classList.add("hidden");
  cityInput.setAttribute("aria-invalid", "false");
  btnVerify.disabled = true;
  btnVerify.textContent = "Chargement…";
  try {
    const results = await findCity(city);
    if (results.length === 0) {
      weatherError.textContent = "Ville introuvable.";
      weatherError.classList.remove("hidden");
      return;
    }
    const selectedCity = results[0];
    const weather = await fetchWeather(selectedCity.latitude, selectedCity.longitude);
    // console.log(weather);
    let conseil;
    if (weather.precipitation > 0) {
      conseil = "Il pleut. Vérifiez l’humidité du sol avant d’arroser.";
    } else if (weather.temperature_2m >= 30) {
      conseil = "Forte chaleur. Vérifiez le sol des plantes à arrosage fréquent.";
    } else {
      conseil = "Vérifiez l’humidité du sol avant le prochain arrosage.";
    }

    // save in local storage
    const resultat = {
      city: selectedCity.name,
      temperature: weather.temperature_2m,
      wind: weather.wind_speed_10m,
      precipitation: weather.precipitation,
      advice: conseil,
    };
    afficherMeteo(resultat);
    saveLastWeather(resultat);
  } catch (error) {
    console.error(error);
    weatherError.textContent = "Impossible de charger la météo.";
    weatherError.classList.remove("hidden");
  } finally {
    btnVerify.disabled = false;
    btnVerify.textContent = "Vérifier";
  }
});
//
initInventory();
