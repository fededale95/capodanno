// Service worker de La Notte delle Celebrità: rende l'app installabile e apribile anche con rete scarsa.
// Strategia "prima la rete": si vedono sempre i file aggiornati; la copia salvata serve solo offline.
// I dati (Supabase) non passano di qui: sono sempre letti in diretta.
const CACHE = "notte-celebrita-v15";
const SHELL = ["./", "index.html", "config.js", "logo.png", "hero.webp", "vip.webp", "icon-192.png", "manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req.url, { cache: "no-cache" })   // chiede sempre a GitHub se il file è cambiato
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("index.html")))
  );
});
