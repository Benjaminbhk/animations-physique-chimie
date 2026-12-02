# Site élèves · Benjamin Barre

Petites animations web interactives de physique-chimie (Seconde et Quatrième) et de SNT (Seconde), réalisées par **Benjamin Barre**.

Site : https://benjaminbhk.github.io/site-eleves-benjamin-barre/ (choix du niveau ou de la matière), puis `/seconde/`, `/quatrieme/` et `/snt/`.

Le dépôt s'appelait `animations-physique-chimie` jusqu'au 30 novembre 2026 : les anciennes adresses `benjaminbhk.github.io/animations-physique-chimie/…` ne fonctionnent plus, il faut remplacer `animations-physique-chimie` par `site-eleves-benjamin-barre`.

| Animation | Lien |
|---|---|
| Dissolution et dilution | https://benjaminbhk.github.io/site-eleves-benjamin-barre/dissolution-dilution/ |
| Préparer une solution par dissolution | https://benjaminbhk.github.io/site-eleves-benjamin-barre/preparation-dissolution/ |
| Visualiser une mole | https://benjaminbhk.github.io/site-eleves-benjamin-barre/mole/ |
| Le réactif limitant | https://benjaminbhk.github.io/site-eleves-benjamin-barre/reactif-limitant/ |
| Schémas de Lewis | https://benjaminbhk.github.io/site-eleves-benjamin-barre/schemas-lewis/ |
| Colonne de densités | https://benjaminbhk.github.io/site-eleves-benjamin-barre/colonne-densites/ |
| Ajuster une équation de réaction | https://benjaminbhk.github.io/site-eleves-benjamin-barre/ajuster-equations/ |
| Spectres lumineux | https://benjaminbhk.github.io/site-eleves-benjamin-barre/spectres-lumineux/ |
| Réfraction et réflexion totale | https://benjaminbhk.github.io/site-eleves-benjamin-barre/refraction/ |
| Lentille convergente, œil et appareil photo | https://benjaminbhk.github.io/site-eleves-benjamin-barre/lentille-convergente/ |
| Interaction gravitationnelle | https://benjaminbhk.github.io/site-eleves-benjamin-barre/interaction-gravitationnelle/ |
| Transformations nucléaires | https://benjaminbhk.github.io/site-eleves-benjamin-barre/transformations-nucleaires/ |
| Le principe d'inertie | https://benjaminbhk.github.io/site-eleves-benjamin-barre/principe-inertie/ |
| Circuits électriques | https://benjaminbhk.github.io/site-eleves-benjamin-barre/circuits-electriques/ |
| Modéliser une action par une force | https://benjaminbhk.github.io/site-eleves-benjamin-barre/forces/ |
| Le vecteur vitesse | https://benjaminbhk.github.io/site-eleves-benjamin-barre/vecteur-vitesse/ |
| Chronophotographie et référentiels | https://benjaminbhk.github.io/site-eleves-benjamin-barre/chronophotographie/ |
| Transformations physiques | https://benjaminbhk.github.io/site-eleves-benjamin-barre/transformations-physiques/ |
| Évaporation et ébullition | https://benjaminbhk.github.io/modelisations/evaporation-ebullition/ |
| Signaux sonores | https://benjaminbhk.github.io/site-eleves-benjamin-barre/signaux-sonores/ |
| Capteurs électriques | https://benjaminbhk.github.io/site-eleves-benjamin-barre/capteurs-electriques/ |
| L'atome et le tableau périodique | https://benjaminbhk.github.io/site-eleves-benjamin-barre/atome-tableau-periodique/ |
| Dosage par étalonnage | https://benjaminbhk.github.io/site-eleves-benjamin-barre/dosage-etalonnage/ |
| Identifier une espèce chimique | https://benjaminbhk.github.io/site-eleves-benjamin-barre/identification-especes/ |
| Synthèse d'une espèce chimique | https://benjaminbhk.github.io/site-eleves-benjamin-barre/synthese-espece-chimique/ |
| Les combustions (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/combustions/ |
| La vitesse de la lumière (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/vitesse-lumiere/ |
| Série, dérivation et loi d'Ohm (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/circuits-serie-derivation/ |
| Mouvements et interactions dans l'espace (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/mecanique-espace/ |
| La rétrogradation de Mars (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/retrogradation-mars/ |
| La masse volumique (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/masse-volumique/ |
| Mélanges et solubilité (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/melanges-solubilite/ |
| Chaînes énergétiques (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/chaines-energetiques/ |
| Le son (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/le-son/ |
| Ombres, phases de la Lune et éclipses (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/ombres-phases-lune/ |
| L'air qui nous entoure (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/air-molecules/ |
| Lumière et couleurs (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/lumiere-couleurs/ |
| Conducteurs, isolants et court-circuit (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/conducteurs-court-circuit/ |
| Actions mécaniques et forces (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/actions-mecaniques/ |
| Atomes, molécules et formules (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/molecules-formules/ |
| Les changements d'état (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/changements-etat/ |
| Vitesse et nature d'un mouvement (4e) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/vitesse-mouvement/ |

## Organisation

- `index.html` : page d'entrée, choix du niveau ou de la matière (Seconde, Quatrième, SNT).
- `seconde/`, `quatrieme/`, `snt/` : liste des simulations du niveau, classées par thème du programme (recherche + filtres). Le code commun est dans `commun/` (`style.css`, `liste.js`).
- `niveaux.js` : les niveaux et les thèmes de la 4e et de la SNT (ceux de la Seconde sont dans `catalogue.js`).
- `catalogue.js` : la liste des simulations (une entrée par simulation, statut `en-ligne` ou `bientot`, champ `niveau` facultatif, `seconde` par défaut).
- Un dossier par simulation : `index.html` autonome (HTML + CSS + JavaScript, sans dépendance) et `apercu.jpg` (vignette 16:9).

Pour ajouter une simulation : créer `nom-de-la-simulation/index.html` (avec le pied de page « Réalisé par Benjamin Barre » et un lien retour vers `../seconde/` ou `../quatrieme/`) et `apercu.jpg`, puis ajouter son entrée dans `catalogue.js` (avec `niveau: "quatrieme"` pour la 4e) et une ligne dans ce tableau. Les simulations restent à la racine (`/nom-de-la-simulation/`), donc les liens déjà donnés aux élèves ne changent pas.

## SNT (Sciences numériques et technologie, Seconde)

La SNT a son propre espace, géré par le projet « SNT seconde », qui travaille directement dans ce dépôt. Pour ne jamais toucher aux fichiers de physique-chimie :

- **Tout le contenu SNT va dans `snt/`** : une modélisation = un dossier `snt/<nom>/` avec `index.html` (autonome, sans dépendance) et `apercu.jpg` (vignette 16:9). Adresse publiée : `https://benjaminbhk.github.io/site-eleves-benjamin-barre/snt/<nom>/`.
- **Le catalogue SNT est `snt/catalogue-snt.js`** (et non `catalogue.js`) : ajouter une entrée avec `dossier: "snt/<nom>"`, `niveau: "snt"`, `statut: "en-ligne"` et un `theme` parmi `internet`, `web`, `reseaux`, `donnees`, `localisation`, `embarque`, `photo`, `python` (définis dans `niveaux.js`). Le modèle de bloc est en tête du fichier. La carte apparaît alors sur `/snt/` et le compteur sur la page d'accueil.
- Dans chaque page SNT : lien retour `<a class="crumb" href="../">← Simulations de SNT</a>`, pied de page « Réalisé par **Benjamin Barre** », et la section d'exercices courts corrigés en bas, sur fond coloré distinct (voir ci-dessous ; les styles communs s'appellent avec `../../commun/…` depuis `snt/<nom>/`).
- Ajouter une ligne pour la modélisation dans le tableau « SNT » ci-dessous.
- Passer par une branche et une pull request vers `main` (le site se met à jour à la fusion).

| Modélisation SNT | Lien |
|---|---|
| Fiche mémo : Internet (thème 1, révision + PDF) | https://benjaminbhk.github.io/site-eleves-benjamin-barre/snt/fiche-memo-internet/ |

## Exercices (style commun)

Chaque simulation se termine par une section d'exercices courts, sur **fond bleu ciel** (la modélisation reste sur fond blanc), compatible avec le mode sombre.

- `commun/integre.js` : à mettre dans le `<head>` de chaque simulation (`<script src="../commun/integre.js"></script>`, ou `../../` depuis `snt/<nom>/`). Quand la page est ouverte dans le site élèves (dans un cadre avec son propre bouton « ← Retour »), il cache le lien « ← Toutes les simulations », qui mènerait au site public. Seule, la page ne change pas.
- `commun/exercices.css` : le style de la section. Ajouter `<link rel="stylesheet" href="../commun/exercices.css">` après le `<style>` de la page et donner la classe `exercices` à la section (`<section class="scene exercices">`), avec le badge `<span class="ex-badge">✎ Exercices</span>` dans le titre.
- `commun/exercices.js` : un moteur d'exercices à valeurs aléatoires (`Exo.monter(id, types)`), avec vérification immédiate (valeur juste, chiffres significatifs), score et correction rédigée (expression littérale, application numérique, résultat en écriture scientifique). Le mode d'emploi est en tête du fichier ; `dissolution-dilution/index.html` sert d'exemple.

Le site est publié avec GitHub Pages depuis la branche `main`.
