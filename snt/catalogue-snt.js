// Modélisations de SNT (Sciences numériques et technologie, Seconde).
// Ce fichier est propre à la SNT : il ajoute ses entrées à window.CATALOGUE (défini dans ../catalogue.js),
// pour que le projet SNT n'ait jamais à modifier le catalogue de physique-chimie.
//
// Pour ajouter une modélisation : créer snt/<nom>/index.html et snt/<nom>/apercu.jpg, puis copier ce bloc :
//   {
//     dossier: "snt/<nom>",          // chemin depuis la racine du site (toujours préfixé par "snt/")
//     titre: "…",
//     resume: "…",
//     theme: "internet",             // internet | web | reseaux | donnees | localisation | embarque | photo | python
//     chapitre: "…",                 // petit titre au-dessus de la carte
//     mots: ["…", "…"],              // mots-clés pour la recherche
//     statut: "en-ligne",            // ou "bientot" (carte grisée, annoncée)
//     niveau: "snt"                  // obligatoire
//   },
window.CATALOGUE = (window.CATALOGUE || []).concat([
  {
    dossier: "snt/fiche-memo-internet",
    titre: "Fiche mémo : Internet",
    resume: "L'essentiel du thème pour réviser : vocabulaire, TCP/IP, routage, DNS, temps de téléchargement, pair à pair. Version PDF à imprimer et exercices corrigés.",
    theme: "internet",
    chapitre: "Révision · Thème 1",
    mots: ["révision", "fiche", "routage", "DNS", "TCP", "IP", "pair à pair", "débit", "paquets"],
    statut: "en-ligne",
    niveau: "snt"
  }
]);
