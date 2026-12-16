// --- Uygulama animasyonları (app.js'den sonra yüklenir) ---
// Hareket azaltma açıksa hiçbiri çalışmaz.
(function(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate) return;
  const $ = id => document.getElementById(id);
  const yay = "cubic-bezier(.34,1.56,.64,1)";

  // ---------- 2) Plaka: çubuk "tık" diye otursun, yeni kelime yukarıdan düşsün, Türkçe harf harf yazılsın ----------
  let sonKelime = null, sonSatir = null, yazZaman = null;
  function trYaz(){
    const el = $("cTr"), metin = el.dataset.tam;
    clearInterval(yazZaman);
    let n = 0; el.textContent = "";
    yazZaman = setInterval(() => { n += 2; el.textContent = metin.slice(0, n); if (n >= metin.length) { clearInterval(yazZaman); el.textContent = metin; } }, 22);
  }
  function tik(){
    const c = $("cubuk"); if (!c) return;
    c.animate([{ transform: "scale(1)" }, { transform: "scale(1.08,.9)" }, { transform: "scale(1)" }], { duration: 260, delay: 120, easing: yay });
  }
  function dus(){
    const c = $("cubuk"); if (!c) return;
    c.animate([{ transform: "translateY(-120%) rotate(-4deg)", opacity: 0 }, { transform: "translateY(8%)", opacity: 1, offset: .7 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "ease-out" });
  }

  // ---------- 3) Kelimeler plakadan cümleye uçsun ----------
  let ucusVar = [];
  function kelimeleriUcur(){
    const en = $("cEn"), c = $("cubuk"); if (!en || !c) return;
    const metin = en.textContent; if (!metin) return;
    ucusVar.forEach(a => a.cancel()); ucusVar = [];
    en.innerHTML = metin.split(" ").map(k => `<span class="ucan">${k.replace(/[&<>]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[x]))}</span>`).join(" ");
    const cr = c.getBoundingClientRect(), cx = cr.left + cr.width / 2, cy = cr.top + cr.height / 2;
    [...en.children].forEach((s, i) => {
      const r = s.getBoundingClientRect(), dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2);
      ucusVar.push(s.animate([
        { transform: `translate(${dx}px,${dy}px) scale(.4)`, opacity: 0 },
        { opacity: 1, offset: .3 },
        { transform: "translate(0,-6px) scale(1.06)", offset: .85 },
        { transform: "none", opacity: 1 }
      ], { duration: 520, delay: i * 60, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" }));
    });
  }

  // ciz() ve satirGoster() sonrası: neyin değiştiğine göre canlandır
  let surukleniyor = false;
  document.addEventListener("pointerdown", e => { if (e.target.closest && e.target.closest(".cubuk")) surukleniyor = true; }, true);
  document.addEventListener("pointerup", () => { if (surukleniyor) { surukleniyor = false; setTimeout(kelimeleriUcur, 30); } }, true);
  document.addEventListener("pointercancel", () => { surukleniyor = false; }, true);
  function plakaSonrasi(){
    if ($("kutu").classList.contains("gizli")) return;
    const k = typeof durum !== "undefined" ? durum.plaka + "." + durum.kelime[durum.plaka] : null;
    const s = typeof durum !== "undefined" ? durum.satir : null;
    const tr = $("cTr"); tr.dataset.tam = tr.textContent;
    if (k !== sonKelime && sonKelime !== null) dus();
    else if (s !== sonSatir) tik();
    sonKelime = k; sonSatir = s;
    trYaz();
    if (!surukleniyor) kelimeleriUcur();
  }
  if (typeof ciz === "function") { const eski = ciz; ciz = function(){ const r = eski.apply(this, arguments); plakaSonrasi(); return r; }; }
  if (typeof satirGoster === "function") { const eski = satirGoster; satirGoster = function(){ const r = eski.apply(this, arguments); plakaSonrasi(); return r; }; }

  // ---------- 4) Seri ateşi ----------
  const ates = document.createElement("div"); ates.className = "seri-ates"; ates.setAttribute("aria-hidden", "true");
  ates.innerHTML = `<span class="alev">🔥</span><b></b>`; document.body.appendChild(ates);
  let oncekiSeri = 0;
  function seriBak(){
    const el = $("pSeri"); if (!el) return;
    const n = +el.textContent || 0, gorunur = !$("alistirma").classList.contains("gizli") && n >= 3;
    ates.classList.toggle("var", gorunur);
    ates.classList.toggle("buyuk", n >= 5);
    ates.querySelector("b").textContent = n >= 10 ? "Yanıyorsun!" : n;
    if (gorunur && n > oncekiSeri) {
      ates.animate([{ transform: "scale(.6)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 450, easing: yay });
      if (n === 10 || (n > 10 && n % 10 === 0)) {
        document.body.animate([{ transform: "none" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(-4px)" }, { transform: "translateX(3px)" }, { transform: "none" }], { duration: 420 });
        if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
      }
    }
    oncekiSeri = n;
  }
  const pS = $("pSeri"); if (pS) new MutationObserver(seriBak).observe(pS, { childList: true, characterData: true, subtree: true });

  // ---------- 5) Sayfa geçişi kayarak + Pratik yap parıltısı (jöle düğmeler CSS'te) ----------
  if (typeof sayfaGoster === "function") {
    const eski = sayfaGoster;
    sayfaGoster = function(s){
      const r = eski.apply(this, arguments);
      const el = $(s); if (el) el.animate([{ transform: "translateX(28px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 280, easing: "cubic-bezier(.2,.8,.3,1)" });
      seriBak();
      return r;
    };
  }

  // ---------- 6) Günlük hoş geldin ----------
  const bugun = new Date().toDateString();
  if (localStorage.getItem("gm_hosgeldin") !== bugun) {
    const ilk = !localStorage.getItem("gm_hosgeldin");
    localStorage.setItem("gm_hosgeldin", bugun);
    if (ilk) return plakaSonrasi(); // ilk girişte zaten "Hoş geldin" seviye ekranı var
    const p = document.createElement("div"); p.className = "hosgeldin";
    p.innerHTML = `<div class="hg-logo"><i class="k"></i><i class="m"></i><i class="s"></i></div><p>Bugün de geldin! 👋</p>`;
    document.body.appendChild(p);
    const kapat = () => { if (!p.isConnected) return; p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).onfinish = () => p.remove(); };
    p.onclick = kapat; setTimeout(kapat, 1900);
  }

  // ilk çizim
  plakaSonrasi();
})();
