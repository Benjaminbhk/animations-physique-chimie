// Niveaux (et matières) proposés sur la page d'entrée du site.
// Chaque simulation de catalogue.js appartient à un niveau via son champ `niveau`
// (absent = "seconde"). Les thèmes de la Seconde sont dans catalogue.js (window.THEMES).
window.NIVEAUX = [
  {
    id: "seconde",
    titre: "Seconde",
    sousTitre: "Seconde générale et technologique",
    couleur: "#5b3fd0",
    themes: null // = window.THEMES (catalogue.js)
  },
  {
    id: "quatrieme",
    titre: "Quatrième",
    sousTitre: "Cycle 4",
    couleur: "#2f8f6b",
    themes: [
      { id: "matiere-4",   titre: "Organisation et transformations de la matière", couleur: "#7a3fd0" },
      { id: "mouvement-4", titre: "Mouvement et interactions",                      couleur: "#1f7fbf" },
      { id: "energie-4",   titre: "L'énergie et ses conversions",                   couleur: "#c0392b" },
      { id: "signaux-4",   titre: "Des signaux pour observer et communiquer",       couleur: "#d9822b" }
    ]
  },
  {
    // SNT (Sciences numériques et technologie, Seconde). Les modélisations sont dans snt/<dossier>/
    // et leurs entrées dans snt/catalogue-snt.js (voir le README).
    id: "snt",
    titre: "SNT",
    sousTitre: "Sciences numériques et technologie · Seconde",
    couleur: "#1a7f8e",
    themes: [
      { id: "internet",    titre: "Internet",                                     couleur: "#1f7fbf" },
      { id: "web",         titre: "Le Web",                                       couleur: "#3f6fd0" },
      { id: "reseaux",     titre: "Les réseaux sociaux",                          couleur: "#7a3fd0" },
      { id: "donnees",     titre: "Les données structurées et leur traitement",   couleur: "#2f8f6b" },
      { id: "localisation",titre: "Localisation, cartographie et mobilité",       couleur: "#c0392b" },
      { id: "embarque",    titre: "Informatique embarquée et objets connectés",   couleur: "#d9822b" },
      { id: "photo",       titre: "La photographie numérique",                    couleur: "#b03a7a" },
      { id: "python",      titre: "Programmation en Python",                      couleur: "#4b5563" }
    ]
  }
];
window.niveauDe = s => s.niveau || "seconde";
