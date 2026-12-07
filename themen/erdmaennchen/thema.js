// Themenpaket "erdmaennchen" – alles, was an diesem Tier hängt.
// Die Bildliste steht in bilder.js (wird vom Aufbereitungs-Skript erzeugt).
window.STARTSCREEN_THEMA = {
  id: "erdmaennchen",
  einzahl: "Erdmännchen",
  mehrzahl: "Erdmännchen",

  texte: {
    zaehler: "{wach} von {gesamt} Erdmännchen sind wach",
    alleWach: "Alle Erdmännchen sind wach!",
    alleWachUnterzeile: "Guten Morgen und einen schönen Tag!",
  },

  // Farben der Szene: Savannen-Nacht → warmer Savannen-Morgen, Sand statt Wiese
  szene: {
    himmelNacht: ["#15123a", "#3b2c5e"],
    himmelTag: ["#7fc6ec", "#ffd89e"],
    huegelNacht: ["#3a2e2a", "#2b211d"],
    huegelTag: ["#e9c27a", "#d39f57"],
    baeumeNacht: "#1f191b",
    baeumeTag: "#4f7c2f",
    baumform: "palmen",   // klassische Palmen statt Nadelbäume
    sterne: true,
    mond: true,
    sonne: true,
  },

  // Worauf die Figur sitzt: ein kleiner Sandhügel
  sitzplatz: { art: "sandhuegel", farbe: "#c58f4c", farbeHell: "#efcf8f", blatt: "transparent" },

  // Wo das "zzz" der schlafenden Figur aufsteigt (Anteil der Figurbreite/-höhe).
  // Das Erdmännchen liegt mit dem Kopf links.
  zzz: { links: "30%", oben: "8%" },

  // Töne wie bei Eule und Katze (Pixabay Content License, Originale in sounds/original/).
  sounds: {
    gaehnen: ["sounds/gaehnen-1.mp3", "sounds/gaehnen-2.mp3", "sounds/gaehnen-3.mp3", "sounds/gaehnen-4.mp3"],
    plopp: ["sounds/plopp.mp3"],
    fanfare: ["sounds/fanfare.mp3"],
  },
  tonhoehe: { gaehnen: 0.1, plopp: 0.15 },
};
