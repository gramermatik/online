// --- Mesajlar: öğrenci ↔ öğretmen yazışması + duyurular (sunucu: supabase/mesaj.sql) ---
// Sunucu tarafı kurulu değilse hiçbir şey görünmez. Yazmak için kod gerekir; ücretsiz hesap yalnız duyuruları okur.
(function(){
  const sb = window.gmSb;
  if (!sb) return;
  const acik = () => !$("mesajlar").classList.contains("gizli");
  const kac = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
  const yukseltIste = () => window.yukseltAc && yukseltAc("Hocana soru sormak tam sürümde açılır.");
  let ekCumle = null, sonHal = "";

  async function rozet(){
    const { data, error } = await sb.rpc("mesaj_okunmamis");
    if (error || data == null) return;
    document.body.classList.add("mesaj-var");
    document.querySelectorAll(".msj-sayi").forEach(x => { x.textContent = data > 9 ? "9+" : data; x.classList.toggle("gizli", !data); });
    if (data && !acik()) bantBak(data);
  }

  // Uygulama açıkken yeni duyuru/mesaj ekranın üstünden iner (telefon bildirim izni gerekmez). Her mesaj bir kez gösterilir.
  const mesgul = () => document.hidden || document.getElementById("bpPencere") || ["kilit", "svSecim", "yukselt"].some(i => { const e = $(i); return e && !e.classList.contains("kapan") && !e.classList.contains("gizli"); }) || document.querySelector(".hosgeldin,.tasindi-arka,.msj-bant");
  async function bantBak(sayi){
    if (mesgul()) return; // bir sonraki yoklamada tekrar denenir
    const { data, error } = await sb.rpc("mesajlarim");
    if (error || !data || acik() || mesgul()) return;
    const m = data.filter(x => x.tur !== "ben").pop();
    if (!m || new Date(m.zaman) <= new Date(depo.al("mesajBant", 0))) return;
    depo.koy("mesajBant", m.zaman);
    const b = document.createElement("div");
    b.className = "msj-bant"; b.setAttribute("role", "status");
    b.innerHTML = `<button type="button" class="msj-bant-ac"><i>${m.tur === "duyuru" ? "📢" : "💬"}</i><span><b>Berkay Hoca${sayi > 1 ? ` · ${sayi} yeni mesaj` : ""}</b><small>${kac(m.metin)}</small></span></button><button type="button" class="msj-bant-kapat" aria-label="Kapat">✕</button>`;
    document.body.appendChild(b);
    const kapat = () => { b.classList.remove("in"); setTimeout(() => b.remove(), 350); };
    b.querySelector(".msj-bant-ac").onclick = () => { kapat(); sayfaAc("mesajlar"); };
    b.querySelector(".msj-bant-kapat").onclick = kapat;
    setTimeout(() => b.classList.add("in"), 30);
    setTimeout(kapat, 15000);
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
      }).join("") || `<div class="bos">${UCRETSIZ ? "Henüz duyuru yok." : "Takıldığın bir yer mi var? Aşağıya yaz, hocan cevaplasın."}</div>`;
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
    if (UCRETSIZ) return yukseltIste();
    ekCumle = `${en} (${tr})`.slice(0, 600);
    sayfaAc("mesajlar");
    $("msjGir").focus();
  };

  $("msjEkSil").onclick = () => { ekCumle = null; ekCiz(); };
  $("msjForm").classList.toggle("gizli", UCRETSIZ);
  $("msjNot").classList.toggle("gizli", UCRETSIZ);
  $("msjYukselt").classList.toggle("gizli", !UCRETSIZ);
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

  // Karşılama: uygulamada 1 dakika kalan öğrenciye Berkay Hoca'dan bir kez otomatik mesaj (supabase/karsilama.sql)
  const hesap = localStorage.getItem("gm_sahip");
  if (localStorage.getItem("gm_karsilandi") !== hesap) {
    let sn = 0;
    const saat = setInterval(async () => {
      if (document.hidden || (sn += 5) < 60) return; // yalnız ekrandayken geçen süre sayılır
      clearInterval(saat);
      const { data, error } = await sb.rpc("karsila");
      if (error || !data) return; // bir sonraki açılışta yeniden denenir
      localStorage.setItem("gm_karsilandi", hesap);
      if (data === "tamam") acik() ? yukle() : rozet();
    }, 5000);
  }

  rozet();
  setInterval(() => { if (!document.hidden && acik()) yukle(); }, 15000);
  setInterval(() => { if (!document.hidden && !acik()) rozet(); }, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) acik() ? yukle() : rozet(); });
})();
