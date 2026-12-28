// --- Kelime alıştırması (A1-A2-B1-B2-C1) ---
// Kayıt: gm_kelime = { "ingilizce": { d: doğru sayısı (0-3), q: tekrar sırası (soru numarası), w: 1 = son cevap yanlış, y: toplam yanlış } }
// gm_kelimeSay = şimdiye kadar cevaplanan kelime sorusu sayısı.
// Öğrenildi sayılmak için 3 kez, ARALIKLI doğru bilinmeli: her doğrudan sonra kelime rastgele 5-600 soru sonra tekrar gelir.
(function(){
  const HEDEF = 3, ARA_EN_AZ = 5, ARA_EN_COK = 600;
  let kayit = depo.al("kelime", {}), say = depo.al("kelimeSay", 0);
  const ara = () => ARA_EN_AZ + rastgele(ARA_EN_COK - ARA_EN_AZ + 1);
  // eski kayıtlarda (gün bazlı, q yok) kelime hemen tekrar sırasına girer
  const sirasiGeldi = s => (s.q == null ? 0 : s.q) <= say;
  let seviye = "hepsi", kmod = "normal", kSoru = null;
  const durumu = en => kayit[en] || null;
  const ogrenildi = en => (kayit[en] && kayit[en].d >= HEDEF);
  const sakla = () => depo.koy("kelime", kayit);

  // Ücretsiz sürüm: her seviyede (B1/B2/C1) sınırlı sayıda soru; dolan seviye havuzdan çıkar. Sayı kullanıcıya gösterilmez.
  const UCRETSIZ_KELIME = 20, uSay = depo.al("ucretsizPro", {});
  const seviyeDoldu = sv => window.UCRETSIZ && ((uSay.kelime || {})[sv] || 0) >= UCRETSIZ_KELIME;
  function havuz(){ return KELIMELER.filter(k => (seviye === "hepsi" || k.sv === seviye) && !seviyeDoldu(k.sv)); }
  const yanlisListesi = () => havuz().filter(k => kayit[k.en] && kayit[k.en].w);

  // Yeni, vadesi gelen ve yanlış kelime kalmadıysa: tekrarı en yakın olan öne alınır ve sırası gelmiş sayılır.
  // (Yoksa doğru cevap sayaca işlenmez, kelime "öğrenildi"ye geçmeden sorulup durur.) Az önce sorulan mümkünse atlanır.
  function oneAl(kalan){
    const once = kSoru && kSoru.k, aday = kalan.length > 1 ? kalan.filter(x => x !== once) : kalan;
    const x = aday.reduce((a, b) => (kayit[b.en].q || 0) < (kayit[a.en].q || 0) ? b : a);
    kayit[x.en].q = say;
    return x;
  }
  function sec(){
    const p = havuz();
    if (kmod === "yanlis") { const y = yanlisListesi(); return y.length ? y[rastgele(y.length)] : null; }
    const vadesi = p.filter(k => { const s = kayit[k.en]; return s && !s.w && s.d > 0 && s.d < HEDEF && sirasiGeldi(s); });
    const yanlis = p.filter(k => kayit[k.en] && kayit[k.en].w);
    const yeni = p.filter(k => !kayit[k.en]);
    const r = Math.random();
    if (vadesi.length && r < .5) return vadesi[rastgele(vadesi.length)];
    if (yanlis.length && r < .75) return yanlis[rastgele(yanlis.length)];
    if (yeni.length) return yeni[rastgele(yeni.length)];
    if (vadesi.length) return vadesi[rastgele(vadesi.length)];
    if (yanlis.length) return yanlis[rastgele(yanlis.length)];
    const kalan = p.filter(k => !ogrenildi(k.en));
    return kalan.length ? oneAl(kalan) : p[rastgele(p.length)];
  }

  // anlamı çakışan şık olmasın ("ikna etmek" gibi)
  const parcalar = tr => tr.toLocaleLowerCase("tr").replace(/\(.*?\)/g, "").split(",").map(s => s.trim()).filter(Boolean);
  function celdiriciler(k){
    const benim = new Set(parcalar(k.tr));
    const uygunMu = x => x.en !== k.en && !parcalar(x.tr).some(p => benim.has(p));
    let aday = KELIMELER.filter(x => x.sv === k.sv && uygunMu(x));
    if (aday.length < 3) aday = KELIMELER.filter(uygunMu);
    const sonuc = [];
    while (sonuc.length < 3 && aday.length) sonuc.push(aday.splice(rastgele(aday.length), 1)[0]);
    return sonuc;
  }

  const noktalar = d => "●".repeat(Math.min(d, HEDEF)) + "○".repeat(Math.max(0, HEDEF - d));
  function ustCiz(){
    const p = havuz(), bil = p.filter(k => ogrenildi(k.en)).length;
    const vade = p.filter(k => { const s = kayit[k.en]; return s && !s.w && s.d > 0 && s.d < HEDEF && sirasiGeldi(s); }).length;
    $("kOgren").textContent = `${bil} / ${p.length}`;
    $("kVade").textContent = vade;
    // yolda: en az bir kez doğru bilinmiş ama henüz 3/3 olmamış kelimeler (öğrenci emeğinin boşa gitmediğini görsün)
    $("kYolda").textContent = p.filter(k => { const s = kayit[k.en]; return s && !s.w && s.d > 0 && s.d < HEDEF; }).length;
    $("kYanlisSay").textContent = yanlisListesi().length;
    const renk = { A1: "#3f93bb", A2: "#7c3aed", B1: "#2a9d5c", B2: "#e09f1f", C1: "var(--kirmizi)" };
    $("kSvIlerleme").innerHTML = ["A1","A2","B1","B2","C1"].map(sv => {
      const liste = KELIMELER.filter(x => x.sv === sv), b = liste.filter(x => ogrenildi(x.en)).length;
      return `<div><b>${sv}</b> ${b} / ${liste.length}<i><span style="width:${b / liste.length * 100}%;background:${renk[sv]}"></span></i></div>`;
    }).join("");
  }

  function yeniKelime(){
    ustCiz();
    $("kSonuc").innerHTML = ""; $("kSonraki").classList.add("gizli");
    const k = sec();
    if (!k && kmod !== "yanlis" && window.UCRETSIZ) {
      kSoru = null; $("kUyari").classList.add("gizli"); $("kSeviye").textContent = ""; $("kIlerleme").textContent = "";
      $("kMetin").textContent = "🔒 Ücretsiz kelime pratiğin bu seviyede tamamlandı";
      $("kSec").innerHTML = `<div class="bos">Diğer seviyeleri deneyebilir ya da tam sürüme geçip 3.000+ kelimenin hepsiyle çalışabilirsin.<br><br><button class="btn ana" id="kYukselt">⭐ Tam sürüme geç</button></div>`;
      $("kYukselt").onclick = () => window.yukseltAc && yukseltAc("Kelime Ezberle'nin tamamı tam sürümde açılır.");
      return;
    }
    if (!k) {
      kSoru = null;
      $("kUyari").classList.add("gizli"); $("kSeviye").textContent = "";
      $("kMetin").textContent = "🎉 Tekrar edilecek yanlış kelimen yok!";
      $("kSec").innerHTML = `<div class="bos">Yanlış yaptığın kelimeler buraya gelir. Doğru bildikçe listeden çıkar.</div>`;
      return;
    }
    const s = durumu(k.en);
    const sec4 = [k, ...celdiriciler(k)].sort(() => Math.random() - .5);
    kSoru = { k, sec4 };
    $("kSeviye").textContent = k.sv;
    $("kSeviye").className = "sv sv-" + k.sv;
    $("kMetin").textContent = k.tr;
    $("kIlerleme").textContent = s ? noktalar(s.d) : "";
    $("kUyari").classList.toggle("gizli", !(s && s.y > 0));
    $("kSec").innerHTML = sec4.map((x, i) => `<button data-i="${i}">${x.en}</button>`).join("");
  }

  $("kSec").onclick = e => {
    const b = e.target.closest("button"); if (!b || !kSoru || !$("kSonraki").classList.contains("gizli")) return;
    const k = kSoru.k, x = kSoru.sec4[+b.dataset.i], ok = x.en === k.en;
    say++; depo.koy("kelimeSay", say);
    [...$("kSec").children].forEach((el, i) => { if (kSoru.sec4[i].en === k.en) el.classList.add("dogru"); });
    const s = kayit[k.en] || (kayit[k.en] = { d: 0, q: 0, w: 0, y: 0 });
    let not = "";
    if (ok) {
      if (s.w) { s.w = 0; s.d = 1; s.q = say + ara(); not = "Yanlışlar listenden çıktı. İleride rastgele bir anda tekrar karşına çıkacak."; }
      else if (s.d === 0 || sirasiGeldi(s)) {
        s.d++;
        if (s.d >= HEDEF) not = "🏆 Bu kelimeyi öğrendin!";
        else { s.q = say + ara(); not = "İleride rastgele bir anda tekrar karşına çıkacak."; }
      } else not = "Güzel! Sayaç, kelime sırası gelip tekrar karşına çıktığında artar.";
    } else {
      b.classList.add("yanlis");
      s.d = 0; s.w = 1; s.y++; s.q = say;
      not = "Yanlışlar listene eklendi. Öğrenildi sayılması için baştan 3 kez doğru bilmelisin.";
      if (navigator.vibrate) navigator.vibrate(120);
    }
    sakla(); window.etkinlikSoru && etkinlikSoru(ok);
    if (window.UCRETSIZ) { const ks = uSay.kelime || (uSay.kelime = {}); ks[k.sv] = (ks[k.sv] || 0) + 1; depo.koy("ucretsizPro", uSay); }
    $("kIlerleme").textContent = noktalar(s.d);
    $("kSonuc").innerHTML = `<div class="ipucu kelime-ornek"><b>${k.en}</b> = ${k.tr}<div class="orn">“${k.ornEn}”</div><small>${k.ornTr}</small><div class="kn">${ok ? "✅" : "❌"} ${not}</div></div>`;
    soyle(k.en, "en-US");
    $("kSonraki").classList.remove("gizli");
    ustCiz();
    if (ok) { const n = depo.al("kelimeDogru", 0) + 1; depo.koy("kelimeDogru", n); motivasyon(n, "10 kelimeyi daha doğru bildin"); } // her 10 doğruda (app.js)
  };
  $("kSonraki").onclick = yeniKelime;
  // Cevaplamadan önce Türkçe soruyu okur (cevabı söylemesin); cevaptan sonra İngilizce kelimeyi okur.
  $("kDinle").onclick = () => {
    if (!kSoru) return;
    const cevaplandi = !$("kSonraki").classList.contains("gizli");
    cevaplandi ? soyle(kSoru.k.en, "en-US") : soyle(kSoru.k.tr, "tr-TR");
  };
  document.querySelectorAll("[data-sv]").forEach(b => b.onclick = () => {
    seviye = b.dataset.sv; kmod = "normal";
    document.querySelectorAll("[data-sv]").forEach(x => x.classList.toggle("aktif", x === b));
    $("kYanlisBtn").classList.remove("aktif");
    yeniKelime();
  });
  $("kYanlisBtn").onclick = () => {
    kmod = kmod === "yanlis" ? "normal" : "yanlis";
    $("kYanlisBtn").classList.toggle("aktif", kmod === "yanlis");
    yeniKelime();
  };

  // --- ilk girişte bir kez çıkan "Önemli!" penceresi ---
  function onemliAc(){ $("kOnemli").classList.remove("kapan"); }
  $("kOnemliKapat").onclick = () => { $("kOnemli").classList.add("kapan"); depo.koy("kelimeBilgi", true); };
  $("kBilgiBtn").onclick = onemliAc;

  window.kelimeSayfasi = () => {
    if (!depo.al("kelimeBilgi", false)) onemliAc();
    if (!kSoru) yeniKelime(); else ustCiz();
  };
})();
