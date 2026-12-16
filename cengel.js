// --- Pro Plus: Çengel Bulmaca ---
// Gazetelerdeki çengel bulmaca gibi: ipucu kutusunda kelimenin Türkçesi ve ok (→ sağa, ↓ aşağı) yazar, öğrenci İngilizcesini harf harf doldurur.
// Seviye: Başlangıç (A1, A2) ve İleri (B1, B2, C1). Bulmaca her seferinde o seviyenin kelimelerinden yeniden üretilir.
(function(){
  const G = 8, Y = 10;                       // ızgara: 8 sütun × 10 satır (telefona sığar)
  const SEVIYE = { baslangic: ["A1", "A2"], ileri: ["B1", "B2", "C1"] };
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let kayit = depo.al("cengel", {});         // { A1: çözülen bulmaca sayısı, ... }
  let sv = null, bul = null, secili = null, yon = "r";

  // Türkçe ipucunu kutuya sığacak kısa hâle getir: "yok, devamsız" → "yok"; parantezler atılır
  const kisa = tr => tr.replace(/\(.*?\)/g, "").split(/[,;/·]/)[0].trim();
  function havuz(s){
    const gor = new Set();
    return KELIMELER.filter(k => k.sv === s && /^[a-z]{3,7}$/.test(k.en) && kisa(k.tr).length >= 2 && kisa(k.tr).length <= 16 && !gor.has(k.en) && gor.add(k.en))
      .map(k => ({ en: k.en.toUpperCase(), tr: kisa(k.tr), tam: k.tr }));
  }

  // --- Üretici: kelimeleri kesiştirerek yerleştirir; her kelimenin başlangıcından bir önceki kare ipucu karesidir ---
  function uret(liste){
    const h = [...Array(Y)].map(() => Array(G).fill(null));
    const kelimeler = [], kullanilan = new Set(), ipuclari = new Set();
    const ici = (r, c) => r >= 0 && r < Y && c >= 0 && c < G;
    const harfMi = (r, c) => ici(r, c) && h[r][c] && h[r][c].t === "L";
    function uyar(w, r, c, d){
      const dr = d === "d" ? 1 : 0, dc = d === "r" ? 1 : 0;
      const ir = r - dr, ic = c - dc;                       // ipucu karesi
      if (!ici(ir, ic)) return -1;
      const ip = h[ir][ic];
      if (ip && (ip.t !== "C" || ip[d])) return -1;
      const sr = r + dr * w.en.length, sc = c + dc * w.en.length; // kelimeden sonraki kare harf olmamalı
      if (harfMi(sr, sc)) return -1;
      let kesisme = 0;
      for (let i = 0; i < w.en.length; i++) {
        const rr = r + dr * i, cc = c + dc * i;
        if (!ici(rr, cc)) return -1;
        const x = h[rr][cc];
        if (x) { if (x.t !== "L" || x.ch !== w.en[i] || x.k[d] != null) return -1; kesisme++; continue; }
        // yeni harfin yanları (kelimeye dik) boş olmalı; yoksa anlamsız harf dizileri oluşur
        if (harfMi(rr + dc, cc + dr) || harfMi(rr - dc, cc - dr)) return -1;
      }
      if (kesisme === w.en.length) return -1;
      return kesisme;
    }
    function koy(w, r, c, d){
      const dr = d === "d" ? 1 : 0, dc = d === "r" ? 1 : 0, ir = r - dr, ic = c - dc;
      h[ir][ic] = h[ir][ic] || { t: "C" };
      const k = { ...w, r, c, d, no: kelimeler.length };
      h[ir][ic][d] = k;
      for (let i = 0; i < w.en.length; i++) { const rr = r + dr * i, cc = c + dc * i; h[rr][cc] = h[rr][cc] || { t: "L", ch: w.en[i], k: {} }; h[rr][cc].k[d] = k.no; }
      kelimeler.push(k); kullanilan.add(w.en); ipuclari.add(w.tr);
    }
    const karisik = [...liste].sort(() => Math.random() - .5);
    // ilk kelime: sol üstten sağa
    const ilk = karisik.find(w => w.en.length <= G - 1 && w.en.length >= 5) || karisik[0];
    koy(ilk, 2 + rastgele(Y - 4), 1, "r");
    for (let deneme = 0; deneme < 2500 && kelimeler.length < 16; deneme++) {
      const w = karisik[rastgele(karisik.length)];
      if (kullanilan.has(w.en) || ipuclari.has(w.tr)) continue; // aynı ipucu iki kez olmasın ("almak" gibi)
      // var olan bir harfle kesişen tüm konumları dene, en çok kesişeni seç
      let en = null;
      for (let r = 0; r < Y; r++) for (let c = 0; c < G; c++) {
        const x = h[r][c]; if (!x || x.t !== "L") continue;
        for (let i = 0; i < w.en.length; i++) {
          if (w.en[i] !== x.ch) continue;
          for (const d of ["r", "d"]) {
            if (x.k[d] != null) continue;
            const sr = d === "d" ? r - i : r, sc = d === "r" ? c - i : c;
            const p = uyar(w, sr, sc, d);
            if (p > 0 && (!en || p > en.p)) en = { r: sr, c: sc, d, p };
          }
        }
      }
      if (en) koy(w, en.r, en.c, en.d);
    }
    return { h, kelimeler };
  }
  function enIyi(liste){
    let iyi = null;
    for (let i = 0; i < 25; i++) {
      const b = uret(liste);
      const dolu = b.h.flat().filter(Boolean).length;
      if (!iyi || b.kelimeler.length * 100 + dolu > iyi.kelimeler.length * 100 + iyi.dolu) { b.dolu = dolu; iyi = b; }
    }
    return iyi;
  }

  // --- Ekranlar ---
  function secimCiz(){
    $("cgAlan").innerHTML = `<p class="z-giris">Gazete bulmacası gibi: kutudaki Türkçe kelimenin İngilizcesini okun yönünde yaz. Seviyeni seç, bulmaca hazırlansın.</p>
      ${Object.entries({ baslangic: ["🌱 Başlangıç", "Temel kelimeler"], ileri: ["🌳 İleri", "Orta ve üst seviye kelimeler"] }).map(([k, [ad, alt]]) => `
        <div class="cg-seviye"><b>${ad}</b><small>${alt}</small>
          <div class="cg-svler">${SEVIYE[k].map(s => `<button class="btn" data-cgsv="${s}">${s}<small>${kayit[s] ? `✅ ${kayit[s]} çözüldü` : "Başla"}</small></button>`).join("")}</div>
        </div>`).join("")}`;
  }
  function yeniBulmaca(s){
    sv = s;
    const b = enIyi(havuz(s));
    bul = { ...b, gir: [...Array(Y)].map(() => Array(G).fill("")), yanlis: new Set(), bitti: false, acilan: 0 };
    const ilk = bul.kelimeler[0]; secili = [ilk.r, ilk.c]; yon = ilk.d;
    $("cgBaslik").textContent = `🧩 Çengel Bulmaca · ${s}`;
    bulmacaCiz();
  }
  function aktifKelime(){
    if (!secili) return null;
    const x = bul.h[secili[0]][secili[1]]; if (!x || x.t !== "L") return null;
    const no = x.k[yon] != null ? x.k[yon] : x.k[yon === "r" ? "d" : "r"];
    if (x.k[yon] == null) yon = yon === "r" ? "d" : "r";
    return bul.kelimeler[no];
  }
  function hucreleri(k){ return [...Array(k.en.length)].map((_, i) => [k.r + (k.d === "d" ? i : 0), k.c + (k.d === "r" ? i : 0)]); }
  function bulmacaCiz(){
    const k = aktifKelime(), aktif = new Set(k ? hucreleri(k).map(([r, c]) => r + "," + c) : []);
    let html = "";
    for (let r = 0; r < Y; r++) for (let c = 0; c < G; c++) {
      const x = bul.h[r][c];
      if (!x) { html += `<div class="cg-h cg-bos"></div>`; continue; }
      if (x.t === "C") {
        const ic = ["r", "d"].filter(d => x[d]).map(d => `<span class="${k && x[d] === k ? "aktif" : ""}" data-cgk="${x[d].no}">${kac(x[d].tr)}<i>${d === "r" ? "→" : "↓"}</i></span>`).join("");
        html += `<div class="cg-h cg-ip${x.r && x.d ? " iki" : ""}">${ic}</div>`; continue;
      }
      const g = bul.gir[r][c], sec = secili && secili[0] === r && secili[1] === c;
      html += `<div class="cg-h cg-harf${aktif.has(r + "," + c) ? " aktif" : ""}${sec ? " secili" : ""}${bul.yanlis.has(r + "," + c) ? " yanlis" : ""}${bul.bitti ? " tamam" : ""}" data-cgr="${r}" data-cgc="${c}">${g}</div>`;
    }
    $("cgIzgara").innerHTML = html;
    $("cgIpucu").innerHTML = k ? `<b>${k.d === "r" ? "→" : "↓"} ${kac(k.tam)}</b> <small>(${k.en.length} harf)</small>` : "";
    const cozulen = bul.kelimeler.filter(w => hucreleri(w).every(([r, c]) => bul.gir[r][c] === bul.h[r][c].ch)).length;
    $("cgDurum").textContent = `${cozulen} / ${bul.kelimeler.length} kelime`;
  }
  function ilerle(adim){
    const k = aktifKelime(); if (!k) return;
    const hs = hucreleri(k), i = hs.findIndex(([r, c]) => r === secili[0] && c === secili[1]);
    const j = Math.max(0, Math.min(hs.length - 1, i + adim)); secili = hs[j];
  }
  function bittiMi(){
    for (let r = 0; r < Y; r++) for (let c = 0; c < G; c++) { const x = bul.h[r][c]; if (x && x.t === "L" && bul.gir[r][c] !== x.ch) return false; }
    return true;
  }
  function harfYaz(ch){
    if (!bul || bul.bitti || !secili) return;
    const [r, c] = secili; bul.gir[r][c] = ch; bul.yanlis.delete(r + "," + c);
    // kelime tamamlandıysa İngilizcesini oku
    const k = aktifKelime();
    if (k && hucreleri(k).every(([rr, cc]) => bul.gir[rr][cc] === bul.h[rr][cc].ch)) soyle(k.en.toLowerCase(), "en-US");
    ilerle(1);
    if (bittiMi()) return bitir();
    bulmacaCiz();
  }
  function bitir(){
    bul.bitti = true; kayit[sv] = (kayit[sv] || 0) + 1; depo.koy("cengel", kayit);
    window.etkinlikSoru && etkinlikSoru(true);
    bulmacaCiz();
    $("cgSonuc").innerHTML = `<div class="cg-tebrik">🎉 Bulmacayı çözdün!${bul.acilan ? ` <small>(${bul.acilan} harf açtın)</small>` : ""}<button class="btn ana" id="cgYeni2">Yeni bulmaca ▶</button></div>`;
    const harfSay = bul.h.flat().filter(h => h && h.t === "L").length;
    if (window.oyunPuani) { $("cgSonuc").insertAdjacentHTML("beforeend", '<div id="cgGonder"></div>'); oyunPuani.ekle("cengel", Math.max(0, harfSay - bul.acilan) / harfSay, sv, $("cgGonder")); }
    $("cgYeni2").onclick = () => { $("cgSonuc").innerHTML = ""; yeniBulmaca(sv); };
    if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
  }
  function oyunAc(s){
    $("cgAlan").innerHTML = `<div class="cg-ust"><span id="cgDurum"></span><button class="btn" id="cgSeviye">◀ Seviye</button></div>
      <div class="cg-ipucu" id="cgIpucu"></div>
      <div class="cg-izgara" id="cgIzgara" style="--g:${G}"></div>
      <div id="cgSonuc"></div>
      <div class="cg-klavye" id="cgKlavye">${["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM⌫"].map(s => `<div>${[...s].map(h => `<button data-cgh="${h}">${h}</button>`).join("")}</div>`).join("")}</div>
      <div class="dugmeler cg-dug"><button class="btn" id="cgAc">💡 Harf aç</button><button class="btn" id="cgKontrol">✔️ Kontrol et</button><button class="btn" id="cgYeni">🔄 Yeni</button></div>`;
    $("cgSeviye").onclick = () => { bul = null; $("cgBaslik").textContent = "🧩 Çengel Bulmaca"; secimCiz(); };
    $("cgIzgara").onclick = e => {
      const h = e.target.closest("[data-cgr]"), ip = e.target.closest("[data-cgk]");
      if (ip) { const k = bul.kelimeler[+ip.dataset.cgk]; secili = [k.r, k.c]; yon = k.d; return bulmacaCiz(); }
      if (!h) return;
      const r = +h.dataset.cgr, c = +h.dataset.cgc;
      if (secili && secili[0] === r && secili[1] === c) yon = yon === "r" ? "d" : "r"; // aynı kareye tekrar dokununca yön değişir
      secili = [r, c]; bulmacaCiz();
    };
    $("cgKlavye").onclick = e => {
      const b = e.target.closest("[data-cgh]"); if (!b || !bul) return;
      if (b.dataset.cgh === "⌫") { if (!secili || bul.bitti) return; const [r, c] = secili; if (bul.gir[r][c]) bul.gir[r][c] = ""; else { ilerle(-1); bul.gir[secili[0]][secili[1]] = ""; } return bulmacaCiz(); }
      harfYaz(b.dataset.cgh);
    };
    $("cgAc").onclick = () => {
      if (!bul || bul.bitti || !secili) return;
      const [r, c] = secili; if (bul.gir[r][c] === bul.h[r][c].ch) return ilerle(1), bulmacaCiz();
      bul.acilan++; harfYaz(bul.h[r][c].ch);
    };
    $("cgKontrol").onclick = () => {
      if (!bul) return; bul.yanlis.clear();
      for (let r = 0; r < Y; r++) for (let c = 0; c < G; c++) { const x = bul.h[r][c]; if (x && x.t === "L" && bul.gir[r][c] && bul.gir[r][c] !== x.ch) bul.yanlis.add(r + "," + c); }
      bulmacaCiz();
      if (!bul.yanlis.size && window.gsap === undefined) $("cgIpucu").insertAdjacentHTML("beforeend", " <small>✅ Şu ana kadar hepsi doğru</small>");
    };
    $("cgYeni").onclick = () => { $("cgSonuc").innerHTML = ""; yeniBulmaca(sv); };
    yeniBulmaca(s);
  }
  // fiziksel klavye (bilgisayarda)
  document.addEventListener("keydown", e => {
    if (!bul || $("cengel").classList.contains("gizli")) return;
    if (/^[a-zA-Z]$/.test(e.key)) { harfYaz(e.key.toUpperCase()); e.preventDefault(); }
    else if (e.key === "Backspace") { $("cgKlavye").querySelector('[data-cgh="⌫"]').click(); e.preventDefault(); }
  });
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-cgsv]"); if (b) oyunAc(b.dataset.cgsv); });
  window.cengelAc = () => { if (!bul) { $("cgBaslik").textContent = "🧩 Çengel Bulmaca"; secimCiz(); } };
  window.cengelUret = s => enIyi(havuz(s)); // test için
})();
