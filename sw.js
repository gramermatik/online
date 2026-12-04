// Önce internetten al (güncel kalsın), yoksa önbellekten aç. Supabase istekleri önbelleğe alınmaz.
// no-cache: tarayıcının 10 dakikalık önbelleğini atla, her açılışta sunucuya "değişti mi?" diye sor (güncellemeler hemen gelsin)
const CACHE = "gramermatik-online-v47";
const DOSYALAR = ["./", "index.html", "app.js", "bulut.js", "ekle.js", "ayar.js", "veri.js", "gramer.js", "cevaplar.js", "kelimeler.js", "kelime-app.js", "seviye.js", "pro-cumleler.js", "ileri-cumleler.js", "zamanlar.js", "zaman-cumleler.js", "kaliplar.js", "gunluk.js", "phrasal.js", "hatalar.js", "cocuk.js", "pro-app.js", "kod.js", "manifest.json", "ikon.svg", "ikon-192.png", "ikon-512.png", "ikon-180.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(DOSYALAR.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.hostname.endsWith("supabase.co")) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request)));
});
