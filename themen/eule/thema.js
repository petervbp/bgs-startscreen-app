// Themenpaket "eule" – alles, was an diesem Tier hängt.
// Die Bildliste steht in bilder.js (wird vom Aufbereitungs-Skript erzeugt).
// Für ein neues Tier: Ordner kopieren, diese Datei anpassen, Bilder neu aufbereiten.
window.STARTSCREEN_THEMA = {
  id: "eule",
  einzahl: "Eule",
  mehrzahl: "Eulen",

  texte: {
    zaehler: "{wach} von {gesamt} Eulen sind wach",
    alleWach: "Alle Eulen sind wach!",
    alleWachUnterzeile: "Guten Morgen und einen schönen Tag!",
  },

  // Farben der Szene: Nacht (keiner da) → Morgen (alle da)
  szene: {
    himmelNacht: ["#0b1535", "#23336b"],
    himmelTag: ["#7cc8f2", "#ffe2b3"],
    huegelNacht: ["#1c2e3a", "#142430"],
    huegelTag: ["#8cc26b", "#5f9e4c"],
    baeumeNacht: "#0f1d27",
    baeumeTag: "#3f7a3a",
    sterne: true,
    mond: true,
    sonne: true,
  },

  // Worauf die Figur sitzt
  sitzplatz: { art: "ast", farbe: "#7a5230", farbeHell: "#9c6b40", blatt: "#6aa84f" },

  // Töne. Bei mehreren Dateien wird zufällig eine gewählt (nie zweimal dieselbe hintereinander).
  // tonhoehe: zufällige Abweichung der Tonhöhe pro Abspielen, z. B. 0.1 = ±10 %.
  // Fehlt eine Datei, spielt die App einen eingebauten Ersatzton.
  // Quellen: Pixabay (Pixabay Content License), Originale in sounds/original/.
  sounds: {
    gaehnen: ["sounds/gaehnen-1.mp3", "sounds/gaehnen-2.mp3", "sounds/gaehnen-3.mp3", "sounds/gaehnen-4.mp3"],
    plopp: ["sounds/plopp.mp3"],
    fanfare: ["sounds/fanfare.mp3"],
  },
  tonhoehe: { gaehnen: 0.1, plopp: 0.15 },
};
