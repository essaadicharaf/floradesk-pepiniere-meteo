export function validerPlante(donnees) {
  const regex = {
    name: /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/,
    quantity: /^\d+$/,
    price: /^\d+([.,]\d{1,2})?$/,
    image: /^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i,
    unsplash: /^https:\/\/images\.unsplash\.com\/photo-[a-z0-9-]+(?:\?\S+)?$/i,
  };
  const erreurs = {};
  const cleanName = donnees.name.trim();
  const cleanQuantity = donnees.quantity.trim();
  const cleanPrice = donnees.price.trim();
  const priceValue = Number(cleanPrice.replace(",", "."));
  const cleanImage = donnees.image.trim();
  if (!regex.name.test(cleanName)) {
    erreurs.name = "Le nom doit commencer par une lettre et contenir de 2 à 40 caractères.";
  }
  if (!regex.quantity.test(cleanQuantity)) {
    erreurs.quantity = "Veuillez saisir une quantité entière supérieure ou égale à 0.";
  }
  if (!regex.price.test(cleanPrice) || priceValue <= 0) {
    erreurs.price = "Saisissez un prix supérieur à 0 avec au maximum deux décimales.";
  }
  if (cleanImage !== "" && !regex.image.test(cleanImage) && !regex.unsplash.test(cleanImage)) {
    erreurs.image = "Saisissez une URL d’image avec une extension ou un lien Unsplash valide.";
  }
  if (donnees.category.trim() === "") {
    erreurs.category = "Veuillez choisir une catégorie";
  }
  if (donnees.exposition.trim() === "") {
    erreurs.exposition = "Veuillez choisir une exposition";
  }

  return erreurs;
}
