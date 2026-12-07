// Themenpaket "biber" – alles, was an diesem Tier hängt.
// Die Bildliste steht in bilder.js (wird vom Aufbereitungs-Skript erzeugt).
window.STARTSCREEN_THEMA = {
  id: "biber",
  einzahl: "Biber",
  mehrzahl: "Biber",

  texte: {
    zaehler: "{wach} von {gesamt} Bibern sind wach",
    alleWach: "Alle Biber sind wach!",
    alleWachUnterzeile: "Guten Morgen und einen schönen Tag!",
  },

  // Farben der Szene: Waldnacht → Waldmorgen. Landschaft "biberwald": Fluss mit Damm aus Baumstämmen
  // und ein paar von Bibern angenagten Bäumen.
  szene: {
    himmelNacht: ["#0a1730", "#1c3550"],
    himmelTag: ["#86cdea", "#fff0c4"],
    huegelNacht: ["#1b2e22", "#12221a"],       // Ufer hinten und vorn
    huegelTag: ["#7fb85a", "#5a9144"],
    baeumeNacht: "#0d1d19",
    baeumeTag: "#2f6b3a",
    baumform: "biberwald",
    biberwald: {
      wasserNacht: ["#1d3d5c", "#132b45"],     // Fluss hinten (Stau vor dem Damm) und vorn
      wasserTag: ["#7fcbea", "#4aa6d4"],
      glanzNacht: "rgba(190, 215, 255, .18)",  // helle Wellenstriche im Wasser
      glanzTag: "rgba(255, 255, 255, .55)",
      holzNacht: ["#2c2018", "#46342a"],       // Baumstämme (dunkel, hell)
      holzTag: ["#6e4727", "#9a6a3c"],
      schnittNacht: "#7d6c58",                 // frisch angenagtes Holz
      schnittTag: "#ecd2a0",
    },
    sterne: true,
    mond: true,
    sonne: true,
  },

  // Worauf die Figur sitzt: ein kleiner Baumstamm mit Jahresringen am Ende
  sitzplatz: { art: "stamm", farbe: "#7a4f2c", farbeHell: "#a8774a", blatt: "transparent" },

  // Wo das "zzz" der schlafenden Figur aufsteigt (Anteil der Figurbreite/-höhe).
  // Der Biber liegt mit dem Kopf links im Nest.
  zzz: { links: "26%", oben: "2%" },

  // Töne wie bei Eule, Katze und Erdmännchen (Pixabay Content License, Originale in themen/eule/sounds/original/).
  sounds: {
    gaehnen: ["sounds/gaehnen-1.mp3", "sounds/gaehnen-2.mp3", "sounds/gaehnen-3.mp3", "sounds/gaehnen-4.mp3"],
    plopp: ["sounds/plopp.mp3"],
    fanfare: ["sounds/fanfare.mp3"],
  },
  tonhoehe: { gaehnen: 0.1, plopp: 0.15 },
};
