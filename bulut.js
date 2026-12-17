// Giriş, erişim kodu ve ilerlemenin buluta kaydı. Uygulamanın kendisi (app.js) erişim doğrulanınca yüklenir.
(function(){
  const $ = id => document.getElementById(id);
  const ANAHTARLAR = ["durum", "skor", "ogren", "yanlis", "kelime", "kelimeBilgi", "surukleBilgi", "seviye", "cumle", "ileri", "zaman", "hataOyun", "cocuk", "kelimeAvi", "ucretsiz", "istat", "kurulan", "kelimeSay", "phrasal", "phrasalSay", "cengel", "temel", "temelSay"];
  const goster = ad => ["adimYukle","adimGiris","adimKod","adimMisafir"].forEach(x => $(x).classList.toggle("gizli", x !== ad));
  const mesaj = t => { $("genelMesaj").textContent = t || ""; };

  if (!window.supabase || !AYAR.SUPABASE_URL || AYAR.SUPABASE_URL.includes("PROJE-KODUN")) {
    goster("adimYukle"); $("adimYukle").innerHTML = "<p>Sunucu ayarı eksik (ayar.js). İnternet bağlantınızı kontrol edin.</p>"; return;
  }
  const sb = supabase.createClient(AYAR.SUPABASE_URL, AYAR.SUPABASE_ANON);
  window.gmSb = sb; // liderlik tablosu gibi sunucu özellikleri için
  let kullanici = null, basladi = false, zamanlayici = null;

  // --- yerel ↔ bulut ---
  const yereliTopla = () => { const v = {}; ANAHTARLAR.forEach(k => { const x = localStorage.getItem("gm_" + k); if (x != null) v[k] = JSON.parse(x); }); return v; };
  const yereleYaz = v => ANAHTARLAR.forEach(k => { if (v && k in v) localStorage.setItem("gm_" + k, JSON.stringify(v[k])); else localStorage.removeItem("gm_" + k); });

  async function gonder(){
    zamanlayici = null;
    if (!kullanici) return;
    const { error } = await sb.from("ilerleme").upsert({ kullanici: kullanici.id, veri: yereliTopla(), guncellendi: new Date().toISOString() });
    if (error) console.warn("İlerleme kaydedilemedi:", error.message);
  }
  window.bulutHemen = () => { if (zamanlayici) { clearTimeout(zamanlayici); gonder(); } };
  window.bulutKaydet = () => { if (basladi && !zamanlayici) zamanlayici = setTimeout(gonder, 1500); };
  addEventListener("pagehide", () => { if (zamanlayici) { clearTimeout(zamanlayici); gonder(); } });
  document.addEventListener("visibilitychange", () => { if (document.hidden && zamanlayici) { clearTimeout(zamanlayici); gonder(); } });

  // Eski adresten (github.io) taşınan veri: buluta gitmemiş son çalışmalar kaybolmasın diye buluttakiyle birleştirilir.
  // Listeler birleşir, sayılar büyüğü alınır; diğer kayıtlarda bulut esastır (bulutta yoksa eskisi alınır).
  function birlestir(a, b){
    if (Array.isArray(a) && Array.isArray(b)) {
      const sayi = x => typeof x === "number";
      if (a.length === b.length && a.every(sayi) && b.every(sayi)) return a.map((x, i) => Math.max(x, b[i])); // [doğru, yanlış] gibi sayaçlar
      if (a.every(x => typeof x === "string") && b.every(x => typeof x === "string")) return [...new Set([...a, ...b])];
      return b.length > a.length ? b : a;
    }
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (a && b && typeof a === "object" && typeof b === "object") { const s = { ...b, ...a }; for (const k in b) if (k in a) s[k] = birlestir(a[k], b[k]); return s; }
    return a === undefined ? b : a;
  }
  function eskiAdresVerisiniBirlestir(){
    const ham = localStorage.getItem("gm_aktarilan");
    if (!ham) return false;
    localStorage.removeItem("gm_aktarilan");
    let eski; try { eski = JSON.parse(ham); } catch (e) { return false; }
    if (eski.gm_sahip !== kullanici.id) return false; // başka hesabın verisi karıştırılmaz
    const BIRLES = ["ogren", "kurulan", "yanlis", "skor", "istat", "ucretsiz", "kelimeSay"];
    let degisti = false;
    ANAHTARLAR.forEach(k => {
      if (eski["gm_" + k] == null) return;
      let e; try { e = JSON.parse(eski["gm_" + k]); } catch (x) { return; }
      const simdiHam = localStorage.getItem("gm_" + k), simdi = simdiHam == null ? undefined : JSON.parse(simdiHam);
      const sonuc = simdi === undefined ? e : BIRLES.includes(k) ? birlestir(simdi, e) : simdi;
      const yeni = JSON.stringify(sonuc);
      if (yeni !== simdiHam) { localStorage.setItem("gm_" + k, yeni); degisti = true; }
    });
    // öğrenilmiş olan cümle yanlışlar listesinde kalmasın
    const og = new Set(JSON.parse(localStorage.getItem("gm_ogren") || "[]")), yn = JSON.parse(localStorage.getItem("gm_yanlis") || "[]");
    if (yn.some(x => og.has(x))) localStorage.setItem("gm_yanlis", JSON.stringify(yn.filter(x => !og.has(x))));
    return degisti;
  }

  // Süreli paket: menüde bitiş tarihi, son 3 gün ve bitince birer hatırlatma
  function paketGoster(ucretsiz){
    const ham = localStorage.getItem("gm_bitis"); if (!ham) return;
    const t = new Date(ham), tarih = t.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
    const anahtar = (ucretsiz ? "bitti " : "yakin ") + ham, yakin = t - Date.now() < 3 * 864e5;
    $("paketMenu").classList.remove("gizli"); document.querySelector(".paket-hr").classList.remove("gizli");
    $("paketHal").textContent = ucretsiz ? "Süresi doldu" : t.toLocaleDateString("tr-TR");
    $("paketMenu").onclick = () => { $("svMenu").classList.add("kapan"); yukseltAc(ucretsiz ? `Paketinin süresi ${tarih} tarihinde doldu. İlerlemen duruyor.` : `Paketin ${tarih} tarihine kadar açık. Şimdi yenilersen kalan günlerin yanmaz, üstüne eklenir.`); };
    if ((!ucretsiz && !yakin) || localStorage.getItem("gm_paketUyari") === anahtar) return;
    localStorage.setItem("gm_paketUyari", anahtar);
    setTimeout(() => $("paketMenu").onclick(), 1500);
  }

  // Öğretmen panelindeki Canlı sekmesi: uygulama açık ve ekrandayken dakikada bir "buradayım" (supabase/canli.sql)
  let canliSayfa = null, canliSon = 0, canliZaman = null, canliKapali = false;
  async function canliGonder(sayfa){
    clearTimeout(canliZaman); canliZaman = null;
    if (canliKapali || !kullanici || !navigator.onLine) return;
    canliSon = Date.now();
    const { error } = await sb.rpc("canli_isaret", { p_sayfa: sayfa });
    if (error && error.code === "PGRST202") canliKapali = true; // sunucuda henüz kurulmamış
  }
  window.canliBildir = s => { // bölüm değişince; peş peşe geçişlerde yalnız sonuncusu gider
    canliSayfa = s;
    if (!document.hidden && !canliZaman) canliZaman = setTimeout(() => canliGonder(document.hidden ? null : canliSayfa), Math.max(500, 10000 - (Date.now() - canliSon)));
  };
  setInterval(() => { if (canliSayfa && !document.hidden && Date.now() - canliSon > 50000) canliGonder(canliSayfa); }, 10000);
  document.addEventListener("visibilitychange", () => { if (canliSayfa) canliGonder(document.hidden ? null : canliSayfa); });

  async function uygulamayiAc(ucretsiz){
    sb.rpc("yonetici_mi").then(({ data }) => { if (data) { $("ogretmenBtn").classList.remove("gizli"); document.body.classList.add("yonetici"); } });
    window.UCRETSIZ = !!ucretsiz; // kodu olmayan: ücretsiz sürüm (bkz. app.js / seviye.js)
    $("yukseltBtn").classList.toggle("gizli", !ucretsiz);
    paketGoster(ucretsiz);
    // başka hesabın verisi bu cihazda kalmasın
    if (localStorage.getItem("gm_sahip") !== kullanici.id) { yereleYaz({}); localStorage.setItem("gm_sahip", kullanici.id); }
    const { data, error } = await sb.from("ilerleme").select("veri").eq("kullanici", kullanici.id).maybeSingle();
    if (!error && data) yereleYaz(data.veri); // buluttaki kayıt esastır
    const eskiyleBirlesti = eskiAdresVerisiniBirlestir();
    $("kilit").classList.add("gizli");
    const s = document.createElement("script"); s.src = "app.js";
    s.onload = () => { const k = document.createElement("script"); k.src = "kelime-app.js"; k.onload = () => { const v = document.createElement("script"); v.src = "seviye.js"; v.onload = () => { const m = document.createElement("script"); m.src = "mesaj.js"; document.body.appendChild(m); }; const p = document.createElement("script"); p.src = "pro-app.js"; p.onload = () => document.body.appendChild(v); document.body.appendChild(p); }; document.body.appendChild(k); const h = document.createElement("script"); h.src = "hareket.js"; document.body.appendChild(h); const cg = document.createElement("script"); cg.src = "cengel.js"; document.body.appendChild(cg); const bi = document.createElement("script"); bi.src = "bilgi.js"; document.body.appendChild(bi); const oy = document.createElement("script"); oy.src = "oyunlar.js"; document.body.appendChild(oy); const tm = document.createElement("script"); tm.src = "temel.js"; document.body.appendChild(tm); basladi = true; if (!data || eskiyleBirlesti) gonder(); };
    document.body.appendChild(s);
  }

  async function durumuKontrolEt(){
    mesaj("");
    // İnternetsiz açılış: bu cihazda daha önce giriş yapılmışsa son bilinen erişimle aç (ilerleme internet gelince yüklenir)
    const sahip = localStorage.getItem("gm_sahip"), bitisK = localStorage.getItem("gm_bitis"),
      bilinen = bitisK && new Date(bitisK) < new Date() ? "0" : localStorage.getItem("gm_erisim"); // süreli paket internetsizken de biter
    const cevrimdisiAc = () => { if (!sahip || bilinen == null) return false; kullanici = kullanici || { id: sahip }; uygulamayiAc(bilinen !== "1"); return true; };
    const { data: { session } } = await sb.auth.getSession().catch(() => ({ data: {} }));
    kullanici = session ? session.user : null;
    if (!kullanici) { if (!navigator.onLine && cevrimdisiAc()) return; goster("adimGiris"); return; }
    // Öğretmen (yönetici) hesabı doğrudan öğretmen paneline gider; paneldeki "Öğrenci görünümü" ?uygulama ile buraya döner
    const [{ data: var_, error }, { data: yonetici }, { data: bilgi }] = await Promise.all([sb.rpc("erisim_var"), sb.rpc("yonetici_mi"), sb.rpc("erisim_bilgi")]);
    if (yonetici && !new URLSearchParams(location.search).has("uygulama")) return location.replace("ogretmen.html");
    if (error) { if (sahip === kullanici.id && cevrimdisiAc()) return; goster("adimGiris"); mesaj("Sunucuya ulaşılamadı. Tekrar deneyin."); return; }
    localStorage.setItem("gm_erisim", var_ ? "1" : "0");
    if (bilgi && bilgi.bitis) localStorage.setItem("gm_bitis", bilgi.bitis); else localStorage.removeItem("gm_bitis");
    return uygulamayiAc(!var_); // kodu yoksa ücretsiz sürümle açılır; kod Yükselt penceresinden girilir
  }

  // --- düğmeler ---
  // Instagram / Facebook / TikTok içinde açılınca Google girişi çalışmaz (Google bu gömülü tarayıcıları engeller,
  // ayrıca telefondaki Google oturumunu göremez). Öğrenciyi gerçek tarayıcıya yönlendir.
  (function(){
    const ua = navigator.userAgent;
    if (!/Instagram|FBAN|FBAV|FB_IAB|FBIOS|musical_ly|TikTok|BytedanceWebview|Snapchat|LinkedInApp|Twitter/i.test(ua)) return;
    const android = /Android/i.test(ua), kutu = $("icTarayici");
    const adres = location.host + location.pathname;
    kutu.innerHTML = android
      ? `<b>⚠️ Instagram içinden Google ile giriş yapılamıyor.</b><br>Uygulamayı Chrome'da aç, Google hesabınla tek dokunuşla gir.<button class="btn ana" type="button" id="chromeAc">Chrome'da aç</button>`
      : `<b>⚠️ Instagram içinden Google ile giriş yapılamıyor.</b><br>Sağ üstteki <b>•••</b> düğmesine dokun, <b>"Harici tarayıcıda aç"</b> (Safari'de aç) seçeneğini seç.<br><small>Ya da Safari'yi açıp şu adrese git: <b>${adres}</b></small>`;
    kutu.classList.remove("gizli");
    const chrome = () => { location.href = `intent://${adres}${location.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(location.href)};end`; };
    if (android) { $("chromeAc").onclick = chrome; setTimeout(() => { if (!$("adimGiris").classList.contains("gizli")) chrome(); }, 1500); } // sadece giriş ekranı açıksa kendiliğinden geç
  })();

  // --- Misafir girişi: ad + seviye sorulur, Google'sız (Supabase anonim oturum) ---
  let seviye = null;
  $("misafirGiris").onclick = () => { mesaj(""); goster("adimMisafir"); setTimeout(() => $("misafirAd").focus(), 50); };
  $("misafirGeri").onclick = e => { e.preventDefault(); goster("adimGiris"); };
  $("seviyeSec").onclick = e => { const b = e.target.closest("button"); if (!b) return; seviye = b.dataset.s;
    [...$("seviyeSec").children].forEach(x => x.classList.toggle("secili", x === b)); $("misafirMesaj").textContent = ""; };
  $("adimMisafir").onsubmit = async e => {
    e.preventDefault();
    const ad = $("misafirAd").value.trim().replace(/\s+/g, " "), m = $("misafirMesaj"), btn = $("misafirBtn");
    if (ad.length < 2) { m.textContent = "Adını yazar mısın?"; return $("misafirAd").focus(); }
    if (!seviye) { m.textContent = "Seviyeni seç."; return; }
    btn.disabled = true; m.textContent = "";
    const { error } = await sb.auth.signInAnonymously({ options: { data: { full_name: ad, seviye, misafir: true } } });
    if (error) { btn.disabled = false; m.textContent = /disabled/i.test(error.message) ? "Misafir girişi şu an kapalı. Google ile giriş yapın." : "Giriş yapılamadı. Tekrar deneyin."; return; }
    localStorage.setItem("gm_seviye", seviye);
    goster("adimYukle"); durumuKontrolEt();
  };

  $("googleGiris").onclick = async () => {
    const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: "select_account" } } });
    if (error) mesaj("Giriş başlatılamadı: " + error.message);
  };
  const cikis = async e => { e && e.preventDefault(); if (zamanlayici) { clearTimeout(zamanlayici); await gonder(); } await sb.auth.signOut(); yereleYaz({}); localStorage.removeItem("gm_sahip"); localStorage.removeItem("gm_erisim"); localStorage.removeItem("gm_bitis"); location.reload(); };
  $("cikis1").onclick = cikis;
  $("cikis2").onclick = cikis;
  window.cikisYap = cikis;

  const kodBicimle = (girdi, mesajKutu) => girdi.addEventListener("input", e => {
    const k = kodTemizle(e.target.value).slice(0, 8);
    e.target.value = k.length ? "GM-" + k.slice(0, 4) + (k.length > 4 ? "-" + k.slice(4) : "") : "";
    e.target.classList.remove("hata"); $(mesajKutu).textContent = "";
  });
  kodBicimle($("kodGir"), "kilitMesaj");
  kodBicimle($("ykKod"), "ykMesaj");

  // --- Yükselt penceresi (ücretsiz sürüm) ---
  const satin = $("ykSatin");
  if (AYAR.SATIN_AL_URL) satin.href = AYAR.SATIN_AL_URL;
  else { satin.setAttribute("aria-disabled", "true"); satin.textContent = "🛒 Satın alma çok yakında"; satin.onclick = e => e.preventDefault(); }
  const planlar = (AYAR.PLANLAR || []).filter(p => p.fiyat && p.url);
  if (planlar.length) {
    satin.classList.add("gizli"); $("ykTek").classList.add("gizli"); $("ykPlanlar").classList.remove("gizli");
    $("ykPlanlar").innerHTML = planlar.map(p => `<a class="yk-plan ${p.one ? "one" : ""}" href="${p.url}" target="_blank" rel="noopener"><b>${p.ad}</b><strong>${p.fiyat}</strong><small>${p.not}</small><span>Satın al</span></a>`).join("");
    $("ykPlanNot").classList.remove("gizli");
  }
  const isaret = tur => { try { sb.rpc("yukselt_isaret", { p_tur: tur }).then(() => {}, () => {}); } catch (e) {} }; // satış sayımı (öğretmen paneli)
  $("ykPlanlar").addEventListener("click", e => { const a = e.target.closest(".yk-plan"); if (a) isaret(a.querySelector("b").textContent); });
  satin.addEventListener("click", () => { if (AYAR.SATIN_AL_URL) isaret("Satın al"); });
  window.yukseltAc = sebep => {
    isaret("pencere");
    $("yukseltBaslik").textContent = window.UCRETSIZ ? "⭐ Gramermatik'in tamamını aç" : "⭐ Paketini yenile";
    $("yukseltSebep").textContent = sebep || "";
    $("yukseltSebep").classList.toggle("gizli", !sebep);
    $("ykMesaj").textContent = "";
    $("yukselt").classList.remove("kapan");
  };
  const yukseltKapat = () => $("yukselt").classList.add("kapan");
  $("yukseltBtn").onclick = () => yukseltAc();
  $("yukseltKapat").onclick = yukseltKapat;
  $("yukselt").onclick = e => { if (e.target.id === "yukselt") yukseltKapat(); };
  $("ykKodForm").onsubmit = async e => {
    e.preventDefault();
    const g = $("ykKod"), b = $("ykKodBtn");
    const hata = t => { g.classList.remove("hata"); void g.offsetWidth; g.classList.add("hata"); $("ykMesaj").textContent = t; };
    if (kodTemizle(g.value).length < 8) return hata("Kod eksik görünüyor.");
    b.disabled = true;
    const { data, error } = await sb.rpc("kod_kullan", { girdi: g.value });
    if (error) { b.disabled = false; return hata("Sunucuya ulaşılamadı. Tekrar deneyin."); }
    if (data === "tamam" || data === "zaten") {
      $("ykMesaj").textContent = "🎉 Tebrikler! Her şey açıldı.";
      if (zamanlayici) { clearTimeout(zamanlayici); await gonder(); } // ilerleme kaybolmasın
      return setTimeout(() => location.reload(), 900);
    }
    b.disabled = false;
    hata(data === "kullanilmis" ? "Bu kod daha önce kullanılmış." : "Bu kod geçerli değil. Lütfen kontrol edin.");
  };
  $("adimKod").onsubmit = async e => {
    e.preventDefault();
    const g = $("kodGir"), b = $("kodBtn");
    const hata = t => { g.classList.remove("hata"); void g.offsetWidth; g.classList.add("hata"); $("kilitMesaj").textContent = t; };
    if (kodTemizle(g.value).length < 8) return hata("Kod eksik görünüyor.");
    b.disabled = true;
    const { data, error } = await sb.rpc("kod_kullan", { girdi: g.value });
    b.disabled = false;
    if (error) return hata("Sunucuya ulaşılamadı. Tekrar deneyin.");
    if (data === "tamam" || data === "zaten") return uygulamayiAc();
    hata(data === "kullanilmis" ? "Bu kod daha önce kullanılmış." : "Bu kod geçerli değil. Lütfen kontrol edin.");
  };

  // --- Hatırlatma bildirimi (Web Push) ---
  const b64 = s => { const p = "=".repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(r, c => c.charCodeAt(0)); };
  const iosTarayici = /iphone|ipad|ipod/i.test(navigator.userAgent) && !navigator.standalone;
  window.bildirimDurum = async () => {
    if (iosTarayici) return "ios";
    if (!("serviceWorker" in navigator) || !("PushManager" in window) || !AYAR.VAPID_PUBLIC) return "yok";
    if (Notification.permission === "denied") return "engelli";
    const kayit = await navigator.serviceWorker.getRegistration();
    const ab = kayit && await kayit.pushManager.getSubscription();
    return ab ? "acik" : "kapali";
  };
  window.bildirimAc = async () => {
    const izin = await Notification.requestPermission();
    if (izin !== "granted") return "engelli";
    const kayit = await navigator.serviceWorker.ready;
    const ab = await kayit.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(AYAR.VAPID_PUBLIC) });
    const { data, error } = await sb.rpc("push_kaydet", { p_abonelik: ab.toJSON() });
    if (error || data !== "tamam") { await ab.unsubscribe(); return "hata"; }
    return "acik";
  };
  window.bildirimKapat = async () => {
    const kayit = await navigator.serviceWorker.getRegistration();
    const ab = kayit && await kayit.pushManager.getSubscription();
    if (ab) { await sb.rpc("push_sil", { p_endpoint: ab.endpoint }); await ab.unsubscribe(); }
    return "kapali";
  };

  durumuKontrolEt();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !/^(localhost|127\.)/.test(location.hostname)) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
