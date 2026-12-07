// Damit der Startscreen auch ohne Internet startet (nur über die Webadresse):
// immer zuerst aus dem Netz laden; nur wenn das nicht klappt, die gespeicherte Kopie nehmen.
const SPEICHER = "startscreen-v1";   // gleicher Name wie in startscreen.html
const GEDULD = 5000;                 // so lange (ms) auf das Netz warten, wenn es eine Kopie gibt

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const anfrage = e.request;
  if (anfrage.method !== "GET" || new URL(anfrage.url).origin !== location.origin) return;
  if (anfrage.cache === "no-store") return;   // Update-Prüfung: nur eine echte Antwort aus dem Netz zählt
  e.respondWith(netzZuerst(anfrage.url.split("#")[0]));
});

async function netzZuerst(adresse) {
  const speicher = await caches.open(SPEICHER);
  const ohneZusatz = adresse.split("?")[0];
  const kopie = await speicher.match(ohneZusatz);
  const abbruch = new AbortController();
  const uhr = kopie ? setTimeout(() => abbruch.abort(), GEDULD) : null;
  try {
    // immer die ganze Datei holen (auch bei Tönen), und beim Server nachfragen, ob sie neu ist
    const antwort = await fetch(adresse, { cache: "no-cache", signal: abbruch.signal });
    clearTimeout(uhr);
    if (antwort.status === 200 && !antwort.redirected) speicher.put(ohneZusatz, antwort.clone()).catch(() => {});
    return antwort.ok || !kopie ? antwort : kopie;
  } catch (fehler) {
    clearTimeout(uhr);
    if (kopie) return kopie;
    throw fehler;
  }
}
