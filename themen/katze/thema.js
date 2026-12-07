// Themenpaket "katze" – alles, was an diesem Tier hängt.
// Die Bildliste steht in bilder.js (wird vom Aufbereitungs-Skript erzeugt).
window.STARTSCREEN_THEMA = {
  id: "katze",
  einzahl: "Katze",
  mehrzahl: "Katzen",

  texte: {
    zaehler: "{wach} von {gesamt} Katzen sind wach",
    alleWach: "Alle Katzen sind wach!",
    alleWachUnterzeile: "Guten Morgen und einen schönen Tag!",
  },

  // Farben der Szene: Nacht (keiner da) → Morgen (alle da)
  szene: {
    himmelNacht: ["#0d1433", "#2a2f66"],
    himmelTag: ["#86cdf3", "#ffe6c4"],
    huegelNacht: ["#1d2c35", "#15232b"],
    huegelTag: ["#93c86f", "#66a352"],
    baeumeNacht: "#101c25",
    baeumeTag: "#447f3d",
    sterne: true,
    mond: true,
    sonne: true,
  },

  // Worauf die Figur sitzt: ein weiches Kissen (ohne Blatt)
  sitzplatz: { art: "kissen", farbe: "#b5524c", farbeHell: "#e8907f", blatt: "transparent" },

  // Wo das "zzz" der schlafenden Figur aufsteigt (Anteil der Figurbreite/-höhe).
  // Die Katze liegt mit dem Kopf links, deshalb links statt in der Mitte.
  zzz: { links: "24%", oben: "-4%" },

  // Töne wie bei der Eule (Pixabay Content License, Originale in sounds/original/).
  sounds: {
    gaehnen: ["sounds/gaehnen-1.mp3", "sounds/gaehnen-2.mp3", "sounds/gaehnen-3.mp3", "sounds/gaehnen-4.mp3"],
    plopp: ["sounds/plopp.mp3"],
    fanfare: ["sounds/fanfare.mp3"],
  },
  tonhoehe: { gaehnen: 0.1, plopp: 0.15 },
};
