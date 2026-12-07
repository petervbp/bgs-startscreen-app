// Themenpaket "marienkaefer" – alles, was an diesem Tier hängt.
// Die Bildliste steht in bilder.js (wird vom Aufbereitungs-Skript erzeugt).
window.STARTSCREEN_THEMA = {
  id: "marienkaefer",
  einzahl: "Marienkäfer",
  mehrzahl: "Marienkäfer",

  texte: {
    zaehler: "{wach} von {gesamt} Marienkäfern sind wach",
    alleWach: "Alle Marienkäfer sind wach!",
    alleWachUnterzeile: "Guten Morgen und einen schönen Tag!",
  },

  // Farben der Szene: Nacht (keiner da) → Morgen (alle da). Eher Wiese als Wald.
  szene: {
    himmelNacht: ["#10183a", "#2b3a72"],
    himmelTag: ["#8fd3f7", "#fff0c2"],
    huegelNacht: ["#1b3326", "#132a1e"],
    huegelTag: ["#9ad16a", "#6cb24a"],
    baeumeNacht: "#12261a",
    baeumeTag: "#4f9a3f",
    sterne: true,
    mond: true,
    sonne: true,
  },

  // Worauf die Figur sitzt: ein grüner Grashalm mit Blatt
  sitzplatz: { art: "halm", farbe: "#4e8f32", farbeHell: "#7cc251", blatt: "#3d7a26" },

  // Töne wie bei der Eule (Pixabay Content License, Originale in sounds/original/).
  sounds: {
    gaehnen: ["sounds/gaehnen-1.mp3", "sounds/gaehnen-2.mp3", "sounds/gaehnen-3.mp3", "sounds/gaehnen-4.mp3"],
    plopp: ["sounds/plopp.mp3"],
    fanfare: ["sounds/fanfare.mp3"],
  },
  tonhoehe: { gaehnen: 0.1, plopp: 0.15 },
};
