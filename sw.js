// Önce internetten al (güncel kalsın), yoksa önbellekten aç. Supabase istekleri önbelleğe alınmaz.
// no-cache: tarayıcının 10 dakikalık önbelleğini atla, her açılışta sunucuya "değişti mi?" diye sor (güncellemeler hemen gelsin)
const CACHE = "gramermatik-online-v100";
const DOSYALAR = ["./", "index.html", "app.js", "hareket.js", "cengel.js", "bilgi.js", "oyunlar.js", "temel.js", "bulut.js", "ekle.js", "ayar.js", "veri.js", "gramer.js", "cevaplar.js", "kelimeler.js", "kelime-app.js", "seviye.js", "mesaj.js", "pro-cumleler.js", "ileri-cumleler.js", "zamanlar.js", "zaman-cumleler.js", "kaliplar.js", "gunluk.js", "phrasal.js", "hatalar.js", "cocuk.js", "pro-app.js", "kod.js", "manifest.json", "ikon.svg", "ikon-192.png", "ikon-512.png", "ikon-180.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(DOSYALAR.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.hostname.endsWith("supabase.co")) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request)));
});

// Hatırlatma bildirimi (Supabase Edge Function "hatirlatma" gönderir)
self.addEventListener("push", e => {
  let v = {}; try { v = e.data ? e.data.json() : {}; } catch (_) { v = { govde: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(v.baslik || "Gramermatik", {
    body: v.govde || "Bugün biraz İngilizce pratik yapalım mı? 💪",
    icon: "ikon-192.png", badge: "ikon-192.png", tag: v.tag || "hatirlatma", renotify: !!v.tag, data: { url: v.url || "./" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const hedef = new URL(e.notification.data && e.notification.data.url || "./", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => {
    const h = new URL(hedef), yol = p => p.replace(/(index)?\.html$/, "");
    const acik = l.find(c => yol(new URL(c.url).pathname) === yol(h.pathname));
    if (!acik) return clients.openWindow(hedef);
    if (h.hash) acik.postMessage({ gmGit: h.hash.slice(1) }); // açık uygulamada mesajlar sayfasına geç (mesaj.js)
    return acik.focus();
  }));
});
