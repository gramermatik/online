// --- Mesajlar: öğrenci ↔ öğretmen yazışması + duyurular (sunucu: supabase/mesaj.sql) ---
// Sunucu tarafı kurulu değilse hiçbir şey görünmez. Yazmak için ömür boyu kod gerekir; ücretsiz hesap ve YouTube üyesi yalnız okur.
(function(){
  const sb = window.gmSb;
  if (!sb) return;
  const YAZAMAZ = window.UCRETSIZ || window.UYE; // yazmak ömür boyu sürüme özel
  const acik = () => !$("mesajlar").classList.contains("gizli");
  const kac = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
  const yukseltIste = () => window.yukseltAc && yukseltAc("Hocana soru sormak ömür boyu sürümde açılır.");
  let ekCumle = null, sonHal = "";

  async function rozet(){
    const { data, error } = await sb.rpc("mesaj_okunmamis");
    if (error || data == null) return;
    document.body.classList.add("mesaj-var");
    document.querySelectorAll(".msj-sayi").forEach(x => { x.textContent = data > 9 ? "9+" : data; x.classList.toggle("gizli", !data); });
  }

  const gunAd = d => { const f = Math.round((new Date().setHours(0,0,0,0) - new Date(d).setHours(0,0,0,0)) / 864e5); return f === 0 ? "Bugün" : f === 1 ? "Dün" : d.toLocaleDateString("tr", { day: "numeric", month: "long" }); };
  async function yukle(){
    const { data, error } = await sb.rpc("mesajlarim");
    if (error || !data) { if (!sonHal) $("msjListe").innerHTML = `<div class="bos">Mesajlar yüklenemedi. İnternet bağlantını kontrol et.</div>`; return; }
    const hal = JSON.stringify(data);
    if (hal !== sonHal) {
      sonHal = hal;
      let gun = "";
      $("msjListe").innerHTML = data.map(m => {
        const d = new Date(m.zaman), g = gunAd(d), bas = g !== gun ? `<div class="msj-gun">${gun = g}</div>` : "";
        return `${bas}<div class="msj ${m.tur}">${m.tur === "duyuru" ? "<b>📢 Duyuru</b>" : ""}${m.cumle ? `<q>${kac(m.cumle)}</q>` : ""}<span>${kac(m.metin)}</span><time>${d.toLocaleTimeString("tr", { hour: "2-digit", minute: "2-digit" })}</time></div>`;
      }).join("") || `<div class="bos">${YAZAMAZ ? "Henüz duyuru yok." : "Takıldığın bir yer mi var? Aşağıya yaz, hocan cevaplasın."}</div>`;
      const m = document.querySelector("main"); m.scrollTop = m.scrollHeight; // en yeni mesaj altta
    }
    if (acik() && !document.hidden) { await sb.rpc("mesaj_okudum"); rozet(); }
  }

  function ekCiz(){
    $("msjEk").classList.toggle("gizli", !ekCumle);
    $("msjEkMetin").textContent = ekCumle || "";
  }
  window.mesajSayfasi = () => { sonHal = ""; ekCiz(); yukle(); };
  window.hocayaSor = (en, tr) => {
    if (YAZAMAZ) return yukseltIste();
    ekCumle = `${en} (${tr})`.slice(0, 600);
    sayfaAc("mesajlar");
    $("msjGir").focus();
  };

  $("msjEkSil").onclick = () => { ekCumle = null; ekCiz(); };
  $("msjForm").classList.toggle("gizli", YAZAMAZ);
  $("msjNot").classList.toggle("gizli", YAZAMAZ);
  $("msjYukselt").classList.toggle("gizli", !YAZAMAZ);
  $("msjYukselt").onclick = yukseltIste;
  $("msjForm").onsubmit = async e => {
    e.preventDefault();
    const metin = $("msjGir").value.trim(), b = $("msjGonder");
    if (!metin || b.disabled) return;
    b.disabled = true; $("msjHata").textContent = "";
    const { data, error } = await sb.rpc("mesaj_gonder", { p_metin: metin, p_cumle: ekCumle });
    b.disabled = false;
    if (error || data !== "tamam") { $("msjHata").textContent = data === "cok_hizli" ? "Çok hızlı yazıyorsun, bir dakika sonra tekrar dene." : data === "erisim_yok" ? "Mesaj yazmak için erişim kodu gerekiyor." : "Gönderilemedi, tekrar dene."; return; }
    $("msjGir").value = ""; ekCumle = null; ekCiz(); yukle();
  };

  $("msjMenu").onclick = () => { $("svMenu").classList.add("kapan"); sayfaAc("mesajlar"); };
  $("msjGeri").onclick = () => yigin.length > 1 ? history.back() : sayfaAc(({ pro: "pro", cocuk: "cocuk" })[depo.al("seviye", "")] || "kutu");

  // bildirime dokununca mesajlar açılır (uygulama kapalıysa #mesajlar ile, açıksa sw.js'in mesajıyla)
  if (location.hash === "#mesajlar") { history.replaceState(history.state, "", location.pathname + location.search); sayfaAc("mesajlar"); }
  if (navigator.serviceWorker) navigator.serviceWorker.addEventListener("message", e => { if (e.data && e.data.gmGit === "mesajlar") { if (acik()) yukle(); else sayfaAc("mesajlar"); } });

  rozet();
  setInterval(() => { if (!document.hidden && acik()) yukle(); }, 15000);
  setInterval(() => { if (!document.hidden && !acik()) rozet(); }, 180000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) acik() ? yukle() : rozet(); });
})();
