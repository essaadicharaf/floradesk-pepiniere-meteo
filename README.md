# FloraDesk — Gestion de Pépinière & Météo Agricole

Application web de gestion du stock d’une pépinière, réalisée avec HTML, Tailwind CSS et JavaScript.

[Voir la démo sur GitHub Pages](https://essaadicharaf.github.io/floradesk-pepiniere-meteo/)

## Fonctionnalités disponibles

- Chargement de l’inventaire depuis `data/plants.json` et affichage des plantes sous forme de cartes.
- Badge « Stock critique » pour les plantes dont la quantité est inférieure ou égale à 5.
- Tableau de bord avec le nombre de références, la quantité totale et la valeur du stock en dirhams.
- Ajout et modification en local avec validation par expressions régulières et messages de succès ou d’erreur. Le bouton « Modifier » ouvre le formulaire prérempli.
- Actualisation des cartes et des indicateurs après chaque ajout ou modification réussis.

La démo GitHub Pages permet de consulter l’inventaire publié. En local, les ajouts et modifications sont enregistrés dans `data/plants.json` via JSON Server et sont conservés après rechargement.

- **Météo locale** — Recherche d’une ville marocaine via Open-Meteo, affichage de la température, du vent et des précipitations, conseil d’arrosage et mémorisation de la dernière ville consultée.

## Lancer le projet en local

1. Installer les dépendances et générer le CSS depuis la racine du projet.

   ```bash
   npm install
   npm run build
   ```

2. Démarrer JSON Server pour enregistrer les ajouts et les modifications.

   ```bash
   npx json-server --watch data/plants.json --port 3000
   ```

3. Ouvrir `index.html` avec Live Server et laisser JSON Server tourner dans le terminal.

## À terminer

- Relier le bouton « Annuler la modification » au formulaire.
- Implémenter la suppression avec confirmation.
- Connecter le module météo agricole.
