// Liste des simulations affichées sur la page d'accueil.
// Pour en ajouter une : copier un bloc, changer les champs, et mettre le dossier de l'animation à côté.
//   theme : "matiere" | "mouvement" | "ondes"
//   statut : "en-ligne" (carte cliquable) ou "bientot" (carte grisée, annoncée)
//   niveau : facultatif, "seconde" par défaut ; "quatrieme" pour la 4e (thèmes de la 4e dans niveaux.js :
//            "matiere-4" | "mouvement-4" | "energie-4" | "signaux-4")
window.THEMES = [
  { id: "matiere",   titre: "Constitution et transformations de la matière", couleur: "#7a3fd0" },
  { id: "mouvement", titre: "Mouvement et interactions",                      couleur: "#1f7fbf" },
  { id: "ondes",     titre: "Ondes et signaux",                               couleur: "#d9822b" }
];

window.CATALOGUE = [
  {
    dossier: "dissolution-dilution",
    titre: "Dissolution et dilution",
    resume: "Dissoudre un solide dans une fiole jaugée (entonnoir), puis diluer une solution mère avec une pipette jaugée et une fiole jaugée au choix : voir pourquoi la concentration diminue.",
    theme: "matiere",
    chapitre: "Solutions aqueuses",
    mots: ["concentration en masse", "facteur de dilution", "soluté", "solvant", "fiole jaugée", "pipette jaugée", "entonnoir"],
    statut: "en-ligne"
  },
  {
    dossier: "preparation-dissolution",
    titre: "Préparer une solution par dissolution",
    resume: "Le protocole avec la fiole jaugée étape par étape, puis s'entraîner : remettre les étapes dans l'ordre et choisir la bonne fiole par le calcul.",
    theme: "matiere",
    chapitre: "Solutions aqueuses",
    mots: ["fiole jaugée", "protocole", "concentration en masse", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "mole",
    titre: "Visualiser une mole",
    resume: "Zoomer dans un cube d'eau jusqu'aux molécules, passer de la masse à la quantité de matière puis au nombre d'entités, et comparer 6,02 × 10²³ à d'autres grands nombres.",
    theme: "matiere",
    chapitre: "Quantité de matière",
    mots: ["mole", "nombre d'Avogadro", "masse molaire", "quantité de matière"],
    statut: "en-ligne"
  },
  {
    dossier: "reactif-limitant",
    titre: "Le réactif limitant",
    resume: "Régler les quantités initiales, voir les atomes se réorganiser réaction après réaction jusqu'à l'épuisement d'un réactif. Recette du sandwich, combustions, précipitation, et un exercice « qui est le limitant ? » corrigé.",
    theme: "matiere",
    chapitre: "Transformations chimiques",
    mots: ["réactif limitant", "réactif en excès", "mélange stœchiométrique", "équation de réaction", "quantité de matière"],
    statut: "en-ligne"
  },
  {
    dossier: "schemas-lewis",
    titre: "Schémas de Lewis",
    resume: "Placer des atomes de Lewis, tracer les liaisons simples, doubles ou triples, puis vérifier les règles du duet et de l'octet sur des molécules à construire.",
    theme: "matiere",
    chapitre: "Entités chimiques et molécules",
    mots: ["schéma de Lewis", "doublet liant", "doublet non liant", "électrons de valence", "règle de l'octet", "règle du duet"],
    statut: "en-ligne"
  },
  {
    dossier: "colonne-densites",
    titre: "Colonne de densités",
    resume: "Verser 2 à 4 liquides non miscibles dans n'importe quel ordre : ils se rangent selon leur masse volumique. Des objets coulent puis se stabilisent aux interfaces.",
    theme: "matiere",
    chapitre: "Corps purs et mélanges",
    mots: ["masse volumique", "densité", "liquides non miscibles", "flotter", "couler"],
    statut: "en-ligne"
  },
  {
    dossier: "ajuster-equations",
    titre: "Ajuster une équation de réaction",
    resume: "Régler les nombres stœchiométriques et voir les modèles moléculaires de chaque côté : compteurs d'atomes par élément et de charges, indices, puis exercices aléatoires corrigés (avec des ions).",
    theme: "matiere",
    chapitre: "Transformations chimiques",
    mots: ["équation de réaction", "ajuster", "nombre stœchiométrique", "conservation des éléments", "conservation de la charge", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "spectres-lumineux",
    titre: "Spectres lumineux",
    resume: "Décomposer la lumière avec un prisme : spectres continus (lampe à incandescence, Soleil), raies d'émission (H, He, Na, Hg, Ne, Li), raies d'absorption par un gaz froid, laser. Exercices : retrouver les éléments d'une étoile, classer des spectres, QCM corrigé.",
    theme: "ondes",
    chapitre: "Signaux lumineux",
    mots: ["spectre", "prisme", "longueur d'onde", "raies d'émission", "raies d'absorption", "lumière monochromatique", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "refraction",
    titre: "Réfraction et réflexion totale",
    resume: "Orienter un laser vers la surface entre deux milieux : rayons réfléchi et réfracté, angle limite, réflexion totale et dispersion de la lumière blanche. Mesures, graphique sin i₁ = f(sin i₂) et exercices corrigés.",
    theme: "ondes",
    chapitre: "Lumière : réfraction",
    mots: ["Snell-Descartes", "indice de réfraction", "angle limite", "réflexion totale", "dispersion", "normale"],
    statut: "en-ligne"
  },
  {
    dossier: "lentille-convergente",
    titre: "Lentille convergente, œil et appareil photo",
    resume: "Construire l'image d'un objet avec les trois rayons particuliers, calculer le grandissement, puis comprendre l'accommodation de l'œil et la mise au point de l'appareil photo. Exercices corrigés.",
    theme: "ondes",
    chapitre: "Vision et image",
    mots: ["lentille convergente", "foyer", "distance focale", "grandissement", "image réelle", "œil", "accommodation", "appareil photo", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "interaction-gravitationnelle",
    titre: "Interaction gravitationnelle",
    resume: "Régler les masses et la distance de deux astres pour voir varier F = G·mA·mB/d², lancer un satellite en orbite, comparer le poids sur la Terre, la Lune, Mars ou Jupiter. Exercices d'application directe corrigés.",
    theme: "mouvement",
    niveau: "seconde",
    chapitre: "Modéliser une action sur un système",
    mots: ["interaction gravitationnelle", "force", "poids", "intensité de pesanteur", "orbite", "satellite", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "transformations-nucleaires",
    titre: "Transformations nucléaires",
    resume: "Construire des noyaux et leurs isotopes, voir la fission de l'uranium et la fusion de l'hydrogène nucléon par nucléon, vérifier la conservation de A et de Z, puis s'entraîner sur des exercices corrigés.",
    theme: "matiere",
    chapitre: "Transformations nucléaires",
    mots: ["fission", "fusion", "isotopes", "nombre de masse", "numéro atomique", "équation nucléaire", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "principe-inertie",
    titre: "Le principe d'inertie",
    resume: "Lancer un palet en réglant les frottements jusqu'à zéro (table à coussin d'air), voir les forces se compenser ou non, puis une sonde spatiale et un passager de bus qui freine. Exercices corrigés.",
    theme: "mouvement",
    niveau: "seconde",
    chapitre: "Mouvement et interactions",
    mots: ["principe d'inertie", "contraposée", "forces qui se compensent", "mouvement rectiligne uniforme", "chronophotographie", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "circuits-electriques",
    titre: "Circuits électriques",
    resume: "Construire un circuit (générateur, résistances, lampe, DEL, interrupteur), brancher ampèremètres et voltmètres, vérifier la loi des nœuds et la loi des mailles, puis tracer et modéliser la caractéristique U = f(I) d'un dipôle. Exercices corrigés.",
    theme: "ondes",
    chapitre: "Signaux et capteurs",
    mots: ["loi des nœuds", "loi des mailles", "loi d'Ohm", "caractéristique", "ampèremètre", "voltmètre", "DEL", "série", "dérivation"],
    statut: "en-ligne"
  },
  {
    dossier: "forces",
    titre: "Modéliser une action par une force",
    resume: "Construire le diagramme objet-interactions, puis tracer à l'échelle les vecteurs forces (poids, réaction, tension, frottements) sur un livre, une lampe, un skieur et un ballon. Exercices d'application corrigés.",
    theme: "mouvement",
    chapitre: "Actions mécaniques et forces",
    mots: ["force", "diagramme objet-interactions", "poids", "réaction du support", "tension d'un fil", "frottements", "échelle", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "vecteur-vitesse",
    titre: "Le vecteur vitesse",
    resume: "Construire le vecteur vitesse point par point sur une chronophotographie (lancer, chute libre, mouvement circulaire, glissade), puis le vecteur variation de vitesse et le relier à la somme des forces. Exercices corrigés.",
    theme: "mouvement",
    niveau: "seconde",
    chapitre: "Décrire et modéliser un mouvement",
    mots: ["vecteur vitesse", "chronophotographie", "variation de vitesse", "échelle", "principe d'inertie", "somme des forces", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "chronophotographie",
    titre: "Chronophotographie et référentiels",
    resume: "Enregistrer les positions d'un palet, mesurer une vitesse moyenne en cliquant sur deux points, reconnaître la nature du mouvement, puis voir le même mouvement depuis le sol, un train, un manège ou un vélo. Exercices corrigés.",
    theme: "mouvement",
    niveau: "seconde",
    chapitre: "Décrire un mouvement",
    mots: ["chronophotographie", "trajectoire", "vitesse moyenne", "référentiel", "mouvement rectiligne", "mouvement circulaire", "uniforme", "accéléré", "ralenti", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "transformations-physiques",
    titre: "Transformations physiques",
    resume: "Chauffer ou refroidir un corps : particules, courbe de température avec palier (corps pur) ou sans palier (mélange), énergie Q = m × L. Six exercices corrigés pour s'entraîner.",
    theme: "matiere",
    chapitre: "Transformations physiques",
    mots: ["changement d'état", "fusion", "vaporisation", "sublimation", "palier", "corps pur", "mélange", "endothermique", "exothermique", "énergie massique", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "evaporation-ebullition",
    titre: "Évaporation et ébullition",
    resume: "Les deux façons de vaporiser un liquide. Évaporation : régler la température et l'humidité de l'air, voir les molécules quitter la surface, le point de rosée et la buée sur une canette froide. Ébullition : bulles de vapeur, palier à 100 °C, plus bas en altitude. Exercices corrigés.",
    theme: "matiere",
    niveau: "seconde",
    chapitre: "Transformations physiques",
    mots: ["évaporation", "ébullition", "vaporisation", "humidité relative", "point de rosée", "buée", "liquéfaction", "palier", "altitude", "endothermique", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "signaux-sonores",
    titre: "Signaux sonores",
    resume: "Lire un oscillogramme (période, fréquence, amplitude) avec base de temps et sensibilité réglables, comparer diapason, flûte, guitare ou voix (hauteur et timbre, spectre), mesurer la vitesse du son avec deux micros, situer un son sur l'échelle des décibels. Exercices corrigés.",
    theme: "ondes",
    chapitre: "Émission et perception d'un son",
    mots: ["oscillogramme", "période", "fréquence", "amplitude", "hauteur", "timbre", "vitesse du son", "niveau d'intensité sonore", "décibel", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "capteurs-electriques",
    titre: "Capteurs électriques",
    resume: "Étalonner une thermistance CTN (bécher chauffé, thermomètre, ohmmètre) et une photorésistance (lampe, luxmètre), tracer point par point la courbe d'étalonnage, puis utiliser le capteur dans un circuit (R = U / I) pour retrouver une température ou un éclairement inconnu par lecture graphique. Exercices corrigés.",
    theme: "ondes",
    chapitre: "Signaux et capteurs",
    mots: ["capteur", "thermistance", "CTN", "photorésistance", "étalonnage", "courbe d'étalonnage", "résistance", "ohmmètre", "loi d'Ohm", "éclairement"],
    statut: "en-ligne"
  },
  {
    dossier: "atome-tableau-periodique",
    titre: "L'atome et le tableau périodique",
    resume: "Construire un atome ou un ion avec des protons, neutrons et électrons : notation A Z X, charge, masse, isotopes. Zoomer d'une feuille d'aluminium jusqu'au noyau (10⁻¹⁰ m, 10⁻¹⁵ m, analogie du stade). Remplir les sous-couches 1s 2s 2p 3s 3p, lire la place dans le tableau périodique et l'ion stable formé. Exercices corrigés.",
    theme: "matiere",
    chapitre: "Modélisation de la matière à l'échelle microscopique",
    mots: ["atome", "noyau", "protons", "neutrons", "électrons", "isotopes", "notation A Z X", "ordres de grandeur", "matière lacunaire", "configuration électronique", "électrons de valence", "tableau périodique", "ions monoatomiques", "gaz nobles", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "dosage-etalonnage",
    titre: "Dosage par étalonnage",
    resume: "Préparer une échelle de teintes par dilution et y encadrer la concentration d'une solution inconnue, puis tracer la courbe d'étalonnage ρ = f(Cm) de solutions sucrées pour lire la teneur en sucre d'un soda. Exercices corrigés.",
    theme: "matiere",
    chapitre: "Solutions aqueuses",
    mots: ["étalonnage", "échelle de teintes", "dilution", "solution mère", "solution fille", "fiole jaugée", "pipette jaugée", "concentration en masse", "masse volumique", "courbe d'étalonnage", "densimètre", "sucre", "soda", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "identification-especes",
    titre: "Identifier une espèce chimique",
    resume: "Chromatographie sur couche mince avec mesure du rapport frontal, banc Kofler, tests chimiques (eau de chaux, sulfate de cuivre anhydre, allumette, bûchette) et composition de l'air en volume et en masse. Exercices corrigés.",
    theme: "matiere",
    chapitre: "Corps purs et mélanges",
    mots: ["CCM", "chromatographie", "rapport frontal", "Rf", "banc Kofler", "température de fusion", "tests chimiques", "eau de chaux", "sulfate de cuivre anhydre", "corps pur", "mélange", "composition de l'air", "pourcentage massique", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "synthese-espece-chimique",
    titre: "Synthèse d'une espèce chimique",
    resume: "Synthèse de l'arôme de banane par chauffage à reflux (assemblage du montage, erreurs à éviter), séparation à l'ampoule à décanter, identification par CCM, effets thermiques endothermiques ou exothermiques. Exercices corrigés.",
    theme: "matiere",
    chapitre: "Transformations chimiques",
    mots: ["synthèse", "chauffage à reflux", "réfrigérant", "pierre ponce", "ampoule à décanter", "masse volumique", "CCM", "rapport frontal", "espèce naturelle", "endothermique", "exothermique", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "combustions",
    titre: "Les combustions",
    resume: "Carbone, méthane ou dihydrogène brûlent dans un flacon fermé : les molécules se cassent et les atomes se réarrangent. Compter les atomes avant et après, voir la masse se conserver, tester les produits (eau de chaux, sulfate de cuivre anhydre). Exercices corrigés.",
    theme: "matiere-4",
    niveau: "quatrieme",
    chapitre: "Atomes, molécules et transformations chimiques",
    mots: ["combustion", "atomes", "molécules", "conservation de la masse", "équation de réaction", "eau de chaux", "sulfate de cuivre anhydre", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "vitesse-lumiere",
    titre: "La vitesse de la lumière",
    resume: "Envoyer un éclair de lumière vers la Lune, les planètes et les étoiles avec une horloge en temps réel, découvrir l'année-lumière, mesurer la distance d'un orage avec le décalage entre l'éclair et le tonnerre, et comprendre que voir loin, c'est voir dans le passé (une étoile qui bouge, vue avec retard). Exercices corrigés.",
    theme: "signaux-4",
    niveau: "quatrieme",
    chapitre: "Lumière et son : propagation",
    mots: ["vitesse de la lumière", "année-lumière", "d = v × t", "vitesse du son", "orage", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "circuits-serie-derivation",
    titre: "Série, dérivation et loi d'Ohm",
    resume: "Deux lampes en série ou en dérivation : dévisser une lampe, ouvrir l'interrupteur, lire ampèremètres et voltmètres pour trouver les lois des intensités et des tensions. Puis tracer U = f(I) pour une résistance : la loi d'Ohm. Exercices corrigés.",
    theme: "energie-4",
    niveau: "quatrieme",
    chapitre: "Circuits électriques",
    mots: ["série", "dérivation", "intensité", "tension", "loi des nœuds", "loi d'Ohm", "résistance", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "mecanique-espace",
    titre: "Mouvements et interactions dans l'espace",
    resume: "Les planètes autour du Soleil et ce qui arrive si on coupe la gravitation ; poids et masse sur la Terre, la Lune, Mars ou Jupiter (balance, dynamomètre, saut de l'astronaute) ; décrire le mouvement d'une fusée, d'un satellite ou d'une sonde. Exercices corrigés.",
    theme: "mouvement-4",
    niveau: "quatrieme",
    chapitre: "Mouvements, interactions et gravitation",
    mots: ["gravitation", "Système solaire", "poids", "masse", "P = m × g", "trajectoire", "vitesse", "référentiel", "action à distance", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "retrogradation-mars",
    titre: "La rétrogradation de Mars",
    resume: "Pourquoi Mars, vue de la Terre, fait-elle un aller-retour devant les étoiles ? La Terre et Mars autour du Soleil avec les lignes de visée, le ciel vu de la Terre, puis la boucle de Mars dans le référentiel géocentrique. Exercices corrigés.",
    theme: "mouvement-4",
    niveau: "quatrieme",
    chapitre: "Mouvements dans le Système solaire",
    mots: ["rétrogradation", "Mars", "référentiel", "héliocentrique", "géocentrique", "ligne de visée", "opposition", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "masse-volumique",
    titre: "La masse volumique",
    resume: "Peser un objet, mesurer son volume par déplacement d'eau dans une éprouvette, calculer ρ = m / V et identifier le matériau. Pour les liquides : la masse est proportionnelle au volume. Exercices corrigés.",
    theme: "matiere-4",
    niveau: "quatrieme",
    chapitre: "Masse volumique",
    mots: ["masse volumique", "éprouvette", "balance", "volume", "proportionnalité", "flotter", "couler", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "melanges-solubilite",
    titre: "Mélanges et solubilité",
    resume: "Dissoudre un solide dans l'eau sur une balance : conservation de la masse, solubilité, solution saturée, modèle particulaire. Mélanger l'eau avec d'autres liquides ou du sable : homogène ou hétérogène, miscibilité. Exercices corrigés.",
    theme: "matiere-4",
    niveau: "quatrieme",
    chapitre: "Mélanges et dissolution",
    mots: ["dissolution", "solubilité", "saturée", "soluté", "solvant", "miscible", "homogène", "hétérogène", "conservation de la masse", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "chaines-energetiques",
    titre: "Chaînes énergétiques",
    resume: "Construire la chaîne énergétique d'un convertisseur (lampe, moteur, panneau solaire, éolienne, pile…) : énergie reçue, utile et perdue, conservation de l'énergie. Puissance et énergie consommée E = P × t. Exercices corrigés.",
    theme: "energie-4",
    niveau: "quatrieme",
    chapitre: "Formes et conversions d'énergie",
    mots: ["énergie", "convertisseur", "chaîne énergétique", "conservation", "rendement", "puissance", "kWh", "renouvelable", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "le-son",
    titre: "Le son",
    resume: "Propagation du son de proche en proche dans l'air, l'eau, l'acier, pas dans le vide. Fréquence, période, sons graves et aigus, infrasons et ultrasons, domaines d'audition, niveau sonore en décibels. Exercices corrigés.",
    theme: "signaux-4",
    niveau: "quatrieme",
    chapitre: "Signaux sonores",
    mots: ["son", "vibration", "propagation", "vitesse du son", "vide", "fréquence", "période", "ultrasons", "décibels", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "ombres-phases-lune",
    titre: "Ombres, phases de la Lune et éclipses",
    resume: "Propagation rectiligne de la lumière : ombre propre, ombre portée et pénombre. Les phases de la Lune vues de l'espace et depuis la Terre, puis les éclipses de Lune et de Soleil. Exercices corrigés.",
    theme: "signaux-4",
    niveau: "quatrieme",
    chapitre: "Signaux lumineux",
    mots: ["lumière", "propagation rectiligne", "ombre", "pénombre", "phases de la Lune", "éclipse", "Soleil", "Terre", "exercices"],
    statut: "en-ligne"
    },
  {
    dossier: "air-molecules",
    titre: "L'air qui nous entoure",
    resume: "Zoomer sur les molécules de l'air (78 % de diazote, 21 % de dioxygène), comparer air inspiré et air expiré, peser une bouteille qu'on gonfle (1 L d'air ≈ 1,2 g), puis comprimer l'air dans une seringue reliée à un manomètre. Exercices corrigés.",
    theme: "matiere-4",
    niveau: "quatrieme",
    chapitre: "L'air et ses molécules",
    mots: ["air", "diazote", "dioxygène", "molécules", "mélange", "masse de l'air", "pression", "manomètre", "compressible", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "lumiere-couleurs",
    titre: "Lumière et couleurs",
    resume: "Superposer des lumières rouge, verte et bleue sur un écran (synthèse additive), faire traverser des filtres colorés à la lumière, et prévoir la couleur d'un objet éclairé par une lumière colorée. Exercices corrigés.",
    theme: "signaux-4",
    niveau: "quatrieme",
    chapitre: "Signaux lumineux : couleurs",
    mots: ["lumière blanche", "synthèse additive", "rouge vert bleu", "filtre", "absorber", "diffuser", "couleur d'un objet", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "conducteurs-court-circuit",
    titre: "Conducteurs, isolants et court-circuit",
    resume: "Placer des objets entre deux pinces : la lampe brille-t-elle ? Classer conducteurs et isolants. Puis court-circuiter une lampe ou le générateur, voir l'intensité grimper, les fils chauffer et le fusible fondre. Exercices corrigés.",
    theme: "energie-4",
    niveau: "quatrieme",
    chapitre: "Circuits électriques et sécurité",
    mots: ["conducteur", "isolant", "électrons libres", "court-circuit", "fusible", "intensité", "sécurité", "loi d'Ohm", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "actions-mecaniques",
    titre: "Actions mécaniques et forces",
    resume: "Reconnaître une action de contact ou à distance, observer ses effets (mise en mouvement, vitesse, trajectoire, déformation), puis tracer à l'échelle la flèche d'une force sur un quadrillage : point d'application, direction, sens, valeur. Exercices corrigés.",
    theme: "mouvement-4",
    niveau: "quatrieme",
    chapitre: "Actions mécaniques et forces",
    mots: ["action de contact", "action à distance", "force", "newton", "point d'application", "direction", "sens", "échelle", "poids", "dynamomètre", "exercices"],
    statut: "en-ligne"
    },
  {
    dossier: "molecules-formules",
    titre: "Atomes, molécules et formules",
    resume: "Observer les modèles moléculaires compacts et éclatés (H₂O, CO₂, CH₄, NH₃, éthanol, propane…) et lire leur formule, construire une molécule atome par atome, puis voir les atomes lors d'une transformation physique (changement d'état, compression) ou chimique (combustions, synthèse et électrolyse de l'eau) : les atomes se conservent. Exercices corrigés.",
    theme: "matiere-4",
    niveau: "quatrieme",
    chapitre: "Atomes et molécules",
    mots: ["atome", "molécule", "formule chimique", "modèle moléculaire", "transformation physique", "transformation chimique", "conservation des atomes", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "changements-etat",
    titre: "Les changements d'état",
    resume: "Chauffer ou refroidir de l'eau pure, de l'eau salée, du cyclohexane ou de l'acide stéarique : courbe de température en direct, palier pour un corps pur, pas de palier pour un mélange, modèle particulaire. Puis congeler de l'eau sur une balance : la masse se conserve, le volume augmente. Exercices corrigés.",
    theme: "matiere-4",
    niveau: "quatrieme",
    chapitre: "États de la matière",
    mots: ["changement d'état", "fusion", "solidification", "vaporisation", "liquéfaction", "palier", "corps pur", "mélange", "conservation de la masse", "volume", "glace", "exercices"],
    statut: "en-ligne"
  },
  {
    dossier: "vitesse-mouvement",
    titre: "Vitesse et nature d'un mouvement",
    resume: "Chronophotographie d'un piéton, d'un cycliste ou d'une voiture sur une route ou une piste circulaire : mouvement uniforme, accéléré ou ralenti, mesure de la vitesse v = d / t en m/s et en km/h entre deux points. Puis un train vu depuis le quai ou depuis le wagon : relativité du mouvement et balle lâchée. Exercices corrigés.",
    theme: "mouvement-4",
    niveau: "quatrieme",
    chapitre: "Vitesse et mouvement",
    mots: ["vitesse", "v = d / t", "km/h et m/s", "chronophotographie", "mouvement uniforme", "accéléré", "ralenti", "trajectoire", "référentiel", "relativité du mouvement", "exercices"],
    statut: "en-ligne"
  }
];
