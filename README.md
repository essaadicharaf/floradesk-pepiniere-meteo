# FloraDesk — Gestion de pépinière et météo agricole

FloraDesk est une application web responsive qui aide une pépinière à suivre son stock et à adapter l’arrosage aux conditions météo locales. Le tableau de bord présente l’état de l’inventaire, tandis que le catalogue permet de retrouver et de gérer les fiches des plantes.

[Démo en ligne](https://essaadicharaf.github.io/floradesk-pepiniere-meteo/) · [Dépôt GitHub](https://github.com/essaadicharaf/floradesk-pepiniere-meteo)

## Fonctionnalités

| Module | Fonctionnalités |
| --- | --- |
| Tableau de bord | Nombre de références, quantité totale et valeur du stock en dirhams. |
| Catalogue | Recherche par nom courant ou scientifique, filtre par catégorie et tri par nom, prix ou quantité. Un message s’affiche quand la recherche ne renvoie aucun résultat. |
| Gestion du stock | Ajout, modification via un formulaire prérempli et suppression avec confirmation. Les cartes et les indicateurs se mettent à jour sans rechargement. |
| Stock critique | Un badge signale les plantes dont la quantité est inférieure ou égale à 5. |
| Validation du formulaire | Contrôles pendant la saisie et à l’enregistrement, avec messages sous les champs. Un nom courant déjà utilisé est refusé, et chaque plante peut conserver son nom lors d’une modification. |
| Météo agricole | Recherche d’une ville marocaine, température, vent, précipitations et conseil d’arrosage. L’interface indique le chargement et signale les erreurs. La dernière recherche météo réussie est enregistrée dans `localStorage`. Après rechargement, FloraDesk réaffiche la ville, la température, le vent, les précipitations et le conseil d’arrosage sans envoyer une nouvelle requête. |

## Captures d’écran

### Météo à Safi

![Widget météo affichant la température, le vent et les précipitations à Safi](docs/screenshots/meteo-safi.webp)

### Carte avec alerte de stock critique

![Carte de Menthe Verte avec un stock de 4 et le badge Stock critique](docs/screenshots/stock-critique.webp)

## Technologies

**Interface** · HTML5, CSS et Tailwind CSS 4  
**Logique** · JavaScript Vanilla avec modules ES, Fetch API et localStorage  
**Données et services** · JSON Server, Open-Meteo et GitHub Pages

## Lancer le projet en local

Installez **Node.js** et **npm** pour compiler les styles et lancer JSON Server. Les étapes ci-dessous utilisent **Live Server** pour servir la page.

1. Clonez le dépôt, installez les dépendances et générez le CSS.

   ```bash
   git clone https://github.com/essaadicharaf/floradesk-pepiniere-meteo.git
   cd floradesk-pepiniere-meteo
   npm install
   npm run build
   ```

2. Lancez JSON Server depuis la racine du projet et laissez le terminal ouvert.

   ```bash
   npx json-server@0.17.4 --watch data/plants.json --port 3000
   ```

3. Ouvrez `index.html` avec Live Server sur `http://localhost:5500` ou `http://127.0.0.1:5500`, selon l’adresse affichée par l’extension. Une connexion Internet est nécessaire pour interroger Open-Meteo.

En développement, `npm run watch` régénère le CSS à chaque modification. En local, JSON Server enregistre les opérations d’inventaire dans `data/plants.json`. Sur GitHub Pages, l’inventaire publié est consultable en lecture seule et le widget météo reste utilisable.

## Organisation du code

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure de la page, tableau de bord, catalogue et formulaires. |
| `js/main.js` | État de l’inventaire, calcul des indicateurs et gestion des interactions. |
| `js/api.js` | Chargement du JSON et requêtes vers JSON Server et Open-Meteo. |
| `js/ui.js` | Rendu des cartes, des indicateurs et des messages de validation. |
| `js/validation.js` | Règles de validation du formulaire. |
| `data/plants.json` | Inventaire initial et données mises à jour par JSON Server en local. |

## Vérifier le projet

- **Inventaire** — Ajoutez une plante de test à 15 DH avec 8 unités. Le stock augmente de 8 unités et sa valeur de 120 DH. Ramenez la quantité à 4, vérifiez le badge, puis testez l’annulation et la confirmation de la suppression.
- **Validation** — Essayez un nom vide, un prix de `-20` ou le nom d’une plante déjà présente. Vérifiez les messages du formulaire avant l’enregistrement.
- **Recherche** — Recherchez `xyz123`, puis testez un filtre de catégorie associé à un tri par prix décroissant.
- **Météo** — Consultez Safi, puis Berkane. Rechargez la page pour vérifier que la dernière ville revient dans le champ. En mode hors connexion, relancez une recherche pour vérifier le message d’erreur et la réactivation du bouton.
- **Interface** — Vérifiez la page à 375, 768 et 1440 px. Utilisez Tab pour parcourir le formulaire et Échap pour fermer la fenêtre de confirmation.

Projet individuel réalisé par **Charaf Eddine Essaadi** dans le cadre de la formation DWWM à YouCode.
