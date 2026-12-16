// --- Oyunlar: tek "oyun puanı" ve tek liderlik tablosu ---
// Her oyunun kendi puanı oyunun içinde kalır. Oyun bitince bu puan, oyunun zorluğuna göre "oyun puanı"na çevrilir.
// Bir oyunluk en yüksek oyun puanları (toplamı 1.000.000). Yeni oyun eklenirse burası ve supabase/oyun_puani.sql güncellenir.
(function(){
  const OYUN = {
    merdiven: { ad: "Kelime Merdiveni", ikon: "🪜", tavan: 300000, hamTavan: 100000 },
    cengel:   { ad: "Çengel Bulmaca",   ikon: "🧩", tavan: 200000, hamTavan: 1 },
    harf:     { ad: "Harf Çemberi",     ikon: "🔠", tavan: 200000, hamTavan: 2600 },
    kavi:     { ad: "Kelime Avı",       ikon: "🔤", tavan: 150000, hamTavan: 7900 },
    yakala:   { ad: "Kelime Yakala",    ikon: "🎯", tavan: 150000, hamTavan: 3000 }
  };
  // Zorluk çarpanı: en zor seviye 1
  const ZORLUK = { A1: .5, A2: .6, B1: .75, B2: .9, C1: 1, hepsi: .8, kolay: .5, orta: 1 };
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const bicim = n => Number(n || 0).toLocaleString("tr");
  const sb = () => window.gmSb;
  let liderSekme = false;

  // ham: oyunun kendi puanı; sv: seviye (varsa)
  function hesapla(oyun, ham, sv){
    const o = OYUN[oyun]; if (!o || !(ham > 0)) return 0;
    const z = sv in ZORLUK ? ZORLUK[sv] : 1;
    return Math.min(o.tavan, Math.round(o.tavan * Math.min(1, ham / o.hamTavan) * z / 10) * 10);
  }

  // Oyun bitince çağrılır: puanı hesaplar, sunucuya ekler, sonucu kutuya yazar
  async function ekle(oyun, ham, sv, kutu){
    const p = hesapla(oyun, ham, sv);
    if (!p || !kutu) return p;
    const yerel = depo.al("oyunPuani", 0); depo.koy("oyunPuani", yerel + p);
    const yaz = (html) => { kutu.innerHTML = `<div class="kv-adform op-kazanc"><b>⭐ +${bicim(p)} oyun puanı</b>${html ? `<small>${html}</small>` : ""}</div>`; };
    yaz("Liderlik tablosuna ekleniyor…");
    if (!sb() || !window.gmLider) return yaz("Liderlik tablosu için internet bağlantısı gerekli."), p;
    const gonder = async () => {
      const { data, error } = await sb().rpc("oyun_puani_ekle", { p_oyun: oyun, p_puan: p });
      yaz(error ? "Liderlik tablosuna şu an ulaşılamıyor." : data === "tamam" ? `<b>${kac(gmLider.adi() || "")}</b> adıyla Oyunlar liderlik tablosuna eklendi.` : data === "hizli" ? "Çok hızlı oynadın, bu tur tabloya eklenmedi." : "Liderlik tablosuna eklenemedi.");
    };
    const ad = await gmLider.adGetir();
    if (ad) gonder(); else gmLider.adFormu(kutu, gonder);
    return p;
  }

  async function liderlik(){
    const alan = $("opLider"); if (!alan) return;
    alan.innerHTML = `<div class="kv-sekme"><button class="${liderSekme ? "" : "aktif"}" data-ops="0">📅 Bu hafta</button><button class="${liderSekme ? "aktif" : ""}" data-ops="1">🏆 Tüm zamanlar</button></div>
      <div id="opLListe"><div class="kv-lbos">Yükleniyor…</div></div><div id="opLAd"></div>`;
    alan.querySelectorAll("[data-ops]").forEach(b => b.onclick = () => { liderSekme = b.dataset.ops === "1"; liderlik(); });
    if (!sb() || !window.gmLider) { $("opHafta").textContent = $("opTum").textContent = "–"; $("opLListe").innerHTML = `<div class="kv-lbos">Liderlik tablosu için internet bağlantısı gerekli.</div>`; return; }
    const [{ data, error }, ad, ben] = await Promise.all([sb().rpc("oyun_liderlik", { p_tum: liderSekme }), gmLider.adGetir(), sb().rpc("oyun_puanim")]);
    if (!$("opLListe")) return;
    if (ben.error) { $("opHafta").textContent = "–"; $("opTum").textContent = "–"; }
    if (!ben.error && ben.data && ben.data[0]) { $("opHafta").textContent = bicim(ben.data[0].bu_hafta); $("opTum").textContent = bicim(ben.data[0].tum); }
    if (error) { $("opLListe").innerHTML = `<div class="kv-lbos">Liderlik tablosu şu an yüklenemedi. Biraz sonra tekrar dene.</div>`; return; }
    const madalya = s => s === 1 ? "🥇" : s === 2 ? "🥈" : s === 3 ? "🥉" : s;
    const ilk = (data || []).filter(x => x.sira <= 20), benSatir = (data || []).find(x => x.ben && x.sira > 20);
    $("opLListe").innerHTML = ilk.length
      ? ilk.map(x => `<div class="kv-lsatir${x.ben ? " ben" : ""}${x.sira <= 3 ? " ust" : ""}"><span class="kv-lsira">${madalya(x.sira)}</span><span class="kv-lad">${kac(x.ad)}${x.ben ? " (sen)" : ""}</span><b>${bicim(x.puan)}</b></div>`).join("")
        + (benSatir ? `<div class="kv-lara">⋯</div><div class="kv-lsatir ben"><span class="kv-lsira">${benSatir.sira}</span><span class="kv-lad">${kac(benSatir.ad)} (sen)</span><b>${bicim(benSatir.puan)}</b></div>` : "")
      : `<div class="kv-lbos">${liderSekme ? "Henüz kimse oyun puanı almadı." : "Bu hafta henüz kimse oynamadı."} İlk sen ol! 🚀</div>`;
    const adKutu = $("opLAd");
    if (ad) { adKutu.innerHTML = `<div class="kv-adim">Takma adın: <b>${kac(ad)}</b> <button class="kv-link" id="opAdDegis">✏️ değiştir</button></div>`; $("opAdDegis").onclick = () => gmLider.adFormu(adKutu, liderlik); }
    else gmLider.adFormu(adKutu, liderlik);
  }

  function puanTablosu(){
    const sat = (k, alt) => `<tr><td>${OYUN[k].ikon} ${OYUN[k].ad}<small>${alt}</small></td><td>${bicim(OYUN[k].tavan)}</td></tr>`;
    return `<details class="op-nasil"><summary>⭐ Oyun puanı nasıl kazanılır?</summary>
      <p>Her oyunun sonunda, ne kadar iyi oynadığına ve seçtiğin seviyenin zorluğuna göre oyun puanı kazanırsın. Kazandığın puanlar toplanır.</p>
      <table><tr><th>Oyun</th><th>Bir oyunda en çok</th></tr>
      ${sat("merdiven", "Basamak yükseldikçe artar")}${sat("cengel", "A1 en az, C1 en çok; açılan harf puanı düşürür")}${sat("harf", "Orta, Kolay'ın 2 katı")}${sat("kavi", "Bildiğin kelimelerin değeri")}${sat("yakala", "A1 en az, C1 en çok")}
      <tr class="op-top"><td>Toplam</td><td>1.000.000</td></tr></table></details>`;
  }

  window.oyunPuani = { ekle, hesapla, OYUN };
  window.oyunlarAc = (liderGoster) => {
    if (!$("opUst").dataset.kuruldu) { $("opUst").dataset.kuruldu = 1; $("opNasil").innerHTML = puanTablosu(); }
    $("opHafta").textContent = "…"; $("opTum").textContent = "…";
    liderlik();
    if (liderGoster) setTimeout(() => $("opLiderBas").scrollIntoView({ behavior: "smooth", block: "start" }), 150);
  };
})();
