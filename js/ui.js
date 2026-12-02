const priceFormat = new Intl.NumberFormat("fr-MA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}
function renderPlantCard(plant) {
  const card = createElement("article", "plant-card bg-[#FFFFF0] p-4 flex flex-col justify-between");
  card.dataset.id = plant.id;
  const content = document.createElement("div");
  const imageBox = createElement(
    "div",
    "relative rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm h-48 w-full overflow-hidden border border-[#CFB53B]/70 bg-[#FFFDD0]",
  );
  const image = createElement("img", "w-full h-full object-cover transition-transform duration-500 hover:scale-105");
  const imageUrl = plant.image?.trim();
  image.src = imageUrl || "./data/plant-placeholder.svg";
  image.alt = imageUrl ? plant.name : "";
  image.loading = "lazy";
  const category = createElement(
    "span",
    "inline-block mb-1 bg-[#008080] text-[#FFFFF0] border border-[#CFB53B] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs",
    plant.category,
  );
  imageBox.append(image);
  const titles = createElement("div", "mt-3.5");
  const name = createElement(
    "h3",
    "font-['Cormorant_Garamond',serif] font-bold text-xl text-[#008080] leading-snug",
    plant.name,
  );
  const scientificName = createElement("p", "text-xs italic text-[#005F9E]", plant.scientificName);
  titles.append(category, name, scientificName);
  const details = createElement("div", "mt-3 flex flex-wrap gap-1.5 text-[11px] text-[#1A2626]/85");
  const exposition = createElement(
    "span",
    "bg-[#FFFDD0] border border-[#CFB53B]/60 px-2.5 py-0.5 rounded-full",
    plant.exposition,
  );
  const watering = createElement(
    "span",
    "bg-[#E0B0FF]/25 border border-[#CFB53B]/60 px-2.5 py-0.5 rounded-full",
    `Arrosage : ${plant.watering}`,
  );
  details.append(exposition, watering);
  const stock = createElement("div", "mt-4 pt-3 border-t border-[#CFB53B]/50 flex items-center justify-between");
  const price = createElement(
    "span",
    "font-['Cormorant_Garamond',serif] font-bold text-xl text-[#008080]",
    `${priceFormat.format(plant.price)} DH`,
  );
  const quantity = createElement(
    "span",
    "text-xs font-semibold text-[#808000] bg-[#808000]/12 border border-[#808000]/30 px-2.5 py-1 rounded-full",
    `Stock : ${plant.quantity}`,
  );
  stock.append(price, quantity);
  content.append(imageBox, titles, details, stock);
  if (plant.quantity <= 5) {
    const badge = createElement(
      "span",
      "absolute top-2 right-2 bg-[#800020] text-white border border-[#CFB53B] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs",
      "Stock critique",
    );
    imageBox.append(badge);
  }
  const actions = createElement("div", "mt-4 grid grid-cols-2 gap-2");
  const editButton = createElement(
    "button",
    "bg-[#FFFDD0] hover:bg-[#E0B0FF]/30 text-[#008080] text-xs font-semibold py-2.5 rounded-xl border border-[#CFB53B] transition-colors cursor-pointer",
    "Modifier",
  );
  editButton.type = "button";
  editButton.dataset.action = "edit";
  editButton.setAttribute("aria-label", `Modifier ${plant.name}`);
  const deleteButton = createElement(
    "button",
    "bg-[#800020]/10 hover:bg-[#800020] text-[#800020] hover:text-[#FFFFF0] text-xs font-semibold py-2.5 rounded-xl border border-[#800020]/40 transition-colors cursor-pointer",
    "Supprimer",
  );
  deleteButton.type = "button";
  deleteButton.dataset.action = "delete";
  deleteButton.setAttribute("aria-label", `Supprimer ${plant.name}`);
  actions.append(editButton, deleteButton);
  card.append(content, actions);
  return card;
}
export function renderPlants(plants, emptyMessage = "Aucune plante dans l’inventaire.") {
  const grid = document.getElementById("plants-grid");
  const cards = plants.map(renderPlantCard);
  grid.replaceChildren(...cards);
  document.getElementById("results-count").textContent =
    `${plants.length} ${plants.length === 1 ? "référence" : "références"}`;
  const feedback = document.getElementById("plants-feedback");
  if (plants.length === 0) {
    feedback.textContent = emptyMessage;
    feedback.classList.remove("hidden");
  } else {
    feedback.classList.add("hidden");
  }
}
export function renderKpis(referencesInStock, totalQuantity, totalValue) {
  const references = document.getElementById("kpi-references");
  const quantity = document.getElementById("kpi-quantity");
  const value = document.getElementById("kpi-value");
  references.textContent = referencesInStock;
  quantity.textContent = totalQuantity;
  value.textContent = `${priceFormat.format(totalValue)} DH`;
}
// message erreur  in form plantes
export function afficherErreurChamp(champ, message) {
  const errorName = document.getElementById(`error-${champ}`);
  const plantName = document.getElementById(`plant-${champ}`);
  errorName.textContent = message ?? "";
  if (message) {
    errorName.classList.remove("hidden");
    plantName.setAttribute("aria-invalid", "true");
  } else {
    errorName.classList.add("hidden");
    plantName.setAttribute("aria-invalid", "false");
  }
}
