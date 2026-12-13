// --- Seviye seçimi: Çocuklara Özel / Gramermatik Orijinal / Gramermatik Pro Plus ---
// Seçilen seviye gm_seviye anahtarında tutulur ve buluta kaydedilir. Her seviyenin ilerlemesi ayrıdır; seviye değiştirmek hiçbir şey silmez.
(function(){
  const AD = { cocuk: "Çocuklara Özel", orijinal: "Gramermatik Orijinal", pro: "Gramermatik Pro Plus" };
  const SAYFA = { cocuk: "cocuk", orijinal: "kutu", pro: "pro" };
  const COCUK_ACIK = false; // Çocuklara Özel askıda: kimseye görünmez, kayıtlı yıldızlar silinmez (index.html [data-cocuk] ile birlikte)
  let hedef = null, karsilandi = false;

  // ücretsiz sürümde Orijinal ve Pro Plus açık (Pro Plus'ta yalnız birkaç bölüm, bkz. pro-app.js ACIK_PRO); Çocuklara Özel Yükselt penceresini açar
  const KILITLI_AD = { cocuk: "Çocuklara Özel", pro: "Gramermatik Pro Plus" };
  const kilitli = sv => window.UCRETSIZ && sv === "cocuk";
  if (window.UCRETSIZ) document.querySelectorAll('[data-svsec="cocuk"] b,[data-svmenu="cocuk"]').forEach(b => b.insertAdjacentHTML("beforeend", " <em>🔒 Tam sürüm</em>"));
  if (window.UCRETSIZ) document.querySelectorAll('[data-svsec="pro"] b,[data-svmenu="pro"]').forEach(b => b.insertAdjacentHTML("beforeend", " <em>🎁 3 bölüm ücretsiz</em>"));
  const yukselt = sv => window.yukseltAc && yukseltAc(`${KILITLI_AD[sv]} tam sürümde açılır.`);

  function uygula(sv){
    if (kilitli(sv)) return yukselt(sv);
    depo.koy("seviye", sv);
    $("svSecim").classList.add("kapan");
    document.querySelector("main").classList.remove("bekle");
    $("yardim").classList.toggle("gizli", sv !== "orijinal");
    document.querySelectorAll("[data-svmenu]").forEach(b => b.classList.toggle("aktif", b.dataset.svmenu === sv));
    sayfaAc(SAYFA[sv]);
    if (sv === "orijinal" && !karsilandi) { karsilandi = true; orijinalKarsila(); }
  }

  document.querySelectorAll("[data-svsec]").forEach(b => b.onclick = () => uygula(b.dataset.svsec));

  const menu = $("svMenu");
  $("menuBtn").onclick = () => { $("bildirimYazi").classList.add("gizli"); menu.classList.remove("kapan"); };
  menu.onclick = e => { if (e.target === menu) menu.classList.add("kapan"); };
  document.querySelectorAll("[data-svmenu]").forEach(b => b.onclick = () => {
    menu.classList.add("kapan");
    if (b.dataset.svmenu === depo.al("seviye", null)) return;
    if (kilitli(b.dataset.svmenu)) return yukselt(b.dataset.svmenu);
    hedef = b.dataset.svmenu;
    $("svOnayMetin").innerHTML = `<b>${AD[hedef]}</b> seviyesine geçiş yapmak istiyor musun?`;
    $("svOnay").classList.remove("kapan");
  });
  const onayKapat = () => { $("svOnay").classList.add("kapan"); hedef = null; };
  $("svVazgec").onclick = onayKapat;
  $("svOnay").onclick = e => { if (e.target.id === "svOnay") onayKapat(); };
  $("svEvet").onclick = () => { const h = hedef; onayKapat(); if (h) uygula(h); };
  $("cikis3").onclick = e => window.cikisYap && cikisYap(e);

  const kayitli = depo.al("seviye", null);
  if (AD[kayitli] && !kilitli(kayitli) && (COCUK_ACIK || kayitli !== "cocuk")) uygula(kayitli); else { $("svSecim").classList.remove("kapan"); document.querySelector("main").classList.remove("bekle"); }
})();
