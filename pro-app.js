// --- Pro Plus: bölüm menüsü, Cümle Pratiği ve İleri Seviye Cümle Pratiği (yazarak cevap) ---
// Kayıt: gm_cumle / gm_ileri = { "İngilizce cümle": { d: doğru (0-3), n: sonraki tekrar, w: 1 = son cevap yanlış, y: toplam yanlış } }
// Bir cümle 3 kez, farklı zamanlarda (bugün / +1 gün / +3 gün) doğru yazılınca tamamlanır.
// Aynı anlama gelen her çeviri kabul edilir: alternatif listesi + kısaltmalar + eş anlamlılar + esnek gramer (cevaplar.js).
(function(){
  const GUN = 864e5, ARALIK = [0, GUN, 3 * GUN], HEDEF = 3;

  // --- cevap karşılaştırma (iki sayfa ortak) ---
  const EK_KISALTMA = [
    [/\b(he|she|it|that|what|who|where|how|there|here)'s\b/g, "$1 'S"],
    [/\b(we|they|you|who|what)'re\b/g, "$1 are"],
    [/\b(he|she|we|they|that|what|who)'ll\b/g, "$1 will"],
    [/\b(we|they|you|who)'ve\b/g, "$1 have"],
    [/\b(he|she|we|they|it|that)'d\b/g, "$1 would"],
    [/\b(he|she|that|what|who|where)s\b(?= (a|an|the|very|so|my|your|his|her|not|already|just|never|always|still|been|got|gone|left|come|probably|at|in|on|here|there|happy|right|late|busy|ill|sick|tired)\b)/g, "$1 'S"],
  ];
  const ES = { movie: "film", movies: "films", vacation: "holiday", sick: "ill", elevator: "lift", theater: "theatre", favourite: "favorite",
    traveling: "travelling", license: "licence", canceled: "cancelled", bathroom: "toilet", restroom: "toilet", mom: "mother", mum: "mother",
    okay: "ok", alright: "all right", whether: "if", gift: "present", kids: "children", till: "until", learnt: "learned", recognised: "recognized", realise: "realize", apologise: "apologize", nonstop: "non stop",
    although: "though", "even though": "though", however: "but", moreover: "besides", furthermore: "besides", nevertheless: "but",
    "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten", "11": "eleven", "12": "twelve", "100": "a hundred" };
  function bicimler(metin){
    let s = String(metin || "").replace(/[İIı]/g, "i").toLowerCase().replace(/[’‘`´]/g, "'");
    for (const [r, y] of EK_KISALTMA) s = s.replace(r, y);
    const s2 = s.includes("'S") ? [s.replace(/'S/g, "is"), s.replace(/'S/g, "has")] : [s];
    return s2.map(x => sadelestir(x).split(" ").map(k => ES[k] || k).join(" ").replace(/\bnon stop\b/g, "nonstop").replace(/\beven though\b/g, "though")).map(esnet);
  }
  // kelime düzeyinde benzerlik (uzun cümleler için): 1 = aynı
  function benzerlik(a, b){
    const x = a.split(" "), y = b.split(" ");
    let onceki = Array.from({ length: y.length + 1 }, (_, i) => i);
    for (let i = 1; i <= x.length; i++) {
      const simdi = [i];
      for (let j = 1; j <= y.length; j++) simdi[j] = Math.min(onceki[j] + 1, simdi[j - 1] + 1, onceki[j - 1] + (x[i - 1] === y[j - 1] ? 0 : (ekFarki(x[i - 1], y[j - 1]) ? .3 : 1)));
      onceki = simdi;
    }
    return 1 - onceki[y.length] / Math.max(x.length, y.length);
  }
  const olumsuz = s => (s.match(/\b(not|never|no|nobody|nothing|none|neither|nor)\b/g) || []).length;
  // İleri seviyede bağlaçlar sayfanın konusu: doğru cevaptaki bağlaçlar yazılan cevapta da olmalı
  const BAGLAC = ["because", "though", "despite", "but", "so", "if", "unless", "when", "whenever", "while", "otherwise", "until", "since", "either", "neither", "nor", "whether", "after", "before", "as soon as", "as long as", "in case", "as if", "by the time", "then", "even", "instead"];
  const kelimeVar = (s, b) => (" " + s + " ").includes(" " + b + " ");
  const baglacTamam = (dogru, yazilan) => BAGLAC.every(b => !kelimeVar(dogru, b) || kelimeVar(yazilan, b));
  function karsilastir(c, yazilan, uzun){
    const y = bicimler(yazilan);
    for (const k of c.kabul) if (bicimler(k).some(b => y.includes(b))) return { durum: "dogru", eslesen: k };
    for (const k of c.kabul) for (const b of bicimler(k)) for (const x of y) {
      if (kucukYazimHatasi(b, x, b.length >= 30 ? 2 : 1)) return { durum: "yazim", eslesen: k };
    }
    for (const k of c.kabul) for (const b of bicimler(k)) for (const x of y) if (kucukGramerFarki(b, x)) return { durum: "kucuk", eslesen: k };
    // İleri seviye: uzun cümlenin büyük kısmı doğru kurulmuşsa (anlam tersine dönmeden) doğru say, not göster
    if (uzun) for (const k of c.kabul) for (const b of bicimler(k)) for (const x of y) {
      if (b.split(" ").length >= 8 && olumsuz(b) === olumsuz(x) && baglacTamam(b, x) && benzerlik(b, x) >= .75) return { durum: "kucuk", eslesen: k };
    }
    return { durum: "yanlis", eslesen: null };
  }

  // --- menü ---
  document.querySelectorAll("[data-pro]").forEach(b => b.onclick = () => {
    if (b.dataset.pro === "yakinda") { const e = b.querySelector("em"); e.textContent = "ÇOK YAKINDA 🚧"; setTimeout(() => e.textContent = "YAKINDA", 1500); return; }
    sayfaAc(b.dataset.pro);
  });

  const noktalar = d => "●".repeat(Math.min(d, HEDEF)) + "○".repeat(Math.max(0, HEDEF - d));

  // Bir pratik sayfası kurar. p: id ön eki ("c" = Cümle Pratiği, "i" = İleri Seviye)
  function pratikKur({ p, veri, alt, anahtar, ipucuSayisi, uzun, ipucuFn, karisikRastgele }){
    const $$ = k => $(k === "IpucuBtn" ? p + "pIpucuBtn" : k === "Ipucu" ? p + "pIpucu" : p + k);
    const liste = veri.map(([ifTr, ifEn, tr, en, g]) => ({ ifTr, ifEn, tr, en, g, kabul: [en, ...(alt[en] || [])] }));
    let grup = null; // Zamanlar sayfası: yalnız seçilen zamanın cümleleri (null = hepsi)
    const havuz = () => grup ? liste.filter(c => c.g === grup) : liste;
    // Kayıt buluta kısa biçimde yazılır: { v: 2, k: { "sıra no": [d, n (dakika), w, y] } }
    // Eski biçim ({ "İngilizce cümle": {d,n,w,y} }) okunurken otomatik çevrilir. Cümleler hep sona eklendiği için sıra no sabittir.
    const sira = new Map(liste.map((c, i) => [c.en, i]));
    function oku(ham){
      const k = {};
      if (ham && ham.v === 2) {
        for (const [i, [d, n, w, y]] of Object.entries(ham.k || {})) if (liste[i]) k[liste[i].en] = { d, n: n * 6e4, w, y };
      } else if (ham) {
        for (const [en, s] of Object.entries(ham)) if (sira.has(en) && s) k[en] = { d: s.d || 0, n: s.n || 0, w: s.w || 0, y: s.y || 0 };
      }
      return k;
    }
    function yaz(k){
      const o = {};
      for (const [en, s] of Object.entries(k)) if (sira.has(en)) o[sira.get(en)] = [s.d, Math.ceil(s.n / 6e4), s.w, s.y];
      return { v: 2, k: o };
    }
    const ham = depo.al(anahtar, {});
    let kayit = oku(ham), mod = "normal", soru = null;
    const sakla = () => depo.koy(anahtar, yaz(kayit));
    if (ham && ham.v !== 2 && Object.keys(ham).length) sakla(); // eski biçimi hemen yeni biçime taşı
    const tamam = c => kayit[c.en] && kayit[c.en].d >= HEDEF;
    const vadeli = c => { const s = kayit[c.en]; return s && !s.w && s.d > 0 && s.d < HEDEF && s.n <= Date.now(); };
    const yanlislar = () => havuz().filter(c => kayit[c.en] && kayit[c.en].w);

    function sec(){
      if (mod === "yanlis") { const y = yanlislar(); return y.length ? y[rastgele(y.length)] : null; }
      const h0 = havuz(), v = h0.filter(vadeli), y = yanlislar(), yeni = h0.filter(c => !kayit[c.en]), r = Math.random();
      if (v.length && r < .5) return v[rastgele(v.length)];
      if (y.length && r < .75) return y[rastgele(y.length)];
      if (yeni.length) return karisikRastgele && !grup ? yeni[rastgele(yeni.length)] : yeni[0]; // yeni cümleler sırayla gelir (karışık testte rastgele)
      if (v.length) return v[rastgele(v.length)];
      if (y.length) return y[rastgele(y.length)];
      const kalan = h0.filter(c => !tamam(c));
      const h = kalan.length ? kalan : h0;
      return h[rastgele(h.length)];
    }
    function ustCiz(){
      $$("Vade").textContent = havuz().filter(vadeli).length;
      $$("YanlisSay").textContent = yanlislar().length;
    }
    const bitti = () => !$$("Sonraki").classList.contains("gizli");

    function yeni(){
      ustCiz();
      $$("Sonuc").innerHTML = ""; $$("Sonraki").classList.add("gizli"); $$("Goster").classList.remove("gizli");
      const g = $$("Gir"); g.value = ""; g.className = ""; g.disabled = false; $$("Kontrol").disabled = false;
      const c = sec();
      if (!c) {
        soru = null; $$("Uyari").classList.add("gizli"); $$("Ifade").textContent = ""; $$("Ilerleme").textContent = "";
        $$("Metin").textContent = "🎉 Tekrar edilecek yanlış cümlen yok!";
        g.disabled = true; $$("Kontrol").disabled = true; $$("IpucuBtn").classList.add("gizli"); $$("Ipucu").innerHTML = ""; $$("Goster").classList.add("gizli");
        return;
      }
      soru = { c };
      const kel = c.en.replace(/[.?!]$/, "").split(" ").length;
      const ipuclari = ipucuFn ? ipucuFn(c, kel) : ipucuSayisi === 1
        ? [`<span class="iskelet">${iskelet(c.en, 0)}</span> <span class="soluk">(${kel} kelime)</span>`]
        : [`<span class="iskelet">${iskelet(c.en, 0)}</span> <span class="soluk">(${kel} kelime)</span>`, `<span class="iskelet">${iskelet(c.en, Math.ceil(kel / 2))}</span>`];
      ipucuKur($$("Ipucu"), $$("IpucuBtn"), ipuclari);
      $$("IpucuBtn").classList.remove("gizli");
      const s = kayit[c.en];
      $$("Ifade").textContent = `${c.ifTr} = ${c.ifEn}`;
      $$("Metin").textContent = c.tr;
      $$("Ilerleme").textContent = s ? noktalar(s.d) : "";
      $$("Uyari").classList.toggle("gizli", !(s && s.y > 0));
      if (matchMedia("(pointer:fine)").matches) g.focus();
    }

    function sonuclandir(sonuc, yazilan){
      const c = soru.c, ok = sonuc.durum !== "yanlis", simdi = Date.now();
      const s = kayit[c.en] || (kayit[c.en] = { d: 0, n: 0, w: 0, y: 0 });
      let not;
      if (ok) {
        if (s.w) { s.w = 0; s.d = 1; s.n = simdi + GUN; not = "Yanlışlar listenden çıktı. 1 gün sonra tekrar sorulacak."; }
        else if (s.n <= simdi) { s.d++; if (s.d >= HEDEF) not = "🏆 Harika! Bu cümleyi 3 kez doğru yazdın."; else { s.n = simdi + ARALIK[s.d]; not = s.d === 1 ? "1 gün sonra tekrar sorulacak." : "3 gün sonra tekrar sorulacak."; } }
        else not = "Bugün zaten doğru yazdın; sayaç bir sonraki tekrarda artar.";
      } else {
        s.d = 0; s.w = 1; s.y++; s.n = simdi;
        not = "Yanlışlar listene eklendi.";
        if (navigator.vibrate) navigator.vibrate(120);
      }
      sakla();
      const g = $$("Gir"); g.className = ok ? "dogru" : "yanlis"; g.disabled = true; $$("Kontrol").disabled = true;
      $$("Ilerleme").textContent = noktalar(s.d);
      const gosterilen = ok ? sonuc.eslesen : c.en;
      const digerleri = c.kabul.filter(k => k !== gosterilen).slice(0, 3);
      const baslik = sonuc.durum === "dogru" ? "✅ Doğru!" : sonuc.durum === "yazim" ? "✅ Doğru, küçük bir yazım hatası var. Doğrusu:" : sonuc.durum === "kucuk" ? "✅ Doğru! Cümleyi başarıyla kurdun. Küçük bir not, en doğru hâli şöyle:" : (yazilan ? "❌ Doğru cevap:" : "💡 Cevap:");
      $$("Sonuc").innerHTML = `<div class="ipucu kelime-ornek"><div class="kn">${baslik}</div><div class="orn">“${gosterilen}”</div>`
        + (digerleri.length ? `<div class="diger">Bunlar da doğru: ${digerleri.map(k => `<i>${k}</i>`).join(" · ")}</div>` : "")
        + `<div class="kn">${not}</div></div>`;
      $$("Goster").classList.add("gizli"); $$("IpucuBtn").classList.add("gizli"); $$("Sonraki").classList.remove("gizli");
      soyle(gosterilen, "en-US");
      ustCiz();
      $$("Sonraki").focus(); // Enter ile sonraki cümleye geçilsin
    }

    $$("Form").onsubmit = e => {
      e.preventDefault();
      if (!soru || bitti()) return;
      const y = $$("Gir").value.trim();
      if (!y) { $$("Gir").focus(); return; }
      sonuclandir(karsilastir(soru.c, y, uzun), y);
    };
    // çok satırlı kutuda Enter = gönder
    if ($$("Gir").tagName === "TEXTAREA") $$("Gir").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $$("Form").requestSubmit(); } });
    $$("Goster").onclick = () => { if (soru && !bitti()) sonuclandir({ durum: "yanlis" }, ""); };
    $$("Sonraki").onclick = yeni;
    $$("Dinle").onclick = () => { if (soru) bitti() ? soyle(soru.c.en, "en-US") : soyle(soru.c.tr, "tr-TR"); };
    $$("YanlisBtn").onclick = () => { mod = mod === "yanlis" ? "normal" : "yanlis"; $$("YanlisBtn").classList.toggle("aktif", mod === "yanlis"); yeni(); };

    return {
      ac: g => {
        if (g !== undefined && g !== grup) { grup = g; soru = null; mod = "normal"; $$("YanlisBtn").classList.remove("aktif"); }
        if (!soru) yeni(); else ustCiz();
      },
      kontrol: (en, yazilan) => karsilastir(liste.find(c => c.en === en), yazilan, uzun),
    };
  }

  const cumle = pratikKur({ p: "c", veri: PRO_CUMLE, alt: typeof PRO_ALT !== "undefined" ? PRO_ALT : {}, anahtar: "cumle", ipucuSayisi: 2, uzun: false });
  window.cumleSayfasi = cumle.ac;
  window.proCumleKontrol = cumle.kontrol;

  if (typeof ZAMAN_CUMLE !== "undefined" && typeof ZAMANLAR !== "undefined") {
    const meta = Object.fromEntries(ZAMANLAR.map(z => [z.id, z]));
    const zaman = pratikKur({ p: "z", veri: ZAMAN_CUMLE, alt: typeof ZAMAN_ALT !== "undefined" ? ZAMAN_ALT : {}, anahtar: "zaman", uzun: false, karisikRastgele: true,
      ipucuFn: (c, kel) => {
        const z = meta[c.g], soru = /\?$/.test(c.en), olumsuz = /\b(not|n't|never)\b/i.test(c.en);
        const f = soru ? z.soru : olumsuz ? z.olumsuz : z.olumlu;
        return [`<b>${z.ad}</b> formülü: <span class="iskelet">${f}</span> <span class="soluk">(${kel} kelime)</span>`, `<span class="iskelet">${iskelet(c.en, 0)}</span>`];
      } });
    window.zamanPratik = zaman.ac;
    window.zamanKontrol = zaman.kontrol;
    zamanSayfasiKur(meta);
  }

  // --- Formüllerle Zamanları Hallet: liste ve detay ---
  function zamanSayfasiKur(meta){
    const kacisH = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    $("zListe").innerHTML = ZAMANLAR.map(z => `<button class="z-kart" data-zaman="${z.id}" style="--zr:${z.renk}"><b>${z.ad}</b><span>${z.tr} · <i>${kacisH(z.ek)}</i></span><code>${kacisH(z.olumlu)}</code></button>`).join("");
    let secili = null;
    function detayAc(id){
      const z = meta[id]; secili = id;
      $("zdBaslik").textContent = `${z.ad} · ${z.tr}`;
      $("zdIcerik").innerHTML = `<div class="z-formul" style="--zr:${z.renk}">
          <div><em>➕ Olumlu</em><code>${kacisH(z.olumlu)}</code></div>
          <div><em>➖ Olumsuz</em><code>${kacisH(z.olumsuz)}</code></div>
          <div><em>❓ Soru</em><code>${kacisH(z.soru)}</code></div></div>
        <p class="z-ek">Türkçede: <b>${kacisH(z.ek)}</b></p>
        <h3>Ne zaman kullanılır?</h3><ul class="z-liste">${z.kullanim.map(k => `<li>${kacisH(k)}</li>`).join("")}</ul>
        <h3>İpucu kelimeler</h3><div class="z-isaret">${z.isaret.map(k => `<span>${kacisH(k)}</span>`).join("")}</div>
        <h3>Örnekler</h3>${z.ornek.map(([en, tr]) => `<button class="z-ornek" data-oku="${kacisH(en)}"><b>${kacisH(en)}</b><small>${kacisH(tr)}</small><i>🔊</i></button>`).join("")}`;
      sayfaAc("zamanDetay");
    }
    $("zListe").onclick = e => { const b = e.target.closest("[data-zaman]"); if (b) detayAc(b.dataset.zaman); };
    $("zdIcerik").onclick = e => { const b = e.target.closest("[data-oku]"); if (b) soyle(b.dataset.oku, "en-US"); };
    const pratigeGit = (id, baslik) => { $("zpBaslik").textContent = baslik; window.zamanSecili = id; sayfaAc("zpratik"); };
    $("zdCalis").onclick = () => pratigeGit(secili, "✍️ " + meta[secili].ad);
    $("zKarisik").onclick = () => pratigeGit(null, "🔀 Karışık Test");
    $("zpGeri").onclick = () => window.zamanSecili ? sayfaAc("zamanDetay") : sayfaAc("zaman");
  }

  if (typeof ILERI_CUMLE !== "undefined") {
    const ileri = pratikKur({ p: "i", veri: ILERI_CUMLE, alt: typeof ILERI_ALT !== "undefined" ? ILERI_ALT : {}, anahtar: "ileri", ipucuSayisi: 1, uzun: true });
    window.ileriSayfasi = ileri.ac;
    window.ileriKontrol = ileri.kontrol;
  }
})();

// --- İngilizce Konuşturan Kalıplar: bölümlere ayrılmış kalıp kutuları ve 5'er örnek ---
(function(){
  if (typeof KALIPLAR === "undefined") return;
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let bolum = 1, secili = 0;
  const bolumdekiler = () => KALIPLAR.map((k, i) => ({ k, i })).filter(x => x.k.b === bolum);
  function listeCiz(){
    document.querySelectorAll("[data-kb]").forEach(b => b.classList.toggle("aktif", +b.dataset.kb === bolum));
    $("kListe").innerHTML = bolumdekiler().map(({ k, i }, s) => `<button class="k-kutu" data-ki="${i}"><em>${s + 1}</em><b>${kac(k.k)}</b><span>${kac(k.t)}</span></button>`).join("");
  }
  function detayAc(i){
    secili = i;
    const k = KALIPLAR[i], liste = bolumdekiler(), s = liste.findIndex(x => x.i === i);
    $("kdSira").textContent = `Bölüm ${k.b} · ${s + 1} / ${liste.length}`;
    $("kdIcerik").innerHTML = `<div class="k-baslik"><h2>${kac(k.k)}</h2><p>${kac(k.t)}</p></div>
      <p class="k-not">💡 ${kac(k.n)}</p>
      ${k.o.map(([en, tr], j) => `<button class="k-ornek" data-oku="${j}"><em>${j + 1}</em><b>${kac(en)}</b><small>${kac(tr)}</small><i>🔊</i></button>`).join("")}`;
    $("kdOnceki").disabled = s <= 0; $("kdSonraki").disabled = s >= liste.length - 1;
    sayfaAc("kalipDetay");
  }
  document.querySelectorAll("[data-kb]").forEach(b => b.onclick = () => { bolum = +b.dataset.kb; listeCiz(); });
  $("kListe").onclick = e => { const b = e.target.closest("[data-ki]"); if (b) detayAc(+b.dataset.ki); };
  $("kdIcerik").onclick = e => {
    const b = e.target.closest("[data-oku]"); if (!b) return;
    document.querySelectorAll(".k-ornek").forEach(x => x.classList.toggle("caliyor", x === b));
    soyle(KALIPLAR[secili].o[+b.dataset.oku][0], "en-US");
  };
  const komsu = d => { const l = bolumdekiler(), s = l.findIndex(x => x.i === secili); if (l[s + d]) detayAc(l[s + d].i); };
  $("kdOnceki").onclick = () => komsu(-1);
  $("kdSonraki").onclick = () => komsu(1);
  // Hepsini dinle: 5 örneği sırayla okur
  $("kdHepsi").onclick = () => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    KALIPLAR[secili].o.forEach(([en]) => { const u = new SpeechSynthesisUtterance(en); u.lang = "en-US"; u.rate = .9; speechSynthesis.speak(u); });
  };
  listeCiz();
})();

// --- Konu Konu Günlük Cümleler: renkli konu kartları, sohbet balonlu diyalog, cümle kartları ---
(function(){
  if (typeof GUNLUK === "undefined") return;
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let secili = 0, calisma = 0;
  $("gListe").innerHTML = GUNLUK.map((g, i) => `<button class="g-kart" data-gi="${i}" style="--gr:${g.renk}"><i>${g.ikon}</i><b>${kac(g.ad)}</b></button>`).join("");
  function konuAc(i){
    secili = i; durdur();
    const g = GUNLUK[i];
    $("gdSira").textContent = `${i + 1} / ${GUNLUK.length}`;
    const kisi = k => k === "A" ? g.sahne[0] : g.sahne[1];
    const kart = (c, j) => `<button class="g-cumle" data-gc="${j}"><b>${kac(c[1])}</b><small>${kac(c[2])}</small><i>🔊</i></button>`;
    const sen = g.cumleler.map((c, j) => [c, j]).filter(([c]) => c[0] === "sen"), o = g.cumleler.map((c, j) => [c, j]).filter(([c]) => c[0] === "o");
    $("gdIcerik").innerHTML = `<div class="g-sahne" style="--gr:${g.renk}"><div class="g-ikon">${g.ikon}</div><h2>${kac(g.ad)}</h2>
        <div class="g-sohbet">${g.diyalog.map(([k, en, tr], j) => `<button class="g-satir ${k}" data-gd="${j}"><span class="g-kisi">${kisi(k)}</span><span class="g-balon"><b>${kac(en)}</b><small>${kac(tr)}</small></span></button>`).join("")}</div>
        <button class="btn g-dinle" id="gdDinle">▶ Diyaloğu dinle</button></div>
      <div style="--gr:${g.renk}">
        <h3 class="g-grup">🗣️ Senin söyleyeceklerin</h3>${sen.map(([c, j]) => kart(c, j)).join("")}
        ${o.length ? `<h3 class="g-grup">👂 Sana söylenecekler</h3>${o.map(([c, j]) => kart(c, j)).join("")}` : ""}
      </div>`;
    $("gdOnceki").disabled = i <= 0; $("gdSonraki").disabled = i >= GUNLUK.length - 1;
    $("gdDinle").onclick = diyalogDinle;
    sayfaAc("gunlukDetay");
  }
  function isaretle(el){ document.querySelectorAll("#gdIcerik .caliyor").forEach(x => x.classList.remove("caliyor")); if (el) el.classList.add("caliyor"); }
  function durdur(){ calisma++; if ("speechSynthesis" in window) speechSynthesis.cancel(); isaretle(null); }
  // Diyaloğu sırayla okur; her konuşmacı farklı ses tonuyla (pitch) okunur, okunan balon vurgulanır
  function diyalogDinle(){
    if (!("speechSynthesis" in window)) return;
    durdur(); const no = calisma, d = GUNLUK[secili].diyalog;
    const oku = j => {
      if (no !== calisma || j >= d.length) { if (no === calisma) isaretle(null); return; }
      isaretle(document.querySelector(`[data-gd="${j}"]`));
      const u = new SpeechSynthesisUtterance(d[j][1]); u.lang = "en-US"; u.rate = .9; u.pitch = d[j][0] === "A" ? 1.1 : .85;
      u.onend = () => setTimeout(() => oku(j + 1), 250); u.onerror = () => oku(j + 1);
      speechSynthesis.speak(u);
    };
    oku(0);
  }
  $("gListe").onclick = e => { const b = e.target.closest("[data-gi]"); if (b) konuAc(+b.dataset.gi); };
  $("gdIcerik").onclick = e => {
    const c = e.target.closest("[data-gc]"), d = e.target.closest("[data-gd]");
    if (c) { durdur(); isaretle(c); soyle(GUNLUK[secili].cumleler[+c.dataset.gc][1], "en-US"); }
    else if (d) { durdur(); isaretle(d); soyle(GUNLUK[secili].diyalog[+d.dataset.gd][1], "en-US"); }
  };
  $("gdOnceki").onclick = () => konuAc(secili - 1);
  $("gdSonraki").onclick = () => konuAc(secili + 1);
  document.querySelector('#gunlukDetay [data-git="gunluk"]').addEventListener("click", durdur);
})();
