# Modélisations · Benjamin Barre

Petites animations web interactives de physique-chimie (Seconde et Quatrième) et de SNT (Seconde), réalisées par **Benjamin Barre**.

Site : https://benjaminbhk.github.io/modelisations/ (choix du niveau ou de la matière), puis `/seconde/`, `/quatrieme/` et `/snt/`.

Le dépôt s'appelle `modelisations` depuis le 30 novembre 2026 (avant : `animations-physique-chimie`, puis brièvement `site-eleves-benjamin-barre`). Les anciennes adresses `benjaminbhk.github.io/animations-physique-chimie/…` ne fonctionnent plus : remplacer le nom de l'ancien dépôt par `modelisations`.

Le site élèves privé (dépôt `site-eleves-benjamin-barre`, sur Cloudflare) lit `catalogue.js` à cette adresse pour lister les modélisations de Seconde.

| Animation | Lien |
|---|---|
| Dissolution et dilution | https://benjaminbhk.github.io/modelisations/dissolution-dilution/ |
| Préparer une solution par dissolution | https://benjaminbhk.github.io/modelisations/preparation-dissolution/ |
| Visualiser une mole | https://benjaminbhk.github.io/modelisations/mole/ |
| Le réactif limitant | https://benjaminbhk.github.io/modelisations/reactif-limitant/ |
| Schémas de Lewis | https://benjaminbhk.github.io/modelisations/schemas-lewis/ |
| Colonne de densités | https://benjaminbhk.github.io/modelisations/colonne-densites/ |
| Ajuster une équation de réaction | https://benjaminbhk.github.io/modelisations/ajuster-equations/ |
| Spectres lumineux | https://benjaminbhk.github.io/modelisations/spectres-lumineux/ |
| Réfraction et réflexion totale | https://benjaminbhk.github.io/modelisations/refraction/ |
| Lentille convergente, œil et appareil photo | https://benjaminbhk.github.io/modelisations/lentille-convergente/ |
| Interaction gravitationnelle | https://benjaminbhk.github.io/modelisations/interaction-gravitationnelle/ |
| Transformations nucléaires | https://benjaminbhk.github.io/modelisations/transformations-nucleaires/ |
| Le principe d'inertie | https://benjaminbhk.github.io/modelisations/principe-inertie/ |
| Circuits électriques | https://benjaminbhk.github.io/modelisations/circuits-electriques/ |
| Modéliser une action par une force | https://benjaminbhk.github.io/modelisations/forces/ |
| Le vecteur vitesse | https://benjaminbhk.github.io/modelisations/vecteur-vitesse/ |
| Chronophotographie et référentiels | https://benjaminbhk.github.io/modelisations/chronophotographie/ |
| Transformations physiques | https://benjaminbhk.github.io/modelisations/transformations-physiques/ |
| Signaux sonores | https://benjaminbhk.github.io/modelisations/signaux-sonores/ |
| Capteurs électriques | https://benjaminbhk.github.io/modelisations/capteurs-electriques/ |
| L'atome et le tableau périodique | https://benjaminbhk.github.io/modelisations/atome-tableau-periodique/ |
| Dosage par étalonnage | https://benjaminbhk.github.io/modelisations/dosage-etalonnage/ |
| Identifier une espèce chimique | https://benjaminbhk.github.io/modelisations/identification-especes/ |
| Synthèse d'une espèce chimique | https://benjaminbhk.github.io/modelisations/synthese-espece-chimique/ |
| Les combustions (4e) | https://benjaminbhk.github.io/modelisations/combustions/ |
| La vitesse de la lumière (4e) | https://benjaminbhk.github.io/modelisations/vitesse-lumiere/ |
| Série, dérivation et loi d'Ohm (4e) | https://benjaminbhk.github.io/modelisations/circuits-serie-derivation/ |
| Mouvements et interactions dans l'espace (4e) | https://benjaminbhk.github.io/modelisations/mecanique-espace/ |
| La rétrogradation de Mars (4e) | https://benjaminbhk.github.io/modelisations/retrogradation-mars/ |
| La masse volumique (4e) | https://benjaminbhk.github.io/modelisations/masse-volumique/ |
| Mélanges et solubilité (4e) | https://benjaminbhk.github.io/modelisations/melanges-solubilite/ |
| Chaînes énergétiques (4e) | https://benjaminbhk.github.io/modelisations/chaines-energetiques/ |
| Le son (4e) | https://benjaminbhk.github.io/modelisations/le-son/ |
| Ombres, phases de la Lune et éclipses (4e) | https://benjaminbhk.github.io/modelisations/ombres-phases-lune/ |
| L'air qui nous entoure (4e) | https://benjaminbhk.github.io/modelisations/air-molecules/ |
| Lumière et couleurs (4e) | https://benjaminbhk.github.io/modelisations/lumiere-couleurs/ |
| Conducteurs, isolants et court-circuit (4e) | https://benjaminbhk.github.io/modelisations/conducteurs-court-circuit/ |
| Actions mécaniques et forces (4e) | https://benjaminbhk.github.io/modelisations/actions-mecaniques/ |
| Atomes, molécules et formules (4e) | https://benjaminbhk.github.io/modelisations/molecules-formules/ |
| Les changements d'état (4e) | https://benjaminbhk.github.io/modelisations/changements-etat/ |
| Vitesse et nature d'un mouvement (4e) | https://benjaminbhk.github.io/modelisations/vitesse-mouvement/ |

## Organisation

- `index.html` : page d'entrée, choix du niveau ou de la matière (Seconde, Quatrième, SNT).
- `seconde/`, `quatrieme/`, `snt/` : liste des simulations du niveau, classées par thème du programme (recherche + filtres). Le code commun est dans `commun/` (`style.css`, `liste.js`).
- `niveaux.js` : les niveaux et les thèmes de la 4e et de la SNT (ceux de la Seconde sont dans `catalogue.js`).
- `catalogue.js` : la liste des simulations (une entrée par simulation, statut `en-ligne` ou `bientot`, champ `niveau` facultatif, `seconde` par défaut).
- Un dossier par simulation : `index.html` autonome (HTML + CSS + JavaScript, sans dépendance) et `apercu.jpg` (vignette 16:9).

Pour ajouter une simulation : créer `nom-de-la-simulation/index.html` (avec le pied de page « Réalisé par Benjamin Barre » et un lien retour vers `../seconde/` ou `../quatrieme/`) et `apercu.jpg`, puis ajouter son entrée dans `catalogue.js` (avec `niveau: "quatrieme"` pour la 4e) et une ligne dans ce tableau. Les simulations restent à la racine (`/nom-de-la-simulation/`), donc les liens déjà donnés aux élèves ne changent pas.

## SNT (Sciences numériques et technologie, Seconde)

La SNT a son propre espace, géré par le projet « SNT seconde », qui travaille directement dans ce dépôt. Ici, on met les **modélisations** de SNT (publiques). Les **exercices** de SNT pour les élèves connectés vont dans le site élèves privé (dépôt `site-eleves-benjamin-barre`, fichier `public/snt/exercices.js`). Pour ne jamais toucher aux fichiers de physique-chimie :

- **Tout le contenu SNT va dans `snt/`** : une modélisation = un dossier `snt/<nom>/` avec `index.html` (autonome, sans dépendance) et `apercu.jpg` (vignette 16:9). Adresse publiée : `https://benjaminbhk.github.io/modelisations/snt/<nom>/`.
- **Le catalogue SNT est `snt/catalogue-snt.js`** (et non `catalogue.js`) : ajouter une entrée avec `dossier: "snt/<nom>"`, `niveau: "snt"`, `statut: "en-ligne"` et un `theme` parmi `internet`, `web`, `reseaux`, `donnees`, `localisation`, `embarque`, `photo`, `python` (définis dans `niveaux.js`). Le modèle de bloc est en tête du fichier. La carte apparaît alors sur `/snt/` et le compteur sur la page d'accueil.
- Dans chaque page SNT : lien retour `<a class="crumb" href="../">← Simulations de SNT</a>`, pied de page « Réalisé par **Benjamin Barre** », et la section d'exercices courts corrigés en bas, sur fond coloré distinct (voir ci-dessous ; les styles communs s'appellent avec `../../commun/…` depuis `snt/<nom>/`).
- Ajouter une ligne pour la modélisation dans le tableau « SNT » ci-dessous.
- Passer par une branche et une pull request vers `main` (le site se met à jour à la fusion).

| Modélisation SNT | Lien |
|---|---|
| _(aucune pour l'instant)_ | |

## Exercices (style commun)

Chaque simulation se termine par une section d'exercices courts, sur **fond bleu ciel** (la modélisation reste sur fond blanc), compatible avec le mode sombre.

- `commun/exercices.css` : le style de la section. Ajouter `<link rel="stylesheet" href="../commun/exercices.css">` après le `<style>` de la page et donner la classe `exercices` à la section (`<section class="scene exercices">`), avec le badge `<span class="ex-badge">✎ Exercices</span>` dans le titre.
- `commun/exercices.js` : un moteur d'exercices à valeurs aléatoires (`Exo.monter(id, types)`), avec vérification immédiate (valeur juste, chiffres significatifs), score et correction rédigée (expression littérale, application numérique, résultat en écriture scientifique). Le mode d'emploi est en tête du fichier ; `dissolution-dilution/index.html` sert d'exemple.

Le site est publié avec GitHub Pages depuis la branche `main`.
