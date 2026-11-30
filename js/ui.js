const priceFormat = new Intl.NumberFormat("fr-MA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function renderPlantCard(plant) {
  const template = document.getElementById("plant-card-template");
  const card = template.content.querySelector("article").cloneNode(true);

  const image = card.querySelector('[data-field="image"]');
  const category = card.querySelector('[data-field="category"]');
  const name = card.querySelector('[data-field="name"]');
  const scientificName = card.querySelector('[data-field="scientificName"]');
  const exposition = card.querySelector('[data-field="exposition"]');
  const watering = card.querySelector('[data-field="watering"]');
  const price = card.querySelector('[data-field="price"]');
  const quantity = card.querySelector('[data-field="quantity"]');

  image.src = plant.image;
  image.alt = plant.name;
  category.textContent = plant.category;
  name.textContent = plant.name;
  scientificName.textContent = plant.scientificName;
  exposition.textContent = plant.exposition;
  watering.textContent = `Arrosage : ${plant.watering}`;
  price.textContent = `${priceFormat.format(plant.price)} DH`;
  quantity.textContent = `Stock : ${plant.quantity}`;

  const editButton = card.querySelector('[data-action="edit"]');
  const deleteButton = card.querySelector('[data-action="delete"]');

  editButton.setAttribute("aria-label", `Modifier ${plant.name}`);
  deleteButton.setAttribute("aria-label", `Supprimer ${plant.name}`);

  return card;
}

export function renderPlants(plants) {
  const grid = document.getElementById("plants-grid");
  const cards = plants.map(renderPlantCard);

  grid.replaceChildren(...cards);
}

export function renderKpis(referencesInStock, totalQuantity, totalValue) {
  const references = document.getElementById("kpi-references");
  const quantity = document.getElementById("kpi-quantity");
  const value = document.getElementById("kpi-value");

  references.textContent = referencesInStock;
  quantity.textContent = totalQuantity;
  value.textContent = `${priceFormat.format(totalValue)} DH`;
}
