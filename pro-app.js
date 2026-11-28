// --- Pro Plus: bölüm menüsü ve Cümle Pratiği (yazarak cevap) ---
// Kayıt: gm_cumle = { "İngilizce cümle": { d: doğru (0-3), n: sonraki tekrar, w: 1 = son cevap yanlış, y: toplam yanlış } }
// Bir cümle 3 kez, farklı zamanlarda (bugün / +1 gün / +3 gün) doğru yazılınca tamamlanır.
// Aynı anlama gelen her çeviri kabul edilir: PRO_ALT listesi + kısaltmalar + eş anlamlı kelimeler + tek harflik yazım hatası.
(function(){
  const GUN = 864e5, ARALIK = [0, GUN, 3 * GUN], HEDEF = 3;
  const ALT = typeof PRO_ALT !== "undefined" ? PRO_ALT : {};
  const liste = PRO_CUMLE.map(([ifTr, ifEn, tr, en]) => ({ ifTr, ifEn, tr, en, kabul: [en, ...(ALT[en] || [])] }));
  let kayit = depo.al("cumle", {}), mod = "normal", soru = null;
  const sakla = () => depo.koy("cumle", kayit);
  const tamam = c => kayit[c.en] && kayit[c.en].d >= HEDEF;
  const vadeli = c => { const s = kayit[c.en]; return s && !s.w && s.d > 0 && s.d < HEDEF && s.n <= Date.now(); };
  const yanlislar = () => liste.filter(c => kayit[c.en] && kayit[c.en].w);

  // --- cevap karşılaştırma ---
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
    "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten", "11": "eleven", "12": "twelve", "100": "a hundred" };
  function bicimler(metin){
    let s = String(metin || "").replace(/[İIı]/g, "i").toLowerCase().replace(/[’‘`´]/g, "'");
    for (const [r, y] of EK_KISALTMA) s = s.replace(r, y);
    const s2 = s.includes("'S") ? [s.replace(/'S/g, "is"), s.replace(/'S/g, "has")] : [s];
    return s2.map(x => sadelestir(x).split(" ").map(k => ES[k] || k).join(" ").replace(/\bnon stop\b/g, "nonstop")).map(esnet);
  }
  function karsilastir(c, yazilan){
    const y = bicimler(yazilan);
    for (const k of c.kabul) if (bicimler(k).some(b => y.includes(b))) return { durum: "dogru", eslesen: k };
    for (const k of c.kabul) for (const b of bicimler(k)) for (const x of y) {
      if (kucukYazimHatasi(b, x, b.length >= 30 ? 2 : 1)) return { durum: "yazim", eslesen: k };
    }
    for (const k of c.kabul) for (const b of bicimler(k)) for (const x of y) if (kucukGramerFarki(b, x)) return { durum: "kucuk", eslesen: k };
    return { durum: "yanlis", eslesen: null };
  }
  window.proCumleKontrol = (en, yazilan) => karsilastir(liste.find(c => c.en === en), yazilan);

  // --- menü ---
  document.querySelectorAll("[data-pro]").forEach(b => b.onclick = () => {
    if (b.dataset.pro === "yakinda") { const e = b.querySelector("em"); e.textContent = "ÇOK YAKINDA 🚧"; setTimeout(() => e.textContent = "YAKINDA", 1500); return; }
    sayfaAc(b.dataset.pro);
  });

  function sec(){
    if (mod === "yanlis") { const y = yanlislar(); return y.length ? y[rastgele(y.length)] : null; }
    const v = liste.filter(vadeli), y = yanlislar(), yeni = liste.filter(c => !kayit[c.en]), r = Math.random();
    if (v.length && r < .5) return v[rastgele(v.length)];
    if (y.length && r < .75) return y[rastgele(y.length)];
    if (yeni.length) return yeni[0]; // yeni cümleler sırayla gelir: aynı ifadenin cümleleri art arda çalışılır
    if (v.length) return v[rastgele(v.length)];
    if (y.length) return y[rastgele(y.length)];
    const kalan = liste.filter(c => !tamam(c));
    const h = kalan.length ? kalan : liste;
    return h[rastgele(h.length)];
  }

  const noktalar = d => "●".repeat(Math.min(d, HEDEF)) + "○".repeat(Math.max(0, HEDEF - d));
  function ustCiz(){
    $("cVade").textContent = liste.filter(vadeli).length;
    $("cYanlisSay").textContent = yanlislar().length;
  }
  const bitti = () => !$("cSonraki").classList.contains("gizli");

  function yeni(){
    ustCiz();
    $("cSonuc").innerHTML = ""; $("cSonraki").classList.add("gizli"); $("cGoster").classList.remove("gizli");
    const g = $("cGir"); g.value = ""; g.className = ""; g.disabled = false; $("cKontrol").disabled = false;
    const c = sec();
    if (!c) {
      soru = null; $("cUyari").classList.add("gizli"); $("cIfade").textContent = ""; $("cIlerleme").textContent = "";
      $("cMetin").textContent = "🎉 Tekrar edilecek yanlış cümlen yok!";
      g.disabled = true; $("cKontrol").disabled = true; $("cpIpucuBtn").classList.add("gizli"); $("cpIpucu").innerHTML = ""; $("cGoster").classList.add("gizli");
      return;
    }
    soru = { c };
    const kel = c.en.replace(/[.?!]$/, "").split(" ").length;
    ipucuKur($("cpIpucu"), $("cpIpucuBtn"), [
      `<span class="iskelet">${iskelet(c.en, 0)}</span> <span class="soluk">(${kel} kelime)</span>`,
      `<span class="iskelet">${iskelet(c.en, Math.ceil(kel / 2))}</span>`,
    ]);
    $("cpIpucuBtn").classList.remove("gizli");
    const s = kayit[c.en];
    $("cIfade").textContent = `${c.ifTr} = ${c.ifEn}`;
    $("cMetin").textContent = c.tr;
    $("cIlerleme").textContent = s ? noktalar(s.d) : "";
    $("cUyari").classList.toggle("gizli", !(s && s.y > 0));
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
    const g = $("cGir"); g.className = ok ? "dogru" : "yanlis"; g.disabled = true; $("cKontrol").disabled = true;
    $("cIlerleme").textContent = noktalar(s.d);
    const gosterilen = ok ? sonuc.eslesen : c.en;
    const digerleri = c.kabul.filter(k => k !== gosterilen).slice(0, 3);
    const baslik = sonuc.durum === "dogru" ? "✅ Doğru!" : sonuc.durum === "yazim" ? "✅ Doğru, küçük bir yazım hatası var. Doğrusu:" : sonuc.durum === "kucuk" ? "✅ Doğru! Cümleyi başarıyla kurdun. Küçük bir not, en doğru hâli şöyle:" : (yazilan ? "❌ Doğru cevap:" : "💡 Cevap:");
    $("cSonuc").innerHTML = `<div class="ipucu kelime-ornek"><div class="kn">${baslik}</div><div class="orn">“${gosterilen}”</div>`
      + (digerleri.length ? `<div class="diger">Bunlar da doğru: ${digerleri.map(k => `<i>${k}</i>`).join(" · ")}</div>` : "")
      + `<div class="kn">${not}</div></div>`;
    $("cGoster").classList.add("gizli"); $("cpIpucuBtn").classList.add("gizli"); $("cSonraki").classList.remove("gizli");
    soyle(gosterilen, "en-US");
    ustCiz();
    $("cSonraki").focus(); // Enter ile sonraki cümleye geçilsin
  }

  $("cForm").onsubmit = e => {
    e.preventDefault();
    if (!soru || bitti()) return;
    const y = $("cGir").value.trim();
    if (!y) { $("cGir").focus(); return; }
    sonuclandir(karsilastir(soru.c, y), y);
  };
  $("cGoster").onclick = () => { if (soru && !bitti()) sonuclandir({ durum: "yanlis" }, ""); };
  $("cSonraki").onclick = yeni;
  $("cDinle").onclick = () => { if (soru) bitti() ? soyle(soru.c.en, "en-US") : soyle(soru.c.tr, "tr-TR"); };
  $("cYanlisBtn").onclick = () => { mod = mod === "yanlis" ? "normal" : "yanlis"; $("cYanlisBtn").classList.toggle("aktif", mod === "yanlis"); yeni(); };

  window.cumleSayfasi = () => { if (!soru) yeni(); else ustCiz(); };
})();
