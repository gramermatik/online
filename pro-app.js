// --- Pro Plus: bölüm menüsü ve Cümle Pratiği ---
// Kayıt: gm_cumle = { "İngilizce cümle": { d: doğru (0-3), n: sonraki tekrar, w: 1 = son cevap yanlış, y: toplam yanlış } }
// Kelime bölümündeki gibi: 3 kez, farklı zamanlarda (bugün / +1 gün / +3 gün) doğru kurulunca öğrenildi sayılır.
(function(){
  const GUN = 864e5, ARALIK = [0, GUN, 3 * GUN], HEDEF = 3;
  const liste = PRO_CUMLE.map(([ifTr, ifEn, tr, en]) => ({ ifTr, ifEn, tr, en }));
  let kayit = depo.al("cumle", {}), mod = "normal", soru = null, secilen = [];
  const sakla = () => depo.koy("cumle", kayit);
  const ogrenildi = c => kayit[c.en] && kayit[c.en].d >= HEDEF;
  const vadeli = c => { const s = kayit[c.en]; return s && !s.w && s.d > 0 && s.d < HEDEF && s.n <= Date.now(); };
  const yanlislar = () => liste.filter(c => kayit[c.en] && kayit[c.en].w);
  const sade = t => t.toLowerCase().replace(/[.,!?;:]/g, "").replace(/\s+/g, " ").trim();
  const parcala = en => en.replace(/[.!?]$/, "").split(" ");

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
    if (yeni.length) return yeni[0]; // yeni cümleler sırayla gelir: ifadeler gruplu öğrenilir
    if (v.length) return v[rastgele(v.length)];
    if (y.length) return y[rastgele(y.length)];
    const kalan = liste.filter(c => !ogrenildi(c));
    const h = kalan.length ? kalan : liste;
    return h[rastgele(h.length)];
  }

  const noktalar = d => "●".repeat(Math.min(d, HEDEF)) + "○".repeat(Math.max(0, HEDEF - d));
  function ustCiz(){
    $("cOgren").textContent = `${liste.filter(ogrenildi).length} / ${liste.length}`;
    $("cVade").textContent = liste.filter(vadeli).length;
    $("cYanlisSay").textContent = yanlislar().length;
  }

  function kurulanCiz(){
    $("cKurulan").innerHTML = secilen.map(i => `<button class="parca" data-k="${i}">${soru.parca[i]}</button>`).join("");
    [...$("cParcalar").children].forEach(b => b.classList.toggle("kullanildi", secilen.includes(+b.dataset.i)));
    if (secilen.length === soru.parca.length) kontrol();
  }

  function yeni(){
    ustCiz();
    secilen = []; $("cSonuc").innerHTML = ""; $("cSonraki").classList.add("gizli"); $("cSil").classList.remove("gizli");
    $("cKurulan").className = "kurulan";
    const c = sec();
    if (!c) {
      soru = null; $("cUyari").classList.add("gizli"); $("cIfade").textContent = ""; $("cIlerleme").textContent = "";
      $("cMetin").textContent = "🎉 Tekrar edilecek yanlış cümlen yok!";
      $("cKurulan").innerHTML = ""; $("cParcalar").innerHTML = `<div class="bos">Yanlış kurduğun cümleler buraya gelir.</div>`;
      return;
    }
    const parca = parcala(c.en);
    const sira = parca.map((_, i) => i);
    do sira.sort(() => Math.random() - .5); while (parca.length > 2 && sira.every((x, i) => x === i));
    soru = { c, parca };
    const s = kayit[c.en];
    $("cIfade").textContent = `${c.ifTr} = ${c.ifEn}`;
    $("cMetin").textContent = c.tr;
    $("cIlerleme").textContent = s ? noktalar(s.d) : "";
    $("cUyari").classList.toggle("gizli", !(s && s.y > 0));
    $("cKurulan").innerHTML = "";
    $("cParcalar").innerHTML = sira.map(i => `<button class="parca" data-i="${i}">${parca[i]}</button>`).join("");
  }

  function kontrol(){
    const c = soru.c, ok = sade(secilen.map(i => soru.parca[i]).join(" ")) === sade(c.en), simdi = Date.now();
    const s = kayit[c.en] || (kayit[c.en] = { d: 0, n: 0, w: 0, y: 0 });
    let not;
    if (ok) {
      if (s.w) { s.w = 0; s.d = 1; s.n = simdi + GUN; not = "Yanlışlar listenden çıktı. 1 gün sonra tekrar sorulacak."; }
      else if (s.n <= simdi) { s.d++; if (s.d >= HEDEF) not = "🏆 Bu cümleyi öğrendin!"; else { s.n = simdi + ARALIK[s.d]; not = s.d === 1 ? "1 gün sonra tekrar sorulacak." : "3 gün sonra tekrar sorulacak."; } }
      else not = "Bugün zaten doğru kurdun; sayaç bir sonraki tekrarda artar.";
    } else {
      s.d = 0; s.w = 1; s.y++; s.n = simdi;
      not = "Yanlışlar listene eklendi.";
      if (navigator.vibrate) navigator.vibrate(120);
    }
    sakla();
    $("cKurulan").classList.add(ok ? "dogru" : "yanlis");
    $("cIlerleme").textContent = noktalar(s.d);
    $("cSonuc").innerHTML = `<div class="ipucu kelime-ornek"><div class="orn">“${c.en}”</div><small>${c.tr}</small><div class="kn">${ok ? "✅" : "❌"} ${not}</div></div>`;
    $("cSil").classList.add("gizli"); $("cSonraki").classList.remove("gizli");
    soyle(c.en, "en-US");
    ustCiz();
  }

  const bitti = () => !$("cSonraki").classList.contains("gizli");
  $("cParcalar").onclick = e => { const b = e.target.closest("[data-i]"); if (!b || !soru || bitti() || secilen.includes(+b.dataset.i)) return; secilen.push(+b.dataset.i); kurulanCiz(); };
  $("cKurulan").onclick = e => { const b = e.target.closest("[data-k]"); if (!b || bitti()) return; secilen.splice(secilen.indexOf(+b.dataset.k), 1); kurulanCiz(); };
  $("cSil").onclick = () => { if (soru && !bitti() && secilen.length) { secilen.pop(); kurulanCiz(); } };
  $("cSonraki").onclick = yeni;
  $("cDinle").onclick = () => { if (soru) bitti() ? soyle(soru.c.en, "en-US") : soyle(soru.c.tr, "tr-TR"); };
  $("cYanlisBtn").onclick = () => { mod = mod === "yanlis" ? "normal" : "yanlis"; $("cYanlisBtn").classList.toggle("aktif", mod === "yanlis"); yeni(); };

  window.cumleSayfasi = () => { if (!soru) yeni(); else ustCiz(); };
})();
