# FloraDesk — Gestion de pépinière et météo agricole

FloraDesk est une application web responsive qui permet de gérer l’inventaire d’une pépinière et de consulter la météo locale pour adapter l’arrosage.

[Démo GitHub Pages](https://essaadicharaf.github.io/floradesk-pepiniere-meteo/) · [Dépôt GitHub](https://github.com/essaadicharaf/floradesk-pepiniere-meteo)

## Fonctionnalités

- **Tableau de bord** — Nombre de références, quantité totale en stock et valeur de l’inventaire en dirhams.
- **Inventaire** — Cartes chargées depuis `data/plants.json`, badge « Stock critique » pour une quantité inférieure ou égale à 5, recherche par nom courant ou scientifique, filtre par catégorie et tri par nom, prix ou quantité.
- **Gestion du stock en local** — Ajout, formulaire de modification prérempli, annulation de la modification et suppression avec confirmation dans une fenêtre HTML. Les cartes et les indicateurs se mettent à jour sans recharger la page.
- **Validation** — Messages associés aux champs, contrôle pendant la saisie et à l’envoi du formulaire, avec expressions régulières pour le nom, la quantité, le prix et l’URL de l’image.
- **Météo** — Recherche d’une ville marocaine avec Open-Meteo, affichage de la température, du vent et des précipitations, conseil d’arrosage, indicateur de chargement et messages d’erreur. La dernière ville consultée est mémorisée dans le navigateur.

## Captures d’écran

### Météo à Safi

![Widget météo affichant la température, le vent et les précipitations à Safi](docs/screenshots/meteo-safi.webp)

### Alerte de stock critique

![Carte de Menthe Verte avec un stock de 4 et le badge Stock critique](docs/screenshots/stock-critique.webp)

## Technologies

HTML5, CSS, Tailwind CSS 4, JavaScript Vanilla, Fetch API, Open-Meteo, localStorage, JSON Server et GitHub Pages.

## Lancement en local

Prérequis si vous souhaitez modifier l’inventaire ou reconstruire le CSS : Node.js et npm.

1. Clonez le dépôt, puis installez les dépendances et générez le CSS.

   ```bash
   git clone https://github.com/essaadicharaf/floradesk-pepiniere-meteo.git
   cd floradesk-pepiniere-meteo
   npm install
   npm run build
   ```

2. Dans un terminal à la racine du projet, lancez JSON Server pour activer l’ajout, la modification et la suppression.

   ```bash
   npx json-server@0.17.4 --watch data/plants.json --port 3000
   ```

3. Ouvrez `index.html` avec Live Server sur `localhost` ou `127.0.0.1`. Laissez JSON Server tourner pendant vos essais. Une connexion Internet est nécessaire pour la météo.

En local, JSON Server écrit les changements d’inventaire dans `data/plants.json`. Sur GitHub Pages, l’inventaire publié est consultable en lecture seule et la météo reste disponible.

## Scénario de vérification

1. Ajoutez « Menthe Verte » à 15 DH avec un stock de 8. Vérifiez la nouvelle carte ainsi que l’augmentation de 8 unités et de 120 DH sur le tableau de bord.
2. Modifiez le stock à 4. Vérifiez l’apparition du badge « Stock critique », puis testez l’annulation et la confirmation de la suppression.
3. Recherchez `xyz123` pour vérifier le message de liste vide. Effacez la recherche, choisissez une catégorie et triez par prix décroissant.
4. Consultez la météo de Safi, puis rechargez la page pour vérifier que la ville réapparaît dans le champ. Essayez une nouvelle recherche en mode hors connexion pour vérifier le message d’erreur.
