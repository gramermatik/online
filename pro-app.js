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
  // Ücretsiz sürümde Pro Plus'ın yalnız bu bölümleri açık; diğerleri Yükselt penceresini açar
  const ACIK_PRO = ["kelime", "cumle", "cpratik", "kalip"];
  if (window.UCRETSIZ) document.querySelectorAll("[data-pro]").forEach(b => {
    const acik = ACIK_PRO.includes(b.dataset.pro);
    b.classList.toggle("pro-kilitli", !acik);
    b.insertAdjacentHTML("beforeend", acik ? '<em class="pro-rozet ucretsiz">🎁 Ücretsiz</em>' : '<em class="pro-rozet">🔒</em>');
  });
  document.querySelectorAll("[data-pro]").forEach(b => b.onclick = () => {
    if (window.UCRETSIZ && !ACIK_PRO.includes(b.dataset.pro)) return window.yukseltAc && yukseltAc(`"${b.querySelector("b").textContent}" tam sürümde açılır. Ücretsiz sürümde Kelime Ezberle, Cümle Pratiği ve Konuşturan Kalıplar bölümlerinin bir kısmı açık.`);
    if (b.dataset.pro === "yakinda") { const e = b.querySelector("em"); e.textContent = "ÇOK YAKINDA 🚧"; setTimeout(() => e.textContent = "YAKINDA", 1500); return; }
    sayfaAc(b.dataset.pro);
  });

  const noktalar = d => "●".repeat(Math.min(d, HEDEF)) + "○".repeat(Math.max(0, HEDEF - d));

  // Bir pratik sayfası kurar. p: id ön eki ("c" = Cümle Pratiği, "i" = İleri Seviye)
  function pratikKur({ p, veri, alt, anahtar, ipucuSayisi, uzun, ipucuFn, karisikRastgele, ucretsizSinir }){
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
      if (ucretsizSinir && window.UCRETSIZ && (depo.al("ucretsizPro", {})[anahtar] || 0) >= ucretsizSinir) {
        soru = null; $$("Uyari").classList.add("gizli"); $$("Ifade").textContent = ""; $$("Ilerleme").textContent = "";
        $$("Metin").textContent = "🔒 Ücretsiz cümle pratiğin tamamlandı. Binlerce cümlenin devamı tam sürümde!";
        g.disabled = true; $$("Kontrol").disabled = true; $$("IpucuBtn").classList.add("gizli"); $$("Ipucu").innerHTML = ""; $$("Goster").classList.add("gizli");
        if (window.yukseltAc) yukseltAc("Cümle Pratiği'nin devamı tam sürümde açılır.");
        return;
      }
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
      sakla(); window.etkinlikSoru && etkinlikSoru(ok);
      if (ucretsizSinir && window.UCRETSIZ) { const u = depo.al("ucretsizPro", {}); u[anahtar] = (u[anahtar] || 0) + 1; depo.koy("ucretsizPro", u); }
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
    $$("Sor").onclick = () => soru && window.hocayaSor && hocayaSor(soru.c.en, soru.c.tr);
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

  const cumle = pratikKur({ p: "c", veri: PRO_CUMLE, alt: typeof PRO_ALT !== "undefined" ? PRO_ALT : {}, anahtar: "cumle", ipucuSayisi: 2, uzun: false, ucretsizSinir: 25 });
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
    $("kListe").innerHTML = bolumdekiler().map(({ k, i }, s) => `<button class="k-kutu${kilitli(i) ? " pro-kilitli" : ""}" data-ki="${i}"><em>${kilitli(i) ? "🔒" : s + 1}</em><b>${kac(k.k)}</b><span>${kac(k.t)}</span></button>`).join("");
  }
  // Ücretsiz sürüm: her bölümün yalnız ilk birkaç kalıbı açık
  const UCRETSIZ_KALIP = 3;
  function kilitli(i){ return window.UCRETSIZ && bolumdekiler().findIndex(x => x.i === i) >= UCRETSIZ_KALIP; }
  function detayAc(i){
    if (kilitli(i)) return window.yukseltAc && yukseltAc("Bu kalıp tam sürümde açılır.");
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

// --- Phrasal Verbs: edatlara göre renkli gruplar, arama, görsel "fiil + edat" kartı, 5 örnek ---
(function(){
  if (typeof PHRASAL === "undefined" || typeof PV_EK === "undefined") return;
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const ekBul = e => PV_EK.find(x => x.e === e) || PV_EK[0];
  const liste = PHRASAL.map(([pv, ek, emoji, tr, ayr, o], i) => ({ i, pv, ek, emoji, tr, ayr, o }));
  let grup = "hepsi", ara = "", secili = 0, gorunen = liste;
  const kucuk = s => s.toLocaleLowerCase("tr");
  // fiil ve edatları ayır: "come up with" → ["come", "up with"]
  const parca = pv => { const k = pv.split(" "); return [k[0], k.slice(1).join(" ")]; };
  // örnek cümlede phrasal verb'ün kelimelerini vurgula (çekimli hâlleri de: got, picked, gave…)
  function vurgula(en, pv){
    const [f, e] = parca(pv), ekler = e.split(" ");
    const kok = f.replace(/e$/, "");
    const DUZ = { get: "got|gotten|getting", give: "gave|given|giving", take: "took|taken|taking", come: "came|coming", go: "went|gone|going", make: "made|making", find: "found", run: "ran|running", put: "putting", set: "setting", break: "broke|broken", bring: "brought", hold: "held", grow: "grew|grown", throw: "threw|thrown", think: "thought", let: "letting", shut: "shutting", cut: "cutting", sit: "sat|sitting", lie: "lay|lying", pay: "paid", see: "saw|seen|seeing", write: "wrote|written|writing", stand: "stood", catch: "caught", hang: "hung", keep: "kept", wake: "woke|woken", fall: "fell", drop: "dropped|dropping", stop: "stopped", chill: "chilled", log: "logged", fill: "filled", check: "checked", show: "showed|shown", tell: "told", deal: "dealt", speak: "spoke|spoken", mix: "mixed", look: "looked|looking", turn: "turned|turning", call: "called", end: "ended", work: "worked|working", eat: "ate|eaten|eating", try: "tried|trying", carry: "carried|carrying", ask: "asked", wait: "waited|waiting", move: "moved|moving", calm: "calmed", settle: "settled", pick: "picked", cheer: "cheered", clean: "cleaned", back: "backed", hang2: "" };
    const fiilRe = new RegExp("\\b(" + [f, kok + "s", kok + "es", kok + "ed", kok + "ing", f + "s", ...(DUZ[f] || "").split("|").filter(Boolean)].join("|") + ")\\b", "gi");
    let s = kac(en).replace(fiilRe, m => `<mark>${m}</mark>`);
    for (const e1 of ekler) s = s.replace(new RegExp("\\b(" + (e1 === "in" ? "into|in" : e1) + ")\\b", "gi"), m => `<mark>${m}</mark>`);
    return s;
  }
  function ekCiz(){
    $("pEkler").innerHTML = `<button class="p-ek${grup === "hepsi" ? " aktif" : ""}" data-pe="hepsi" style="--pr:var(--kirmizi)">Hepsi</button>` +
      PV_EK.map(x => `<button class="p-ek${grup === x.e ? " aktif" : ""}" data-pe="${kac(x.e)}" style="--pr:${x.renk}">${x.ok} ${kac(x.e.toUpperCase())}</button>`).join("");
    const b = grup === "hepsi" ? null : ekBul(grup);
    $("pEkBilgi").innerHTML = b ? `${b.ok} <b>${kac(b.e.toUpperCase())}</b> çoğunlukla şu anlamları katar: <b>${kac(b.anlam)}</b>` : "";
  }
  function listeCiz(){
    const a = kucuk(ara.trim());
    gorunen = liste.filter(x => (grup === "hepsi" || x.ek === grup) && (!a || kucuk(x.pv).includes(a) || kucuk(x.tr).includes(a)));
    $("pListe").innerHTML = gorunen.length ? gorunen.map(x => {
      const [f, e] = parca(x.pv), r = ekBul(x.ek).renk;
      return `<button class="p-kart" data-pi="${x.i}" style="--pr:${r}">${x.ayr ? '<em title="Ayrılabilir">✂️</em>' : ""}<i>${x.emoji}</i><b>${kac(f)} <u>${kac(e)}</u></b><span>${kac(x.tr)}</span></button>`;
    }).join("") : `<div class="p-bos">Sonuç bulunamadı.</div>`;
  }
  function detayAc(i){
    secili = i;
    const x = liste[i], b = ekBul(x.ek), [f, e] = parca(x.pv), s = gorunen.findIndex(y => y.i === i);
    $("pdSira").textContent = s >= 0 ? `${s + 1} / ${gorunen.length}` : "";
    const ornekNesne = "it";
    $("pdIcerik").innerHTML = `<div class="p-hero" style="--pr:${b.renk}"><div class="p-emoji">${x.emoji}</div>
        <div class="p-denklem"><span>${kac(f.toUpperCase())}</span><small>+</small><span class="p-edat">${b.ok} ${kac(e.toUpperCase())}</span></div>
        <p>${kac(x.tr)}</p></div>
      ${x.ayr ? `<div class="p-ayrilir">✂️ <b>Ayrılabilir:</b> nesne araya girebilir. <i>${kac(f)} ${ornekNesne} ${kac(e)}</i> ✅ &nbsp; <i>${kac(x.pv)} ${ornekNesne}</i> ❌ (nesne "it / them / me" gibi bir zamirse mutlaka araya girer)</div>`
              : `<div class="p-ayrilir">🔗 <b>Ayrılmaz:</b> fiil ve edat hep yan yana kullanılır: <i>${kac(x.pv)} …</i></div>`}
      <div style="--pr:${b.renk}">${x.o.map(([en, tr], j) => `<button class="p-ornek" data-po="${j}"><em>${j + 1}</em><b>${vurgula(en, x.pv)}</b><small>${kac(tr)}</small><i>🔊</i></button>`).join("")}</div>`;
    $("pdOnceki").disabled = s <= 0; $("pdSonraki").disabled = s < 0 || s >= gorunen.length - 1;
    sayfaAc("phrasalDetay");
  }
  $("pEkler").onclick = e => { const b = e.target.closest("[data-pe]"); if (!b) return; grup = b.dataset.pe; ekCiz(); listeCiz(); };
  $("pAra").oninput = e => { ara = e.target.value; listeCiz(); };
  $("pListe").onclick = e => { const b = e.target.closest("[data-pi]"); if (b) detayAc(+b.dataset.pi); };
  $("pdIcerik").onclick = e => {
    const b = e.target.closest("[data-po]"); if (!b) return;
    document.querySelectorAll(".p-ornek").forEach(y => y.classList.toggle("caliyor", y === b));
    soyle(liste[secili].o[+b.dataset.po][0], "en-US");
  };
  const komsu = d => { const s = gorunen.findIndex(y => y.i === secili); if (gorunen[s + d]) detayAc(gorunen[s + d].i); };
  $("pdOnceki").onclick = () => komsu(-1);
  $("pdSonraki").onclick = () => komsu(1);
  $("pdHepsi").onclick = () => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    liste[secili].o.forEach(([en]) => { const u = new SpeechSynthesisUtterance(en); u.lang = "en-US"; u.rate = .9; speechSynthesis.speak(u); });
  };
  ekCiz(); listeCiz();

  // --- Test: Türkçe anlam verilir, doğru phrasal verb seçilir. Öğrenildi = 3 kez, aralıklı doğru (Kelime Ezberle ile aynı kural) ---
  // Sorulan anlama uymayan örnekler (başka anlamı anlatan cümleler) test sonucunda gösterilmez
  const UYMAZ = { "look up": [4], "come up": [3], "shut up": [2], "go out": [3], "give out": [4], "come out": [1, 4], "put on": [4], "get on": [4],
    "take off": [4], "get off": [4], "drop off": [4], "go off": [2, 3], "fill in": [4], "break in": [3], "run into": [4], "get into": [4],
    "get over": [4], "put away": [4], "get away": [4], "ask for": [3], "come across": [3] };
  const HEDEF = 3, ARA_AZ = 5, ARA_COK = 80;
  let havuz = liste, kayit = depo.al("phrasal", {}), say = depo.al("phrasalSay", 0), soru = null, tmod = "normal";
  const ara2 = () => ARA_AZ + rastgele(ARA_COK - ARA_AZ + 1);
  const sirasi = s => (s.q || 0) <= say;
  const ogrenildi = pv => kayit[pv] && kayit[pv].d >= HEDEF;
  const yanlislar = () => havuz.filter(x => kayit[x.pv] && kayit[x.pv].w);
  const vadeli = () => havuz.filter(x => { const s = kayit[x.pv]; return s && !s.w && s.d > 0 && s.d < HEDEF && sirasi(s); });
  const noktalar = d => "●".repeat(Math.min(d, HEDEF)) + "○".repeat(Math.max(0, HEDEF - d));
  // Yeni, vadesi gelen ve yanlış kelime kalmadıysa: tekrarı en yakın olan öne alınır ve sırası gelmiş sayılır.
  // (Yoksa doğru cevap sayaca işlenmez, kelime "öğrenildi"ye geçmeden sorulup durur.) Az önce sorulan mümkünse atlanır.
  function oneAl(kalan){
    const once = soru && soru.x, aday = kalan.length > 1 ? kalan.filter(x => x !== once) : kalan;
    const x = aday.reduce((a, b) => (kayit[b.pv].q || 0) < (kayit[a.pv].q || 0) ? b : a);
    kayit[x.pv].q = say;
    return x;
  }
  function testSec(){
    if (tmod === "yanlis") { const y = yanlislar(); return y.length ? y[rastgele(y.length)] : null; }
    const v = vadeli(), y = yanlislar(), yeni = havuz.filter(x => !kayit[x.pv]), r = Math.random();
    if (v.length && r < .5) return v[rastgele(v.length)];
    if (y.length && r < .75) return y[rastgele(y.length)];
    if (yeni.length) return yeni[rastgele(yeni.length)];
    if (v.length) return v[rastgele(v.length)];
    if (y.length) return y[rastgele(y.length)];
    const k = havuz.filter(x => !ogrenildi(x.pv)); return k.length ? oneAl(k) : havuz[rastgele(havuz.length)];
  }
  const anlamlar = tr => new Set(kucuk(tr).replace(/\(.*?\)/g, "").split(/[,;]/).map(s => s.trim()).filter(Boolean));
  function celdirici(x){
    const benim = anlamlar(x.tr), [f] = parca(x.pv);
    const uygun = y => y.pv !== x.pv && ![...anlamlar(y.tr)].some(a => benim.has(a));
    // önce aynı fiil farklı edat (give up / give in), sonra aynı edat farklı fiil, sonra rastgele
    const gruplar = [liste.filter(y => uygun(y) && parca(y.pv)[0] === f), liste.filter(y => uygun(y) && y.ek === x.ek), liste.filter(uygun)];
    const sonuc = [];
    for (const g of gruplar) { const a = g.filter(y => !sonuc.includes(y)); while (sonuc.length < 3 && a.length) { const y = a.splice(rastgele(a.length), 1)[0]; if (sonuc.length < (g === gruplar[0] ? 2 : 3)) sonuc.push(y); } }
    return sonuc.slice(0, 3);
  }
  function ustTest(){
    $("ptOgren").textContent = `${havuz.filter(x => ogrenildi(x.pv)).length} / ${havuz.length}`;
    $("ptYolda").textContent = havuz.filter(x => { const s = kayit[x.pv]; return s && !s.w && s.d > 0 && s.d < HEDEF; }).length;
    $("ptVade").textContent = vadeli().length;
    $("ptYanlisSay").textContent = yanlislar().length;
  }
  function yeniTest(){
    ustTest(); $("ptSonuc").innerHTML = ""; $("ptSonraki").classList.add("gizli");
    const x = testSec();
    if (!x) { soru = null; $("ptUyari").classList.add("gizli"); $("ptNokta").textContent = ""; $("ptMetin").textContent = "🎉 Tekrar edilecek yanlışın yok!"; $("ptSec").innerHTML = `<div class="bos">Yanlış yaptığın phrasal verb'ler buraya gelir. Doğru bildikçe listeden çıkar.</div>`; return; }
    const s = kayit[x.pv], dort = [x, ...celdirici(x)].sort(() => Math.random() - .5);
    soru = { x, dort };
    $("ptMetin").innerHTML = `<span class="pt-emoji">${x.emoji}</span> ${kac(x.tr)}`;
    $("ptNokta").textContent = s ? noktalar(s.d) : "";
    $("ptUyari").classList.toggle("gizli", !(s && s.y > 0));
    $("ptSec").innerHTML = dort.map((y, i) => `<button data-i="${i}">${kac(y.pv)}</button>`).join("");
  }
  $("ptSec").onclick = e => {
    const b = e.target.closest("button"); if (!b || !soru || !$("ptSonraki").classList.contains("gizli")) return;
    const x = soru.x, ok = soru.dort[+b.dataset.i].pv === x.pv;
    say++; depo.koy("phrasalSay", say);
    [...$("ptSec").children].forEach((el, i) => { if (soru.dort[i].pv === x.pv) el.classList.add("dogru"); });
    const s = kayit[x.pv] || (kayit[x.pv] = { d: 0, q: 0, w: 0, y: 0 });
    let not;
    if (ok) {
      if (s.w) { s.w = 0; s.d = 1; s.q = say + ara2(); not = "Yanlışlar listenden çıktı. İleride tekrar karşına çıkacak."; }
      else if (s.d === 0 || sirasi(s)) { s.d++; if (s.d >= HEDEF) not = "🏆 Bunu öğrendin!"; else { s.q = say + ara2(); not = "İleride rastgele bir anda tekrar karşına çıkacak."; } }
      else not = "Güzel! Sayaç, sırası gelip tekrar karşına çıktığında artar.";
    } else {
      b.classList.add("yanlis"); s.d = 0; s.w = 1; s.y++; s.q = say;
      not = "Yanlışlar listene eklendi. Öğrenildi sayılması için baştan 3 kez doğru bilmelisin.";
      if (navigator.vibrate) navigator.vibrate(120);
    }
    depo.koy("phrasal", kayit); window.etkinlikSoru && etkinlikSoru(ok);
    $("ptNokta").textContent = noktalar(s.d);
    const uyan = x.o.filter((_, j) => !(UYMAZ[x.pv] || []).includes(j)), [en, tr] = uyan[rastgele(uyan.length)];
    $("ptSonuc").innerHTML = `<div class="ipucu kelime-ornek"><b>${kac(x.pv)}</b> = ${kac(x.tr)}<div class="orn">“${vurgula(en, x.pv)}”</div><small>${kac(tr)}</small><div class="kn">${ok ? "✅" : "❌"} ${not}</div></div>`;
    soyle(en, "en-US");
    $("ptSonraki").classList.remove("gizli");
    ustTest();
  };
  $("ptSonraki").onclick = yeniTest;
  $("ptDinle").onclick = () => { if (!soru) return; $("ptSonraki").classList.contains("gizli") ? soyle(soru.x.tr, "tr-TR") : soyle(soru.x.pv, "en-US"); };
  $("ptYanlisBtn").onclick = () => { tmod = tmod === "yanlis" ? "normal" : "yanlis"; $("ptYanlisBtn").classList.toggle("aktif", tmod === "yanlis"); yeniTest(); };
  // Test, listede o an görünen phrasal verb'lerle yapılır (grup ya da arama seçiliyse yalnız onlar)
  $("ptBasla").onclick = () => {
    havuz = gorunen.length ? gorunen : liste;
    $("ptBaslik").textContent = havuz.length === liste.length ? "🎮 Phrasal Verb Testi" : `🎮 Test (${havuz.length})`;
    tmod = "normal"; $("ptYanlisBtn").classList.remove("aktif");
    sayfaAc("phrasalTest"); yeniTest();
  };
})();

// --- Sık Yaptığımız Hatalar: kategorili ❌/✅ kartları ve "Doğru mu, yanlış mı?" oyunu ---
(function(){
  if (typeof HATALAR === "undefined" || typeof HATA_GRUP === "undefined") return;
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const grupBul = id => HATA_GRUP.find(g => g.id === id);
  let grup = "hepsi";
  function gruplarCiz(){
    $("hGruplar").innerHTML = `<button class="p-ek${grup === "hepsi" ? " aktif" : ""}" data-hg="hepsi" style="--pr:var(--kirmizi)">Hepsi</button>` +
      HATA_GRUP.map(g => `<button class="p-ek${grup === g.id ? " aktif" : ""}" data-hg="${g.id}" style="--pr:${g.renk}">${g.ikon} ${kac(g.ad)}</button>`).join("");
  }
  function listeCiz(){
    $("hListe").innerHTML = HATA_GRUP.filter(g => grup === "hepsi" || g.id === grup).map(g => {
      const ogeler = HATALAR.map((h, i) => ({ h, i })).filter(x => x.h.g === g.id);
      return `<h3 class="h-grup" style="--hr:${g.renk}"><span>${g.ikon}</span>${kac(g.ad)}</h3>` + ogeler.map(({ h, i }) =>
        `<div class="h-kart" data-hi="${i}" style="--hr:${g.renk}" role="button" tabindex="0">
          <span class="h-ok">Neden? ▾</span>
          <div class="h-satir"><span>❌</span><span class="h-y">${kac(h.y)}</span></div>
          <div class="h-satir"><span>✅</span><span class="h-d">${kac(h.d)}</span></div>
          <div class="h-ac"><div class="h-not">💡 ${kac(h.n)}</div>${h.o.map(([en, tr]) => `<div class="h-ornek" data-oku="${kac(en)}"><span><b>${kac(en)}</b><small>${kac(tr)}</small></span><i>🔊</i></div>`).join("")}</div>
        </div>`).join("");
    }).join("");
  }
  $("hGruplar").onclick = e => { const b = e.target.closest("[data-hg]"); if (!b) return; grup = b.dataset.hg; gruplarCiz(); listeCiz(); };
  $("hListe").onclick = e => {
    const o = e.target.closest("[data-oku]"); if (o) { soyle(o.dataset.oku, "en-US"); return; }
    const k = e.target.closest("[data-hi]"); if (!k) return;
    const acik = k.classList.toggle("acik");
    k.querySelector(".h-ok").textContent = acik ? "Kapat ▴" : "Neden? ▾";
    if (acik) soyle(HATALAR[+k.dataset.hi].d.replace(/\s*\(.*?\)\s*/g, " "), "en-US");
  };

  // --- Oyun: cümlenin doğru ya da yanlış hâli gösterilir, öğrenci karar verir ---
  const oyunHavuz = HATALAR.filter(h => !/\(/.test(h.y));
  let skor = depo.al("hataOyun", { dogru: 0, rekor: 0 }), seri = 0, soru = null, son = -1;
  const puan = () => { $("hoDogru").textContent = skor.dogru; $("hoSeri").textContent = seri; $("hoRekor").textContent = skor.rekor; };
  function yeniSoru(){
    let i; do i = rastgele(oyunHavuz.length); while (oyunHavuz.length > 1 && i === son);
    son = i;
    const h = oyunHavuz[i], dogruGoster = Math.random() < .5;
    soru = { h, dogruGoster };
    $("hoCumle").textContent = dogruGoster ? h.d : h.y;
    $("hoSonuc").innerHTML = ""; $("hoSonraki").classList.add("gizli");
    document.querySelectorAll("[data-ho]").forEach(b => b.disabled = false);
    puan();
  }
  $("hoDugmeler").onclick = e => {
    const b = e.target.closest("[data-ho]"); if (!b || !soru || b.disabled) return;
    const cevap = b.dataset.ho === "1", ok = cevap === soru.dogruGoster, h = soru.h;
    document.querySelectorAll("[data-ho]").forEach(x => x.disabled = true);
    if (ok) { skor.dogru++; seri++; skor.rekor = Math.max(skor.rekor, seri); } else { seri = 0; if (navigator.vibrate) navigator.vibrate(120); }
    depo.koy("hataOyun", skor);
    $("hoSonuc").innerHTML = `<div class="ho-kutu ${ok ? "iyi" : "kotu"}"><b>${ok ? "🎉 Bildin!" : "😅 Olmadı!"} ${soru.dogruGoster ? "Bu cümle doğruydu." : "Bu cümle yanlıştı."}</b>
      ❌ <s>${kac(h.y)}</s><br>✅ <b style="display:inline">${kac(h.d)}</b><div style="margin-top:.35rem">💡 ${kac(h.n)}</div></div>`;
    $("hoSonraki").classList.remove("gizli"); $("hoSonraki").focus();
    soyle(h.d, "en-US");
    puan();
  };
  $("hoSonraki").onclick = yeniSoru;
  $("hOyunBtn").onclick = () => { sayfaAc("hataOyun"); if (!soru) yeniSoru(); else puan(); };
  gruplarCiz(); listeCiz();
})();

// --- Çocuklara Özel: renkli konular, resimli kartlar, "Dinle ve Bul" ve "Eşleştir" oyunları, yıldızlar ---
(function(){
  if (typeof COCUK === "undefined") return;
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const karistir = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rastgele(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let yildiz = depo.al("cocuk", {}), tema = null, mod = "kart", kartNo = 0, oyun = null;
  const toplam = () => Object.values(yildiz).reduce((a, b) => a + b, 0);
  const yildizEkle = n => { yildiz[tema.id] = (yildiz[tema.id] || 0) + n; depo.koy("cocuk", yildiz); ustYaz(); };
  const ustYaz = () => { $("ckToplam").textContent = toplam(); if (tema) $("ckYildiz").textContent = "⭐ " + (yildiz[tema.id] || 0); };
  // kelime görseli: renklerde gerçek renkli daire, diğerlerinde emoji
  const resim = (k, kucuk) => k[3] ? `<div class="ck-boya" style="background:${k[3]}"></div>` : (kucuk ? k[0] : `<div class="ck-resim">${k[0]}</div>`);
  const cumle = k => tema.cumle.replace("{W}", k[1][0].toUpperCase() + k[1].slice(1)).replace("{w}", k[1]).replace(/\ba ([aeiou])/i, "an $1");
  function sesle(metin, hiz){
    if (!("speechSynthesis" in window)) { soyle(metin, "en-US"); return; }
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(metin); u.lang = "en-US"; u.rate = hiz || .8; u.pitch = 1.15; speechSynthesis.speak(u);
  }
  function konfeti(){
    const sembol = ["⭐", "🎉", "🌟", "🎈", "✨", "💖"];
    for (let i = 0; i < 26; i++) {
      const s = document.createElement("span"); s.className = "ck-konfeti"; s.textContent = sembol[rastgele(sembol.length)];
      s.style.left = Math.random() * 100 + "vw"; s.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; s.style.animationDelay = Math.random() * .4 + "s";
      document.body.appendChild(s); setTimeout(() => s.remove(), 3800);
    }
  }
  window.konfetiYagdir = konfeti;
  const OVGU = ["Harika! 🌟", "Süper! 🎉", "Aferin! 👏", "Bravo! ⭐", "Mükemmel! 💖", "Great job! 🏆"];

  function temalarCiz(){
    $("ckTemalar").innerHTML = COCUK.map((t, i) => `<button class="ck-tema" data-ckt="${i}" style="--ck:${t.renk};--gec:${(i % 4) * .3}s"><i>${t.ikon}</i><b>${kac(t.ad)}</b><small>${kac(t.en)}</small><em>⭐ ${yildiz[t.id] || 0}</em></button>`).join("");
    ustYaz();
  }
  function temaAc(i){
    tema = COCUK[i]; kartNo = 0;
    $("cocukTema").style.setProperty("--ck", tema.renk);
    $("ckBaslik").textContent = `${tema.ikon} ${tema.ad}`;
    ustYaz(); modAc("kart");
    sayfaAc("cocukTema");
  }
  function modAc(m){
    mod = m; oyun = null;
    document.querySelectorAll("[data-ckm]").forEach(b => b.classList.toggle("aktif", b.dataset.ckm === m));
    if (m === "kart") kartCiz(); else if (m === "bul") bulBasla(); else eslestirBasla();
  }

  // --- 🃏 Kartlar ---
  function kartCiz(){
    const k = tema.k[kartNo];
    $("ckAlan").innerHTML = `<div class="ck-kart" id="ckKart">${resim(k)}<div class="ck-kelime">${kac(k[1])}</div><div class="ck-tr" id="ckTr"></div><div class="ck-cumle">“${kac(cumle(k))}”</div></div>
      <div class="ck-noktalar">${tema.k.map((_, j) => `<span class="${j === kartNo ? "on" : ""}"></span>`).join("")}</div>
      <div class="ck-kumanda"><button class="ck-btn ikincil" id="ckOnceki" ${kartNo === 0 ? "disabled" : ""}>◀</button><button class="ck-btn" id="ckSes">🔊</button><button class="ck-btn ikincil" id="ckTrBtn">🇹🇷</button><button class="ck-btn ikincil" id="ckSonraki">${kartNo === tema.k.length - 1 ? "🔁" : "▶"}</button></div>`;
    sesle(k[1]);
    $("ckKart").onclick = () => sesle(cumle(k));
    $("ckSes").onclick = () => sesle(k[1]);
    $("ckTrBtn").onclick = () => { $("ckTr").textContent = "🇹🇷 " + k[2]; soyle(k[2], "tr-TR"); };
    $("ckOnceki").onclick = () => { if (kartNo > 0) { kartNo--; kartCiz(); } };
    $("ckSonraki").onclick = () => {
      if (kartNo < tema.k.length - 1) { kartNo++; kartCiz(); }
      else { yildizEkle(1); konfeti(); kartNo = 0; kartCiz(); }
    };
  }

  // --- 👂 Dinle ve Bul: sesi dinle, doğru resme dokun ---
  const TUR = 8;
  function bulBasla(){ oyun = { tur: 0, dogru: 0, sira: karistir(tema.k).concat(karistir(tema.k)).slice(0, TUR) }; bulSoru(); }
  function bulSoru(){
    if (oyun.tur >= TUR) return bitir(`${oyun.dogru} / ${TUR} doğru!`, Math.max(1, Math.round(oyun.dogru / 3)));
    const hedef = oyun.sira[oyun.tur], digerleri = karistir(tema.k.filter(k => k[1] !== hedef[1])).slice(0, 3);
    oyun.hedef = hedef; oyun.ilkDeneme = true; oyun.kilit = false;
    const sec = karistir([hedef, ...digerleri]);
    $("ckAlan").innerHTML = `<div class="ck-tur">${oyun.tur + 1} / ${TUR}</div><button class="ck-dinle" id="ckDinle">🔊</button>
      <div class="ck-soru">Dinle ve doğru resme dokun!</div>
      <div class="ck-secenek">${sec.map(k => `<button class="ck-sec" data-cks="${kac(k[1])}">${k[3] ? `<div class="ck-boya" style="background:${k[3]}"></div>` : k[0]}</button>`).join("")}</div>
      <div class="ck-bravo" id="ckBravo"></div>`;
    $("ckDinle").onclick = () => sesle(hedef[1]);
    setTimeout(() => sesle(hedef[1]), 250);
  }
  function bulCevap(b){
    if (!oyun || oyun.kilit) return;
    if (b.dataset.cks === oyun.hedef[1]) {
      oyun.kilit = true; b.classList.add("dogru");
      if (oyun.ilkDeneme) oyun.dogru++;
      $("ckBravo").textContent = OVGU[rastgele(OVGU.length)];
      sesle(oyun.hedef[1]); if (oyun.ilkDeneme && oyun.tur % 3 === 2) konfeti();
      setTimeout(() => { oyun.tur++; bulSoru(); }, 1400);
    } else {
      oyun.ilkDeneme = false; b.classList.remove("yanlis"); void b.offsetWidth; b.classList.add("yanlis");
      if (navigator.vibrate) navigator.vibrate(80);
      $("ckBravo").textContent = "Tekrar dene! 💪"; setTimeout(() => sesle(oyun.hedef[1]), 400);
    }
  }

  // --- 🧩 Eşleştir: resmi ve İngilizce kelimeyi eşleştir ---
  function eslestirBasla(){
    const secilen = karistir(tema.k).slice(0, Math.min(5, tema.k.length));
    oyun = { kalan: secilen.length, secim: null, hata: 0 };
    const sol = karistir(secilen), sag = karistir(secilen);
    $("ckAlan").innerHTML = `<div class="ck-soru">Resmi ve kelimesini eşleştir! 🧩</div>
      <div class="ck-eslestir"><div class="ck-sutun">${sol.map(k => `<button class="ck-es resim" data-cke="${kac(k[1])}" data-taraf="r">${k[3] ? `<div class="ck-boya" style="background:${k[3]}"></div>` : k[0]}</button>`).join("")}</div>
      <div class="ck-sutun">${sag.map(k => `<button class="ck-es" data-cke="${kac(k[1])}" data-taraf="k">${kac(k[1])}</button>`).join("")}</div></div>
      <div class="ck-bravo" id="ckBravo"></div>`;
  }
  function eslestirTik(b){
    if (!oyun || b.classList.contains("tamam")) return;
    if (b.dataset.taraf === "k") sesle(b.dataset.cke);
    const s = oyun.secim;
    if (!s || s.dataset.taraf === b.dataset.taraf) { if (s) s.classList.remove("secili"); oyun.secim = b; b.classList.add("secili"); return; }
    if (s.dataset.cke === b.dataset.cke) {
      [s, b].forEach(x => { x.classList.remove("secili"); x.classList.add("tamam"); });
      sesle(b.dataset.cke); $("ckBravo").textContent = OVGU[rastgele(OVGU.length)];
      oyun.secim = null;
      if (--oyun.kalan === 0) setTimeout(() => bitir("Hepsini eşleştirdin!", oyun.hata <= 1 ? 3 : 2), 700);
    } else {
      oyun.hata++; [s, b].forEach(x => { x.classList.remove("secili", "yanlis"); void x.offsetWidth; x.classList.add("yanlis"); });
      oyun.secim = null; $("ckBravo").textContent = "Tekrar dene! 💪";
      if (navigator.vibrate) navigator.vibrate(80);
    }
  }

  function bitir(yazi, kazanilan){
    yildizEkle(kazanilan); konfeti(); sesle("Great job!", .9);
    $("ckAlan").innerHTML = `<div class="ck-bitti"><div>🏆</div><h3>Great job!</h3><p><b>${kac(yazi)}</b></p><p style="font-size:2rem;margin:.3rem 0">${"⭐".repeat(kazanilan)}</p>
      <div class="ck-kumanda"><button class="ck-btn" id="ckTekrar">🔁 Tekrar oyna</button><button class="ck-btn ikincil" id="ckKonular">🏠 Konular</button></div></div>`;
    $("ckTekrar").onclick = () => modAc(mod);
    $("ckKonular").onclick = () => sayfaAc("cocuk");
  }

  $("ckTemalar").onclick = e => { const b = e.target.closest("[data-ckt]"); if (b) temaAc(+b.dataset.ckt); };
  $("ckModlar").onclick = e => { const b = e.target.closest("[data-ckm]"); if (b) modAc(b.dataset.ckm); };
  $("ckAlan").onclick = e => {
    const s = e.target.closest("[data-cks]"); if (s) return bulCevap(s);
    const es = e.target.closest("[data-cke]"); if (es) return eslestirTik(es);
  };
  document.querySelector('#cocukTema [data-git="cocuk"]').addEventListener("click", () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); temalarCiz(); });
  window.cocukSayfasi = temalarCiz;
  temalarCiz();
})();

// --- Kelime Avı: Türkçe anlamlardan İngilizce kelimeyi bul; harf al, süre ve puan ---
// Kurallar: 12 kelime (4'ten 10 harfe), toplam 4 dakika. Kelimenin değeri harf sayısı × 100.
// "Harf al" rastgele bir harfi açar ve değeri 100 düşürür. Yanlış cevap da bir harf açar. Bilince kalan değer kazanılır.
(function(){
  if (typeof KELIMELER === "undefined" || !$("kvAlan")) return;
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const UZUNLUK = [4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10], SURE = 240;
  const havuz = {};
  KELIMELER.forEach(k => { if (/^[a-z]+$/.test(k.en) && k.en.length >= 4 && k.en.length <= 10) (havuz[k.en.length] = havuz[k.en.length] || []).push(k); });
  let rekor = depo.al("kelimeAvi", { rekor: 0, oyun: 0 }), oyun = null, saat = null;
  // ---------- Liderlik tablosu (Supabase: kelime_avi_* fonksiyonları) ----------
  let benimAd = null, adSoruldu = false, liderSekme = false;
  const sb = () => window.gmSb;
  async function adGetir(){
    if (adSoruldu || !sb()) return benimAd; adSoruldu = true;
    const { data, error } = await sb().rpc("kelime_avi_adim"); if (!error) benimAd = data || null; return benimAd;
  }
  async function adKaydet(ad){
    if (!sb()) return "baglanti";
    const { data, error } = await sb().rpc("kelime_avi_ad_kaydet", { p_ad: ad });
    if (error) return "baglanti";
    if (data === "tamam") benimAd = ad.trim().replace(/\s+/g, " ");
    return data;
  }
  async function skorGonder(puan){
    if (!sb() || puan <= 0) return "yok";
    const { data, error } = await sb().rpc("kelime_avi_skor_kaydet", { p_puan: puan });
    return error ? "baglanti" : data;
  }
  const AD_HATA = { gecersiz: "2-16 karakter olmalı; harf, rakam, boşluk, nokta, tire kullanabilirsin.", alinmis: "Bu takma ad alınmış, başka bir tane dene.", erisim_yok: "Bunun için erişim kodu gerekli.", baglanti: "Sunucuya ulaşılamadı. İnternetini kontrol et." };
  // Takma ad formu: kutuya yerleştirir, kaydedilince sonra() çalışır
  function adFormu(kutu, sonra){
    kutu.innerHTML = `<div class="kv-adform"><b>🏅 Liderlik tablosu için bir takma ad seç</b><small>Sadece bu ad görünür; e-postan ya da gerçek adın görünmez.</small>
      <form id="kvAdForm" autocomplete="off"><input id="kvAd" maxlength="16" placeholder="Takma adın" value="${kac(benimAd || "")}"><button class="btn ana">Kaydet</button></form><div class="kv-adhata" id="kvAdHata"></div></div>`;
    $("kvAdForm").onsubmit = async e => {
      e.preventDefault(); const b = e.target.querySelector("button"); b.disabled = true;
      const s = await adKaydet($("kvAd").value); b.disabled = false;
      if (s === "tamam") sonra(); else $("kvAdHata").textContent = AD_HATA[s] || AD_HATA.baglanti;
    };
  }
  async function puaniLidereGonder(puan, kutu){
    if (puan <= 0 || !kutu) return;
    kutu.innerHTML = `<div class="kv-adform"><small>Puanın liderlik tablosuna gönderiliyor…</small></div>`;
    const ad = await adGetir();
    const gonder = async () => {
      const s = await skorGonder(puan);
      kutu.innerHTML = s === "tamam" ? `<div class="kv-adform">✅ Puanın <b>${kac(benimAd)}</b> adıyla liderlik tablosuna kaydedildi.</div>`
        : `<div class="kv-adform"><small>${s === "baglanti" ? "Liderlik tablosuna şu an ulaşılamıyor." : "Puan liderlik tablosuna kaydedilemedi."}</small></div>`;
    };
    if (ad) gonder(); else adFormu(kutu, gonder);
  }
  async function liderlik(){
    if (window.oyunlarAc) { if (typeof saat !== "undefined") clearInterval(saat); oyun = null; return sayfaAc("oyunlar"), oyunlarAc(true); } // tek liderlik tablosu: Oyunlar
    clearInterval(saat); oyun = null;
    $("kvAlan").innerHTML = `<div class="kv-lider"><div class="kv-lbas"><div style="font-size:2.4rem">🏅</div><h2>Liderlik Tablosu</h2><p>Kelime Avı'nın en iyileri</p></div>
      <div class="kv-sekme"><button class="${liderSekme ? "" : "aktif"}" data-kvs="0">📅 Bu hafta</button><button class="${liderSekme ? "aktif" : ""}" data-kvs="1">🏆 Tüm zamanlar</button></div>
      <div id="kvLListe"><div class="kv-lbos">Yükleniyor…</div></div>
      <div id="kvLAd"></div>
      <div class="kv-dugmeler"><button class="btn ana" id="kvLOyna">▶ Oyna</button><button class="btn" id="kvLGeri">◀ Geri</button></div></div>`;
    $("kvLOyna").onclick = basla; $("kvLGeri").onclick = giris;
    document.querySelectorAll("[data-kvs]").forEach(b => b.onclick = () => { liderSekme = b.dataset.kvs === "1"; liderlik(); });
    if (!sb()) { $("kvLListe").innerHTML = `<div class="kv-lbos">Liderlik tablosu için internet bağlantısı gerekli.</div>`; return; }
    const [{ data, error }, ad] = await Promise.all([sb().rpc("kelime_avi_liderlik", { p_tum: liderSekme }), adGetir()]);
    if (!$("kvLListe")) return;
    if (error) { $("kvLListe").innerHTML = `<div class="kv-lbos">Liderlik tablosu şu an yüklenemedi. Biraz sonra tekrar dene.</div>`; return; }
    const madalya = s => s === 1 ? "🥇" : s === 2 ? "🥈" : s === 3 ? "🥉" : s;
    const ilk = (data || []).filter(x => x.sira <= 20), ben = (data || []).find(x => x.ben && x.sira > 20);
    $("kvLListe").innerHTML = ilk.length
      ? ilk.map(x => `<div class="kv-lsatir${x.ben ? " ben" : ""}${x.sira <= 3 ? " ust" : ""}"><span class="kv-lsira">${madalya(x.sira)}</span><span class="kv-lad">${kac(x.ad)}${x.ben ? " (sen)" : ""}</span><b>${x.puan}</b></div>`).join("")
        + (ben ? `<div class="kv-lara">⋯</div><div class="kv-lsatir ben"><span class="kv-lsira">${ben.sira}</span><span class="kv-lad">${kac(ben.ad)} (sen)</span><b>${ben.puan}</b></div>` : "")
      : `<div class="kv-lbos">${liderSekme ? "Henüz kimse puan almadı." : "Bu hafta henüz kimse oynamadı."} İlk sen ol! 🚀</div>`;
    const adKutu = $("kvLAd");
    if (ad) { adKutu.innerHTML = `<div class="kv-adim">Takma adın: <b>${kac(ad)}</b> <button class="kv-link" id="kvAdDegis">✏️ değiştir</button></div>`; $("kvAdDegis").onclick = () => adFormu(adKutu, liderlik); }
    else adFormu(adKutu, liderlik);
  }

  // Kelime Yakala da aynı takma adı kullanır
  window.gmLider = { adGetir, adFormu, adi: () => benimAd };
  const rekorYaz = () => $("kvRekor").textContent = "🏆 " + rekor.rekor;
  const anlam = tr => tr.split(/[,;]/).map(s => s.trim()).filter(Boolean);
  function giris(){
    clearInterval(saat); oyun = null; rekorYaz();
    $("kvAlan").innerHTML = `<div class="kv-giris"><div style="font-size:3rem">🔤</div><h2>Kelime Avı</h2>
      <p>Türkçe anlamlarına bakıp İngilizce kelimeyi bul!</p>
      <ul><li><b>12 kelime</b>, 4 harften 10 harfe doğru zorlaşır.</li><li>Toplam süren <b>4 dakika</b>.</li>
      <li>Her kelime <b>harf sayısı × 100</b> puan değerinde.</li><li><b>Harf al</b> bir harfi açar ama 100 puan düşer.</li>
      <li>Yanlış cevap da bir harf açtırır. <b>Pas</b> geçersen puan alamazsın.</li></ul>
      <button class="ck-btn" id="kvBasla">▶ Başla</button><button class="ck-btn kv-lbtn" id="kvLider">🏅 Liderlik tablosu</button></div>`;
    $("kvBasla").onclick = basla;
    $("kvLider").onclick = liderlik;
  }
  function basla(){
    const secilen = new Set();
    const kelimeler = UZUNLUK.map(u => { let k; do k = havuz[u][rastgele(havuz[u].length)]; while (secilen.has(k.en)); secilen.add(k.en); return k; });
    oyun = { kelimeler, no: 0, puan: 0, kalan: SURE, sonuc: [] };
    clearInterval(saat);
    saat = setInterval(() => { if (!oyun) return; oyun.kalan--; sureYaz(); if (oyun.kalan <= 0) bitir(true); }, 1000);
    soru();
  }
  const sureYaz = () => {
    const b = $("kvSureBar"), s = $("kvSaat"); if (!b || !oyun) return;
    b.style.width = (oyun.kalan / SURE * 100) + "%";
    s.textContent = Math.floor(oyun.kalan / 60) + ":" + String(oyun.kalan % 60).padStart(2, "0");
  };
  function soru(){
    if (oyun.no >= oyun.kelimeler.length) return bitir(false);
    const k = oyun.kelimeler[oyun.no];
    oyun.acik = new Set(); oyun.cozuldu = false;
    $("kvAlan").innerHTML = `<div class="kv-ust"><div class="kv-sure"><i id="kvSureBar"></i></div><span class="kv-saat" id="kvSaat"></span><span class="kv-puan" id="kvPuan">${oyun.puan}</span></div>
      <div class="kv-sira">${oyun.kelimeler.map((x, i) => `<span class="${i === oyun.no ? "su" : (oyun.sonuc[i] ? (oyun.sonuc[i].puan > 0 ? "bil" : "kac") : "")}">${x.en.length}</span>`).join("")}</div>
      <div class="kv-ipucu"><small>${k.sv} · ${k.en.length} harf</small>${anlam(k.tr).map(a => `<p>${kac(a)}</p>`).join("")}${k.ornTr ? `<div class="kv-orn">💬 ${kac(k.ornTr)}</div>` : ""}</div>
      <div class="kv-harfler" id="kvHarfler"></div>
      <div class="kv-deger" id="kvDeger"></div>
      <form class="kv-form" id="kvForm" autocomplete="off"><input id="kvGir" maxlength="${k.en.length}" placeholder="Cevabın…" autocapitalize="off" spellcheck="false"><button class="btn ana">Cevapla</button></form>
      <div class="kv-dugmeler"><button class="btn kv-harfal" id="kvHarfAl">🅰️ Harf al</button><button class="btn" id="kvPas">⏭ Pas</button></div>
      <div class="kv-mesaj" id="kvMesaj"></div>`;
    harfCiz(); sureYaz();
    $("kvForm").onsubmit = e => { e.preventDefault(); cevapla(); };
    $("kvHarfAl").onclick = () => harfAc();
    $("kvPas").onclick = () => sonlandir(false, "⏭ Pas geçtin.");
    if (matchMedia("(pointer:fine)").matches) $("kvGir").focus();
  }
  const deger = () => (oyun.kelimeler[oyun.no].en.length - oyun.acik.size) * 100;
  function harfCiz(durum){
    const k = oyun.kelimeler[oyun.no].en;
    $("kvHarfler").innerHTML = [...k].map((h, i) => `<div class="kv-harf ${durum || (oyun.acik.has(i) ? "acik" : "")}">${durum || oyun.acik.has(i) ? h : ""}</div>`).join("");
    $("kvDeger").textContent = durum ? "" : `Bu kelime şu an ${deger()} puan`;
  }
  function harfAc(){
    if (!oyun || oyun.cozuldu) return;
    const k = oyun.kelimeler[oyun.no].en, kapali = [...k].map((_, i) => i).filter(i => !oyun.acik.has(i));
    if (kapali.length <= 1) return sonlandir(false, "Bütün harfler açıldı.");
    oyun.acik.add(kapali[rastgele(kapali.length)]); harfCiz();
  }
  function cevapla(){
    if (!oyun || oyun.cozuldu) return;
    const g = $("kvGir"), y = g.value.trim().toLowerCase(), k = oyun.kelimeler[oyun.no];
    if (!y) return;
    if (y === k.en) return sonlandir(true);
    g.classList.remove("yanlis"); void g.offsetWidth; g.classList.add("yanlis"); g.select();
    if (navigator.vibrate) navigator.vibrate(100);
    $("kvMesaj").textContent = "❌ Olmadı! Bir harf açıldı."; harfAc();
  }
  function sonlandir(bildi, mesaj){
    const k = oyun.kelimeler[oyun.no], p = bildi ? deger() : 0;
    oyun.cozuldu = true; oyun.puan += p; oyun.sonuc[oyun.no] = { k, puan: p };
    harfCiz(bildi ? "cevap" : "kayip");
    $("kvPuan").textContent = oyun.puan;
    $("kvMesaj").textContent = bildi ? `✅ Doğru! +${p} puan` : (mesaj || "") + ` Cevap: ${k.en}`;
    soyle(k.en, "en-US");
    document.querySelectorAll("#kvForm button, #kvHarfAl, #kvPas").forEach(b => b.disabled = true);
    setTimeout(() => { if (!oyun) return; oyun.no++; soru(); }, bildi ? 1300 : 2000);
  }
  function bitir(sureBitti){
    clearInterval(saat);
    if (!oyun) return;
    for (let i = 0; i < oyun.kelimeler.length; i++) if (!oyun.sonuc[i]) oyun.sonuc[i] = { k: oyun.kelimeler[i], puan: 0 };
    const yeniRekor = oyun.puan > rekor.rekor;
    rekor.oyun++; if (yeniRekor) rekor.rekor = oyun.puan;
    depo.koy("kelimeAvi", rekor); rekorYaz();
    const bilinen = oyun.sonuc.filter(s => s.puan > 0).length;
    $("kvAlan").innerHTML = `<div class="kv-sonuc"><div style="font-size:2.6rem">${yeniRekor ? "🏆" : "🎯"}</div>
        <div>${sureBitti ? "⏰ Süre doldu!" : "Oyun bitti!"}</div><h2>${oyun.puan} puan</h2>
        <div>${bilinen} / ${oyun.kelimeler.length} kelime bildin${yeniRekor ? " · <b>Yeni rekor!</b>" : ""}</div>
        <div class="kv-dugmeler"><button class="btn" id="kvTekrar" style="background:#facc15;color:#1e1b4b;border:0">🔁 Yeniden oyna</button><button class="btn" id="kvSLider" style="background:#fff;color:#1e1b4b;border:0">🏅 Liderlik</button></div><div id="kvGonder"></div></div>
      <div class="kv-liste">${oyun.sonuc.map(s => `<div class="kv-satir" data-kvoku="${kac(s.k.en)}"><span>${s.puan > 0 ? "✅" : "❌"}</span><span><b>${kac(s.k.en)}</b><small>${kac(s.k.tr)}</small></span><span>🔊</span></div>`).join("")}</div>`;
    if (yeniRekor && oyun.puan > 0) { if (typeof window.konfetiYagdir === "function") window.konfetiYagdir(); }
    $("kvTekrar").onclick = basla;
    $("kvSLider").onclick = liderlik;
    oyunPuani.ekle("kavi", oyun.puan, null, $("kvGonder"));
    oyun = null;
  }
  $("kvAlan").addEventListener("click", e => { const s = e.target.closest("[data-kvoku]"); if (s) soyle(s.dataset.kvoku, "en-US"); });
  window.kelimeAviAc = () => { if (!oyun) giris(); else rekorYaz(); };
  // sayfadan çıkınca (geri düğmesi ya da ☰ menüden seviye değişimi) oyun sessizce biter, süre arkada akmaz
  window.kelimeAviDur = () => { if (oyun) { clearInterval(saat); oyun = null; } };
})();

// ---------- Kelime Yakala: Türkçe anlam üstte, İngilizce kelimeler yukarıdan düşer; doğrusunu yere düşmeden yakala ----------
(function(){
  if (typeof KELIMELER === "undefined" || !$("kyAlan")) return;
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const CAN = 3, SERIT = [18, 50, 82];
  let rekor = depo.al("kelimeYakala", { rekor: 0, oyun: 0 }), seviye = "hepsi", oyun = null, kare = null;
  const rekorYaz = () => { $("kyRekor").textContent = rekor.rekor ? `🏆 ${rekor.rekor}` : ""; };
  const karistir = d => { for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
  const havuz = () => KELIMELER.filter(k => seviye === "hepsi" || k.sv === seviye);
  // ---------- Liderlik (Supabase: kelime_yakala_* fonksiyonları; takma ad Kelime Avı ile ortak) ----------
  let liderSekme = false;
  const sb = () => window.gmSb, L = () => window.gmLider;
  async function puanGonder(puan, kutu){
    if (puan <= 0 || !kutu || !sb() || !L()) return;
    kutu.innerHTML = `<div class="kv-adform"><small>Puanın liderlik tablosuna gönderiliyor…</small></div>`;
    const gonder = async () => {
      const { data, error } = await sb().rpc("kelime_yakala_skor_kaydet", { p_puan: puan });
      kutu.innerHTML = !error && data === "tamam" ? `<div class="kv-adform">✅ Puanın <b>${kac(L().adi())}</b> adıyla liderlik tablosuna kaydedildi.</div>`
        : `<div class="kv-adform"><small>${error ? "Liderlik tablosuna şu an ulaşılamıyor." : "Puan liderlik tablosuna kaydedilemedi."}</small></div>`;
    };
    if (await L().adGetir()) gonder(); else L().adFormu(kutu, gonder);
  }
  async function liderlik(){
    if (window.oyunlarAc) { if (typeof saat !== "undefined") clearInterval(saat); oyun = null; return sayfaAc("oyunlar"), oyunlarAc(true); } // tek liderlik tablosu: Oyunlar
    if (oyun) { cancelAnimationFrame(kare); oyun = null; }
    $("kyAlan").innerHTML = `<div class="kv-lider"><div class="kv-lbas ky-lbas"><div style="font-size:2.4rem">🏅</div><h2>Liderlik Tablosu</h2><p>Kelime Yakala'nın en iyileri</p></div>
      <div class="kv-sekme"><button class="${liderSekme ? "" : "aktif"}" data-kys="0">📅 Bu hafta</button><button class="${liderSekme ? "aktif" : ""}" data-kys="1">🏆 Tüm zamanlar</button></div>
      <div id="kyLListe"><div class="kv-lbos">Yükleniyor…</div></div><div id="kyLAd"></div>
      <div class="kv-dugmeler"><button class="btn ana" id="kyLOyna">▶ Oyna</button><button class="btn" id="kyLGeri">◀ Geri</button></div></div>`;
    $("kyLOyna").onclick = basla; $("kyLGeri").onclick = giris;
    document.querySelectorAll("[data-kys]").forEach(b => b.onclick = () => { liderSekme = b.dataset.kys === "1"; liderlik(); });
    if (!sb() || !L()) { $("kyLListe").innerHTML = `<div class="kv-lbos">Liderlik tablosu için internet bağlantısı gerekli.</div>`; return; }
    const [{ data, error }, ad] = await Promise.all([sb().rpc("kelime_yakala_liderlik", { p_tum: liderSekme }), L().adGetir()]);
    if (!$("kyLListe")) return;
    if (error) { $("kyLListe").innerHTML = `<div class="kv-lbos">Liderlik tablosu şu an yüklenemedi. Biraz sonra tekrar dene.</div>`; return; }
    const madalya = s => s === 1 ? "🥇" : s === 2 ? "🥈" : s === 3 ? "🥉" : s;
    const ilk = (data || []).filter(x => x.sira <= 20), ben = (data || []).find(x => x.ben && x.sira > 20);
    $("kyLListe").innerHTML = ilk.length
      ? ilk.map(x => `<div class="kv-lsatir${x.ben ? " ben" : ""}${x.sira <= 3 ? " ust" : ""}"><span class="kv-lsira">${madalya(x.sira)}</span><span class="kv-lad">${kac(x.ad)}${x.ben ? " (sen)" : ""}</span><b>${x.puan}</b></div>`).join("")
        + (ben ? `<div class="kv-lara">⋯</div><div class="kv-lsatir ben"><span class="kv-lsira">${ben.sira}</span><span class="kv-lad">${kac(ben.ad)} (sen)</span><b>${ben.puan}</b></div>` : "")
      : `<div class="kv-lbos">${liderSekme ? "Henüz kimse puan almadı." : "Bu hafta henüz kimse oynamadı."} İlk sen ol! 🚀</div>`;
    const adKutu = $("kyLAd");
    if (ad) { adKutu.innerHTML = `<div class="kv-adim">Takma adın: <b>${kac(ad)}</b> <button class="kv-link" id="kyAdDegis">✏️ değiştir</button></div>`; $("kyAdDegis").onclick = () => L().adFormu(adKutu, liderlik); }
    else L().adFormu(adKutu, liderlik);
  }

  function giris(){
    rekorYaz();
    $("kyAlan").innerHTML = `<div class="ky-giris"><div style="font-size:2.6rem">🎯</div><h2>Kelime Yakala</h2>
      <ul><li>Üstte bir <b>Türkçe anlam</b> görünür.</li><li>Yukarıdan İngilizce kelimeler düşer. <b>Doğru kelimeye dokun</b>, yere düşmeden yakala.</li>
      <li>Yanlış kelimeye dokunursan ya da doğrusunu kaçırırsan bir ❤️ gider. 3 canın var.</li><li>Her 5 doğruda kelimeler hızlanır. Hızlandıkça puan artar.</li></ul>
      <div class="ky-sv">${["hepsi", "A1", "A2", "B1", "B2", "C1"].map(s => `<button data-kysv="${s}" class="${s === seviye ? "aktif" : ""}">${s === "hepsi" ? "Tümü" : s}</button>`).join("")}</div>
      <button class="ky-basla" id="kyBasla">▶ Başla</button><div><button class="ky-basla ky-lbtn" id="kyLider">🏅 Liderlik tablosu</button></div>${rekor.rekor ? `<div style="margin-top:.8rem">Rekorun: <b>${rekor.rekor}</b> puan</div>` : ""}</div>`;
    $("kyAlan").querySelectorAll("[data-kysv]").forEach(b => b.onclick = () => { seviye = b.dataset.kysv; giris(); });
    $("kyBasla").onclick = basla;
    $("kyLider").onclick = liderlik;
  }

  function basla(){
    oyun = { puan: 0, can: CAN, dogru: 0, hiz: 1, sonuc: [], kelimeler: [], hedef: null, kilit: false, son: performance.now() };
    $("kyAlan").innerHTML = `<div class="ky-ust"><span class="ky-can" id="kyCan"></span><span class="ky-puan" id="kyPuan">0 puan</span></div>
      <div class="ky-hedef"><small>Bu anlama gelen kelimeyi yakala</small><b id="kyHedef"></b></div>
      <div class="ky-sahne" id="kySahne"><div class="ky-seviye" id="kySeviye"></div><div class="ky-zemin"></div></div><div class="ky-mesaj" id="kyMesaj"></div>`;
    $("kySahne").addEventListener("pointerdown", dokun);
    ustCiz(); tur();
    oyun.son = performance.now(); kare = requestAnimationFrame(dongu);
  }
  const ustCiz = () => { $("kyCan").textContent = "❤️".repeat(oyun.can) + "🤍".repeat(CAN - oyun.can); $("kyPuan").textContent = `${oyun.puan} puan`; };

  function tur(){
    if (!oyun) return;
    const p = havuz(), h = p[Math.floor(Math.random() * p.length)];
    const yanlislar = karistir(p.filter(k => k.en !== h.en && k.tr !== h.tr)).slice(0, 2);
    oyun.hedef = h; oyun.kilit = false;
    $("kyHedef").textContent = h.tr;
    $("kySahne").querySelectorAll(".ky-kelime").forEach(e => e.remove());
    const yukseklik = $("kySahne").clientHeight;
    oyun.kelimeler = karistir([h, ...yanlislar]).map((k, i) => {
      const el = document.createElement("div");
      el.className = "ky-kelime"; el.textContent = k.en; el.dataset.en = k.en;
      el.style.left = SERIT[i] + "%";
      $("kySahne").appendChild(el);
      // kelimeler kademeli başlar: biri hep biraz daha yukarıda
      return { k, el, y: -40 - Math.random() * 30 - i * (yukseklik * .12) };
    });
  }

  function dongu(t){
    if (!oyun) return;
    const dt = Math.min(50, t - oyun.son) / 1000; oyun.son = t;
    const sahne = $("kySahne"); if (!sahne) return;
    const zemin = sahne.clientHeight - 44, hiz = (55 + oyun.hiz * 14) * (sahne.clientHeight / 480);
    if (!oyun.kilit) for (const w of oyun.kelimeler) {
      if (!w.el.isConnected) continue;
      w.y += hiz * dt; w.el.style.top = w.y + "px";
      if (w.y >= zemin) {
        if (w.k === oyun.hedef) { kayip("⏬ Kaçırdın!", w); break; }
        w.el.remove();
      }
    }
    kare = requestAnimationFrame(dongu);
  }

  function dokun(e){
    if (!oyun || oyun.kilit) return;
    const el = e.target.closest(".ky-kelime"); if (!el) return;
    const w = oyun.kelimeler.find(x => x.el === el); if (!w) return;
    if (w.k === oyun.hedef) {
      oyun.kilit = true; el.classList.add("dogru");
      const p = 10 + (oyun.hiz - 1) * 5;
      oyun.puan += p; oyun.dogru++; oyun.sonuc.push({ k: w.k, ok: true });
      $("kyMesaj").textContent = `✅ +${p}`;
      soyle(w.k.en, "en-US");
      if (oyun.dogru % 5 === 0) { oyun.hiz++; const s = $("kySeviye"); s.textContent = `⚡ Hız ${oyun.hiz}`; s.classList.add("goster"); setTimeout(() => s.classList.remove("goster"), 1200); }
      ustCiz(); setTimeout(tur, 650);
    } else {
      el.classList.add("yanlis");
      kayip(`❌ ${w.k.en} = ${w.k.tr}`, oyun.kelimeler.find(x => x.k === oyun.hedef));
    }
  }

  function kayip(mesaj, dogruW){
    oyun.kilit = true; oyun.can--; oyun.sonuc.push({ k: oyun.hedef, ok: false });
    if (dogruW && dogruW.el.isConnected) dogruW.el.classList.add("dogru");
    $("kyMesaj").textContent = `${mesaj} Doğrusu: ${oyun.hedef.en}`;
    if (navigator.vibrate) navigator.vibrate(120);
    ustCiz();
    setTimeout(() => { if (!oyun) return; if (oyun.can <= 0) bitir(); else tur(); }, 1300);
  }

  function bitir(){
    cancelAnimationFrame(kare);
    const yeni = oyun.puan > rekor.rekor;
    rekor.oyun++; if (yeni) rekor.rekor = oyun.puan;
    depo.koy("kelimeYakala", rekor); rekorYaz();
    const bilinen = oyun.sonuc.filter(s => s.ok).length;
    $("kyAlan").innerHTML = `<div class="ky-sonuc"><div style="font-size:2.6rem">${yeni ? "🏆" : "🎯"}</div><div>Oyun bitti!</div><h2>${oyun.puan} puan</h2>
        <div>${bilinen} kelime yakaladın · Hız ${oyun.hiz}${yeni ? " · <b>Yeni rekor!</b>" : ""}</div>
        <div class="kv-dugmeler" style="margin-top:.9rem"><button class="ky-basla" id="kyTekrar">🔁 Yeniden oyna</button><button class="ky-basla ky-lbtn" id="kySLider" style="margin-top:0">🏅 Liderlik</button></div><div id="kyGonder"></div></div>
      <div class="ky-liste">${oyun.sonuc.slice().reverse().map(s => `<div class="ky-satir" data-kyoku="${kac(s.k.en)}"><span>${s.ok ? "✅" : "❌"}</span><span><b>${kac(s.k.en)}</b><small>${kac(s.k.tr)}</small></span><span>🔊</span></div>`).join("")}</div>`;
    if (yeni && oyun.puan > 0 && typeof window.konfetiYagdir === "function") window.konfetiYagdir();
    $("kyTekrar").onclick = basla;
    $("kySLider").onclick = liderlik;
    oyunPuani.ekle("yakala", oyun.puan, seviye, $("kyGonder"));
    oyun = null;
  }
  $("kyAlan").addEventListener("click", e => { const s = e.target.closest("[data-kyoku]"); if (s) soyle(s.dataset.kyoku, "en-US"); });
  window.yakalaAc = () => { if (!oyun) giris(); };
  window.yakalaDur = () => { if (oyun) { cancelAnimationFrame(kare); oyun = null; } };
})();

// ---------- Harf Çemberi: alfabenin her harfi için bir kelime; Türkçe anlamdan İngilizcesini yaz, bilmediğini pas geç ----------
(function(){
  if (typeof KELIMELER === "undefined" || !$("hcAlan")) return;
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const SURE = 240, TAM = 100, HARF_CEZA = 25;
  const mastar = kok => kok + (/[aıou][^aeıioöuü]*$/.test(kok) ? "mak" : "mek");
  // kolay: plaka kelimeleri + Çocuklara Özel; orta: B1. Yalnız tek kelimelik, harf içeren İngilizceler.
  function havuzKur(sv){
    const liste = [], gor = new Set();
    const ekle = (en, tr, emoji, orn) => { if (typeof en !== "string" || !tr) return; en = en.replace(/^(a|an) /, "").toLowerCase(); if (!/^[a-z]{2,}$/.test(en) || gor.has(en)) return; gor.add(en); liste.push({ en, tr, emoji, orn }); };
    if (sv === "kolay") {
      const al = (x, i, a) => Array.isArray(x) ? x[i] : x[a];
      if (typeof FIILLER !== "undefined") FIILLER.forEach(f => ekle(al(f, 0, "en"), mastar(al(f, 1, "tr"))));
      if (typeof SIFATLAR !== "undefined") SIFATLAR.forEach(x => ekle(al(x, 0, "en"), al(x, 1, "tr")));
      if (typeof ISIMLER !== "undefined") ISIMLER.forEach(x => ekle(al(x, 0, "en"), al(x, 1, "tr")));
      if (typeof COCUK !== "undefined") COCUK.forEach(t => t.k.forEach(k => ekle(k[1], k[2], k[0])));
    } else KELIMELER.filter(k => k.sv === "B1").forEach(k => ekle(k.en, k.tr, "", k.ornEn));
    return liste;
  }
  const HARFLER = "abcdefghijklmnopqrstuvwxyz".split("");
  let rekor = depo.al("harfCemberi", { kolay: 0, orta: 0 }), seviye = "kolay", oyun = null, saat = null;
  const rekorYaz = () => { $("hcRekor").textContent = rekor[seviye] ? `🏆 ${rekor[seviye]}` : ""; };
  const sb = () => window.gmSb, L = () => window.gmLider;
  let liderSekme = false;

  function giris(){
    clearInterval(saat); oyun = null; rekorYaz();
    $("hcAlan").innerHTML = `<div class="hc-giris"><div style="font-size:2.6rem">🔠</div><h2>Harf Çemberi</h2>
      <ul><li>Alfabenin her harfi için bir kelime sorulur. Cevap <b>o harfle başlar</b> (bazen o harfi <b>içerir</b>).</li>
      <li>Türkçe anlamına bak, İngilizcesini yaz. Harf sayısı baştan görünür.</li>
      <li><b>Harf al</b> bir harf açar ama kelimenin puanı ${HARF_CEZA} düşer. Yanlış cevapta bir harf açılır ve bir hakkın daha olur.</li>
      <li>Bilmiyorsan <b>Pas</b> de, tur bitince o harfe geri dönersin. Toplam süren <b>4 dakika</b>.</li></ul>
      <div class="ky-sv">${[["kolay", "🟢 Kolay"], ["orta", "🟡 Orta (B1)"]].map(([s, a]) => `<button data-hcsv="${s}" class="${s === seviye ? "aktif" : ""}">${a}</button>`).join("")}</div>
      <button class="ky-basla" id="hcBasla">▶ Başla</button><div><button class="ky-basla ky-lbtn" id="hcLider">🏅 Liderlik tablosu</button></div>
      ${rekor[seviye] ? `<div style="margin-top:.8rem">${seviye === "kolay" ? "Kolay" : "Orta"} rekorun: <b>${rekor[seviye]}</b> puan</div>` : ""}</div>`;
    $("hcAlan").querySelectorAll("[data-hcsv]").forEach(b => b.onclick = () => { seviye = b.dataset.hcsv; giris(); });
    $("hcBasla").onclick = basla; $("hcLider").onclick = liderlik;
  }

  function basla(){
    const h = havuzKur(seviye), sorular = [];
    HARFLER.forEach(harf => {
      let aday = h.filter(k => k.en[0] === harf), tip = "bas";
      if (!aday.length) { aday = h.filter(k => k.en.includes(harf)); tip = "icer"; }
      if (!aday.length) return;
      sorular.push({ harf, tip, k: aday[Math.floor(Math.random() * aday.length)], durum: "bekle", acik: new Set(), hak: 2, puan: 0 });
    });
    oyun = { sorular, sira: 0, puan: 0, kalan: SURE, seviye };
    $("hcAlan").innerHTML = `<div class="ky-ust"><span class="kv-saat" id="hcSaat"></span><span class="ky-puan" id="hcPuan">0 puan</span></div>
      <div class="hc-cember" id="hcCember">${sorular.map((s, i) => `<span class="hc-harf" data-i="${i}">${s.harf.toUpperCase()}</span>`).join("")}<div class="hc-orta" id="hcOrta"></div></div>
      <div class="hc-soru"><small id="hcTip"></small><b id="hcAnlam"></b><div class="hc-orn" id="hcOrn"></div><div class="hc-kalip" id="hcKalip"></div></div>
      <form class="hc-form" id="hcForm" autocomplete="off"><input id="hcGir" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="İngilizcesini yaz…"><button class="btn ana">Gönder</button></form>
      <div class="hc-dugmeler"><button class="btn" id="hcHarfAl" type="button">💡 Harf al</button><button class="btn" id="hcPas" type="button">⏭ Pas</button></div>
      <div class="ky-mesaj" id="hcMesaj"></div>`;
    cemberDiz();
    $("hcForm").onsubmit = e => { e.preventDefault(); cevapla(); };
    $("hcHarfAl").onclick = harfAl; $("hcPas").onclick = pas;
    sureYaz();
    clearInterval(saat);
    saat = setInterval(() => { if (!oyun) return; oyun.kalan--; sureYaz(); if (oyun.kalan <= 0) bitir(true); }, 1000);
    soru();
  }
  function cemberDiz(){
    const n = oyun.sorular.length;
    $("hcCember").querySelectorAll(".hc-harf").forEach((el, i) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      el.style.left = (50 + 44 * Math.cos(a)) + "%"; el.style.top = (50 + 44 * Math.sin(a)) + "%";
    });
  }
  const sureYaz = () => { const k = Math.max(0, oyun.kalan); $("hcSaat").textContent = `⏱ ${Math.floor(k / 60)}:${String(k % 60).padStart(2, "0")}`; $("hcSaat").classList.toggle("az", k <= 30); };
  const su = () => oyun.sorular[oyun.sira];
  function harfleriCiz(){
    oyun.sorular.forEach((s, i) => { const el = $("hcCember").querySelector(`[data-i="${i}"]`); el.className = "hc-harf " + s.durum + (i === oyun.sira && s.durum === "bekle" || i === oyun.sira && s.durum === "pas" ? " su" : ""); });
  }
  function kalipCiz(goster){
    const s = su();
    $("hcKalip").innerHTML = s.k.en.split("").map((c, i) => `<span class="${goster || s.acik.has(i) ? "acik" : ""}">${goster || s.acik.has(i) ? c.toUpperCase() : ""}</span>`).join("");
  }
  function soru(){
    const s = su();
    harfleriCiz();
    $("hcOrta").innerHTML = `<b>${s.harf.toUpperCase()}</b><small>${oyun.sorular.filter(x => x.durum === "dogru").length} / ${oyun.sorular.length}</small>`;
    $("hcTip").textContent = s.tip === "bas" ? `${s.harf.toUpperCase()} harfiyle başlıyor` : `İçinde ${s.harf.toUpperCase()} harfi var`;
    $("hcAnlam").textContent = (s.k.emoji ? s.k.emoji + " " : "") + s.k.tr;
    const orn = s.k.orn ? s.k.orn.replace(new RegExp(`\\b${s.k.en}\\w*`, "i"), "_____") : "";
    $("hcOrn").textContent = orn && orn !== s.k.orn ? orn : "";
    kalipCiz(false);
    $("hcMesaj").textContent = "";
    $("hcGir").value = ""; $("hcGir").readOnly = false;
    document.querySelectorAll("#hcForm button,#hcHarfAl,#hcPas").forEach(b => b.disabled = false);
    $("hcHarfAl").disabled = s.acik.size >= s.k.en.length - 1;
    setTimeout(() => $("hcGir") && $("hcGir").focus(), 30);
  }
  function harfAc(){
    const s = su(), kapali = [...s.k.en].map((c, i) => i).filter(i => !s.acik.has(i));
    if (kapali.length <= 1) return false;
    s.acik.add(kapali[0]); return true; // soldan sağa açılır
  }
  function harfAl(){ if (!oyun) return; if (harfAc()) { kalipCiz(false); $("hcHarfAl").disabled = su().acik.size >= su().k.en.length - 1; } $("hcGir").focus(); }
  function cevapla(){
    if (!oyun) return;
    const s = su(), g = $("hcGir").value.trim().toLowerCase().replace(/^(to|a|an) /, "");
    if (!g) return $("hcGir").focus();
    if (g === s.k.en) {
      s.durum = "dogru"; s.puan = Math.max(HARF_CEZA, TAM - s.acik.size * HARF_CEZA); oyun.puan += s.puan;
      $("hcPuan").textContent = `${oyun.puan} puan`;
      $("hcMesaj").textContent = `✅ Doğru! +${s.puan}`;
      kalipCiz(true); soyle(s.k.en, "en-US"); kilitle(); setTimeout(ilerle, 1100);
    } else if (--s.hak > 0) {
      harfAc(); kalipCiz(false);
      $("hcMesaj").textContent = "❌ Olmadı, bir harf açıldı. Bir hakkın daha var.";
      $("hcGir").value = ""; $("hcGir").focus();
      if (navigator.vibrate) navigator.vibrate(80);
    } else {
      s.durum = "yanlis";
      $("hcMesaj").textContent = `❌ Doğrusu: ${s.k.en}`;
      kalipCiz(true); soyle(s.k.en, "en-US"); kilitle(); setTimeout(ilerle, 1700);
      if (navigator.vibrate) navigator.vibrate(120);
    }
  }
  function pas(){ if (!oyun) return; su().durum = "pas"; ilerle(); }
  function kilitle(){ $("hcGir").readOnly = true; document.querySelectorAll("#hcForm button,#hcHarfAl,#hcPas").forEach(b => b.disabled = true); harfleriCiz(); }
  function ilerle(){
    if (!oyun) return;
    const n = oyun.sorular.length;
    for (let d = 1; d <= n; d++) { const i = (oyun.sira + d) % n, x = oyun.sorular[i]; if (x.durum === "bekle" || x.durum === "pas") { oyun.sira = i; return soru(); } }
    bitir(false);
  }

  function bitir(sureBitti){
    clearInterval(saat);
    if (!oyun) return;
    const o = oyun, yeni = o.puan > (rekor[o.seviye] || 0);
    if (yeni) rekor[o.seviye] = o.puan;
    depo.koy("harfCemberi", rekor); rekorYaz();
    const dogru = o.sorular.filter(s => s.durum === "dogru").length;
    const ikon = { dogru: "✅", yanlis: "❌", pas: "⏭", bekle: "⏭" };
    $("hcAlan").innerHTML = `<div class="ky-sonuc hc-sonuc"><div style="font-size:2.6rem">${yeni ? "🏆" : "🔠"}</div><div>${sureBitti ? "⏰ Süre doldu!" : "Çember tamamlandı!"}</div><h2>${o.puan} puan</h2>
        <div>${dogru} / ${o.sorular.length} harf · ${o.seviye === "kolay" ? "Kolay" : "Orta"}${yeni && o.puan > 0 ? " · <b>Yeni rekor!</b>" : ""}</div>
        <div class="kv-dugmeler" style="margin-top:.9rem"><button class="ky-basla" id="hcTekrar">🔁 Yeniden oyna</button><button class="ky-basla ky-lbtn" id="hcSLider" style="margin-top:0">🏅 Liderlik</button></div><div id="hcGonder"></div></div>
      <div class="ky-liste">${o.sorular.map(s => `<div class="ky-satir" data-hcoku="${kac(s.k.en)}"><span>${ikon[s.durum]}</span><span><b>${s.harf.toUpperCase()} · ${kac(s.k.en)}</b><small>${kac(s.k.tr)}</small></span><span>🔊</span></div>`).join("")}</div>`;
    if (yeni && o.puan > 0 && typeof window.konfetiYagdir === "function") window.konfetiYagdir();
    $("hcTekrar").onclick = basla; $("hcSLider").onclick = () => { liderSekme = false; liderlik(); };
    oyunPuani.ekle("harf", o.puan, o.seviye, $("hcGonder"));
    oyun = null;
  }
  $("hcAlan").addEventListener("click", e => { const s = e.target.closest("[data-hcoku]"); if (s) soyle(s.dataset.hcoku, "en-US"); });

  // ---------- Liderlik: seviye başına ayrı (Supabase: harf_cemberi_* fonksiyonları; takma ad ortak) ----------
  async function puanGonder(puan, sv, kutu){
    if (puan <= 0 || !kutu || !sb() || !L()) return;
    kutu.innerHTML = `<div class="kv-adform"><small>Puanın liderlik tablosuna gönderiliyor…</small></div>`;
    const gonder = async () => {
      const { data, error } = await sb().rpc("harf_cemberi_skor_kaydet", { p_seviye: sv, p_puan: puan });
      kutu.innerHTML = !error && data === "tamam" ? `<div class="kv-adform">✅ Puanın <b>${kac(L().adi())}</b> adıyla liderlik tablosuna kaydedildi.</div>`
        : `<div class="kv-adform"><small>${error ? "Liderlik tablosuna şu an ulaşılamıyor." : "Puan liderlik tablosuna kaydedilemedi."}</small></div>`;
    };
    if (await L().adGetir()) gonder(); else L().adFormu(kutu, gonder);
  }
  async function liderlik(){
    if (window.oyunlarAc) { if (typeof saat !== "undefined") clearInterval(saat); oyun = null; return sayfaAc("oyunlar"), oyunlarAc(true); } // tek liderlik tablosu: Oyunlar
    clearInterval(saat); oyun = null;
    $("hcAlan").innerHTML = `<div class="kv-lider"><div class="kv-lbas hc-lbas"><div style="font-size:2.4rem">🏅</div><h2>Liderlik Tablosu</h2><p>Harf Çemberi · ${seviye === "kolay" ? "🟢 Kolay" : "🟡 Orta"}</p></div>
      <div class="kv-sekme"><button class="${seviye === "kolay" ? "aktif" : ""}" data-hcls="kolay">🟢 Kolay</button><button class="${seviye === "orta" ? "aktif" : ""}" data-hcls="orta">🟡 Orta</button></div>
      <div class="kv-sekme"><button class="${liderSekme ? "" : "aktif"}" data-hcs="0">📅 Bu hafta</button><button class="${liderSekme ? "aktif" : ""}" data-hcs="1">🏆 Tüm zamanlar</button></div>
      <div id="hcLListe"><div class="kv-lbos">Yükleniyor…</div></div><div id="hcLAd"></div>
      <div class="kv-dugmeler"><button class="btn ana" id="hcLOyna">▶ Oyna</button><button class="btn" id="hcLGeri">◀ Geri</button></div></div>`;
    $("hcLOyna").onclick = basla; $("hcLGeri").onclick = giris;
    document.querySelectorAll("[data-hcs]").forEach(b => b.onclick = () => { liderSekme = b.dataset.hcs === "1"; liderlik(); });
    document.querySelectorAll("[data-hcls]").forEach(b => b.onclick = () => { seviye = b.dataset.hcls; rekorYaz(); liderlik(); });
    if (!sb() || !L()) { $("hcLListe").innerHTML = `<div class="kv-lbos">Liderlik tablosu için internet bağlantısı gerekli.</div>`; return; }
    const [{ data, error }, ad] = await Promise.all([sb().rpc("harf_cemberi_liderlik", { p_seviye: seviye, p_tum: liderSekme }), L().adGetir()]);
    if (!$("hcLListe")) return;
    if (error) { $("hcLListe").innerHTML = `<div class="kv-lbos">Liderlik tablosu şu an yüklenemedi. Biraz sonra tekrar dene.</div>`; return; }
    const madalya = s => s === 1 ? "🥇" : s === 2 ? "🥈" : s === 3 ? "🥉" : s;
    const ilk = (data || []).filter(x => x.sira <= 20), ben = (data || []).find(x => x.ben && x.sira > 20);
    $("hcLListe").innerHTML = ilk.length
      ? ilk.map(x => `<div class="kv-lsatir${x.ben ? " ben" : ""}${x.sira <= 3 ? " ust" : ""}"><span class="kv-lsira">${madalya(x.sira)}</span><span class="kv-lad">${kac(x.ad)}${x.ben ? " (sen)" : ""}</span><b>${x.puan}</b></div>`).join("")
        + (ben ? `<div class="kv-lara">⋯</div><div class="kv-lsatir ben"><span class="kv-lsira">${ben.sira}</span><span class="kv-lad">${kac(ben.ad)} (sen)</span><b>${ben.puan}</b></div>` : "")
      : `<div class="kv-lbos">${liderSekme ? "Henüz kimse puan almadı." : "Bu hafta henüz kimse oynamadı."} İlk sen ol! 🚀</div>`;
    const adKutu = $("hcLAd");
    if (ad) { adKutu.innerHTML = `<div class="kv-adim">Takma adın: <b>${kac(ad)}</b> <button class="kv-link" id="hcAdDegis">✏️ değiştir</button></div>`; $("hcAdDegis").onclick = () => L().adFormu(adKutu, liderlik); }
    else L().adFormu(adKutu, liderlik);
  }

  window.harfCemberiAc = () => { if (!oyun) giris(); };
  window.harfCemberiDur = () => { if (oyun) { clearInterval(saat); oyun = null; } };
})();

// ---------- Kelime Merdiveni: 12 basamak, kolaydan zora; 4 şık, 3 joker, 2 baraj ----------
(function(){
  if (typeof KELIMELER === "undefined" || !$("kmAlan")) return;
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const ODUL = [100, 250, 500, 1000, 2500, 5000, 7500, 10000, 20000, 35000, 50000, 100000];
  const BARAJ = [3, 7]; // 4. ve 8. basamak (0'dan sayılır)
  const SORU_SURE = 30;
  const ras = n => Math.floor(Math.random() * n), sec = d => d[ras(d.length)];
  const karistir = d => { d = d.slice(); for (let i = d.length - 1; i > 0; i--) { const j = ras(i + 1); [d[i], d[j]] = [d[j], d[i]]; } return d; };
  const mastar = kok => kok + (/[aıou][^aeıioöuü]*$/.test(kok) ? "mak" : "mek");
  // kelime havuzları: kolay (plaka + çocuk kelimeleri), B1, B2, C1
  const HAVUZ = { kolay: [], B1: [], B2: [], C1: [] };
  (function(){
    const gor = new Set(), al = (x, i, a) => Array.isArray(x) ? x[i] : x[a];
    const ekle = (sv, en, tr, orn) => { if (typeof en !== "string" || !tr) return; en = en.replace(/^(a|an) /, ""); if (gor.has(en)) return; gor.add(en); HAVUZ[sv].push({ en, tr, orn }); };
    if (typeof FIILLER !== "undefined") FIILLER.forEach(f => ekle("kolay", al(f, 0, "en"), mastar(al(f, 1, "tr"))));
    if (typeof SIFATLAR !== "undefined") SIFATLAR.forEach(x => ekle("kolay", al(x, 0, "en"), al(x, 1, "tr")));
    if (typeof ISIMLER !== "undefined") ISIMLER.forEach(x => ekle("kolay", al(x, 0, "en"), al(x, 1, "tr")));
    if (typeof COCUK !== "undefined") COCUK.forEach(t => t.k.forEach(k => ekle("kolay", k[1], k[2])));
    KELIMELER.forEach(k => HAVUZ[k.sv] && ekle(k.sv, k.en, k.tr, k.ornEn));
  })();
  const basamakSv = i => i < 4 ? "kolay" : i < 8 ? "B1" : i < 10 ? "B2" : "C1";

  // Soru üret: anlam (EN→TR), ters (TR→EN), boşluk (örnek cümle), cümle (plaka cümlesi TR→EN, ilk 8 basamak)
  function soruUret(i){
    const sv = basamakSv(i), p = HAVUZ[sv];
    const tipler = ["anlam", "ters", "bosluk"];
    if (i < 8 && typeof TUM_CUMLELER !== "undefined" && TUM_CUMLELER.length) tipler.push("cumle");
    for (let deneme = 0; deneme < 30; deneme++) {
      const tip = sec(tipler);
      if (tip === "cumle") {
        const a = sec(TUM_CUMLELER), pl = PLAKALAR[a.k], dogru = cumle(a.k, a.s, pl.cubuk()[a.w]);
        const set = new Map([[dogru.en, dogru]]); let d = 0;
        while (set.size < 4 && d++ < 60) {
          const s = Math.random() < .75 ? ras(pl.satirlar.length) : a.s, w = s === a.s ? ras(pl.cubuk().length) : a.w;
          if (!uygun(a.k, s, pl.cubuk()[w])) continue;
          const c = cumle(a.k, s, pl.cubuk()[w]); set.set(c.en, c);
        }
        if (set.size < 4) continue;
        return { soru: "Bu cümlenin İngilizcesi hangisi?", metin: dogru.tr, siklar: karistir([...set.keys()]), dogru: dogru.en, oku: dogru.en };
      }
      const k = sec(p);
      if (tip === "bosluk") {
        if (!k.orn) continue;
        const re = new RegExp(`\\b${k.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
        if (!re.test(k.orn)) continue;
        const yanlis = karistir(p.filter(x => x.en !== k.en && !x.en.includes(" "))).slice(0, 3).map(x => x.en);
        return { soru: "Boşluğa hangisi gelir?", metin: k.orn.replace(re, "_____"), siklar: karistir([k.en, ...yanlis]), dogru: k.en, oku: k.orn, alt: k.tr };
      }
      const yanlislar = karistir(p.filter(x => x.en !== k.en && x.tr !== k.tr)).slice(0, 3);
      if (tip === "anlam") return { soru: "Bu kelimenin anlamı hangisi?", metin: k.en, siklar: karistir([k.tr, ...yanlislar.map(x => x.tr)]), dogru: k.tr, oku: k.en };
      return { soru: "Bu kelimenin İngilizcesi hangisi?", metin: k.tr, siklar: karistir([k.en, ...yanlislar.map(x => x.en)]), dogru: k.en, oku: k.en };
    }
    const k = sec(p), y = karistir(p.filter(x => x.en !== k.en && x.tr !== k.tr)).slice(0, 3);
    return { soru: "Bu kelimenin anlamı hangisi?", metin: k.en, siklar: karistir([k.tr, ...y.map(x => x.tr)]), dogru: k.tr, oku: k.en };
  }

  let rekor = depo.al("kelimeMerdiveni", { rekor: 0 }), oyun = null, saat = null, liderSekme = false;
  const rekorYaz = () => { $("kmRekor").textContent = rekor.rekor ? `🏆 ${rekor.rekor.toLocaleString("tr")}` : ""; };
  const sb = () => window.gmSb, L = () => window.gmLider;
  const pBicim = n => n.toLocaleString("tr");

  function giris(){
    clearInterval(saat); oyun = null; rekorYaz();
    $("kmAlan").innerHTML = `<div class="km-giris"><div style="font-size:2.6rem">🪜</div><h2>Kelime Merdiveni</h2>
      <ul><li><b>12 basamak</b>, her basamakta bir soru. Kolaydan başlar, C1'e kadar çıkar.</li>
      <li>Her soruya <b>${SORU_SURE} saniye</b>. 4 şıktan doğrusunu seç.</li>
      <li>3 jokerin var: <b>%50</b>, <b>Soruyu değiştir</b>, <b>+30 saniye</b>. Her biri bir kez.</li>
      <li><b>4. ve 8. basamak baraj.</b> Geçtikten sonra yanlış yapsan bile o puanı alırsın.</li>
      <li>Emin değilsen <b>Çekil</b>, kazandığın puanla oyunu bitir.</li></ul>
      <button class="ky-basla" id="kmBasla">▶ Başla</button><div><button class="ky-basla ky-lbtn" id="kmLider">🏅 Liderlik tablosu</button></div>
      ${rekor.rekor ? `<div style="margin-top:.8rem">Rekorun: <b>${pBicim(rekor.rekor)}</b> puan</div>` : ""}</div>`;
    $("kmBasla").onclick = basla; $("kmLider").onclick = liderlik;
  }

  function basla(){
    oyun = { basamak: 0, joker: { yari: true, degis: true, sure: true }, kalan: SORU_SURE, soru: null, kilit: false };
    $("kmAlan").innerHTML = `<div class="km-oyun"><div class="km-merdiven" id="kmMerdiven">${ODUL.map((o, i) => `<div class="km-bas${BARAJ.includes(i) ? " baraj" : ""}" data-b="${i}"><span>${i + 1}</span><b>${pBicim(o)}</b></div>`).reverse().join("")}</div>
      <div class="km-sag"><div class="km-ust"><span class="kv-saat" id="kmSaat"></span><span class="km-jokerler"><button class="km-joker" id="kmYari" type="button">%50</button><button class="km-joker" id="kmDegis" type="button">🔄</button><button class="km-joker" id="kmSure" type="button">+30</button></span></div>
      <div class="km-soru"><small id="kmSoruTip"></small><b id="kmMetin"></b><div class="km-alt" id="kmAlt"></div></div>
      <div class="km-siklar" id="kmSiklar"></div><div class="ky-mesaj" id="kmMesaj"></div>
      <button class="btn km-cekil" id="kmCekil" type="button">🏳️ Çekil</button></div></div>`;
    $("kmYari").onclick = yari; $("kmDegis").onclick = degis; $("kmSure").onclick = ekSure; $("kmCekil").onclick = cekil;
    $("kmSiklar").addEventListener("click", e => { const b = e.target.closest("button"); if (b) cevap(b); });
    clearInterval(saat);
    saat = setInterval(() => { if (!oyun || oyun.kilit) return; oyun.kalan--; sureYaz(); if (oyun.kalan <= 0) yanlis(null, "⏰ Süre doldu!"); }, 1000);
    soruGoster();
  }
  const sureYaz = () => { const k = Math.max(0, oyun.kalan); $("kmSaat").textContent = `⏱ ${k}`; $("kmSaat").classList.toggle("az", k <= 10); };
  const kazanilan = () => oyun.basamak > 0 ? ODUL[oyun.basamak - 1] : 0;
  const garanti = () => { let g = 0; BARAJ.forEach(b => { if (oyun.basamak > b) g = ODUL[b]; }); return g; };
  function merdivenCiz(){
    $("kmMerdiven").querySelectorAll(".km-bas").forEach(el => { const i = +el.dataset.b; el.classList.toggle("gecti", i < oyun.basamak); el.classList.toggle("su", i === oyun.basamak); });
  }
  function soruGoster(){
    oyun.soru = soruUret(oyun.basamak); oyun.kalan = SORU_SURE; oyun.kilit = false;
    const s = oyun.soru;
    merdivenCiz(); sureYaz();
    $("kmSoruTip").textContent = `${oyun.basamak + 1}. soru · ${pBicim(ODUL[oyun.basamak])} puan · ${s.soru}`;
    $("kmMetin").textContent = s.metin;
    $("kmAlt").textContent = "";
    $("kmSiklar").innerHTML = s.siklar.map((x, i) => `<button type="button" data-x="${kac(x)}"><i>${"ABCD"[i]}</i>${kac(x)}</button>`).join("");
    $("kmMesaj").textContent = "";
    $("kmYari").disabled = !oyun.joker.yari; $("kmDegis").disabled = !oyun.joker.degis; $("kmSure").disabled = !oyun.joker.sure;
    $("kmCekil").disabled = false;
    if (s.soru.includes("anlamı")) soyle(s.metin, "en-US");
  }
  function yari(){
    if (!oyun || oyun.kilit || !oyun.joker.yari) return; oyun.joker.yari = false; $("kmYari").disabled = true;
    karistir([...$("kmSiklar").children].filter(b => b.dataset.x !== oyun.soru.dogru)).slice(0, 2).forEach(b => { b.disabled = true; b.classList.add("gitti"); });
  }
  function degis(){ if (!oyun || oyun.kilit || !oyun.joker.degis) return; oyun.joker.degis = false; soruGoster(); }
  function ekSure(){ if (!oyun || oyun.kilit || !oyun.joker.sure) return; oyun.joker.sure = false; $("kmSure").disabled = true; oyun.kalan += 30; sureYaz(); }
  function kilitle(){ oyun.kilit = true; $("kmSiklar").querySelectorAll("button").forEach(b => b.disabled = true); ["kmYari", "kmDegis", "kmSure", "kmCekil"].forEach(id => $(id).disabled = true); }
  function dogruIsaretle(){ $("kmSiklar").querySelectorAll("button").forEach(b => { if (b.dataset.x === oyun.soru.dogru) b.classList.add("dogru"); }); }
  function cevap(b){
    if (!oyun || oyun.kilit) return;
    if (b.dataset.x !== oyun.soru.dogru) return yanlis(b, "❌ Yanlış!");
    kilitle(); b.classList.add("dogru");
    if (oyun.soru.alt) $("kmAlt").textContent = oyun.soru.alt;
    soyle(oyun.soru.oku, "en-US");
    oyun.basamak++;
    const baraj = BARAJ.includes(oyun.basamak - 1);
    $("kmMesaj").textContent = oyun.basamak === ODUL.length ? "🏆 Merdivenin tepesindesin!" : `✅ Doğru! ${pBicim(kazanilan())} puan${baraj ? " · 🛡️ Barajı geçtin!" : ""}`;
    merdivenCiz();
    setTimeout(() => { if (!oyun) return; if (oyun.basamak >= ODUL.length) bitir("zirve"); else soruGoster(); }, 1500);
  }
  function yanlis(b, mesaj){
    kilitle(); if (b) b.classList.add("yanlis"); dogruIsaretle();
    if (oyun.soru.alt) $("kmAlt").textContent = oyun.soru.alt;
    $("kmMesaj").textContent = `${mesaj} Doğrusu: ${oyun.soru.dogru}`;
    if (navigator.vibrate) navigator.vibrate(120);
    soyle(oyun.soru.oku, "en-US");
    setTimeout(() => oyun && bitir("yanlis"), 2200);
  }
  function cekil(){ if (!oyun || oyun.kilit) return; kilitle(); bitir("cekil"); }

  function bitir(neden){
    clearInterval(saat);
    if (!oyun) return;
    const puan = neden === "yanlis" ? garanti() : kazanilan();
    const yeni = puan > rekor.rekor; if (yeni) rekor.rekor = puan;
    depo.koy("kelimeMerdiveni", rekor); rekorYaz();
    const baslik = neden === "zirve" ? "🏆 Tebrikler, merdiveni tamamladın!" : neden === "cekil" ? "🏳️ Çekildin" : "Oyun bitti";
    const not = neden === "yanlis" && puan > 0 ? `<div>🛡️ Baraj sayesinde puanın korundu.</div>` : "";
    $("kmAlan").innerHTML = `<div class="ky-sonuc km-sonuc"><div style="font-size:2.6rem">${yeni && puan > 0 ? "🏆" : "🪜"}</div><div>${baslik}</div><h2>${pBicim(puan)} puan</h2>
        <div>${oyun.basamak} / ${ODUL.length} basamak${yeni && puan > 0 ? " · <b>Yeni rekor!</b>" : ""}</div>${not}
        <div class="kv-dugmeler" style="margin-top:.9rem"><button class="ky-basla" id="kmTekrar">🔁 Yeniden oyna</button><button class="ky-basla ky-lbtn" id="kmSLider" style="margin-top:0">🏅 Liderlik</button></div><div id="kmGonder"></div></div>`;
    if (yeni && puan > 0 && typeof window.konfetiYagdir === "function") window.konfetiYagdir();
    $("kmTekrar").onclick = basla; $("kmSLider").onclick = liderlik;
    oyunPuani.ekle("merdiven", puan, null, $("kmGonder"));
    oyun = null;
  }

  // ---------- Liderlik (Supabase: kelime_merdiveni_* fonksiyonları; takma ad ortak) ----------
  async function puanGonder(puan, kutu){
    if (puan <= 0 || !kutu || !sb() || !L()) return;
    kutu.innerHTML = `<div class="kv-adform"><small>Puanın liderlik tablosuna gönderiliyor…</small></div>`;
    const gonder = async () => {
      const { data, error } = await sb().rpc("kelime_merdiveni_skor_kaydet", { p_puan: puan });
      kutu.innerHTML = !error && data === "tamam" ? `<div class="kv-adform">✅ Puanın <b>${kac(L().adi())}</b> adıyla liderlik tablosuna kaydedildi.</div>`
        : `<div class="kv-adform"><small>${error ? "Liderlik tablosuna şu an ulaşılamıyor." : "Puan liderlik tablosuna kaydedilemedi."}</small></div>`;
    };
    if (await L().adGetir()) gonder(); else L().adFormu(kutu, gonder);
  }
  async function liderlik(){
    if (window.oyunlarAc) { if (typeof saat !== "undefined") clearInterval(saat); oyun = null; return sayfaAc("oyunlar"), oyunlarAc(true); } // tek liderlik tablosu: Oyunlar
    clearInterval(saat); oyun = null;
    $("kmAlan").innerHTML = `<div class="kv-lider"><div class="kv-lbas km-lbas"><div style="font-size:2.4rem">🏅</div><h2>Liderlik Tablosu</h2><p>Kelime Merdiveni'nin en iyileri</p></div>
      <div class="kv-sekme"><button class="${liderSekme ? "" : "aktif"}" data-kms="0">📅 Bu hafta</button><button class="${liderSekme ? "aktif" : ""}" data-kms="1">🏆 Tüm zamanlar</button></div>
      <div id="kmLListe"><div class="kv-lbos">Yükleniyor…</div></div><div id="kmLAd"></div>
      <div class="kv-dugmeler"><button class="btn ana" id="kmLOyna">▶ Oyna</button><button class="btn" id="kmLGeri">◀ Geri</button></div></div>`;
    $("kmLOyna").onclick = basla; $("kmLGeri").onclick = giris;
    document.querySelectorAll("[data-kms]").forEach(b => b.onclick = () => { liderSekme = b.dataset.kms === "1"; liderlik(); });
    if (!sb() || !L()) { $("kmLListe").innerHTML = `<div class="kv-lbos">Liderlik tablosu için internet bağlantısı gerekli.</div>`; return; }
    const [{ data, error }, ad] = await Promise.all([sb().rpc("kelime_merdiveni_liderlik", { p_tum: liderSekme }), L().adGetir()]);
    if (!$("kmLListe")) return;
    if (error) { $("kmLListe").innerHTML = `<div class="kv-lbos">Liderlik tablosu şu an yüklenemedi. Biraz sonra tekrar dene.</div>`; return; }
    const madalya = s => s === 1 ? "🥇" : s === 2 ? "🥈" : s === 3 ? "🥉" : s;
    const ilk = (data || []).filter(x => x.sira <= 20), ben = (data || []).find(x => x.ben && x.sira > 20);
    $("kmLListe").innerHTML = ilk.length
      ? ilk.map(x => `<div class="kv-lsatir${x.ben ? " ben" : ""}${x.sira <= 3 ? " ust" : ""}"><span class="kv-lsira">${madalya(x.sira)}</span><span class="kv-lad">${kac(x.ad)}${x.ben ? " (sen)" : ""}</span><b>${pBicim(x.puan)}</b></div>`).join("")
        + (ben ? `<div class="kv-lara">⋯</div><div class="kv-lsatir ben"><span class="kv-lsira">${ben.sira}</span><span class="kv-lad">${kac(ben.ad)} (sen)</span><b>${pBicim(ben.puan)}</b></div>` : "")
      : `<div class="kv-lbos">${liderSekme ? "Henüz kimse puan almadı." : "Bu hafta henüz kimse oynamadı."} İlk sen ol! 🚀</div>`;
    const adKutu = $("kmLAd");
    if (ad) { adKutu.innerHTML = `<div class="kv-adim">Takma adın: <b>${kac(ad)}</b> <button class="kv-link" id="kmAdDegis">✏️ değiştir</button></div>`; $("kmAdDegis").onclick = () => L().adFormu(adKutu, liderlik); }
    else L().adFormu(adKutu, liderlik);
  }

  window.merdivenAc = () => { if (!oyun) giris(); };
  window.merdivenDur = () => { if (oyun) { clearInterval(saat); oyun = null; } };
})();
