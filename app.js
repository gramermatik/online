const $ = id => document.getElementById(id);
const RENK = {kirmizi:["#d62828","#a51c1c"],mavi:["#7cc6e8","#3f93bb"],sari:["#f4a72a","#c27a0e"],kirmizi2:["#d62828","#a51c1c"]};
const SINIF = {fiil:"k",sifat:"m",isim:"s",soru:"k"};
const depo = { al(k,d){try{const v=localStorage.getItem("gm_"+k);return v==null?d:JSON.parse(v)}catch(e){return d}}, koy(k,v){try{localStorage.setItem("gm_"+k,JSON.stringify(v))}catch(e){} if(window.bulutKaydet) bulutKaydet(); } };

let durum = depo.al("durum", {plaka:"fiil", satir:0, kelime:{fiil:0,sifat:0,isim:0,soru:0}});

// --- Ücretsiz sürüm (kodu olmayan hesap; window.UCRETSIZ bulut.js'de belirlenir) ---
// Her plakada listenin başındaki 10 kelime açık; pratikte toplam 100 cümle.
const UCRETSIZ = !!window.UCRETSIZ, ACIK_KELIME = 10, UCRETSIZ_PRATIK = 100;
const kelimeSayisi = k => UCRETSIZ ? Math.min(ACIK_KELIME, PLAKALAR[k].cubuk().length) : PLAKALAR[k].cubuk().length;
if (UCRETSIZ) Object.keys(durum.kelime).forEach(k => { if (durum.kelime[k] >= ACIK_KELIME) durum.kelime[k] = 0; });
let ucretsiz = depo.al("ucretsiz", {pratik:0});
const pratikBitti = () => UCRETSIZ && ucretsiz.pratik >= UCRETSIZ_PRATIK;
function ucretsizNotCiz(){
  const n = $("ucretsizNot"); if (!n) return;
  n.classList.toggle("gizli", !UCRETSIZ);
  if (!UCRETSIZ) return;
  const kalan = Math.max(0, UCRETSIZ_PRATIK - ucretsiz.pratik);
  n.innerHTML = kalan ? `🎁 Ücretsiz pratik hakkın: <b>${kalan}</b> / ${UCRETSIZ_PRATIK} cümle · ⭐ Yükselt` : `🔒 Ücretsiz ${UCRETSIZ_PRATIK} cümleni bitirdin · ⭐ Yükselt`;
}
// Öğretmen paneli için: günlük ve konu (plaka · satır) bazında doğru/yanlış sayıları. [doğru, yanlış]
function istatEkle(ok, a){
  const st = depo.al("istat", {gun:{}, konu:{}}), g = new Date().toLocaleDateString("sv");
  const p = PLAKALAR[a.k], konu = p ? p.ad + " · " + p.satirlar[a.s][0] : a.k;
  (st.gun[g] = st.gun[g] || [0,0])[ok ? 0 : 1]++;
  (st.konu[konu] = st.konu[konu] || [0,0])[ok ? 0 : 1]++;
  const gunler = Object.keys(st.gun).sort(); while(gunler.length > 90) delete st.gun[gunler.shift()];
  depo.koy("istat", st);
  etkinlikSoru(ok);
}
// Öğretmen paneli etkinlik çizelgesi: istat.etk = { "YYYY-MM-DD": [[başlangıç dakikası, sayfa, saniye, soru, doğru], ...] } (30 gün)
let etkSayfa = null, etkBas = 0, etkSoru = 0, etkDogru = 0;
function etkinlikKapat(){
  if(!etkSayfa) return;
  const sn = Math.round((Date.now() - etkBas) / 1000);
  if(sn >= 5 || etkSoru){
    const st = depo.al("istat", {gun:{}, konu:{}}), d = new Date(etkBas), g = d.toLocaleDateString("sv"), dk = d.getHours() * 60 + d.getMinutes();
    const etk = st.etk || (st.etk = {}), l = etk[g] || (etk[g] = []), son = l[l.length - 1];
    if(son && son[1] === etkSayfa && dk - (son[0] + Math.ceil(son[2] / 60)) <= 2){ son[2] += Math.min(sn, 1800); son[3] += etkSoru; son[4] += etkDogru; }
    else l.push([dk, etkSayfa, Math.min(sn, 1800), etkSoru, etkDogru]);
    const gunler = Object.keys(etk).sort(); while(gunler.length > 30) delete etk[gunler.shift()];
    depo.koy("istat", st);
  }
  etkBas = Date.now(); etkSoru = 0; etkDogru = 0;
}
function etkinlikBasla(s){ etkinlikKapat(); etkSayfa = s; etkBas = Date.now(); etkSoru = 0; etkDogru = 0; window.canliBildir && canliBildir(s); }
window.etkinlikSoru = ok => { etkSoru++; if(ok) etkDogru++; };
document.addEventListener("visibilitychange", () => { if(document.hidden){ etkinlikKapat(); window.bulutHemen && bulutHemen(); } else etkBas = Date.now(); });
addEventListener("pagehide", () => { etkinlikKapat(); window.bulutHemen && bulutHemen(); });
function pratikSay(){ if (!UCRETSIZ) return; ucretsiz.pratik++; depo.koy("ucretsiz", ucretsiz); ucretsizNotCiz(); }
const yukselt = sebep => window.yukseltAc && yukseltAc(sebep);
// (üst çubuktaki cümle sayısı kaldırıldı)

// --- ses ---
// Android uygulaması içinde telefonun kendi ses motoru (Capacitor eklentisi) kullanılır
const yerelSes = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.Plugins.TextToSpeech;
function soyle(metin, dil, hiz){
  const oran = hiz || (dil==="en-US" ? .9 : 1);
  if(yerelSes){
    yerelSes.stop().catch(()=>{}).finally(()=> yerelSes.speak({text:metin, lang:dil, rate: oran, category:"playback"}).catch(()=>{}));
    return;
  }
  if(!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(metin);
  u.lang = dil; u.rate = oran;
  const ses = speechSynthesis.getVoices().find(v=>v.lang.replace("_","-").startsWith(dil.slice(0,2)));
  if(ses) u.voice = ses;
  speechSynthesis.speak(u);
}

// --- kutu ---
function sekmeleriCiz(){
  $("sekmeler").innerHTML = Object.entries(PLAKALAR).map(([k,p]) =>
    `<button class="${SINIF[k]} ${k===durum.plaka?"aktif":""}" data-k="${k}">${p.ad}</button>`).join("");
}
$("sekmeler").onclick = e => { const k = e.target.dataset.k; if(!k) return; durum.plaka=k; durum.satir=Math.min(durum.satir, PLAKALAR[k].satirlar.length-1); ciz(); };

const gunlukHtml = g => g ? `💬 <span>${g.etiket}:</span> ${g.metin}` : "";
function gunlukGoster(){ const a = soruV.a, h = gunlukHtml(gunluk(a.k, a.s, PLAKALAR[a.k].cubuk()[a.w])); $("qGunluk").innerHTML = h; $("qGunluk").classList.toggle("gizli", !h); }
// Plakada kurulan farklı cümleler (plaka.satır.kelime). İlk açılıştaki cümle sayılmaz, her yeni kombinasyon bir kez sayılır.
const kurulan = new Set(depo.al("kurulan", []));
let sonKurulan = null;
function kurulanSay(k){
  if(sonKurulan !== null && k !== sonKurulan && !kurulan.has(k)){
    kurulan.add(k); depo.koy("kurulan", [...kurulan]); etkinlikSoru(true);
    const r = $("kurulanSay"); r.classList.remove("artti"); void r.offsetWidth; r.classList.add("artti");
  }
  sonKurulan = k;
  $("kurulanSay").innerHTML = `🧩 Kurduğun cümle: <b>${kurulan.size.toLocaleString("tr")}</b>`;
}
function ciz(){
  const p = PLAKALAR[durum.plaka], [r1,r2] = RENK[p.renk];
  document.documentElement.style.setProperty("--plaka", r1);
  document.documentElement.style.setProperty("--plaka-k", r2);
  sekmeleriCiz();
  const kelimeler = p.cubuk(), w = kelimeler[durum.kelime[durum.plaka]];
  if(!uygun(durum.plaka, durum.satir, w)) durum.satir = p.satirlar.findIndex((_,i)=>uygun(durum.plaka,i,w));
  const satirHtml = (i,t) => `<div class="satir ${i===durum.satir?"secili":""} ${uygun(durum.plaka,i,w)?"":"kapali"}" data-i="${i}">${t}</div>`;
  $("plaka").innerHTML =
    `<div class="sutun sol">${p.satirlar.map((r,i)=>satirHtml(i,r[0])).join("")}</div>
     <div class="yuva" style="--n:${p.satirlar.length}"><div class="cubuk" id="cubuk" style="--i:${durum.satir}">${w.en.replace(/^an? /,"").toLocaleUpperCase("en")}<small>${w.tr.toLocaleUpperCase("tr")}</small></div></div>
     <div class="sutun sag">${p.satirlar.map((r,i)=>satirHtml(i,r[1])).join("")}</div>`;
  $("cubukAd").textContent = `${w.en} · ${w.tr}`;
  const c = cumle(durum.plaka, durum.satir, w);
  $("cEn").textContent = c.en;
  $("cTr").textContent = c.tr;
  $("cGunluk").innerHTML = gunlukHtml(gunluk(durum.plaka, durum.satir, w));
  $("cIpucu").textContent = "💡 " + IPUCU[durum.plaka][durum.satir];
  kurulanSay(durum.plaka + "." + durum.satir + "." + durum.kelime[durum.plaka]);
  depo.koy("durum", durum);
  sigdir();
  ipucuOku();
}
// Sığmayan yazıyı (çubuk ve plaka satırları) taşana kadar küçült
function sigdir(){
  document.querySelectorAll("#cubuk, #cubuk small, .satir").forEach(e=>{
    e.style.fontSize = "";
    // sağa yaslı satırlarda (sol sütun) taşma sola doğru olur ve scrollWidth'e yansımaz;
    // ölçerken geçici olarak sola yaslayıp taşmayı görünür kıl
    const yasla = e.classList.contains("satir");
    if(yasla) e.style.justifyContent = "flex-start";
    e.style.whiteSpace = ""; e.style.lineHeight = "";
    const ilk = parseFloat(getComputedStyle(e).fontSize);
    let f = ilk;
    while(e.scrollWidth > e.clientWidth + 1 && f > 7){ f -= .5; e.style.fontSize = f + "px"; }
    // çok küçülmesi gereken uzun satırlar (WHICH ONE DO YOU gibi): küçültmek yerine iki satıra böl
    if(yasla && f < ilk * .8){
      e.style.whiteSpace = "normal"; e.style.lineHeight = "1.05"; f = ilk * .9; e.style.fontSize = f + "px";
      while((e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) && f > 7){ f -= .5; e.style.fontSize = f + "px"; }
    }
    if(yasla) e.style.justifyContent = "";
  });
}
window.addEventListener("resize", ()=>{ sigdir(); });
if(document.fonts) document.fonts.ready.then(sigdir); // yazı tipi yüklenince yeniden ölç
// plaka alanı: aşağıda gizli satır varsa "▼ kaydır" etiketi görünür
function ipucuOku(){ const a = $("plakaAlan"); $("asagi").classList.toggle("yok", a.scrollTop + a.clientHeight >= a.scrollHeight - 6); }
$("plakaAlan").addEventListener("scroll", ipucuOku, {passive:true});
window.addEventListener("resize", ipucuOku);
// --- Çubuğu parmakla yukarı/aşağı sürükleme (gerçek kutudaki gibi yuvada kaydırma) ---
let surukle = null, surukledi = false;
function satirGoster(i){
  // tüm plakayı yeniden çizmeden çubuğu ve cümleyi günceller (sürükleme bozulmasın)
  const p = PLAKALAR[durum.plaka], w = p.cubuk()[durum.kelime[durum.plaka]];
  durum.satir = i;
  document.querySelectorAll("#plaka .satir").forEach(el => el.classList.toggle("secili", +el.dataset.i === i));
  $("cubuk").style.setProperty("--i", i);
  const c = cumle(durum.plaka, i, w);
  $("cEn").textContent = c.en; $("cTr").textContent = c.tr;
  $("cGunluk").innerHTML = gunlukHtml(gunluk(durum.plaka, i, w));
  $("cIpucu").textContent = "💡 " + IPUCU[durum.plaka][i];
  const sat = document.querySelector(`#plaka .sol .satir[data-i="${i}"]`);
  if (sat) sat.scrollIntoView({ block: "nearest" });
}
$("plaka").addEventListener("pointerdown", e => {
  const c = e.target.closest(".cubuk"); if (!c) return;
  const sat = document.querySelector("#plaka .satir");
  surukle = { y: e.clientY, bas: durum.satir, h: sat ? sat.getBoundingClientRect().height : 30, id: e.pointerId };
  surukledi = false;
  c.setPointerCapture(e.pointerId);
});
$("plaka").addEventListener("pointermove", e => {
  if (!surukle || e.pointerId !== surukle.id) return;
  const fark = e.clientY - surukle.y;
  if (Math.abs(fark) > 6) surukledi = true;
  if (!surukledi) return;
  e.preventDefault();
  const p = PLAKALAR[durum.plaka], w = p.cubuk()[durum.kelime[durum.plaka]], n = p.satirlar.length;
  let hedef = Math.max(0, Math.min(n - 1, surukle.bas + Math.round(fark / surukle.h)));
  // kapalı (anlamsız) satıra gelirse sürükleme yönündeki ilk uygun satıra atla
  const yon = hedef >= durum.satir ? 1 : -1;
  while (hedef >= 0 && hedef < n && !uygun(durum.plaka, hedef, w)) hedef += yon;
  if (hedef >= 0 && hedef < n && hedef !== durum.satir) { satirGoster(hedef); if (navigator.vibrate) navigator.vibrate(8); }
});
const surukleBitir = e => {
  if (!surukle || e.pointerId !== surukle.id) return;
  const degisti = durum.satir !== surukle.bas;
  surukle = null;
  if (surukledi && degisti) { kurulanSay(durum.plaka + "." + durum.satir + "." + durum.kelime[durum.plaka]); depo.koy("durum", durum); soyle($("cEn").textContent, "en-US"); }
};
$("plaka").addEventListener("pointerup", surukleBitir);
$("plaka").addEventListener("pointercancel", surukleBitir);
$("plaka").onclick = e => {
  if (surukledi) { surukledi = false; return; } // sürükleme sonrası tıklama sayılmasın
  const s = e.target.closest(".satir");
  if(s && s.classList.contains("kapali")) return;
  if(s){ durum.satir = +s.dataset.i; ciz(); soyle($("cEn").textContent,"en-US"); }
  else if(e.target.closest(".cubuk")) listeAc();
};
function kaydir(d){ const n = kelimeSayisi(durum.plaka); durum.kelime[durum.plaka] = (durum.kelime[durum.plaka]+d+n)%n; ciz(); }
$("onceki").onclick = () => kaydir(-1);
$("sonraki").onclick = () => kaydir(1);
$("dinleEn").onclick = () => soyle($("cEn").textContent, "en-US");
$("dinleTr").onclick = () => soyle($("cTr").textContent, "tr-TR");
// 🔀 aynı plakada rastgele bir kalıp + farklı bir kelimeyle yeni cümle kur, İngilizce oku
$("kelimeZar").onclick = () => {
  const k = durum.plaka, simdi = durum.kelime[k];
  const adaylar = TUM_CUMLELER.filter(c => c.k === k && c.w < kelimeSayisi(k) && c.w !== simdi && c.s !== durum.satir);
  if (!adaylar.length) return;
  const c = adaylar[Math.floor(Math.random() * adaylar.length)];
  durum.satir = c.s; durum.kelime[k] = c.w;
  ciz();
  soyle($("cEn").textContent, "en-US");
};

// Not: plakada sağa/sola kaydırmayla kelime değiştirme kaldırıldı (kullanıcı isteği).
// Kelime sadece ◀ ▶ düğmeleri ve Çubuklar listesiyle değişir.

// çubuk listesi
function listeAc(){ $("perde").classList.add("acik"); $("ara").value=""; listeCiz(); }
function listeCiz(){
  const q = $("ara").value.toLocaleLowerCase("tr").trim();
  $("izgara").innerHTML = PLAKALAR[durum.plaka].cubuk().map((w,i)=>
    (!q || w.en.includes(q) || w.tr.toLocaleLowerCase("tr").includes(q)) ? `<button data-i="${i}"${i>=kelimeSayisi(durum.plaka)?' class="kilitli"':""}>${w.en}<small>${w.tr}</small></button>` : "").join("");
}
$("tumu").onclick = listeAc;
$("ara").oninput = listeCiz;
$("izgara").onclick = e => { const b = e.target.closest("button"); if(!b) return;
  if(b.classList.contains("kilitli")) return yukselt(`Ücretsiz sürümde her plakanın ilk ${ACIK_KELIME} kelimesi açık. Bu kelime tam sürümde.`);
  durum.kelime[durum.plaka] = +b.dataset.i; $("perde").classList.remove("acik"); ciz(); };
$("perde").onclick = e => { if(e.target.id==="perde") $("perde").classList.remove("acik"); };

// --- alıştırma ---
let mod = "tr", skor = depo.al("skor",{dogru:0,seri:0,rekor:0}), soruV = null;
// öğrenilenler (doğru bilinen cümleler) ve yanlışlar: "plaka|satır|kelime" anahtarıyla saklanır
const anahtar = a => `${a.k}|${a.s}|${a.w}`;
const coz = key => { const [k,s,w] = key.split("|"); return {k, s:+s, w:+w}; };
const ogrenilen = new Set(depo.al("ogren", []));
let yanlislar = depo.al("yanlis", []);
function kaydet(){ depo.koy("ogren", [...ogrenilen]); depo.koy("yanlis", yanlislar); $("yanlisSay").textContent = yanlislar.length; }
const rastgele = n => Math.floor(Math.random()*n);
function rastgeleCumle(){
  if(mod==="tekrar") return coz(yanlislar[rastgele(yanlislar.length)]);
  return TUM_CUMLELER[rastgele(TUM_CUMLELER.length)];
}
function yeniSoru(){
  $("qIpucu").classList.add("gizli"); $("qGunluk").classList.add("gizli");
  ucretsizNotCiz();
  if(pratikBitti()){
    soruV = null;
    $("qEtiket").textContent = "";
    $("qMetin").textContent = `🎉 Ücretsiz ${UCRETSIZ_PRATIK} cümlelik pratiğini tamamladın!`;
    $("qSec").innerHTML = `<div class="bos">5.029 cümlenin hepsiyle sınırsız pratik yapmak için Gramermatik'i yükselt.</div><button class="yk-satin" id="pratikYukselt" style="margin-top:.8rem">⭐ Yükselt</button>`;
    $("pratikYukselt").onclick = () => yukselt();
    $("qSonraki").classList.add("gizli");
    yukselt(`Ücretsiz ${UCRETSIZ_PRATIK} cümlelik pratik hakkın doldu.`);
    return;
  }
  if(mod==="tekrar" && !yanlislar.length){
    soruV = null;
    $("qEtiket").textContent = "";
    $("qMetin").textContent = "🎉 Tekrar edilecek yanlışın yok!";
    $("qSec").innerHTML = `<div class="bos">Alıştırmada yanlış yaptığın cümleler buraya gelir. Doğru bildikçe listeden çıkar.</div>`;
    $("qSonraki").classList.add("gizli");
    return;
  }
  const a = rastgeleCumle(), p = PLAKALAR[a.k], dogru = cumle(a.k,a.s,p.cubuk()[a.w]);
  if(mod==="oku") return okuSoru(a, dogru);
  if(mod==="yaz" || mod==="dinle"){
    const dinle = mod==="dinle";
    soruV = {dogru, sec:[], a, yaz:true, dinle};
    $("qEtiket").textContent = dinle ? "🎧 Dinle, duyduğun cümleyi İngilizce yaz" : "Bu cümleyi İngilizce yaz";
    if(dinle){
      $("qMetin").innerHTML = `<div class="dinle-dugmeler"><button class="btn ana" type="button" id="dinleTekrar">🔊 Tekrar dinle</button><button class="btn" type="button" id="dinleYavas">🐢 Yavaş</button></div>`;
      $("dinleTekrar").onclick = () => soyle(dogru.en, "en-US");
      $("dinleYavas").onclick = () => soyle(dogru.en, "en-US", .55);
      setTimeout(() => soyle(dogru.en, "en-US"), 250);
    } else $("qMetin").textContent = dogru.tr;
    $("qSec").innerHTML = `<form class="yaz-form" id="yazForm" autocomplete="off"><input id="yazGir" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="İngilizcesini yaz…" aria-label="Cevabın"><button class="btn ana" type="submit" id="yazKontrol">Kontrol et</button></form><button class="btn ipucu-btn" type="button" id="yazIpucuBtn"></button><div id="yazIpucu" class="ipucu-kutu"></div><div id="yazSonuc"></div>`;
    $("qSonraki").classList.add("gizli");
    $("yazForm").onsubmit = e => { e.preventDefault(); yazKontrol(); };
    const kip = IPUCU[a.k][a.s], kel = dogru.en.replace(/[.?!]$/, "").split(" ").length;
    ipucuKur($("yazIpucu"), $("yazIpucuBtn"), dinle ? [
      `Türkçesi: ${kacis(dogru.tr)} <span class="soluk">(${kel} kelime)</span>`,
      `<span class="iskelet">${kacis(iskelet(dogru.en, Math.ceil(kel / 2)))}</span>`,
    ] : [
      `${kacis(kip)} <span class="soluk">(${kel} kelime)</span>`,
      `<span class="iskelet">${kacis(iskelet(dogru.en, Math.ceil(kel / 2)))}</span>`,
    ]);
    setTimeout(()=>$("yazGir").focus(), 50);
    return;
  }
  const set = new Map([[dogru.en, dogru]]);
  let deneme = 0;
  while(set.size<4 && deneme++<50){
    // çeldiriciler: çoğu aynı kelimeyle farklı kalıp → zaman/kip farkını öğretir
    const s = Math.random()<.75 ? rastgele(p.satirlar.length) : a.s;
    const w = s===a.s ? rastgele(p.cubuk().length) : a.w;
    if(!uygun(a.k,s,p.cubuk()[w])) continue;
    const c = cumle(a.k,s,p.cubuk()[w]); set.set(c.en, c);
  }
  const sec = [...set.values()].sort(()=>Math.random()-.5);
  soruV = {dogru, sec, a};
  const en = mod==="en";
  $("qEtiket").textContent = mod==="tekrar" ? "🔁 Tekrar: bu cümlenin İngilizcesi hangisi?" : en ? "Bu cümlenin Türkçesi hangisi?" : "Bu cümlenin İngilizcesi hangisi?";
  $("qMetin").textContent = en ? dogru.en : dogru.tr;
  $("qSec").innerHTML = sec.map((c,i)=>`<button data-i="${i}">${en?c.tr:c.en}</button>`).join("");
  $("qSonraki").classList.add("gizli");
  if(mod==="en") soyle(dogru.en,"en-US");
}
// Her 10 doğruda bir motivasyon cümlesi: 3,5 sn görünür, dokunmayı engellemez. Hepsi bitmeden aynı cümle tekrar gelmez.
const MOTIVASYON = [
  "Berkay Hoca seni takdir ediyor!", "Berkay Hoca seninle gurur duyuyor!", "Berkay Hoca bunu görse ayakta alkışlardı!",
  "Berkay Hoca “İşte bu!” diyor!", "Berkay Hoca tahtaya kocaman bir yıldız çizdi!", "Berkay Hoca senden çok umutlu!",
  "Berkay Hoca “Aynen böyle devam!” diyor!", "Harika gidiyorsun, sakın durma!", "Emeklerin karşılığını veriyor!",
  "Cümleler artık senden korksun!", "Bu tempoyla İngilizce konuşman an meselesi!", "Dünkü hâlinden bir adım öndesin!"
];
let motivasyonTorba = [];
function motivasyon(sayi = skor.dogru, alt = `Toplam ${sayi} doğru cevap`){
  if(sayi % 10) return;
  if(!motivasyonTorba.length) motivasyonTorba = MOTIVASYON.map((_, i) => i).sort(() => Math.random() - .5);
  document.querySelectorAll(".motive").forEach(x => x.remove());
  const m = document.createElement("div");
  m.className = "motive"; m.setAttribute("role", "status");
  m.innerHTML = `<i>👏</i><span><b>${MOTIVASYON[motivasyonTorba.pop()]}</b><small>${alt}</small></span>`;
  document.body.appendChild(m);
  if(window.konfetiYagdir) konfetiYagdir();
  setTimeout(() => m.classList.add("in"), 30);
  setTimeout(() => m.classList.remove("in"), 3500);
  setTimeout(() => m.remove(), 3900);
}
function puanCiz(){ $("pDogru").textContent=skor.dogru; $("pSeri").textContent=skor.seri; $("pRekor").textContent=skor.rekor; }
$("qSec").onclick = e => {
  if(!soruV || soruV.yaz) return;
  const b = e.target.closest("button"); if(!b || !$("qSonraki").classList.contains("gizli")) return;
  const c = soruV.sec[+b.dataset.i], ok = c.en===soruV.dogru.en;
  [...$("qSec").children].forEach((x,i)=>{ if(soruV.sec[i].en===soruV.dogru.en) x.classList.add("dogru"); });
  const key = anahtar(soruV.a);
  pratikSay();
  if(ok){ skor.dogru++; skor.seri++; skor.rekor=Math.max(skor.rekor,skor.seri); ogrenilen.add(key); yanlislar = yanlislar.filter(x=>x!==key); }
  else { b.classList.add("yanlis"); skor.seri=0; ogrenilen.delete(key); if(!yanlislar.includes(key)) yanlislar.push(key); if(navigator.vibrate) navigator.vibrate(120); }
  depo.koy("skor",skor); istatEkle(ok, soruV.a); puanCiz(); kaydet(); if(ok) motivasyon();
  $("qIpucu").textContent = "💡 " + IPUCU[soruV.a.k][soruV.a.s];
  $("qIpucu").classList.remove("gizli");
  gunlukGoster();
  soyle(soruV.dogru.en,"en-US");
  $("qSonraki").classList.remove("gizli");
};
// --- yazarak cevapta 2 ipucu (Orijinal ve Pro Plus ortak) ---
// iskelet("I wonder if it will rain.", 0) → "I w_____ i_ i_ w___ r___."  ;  acik = baştan kaç kelime tamamen gösterilsin
function iskelet(en, acik){
  const son = /[.?!]$/.test(en) ? en.slice(-1) : "";
  return en.replace(/[.?!]$/, "").split(" ").map((k, i) => i < acik ? k : k.replace(/[A-Za-z]/g, (h, j) => j === 0 ? h : "_")).join(" ") + son;
}
function ipucuKur(kutu, dugme, ipuclari){
  let n = 0;
  kutu.innerHTML = ""; dugme.disabled = false; dugme.textContent = "💡 İpucu (2)";
  dugme.onclick = () => {
    if (n >= ipuclari.length) return;
    kutu.insertAdjacentHTML("beforeend", `<div class="ipucu-satir"><b>${n + 1}. ipucu:</b> ${ipuclari[n]}</div>`);
    n++;
    dugme.textContent = n < ipuclari.length ? `💡 İpucu (${ipuclari.length - n})` : "💡 İpucu bitti";
    dugme.disabled = n >= ipuclari.length;
  };
}
// yazarak cevap: o anlama gelen tüm doğru çeviriler kabul edilir (cevaplar.js)
const kacis = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const noktala = (c, ornek) => c + (ornek.endsWith("?") ? "?" : ".");
function yazKontrol(){
  const g = $("yazGir");
  if(!soruV || !soruV.yaz || !$("qSonraki").classList.contains("gizli")) return yeniSoru();
  if(!g.value.trim()){ g.focus(); return; }
  const s = cevapKontrol(soruV.a, g.value), ok = s.durum !== "yanlis", key = anahtar(soruV.a);
  const digerleri = s.liste.filter(c => c !== s.eslesen).map(c => noktala(c, soruV.dogru.en));
  g.classList.add(ok ? "dogru" : "yanlis"); g.readOnly = true; $("yazIpucuBtn").classList.add("gizli");
  $("yazKontrol").textContent = "Sonraki ▶";
  let html;
  if(s.durum === "dogru") html = `<b>✅ Doğru!</b>`;
  else if(s.durum === "yazim") html = `<b>✅ Doğru, küçük bir yazım hatası var:</b>${kacis(noktala(s.eslesen, soruV.dogru.en))}`;
  else if(s.durum === "kucuk") html = `<b>✅ Doğru! Cümleyi başarıyla kurdun. Küçük bir not, en doğru hâli şöyle:</b>${kacis(noktala(s.eslesen, soruV.dogru.en))}`;
  else html = `<b>❌ Doğrusu:</b>${kacis(soruV.dogru.en)}`;
  const kalan = s.durum === "yanlis" ? digerleri.filter(c => c !== soruV.dogru.en) : digerleri;
  if(kalan.length) html += `<div style="margin-top:.4rem;font-size:.92rem">Bunlar da doğru:</div><ul>${kalan.map(c=>`<li>${kacis(c)}</li>`).join("")}</ul>`;
  if(soruV.dinle){
    html = s.durum === "yanlis" ? `<b>❌ Duyduğun cümle:</b>${kacis(soruV.dogru.en)}` : s.durum === "dogru" ? `<b>✅ Doğru!</b>${kacis(soruV.dogru.en)}` : `<b>✅ Doğru, küçük bir fark var. Duyduğun cümle:</b>${kacis(soruV.dogru.en)}`;
    html += `<div style="margin-top:.4rem;font-size:.92rem">Türkçesi: ${kacis(soruV.dogru.tr)}</div>`;
    $("qMetin").textContent = soruV.dogru.en;
  }
  $("yazSonuc").innerHTML = `<div class="yaz-sonuc">${html}</div>`;
  pratikSay();
  if(ok){ skor.dogru++; skor.seri++; skor.rekor=Math.max(skor.rekor,skor.seri); ogrenilen.add(key); yanlislar = yanlislar.filter(x=>x!==key); }
  else { skor.seri=0; ogrenilen.delete(key); if(!yanlislar.includes(key)) yanlislar.push(key); if(navigator.vibrate) navigator.vibrate(120); }
  depo.koy("skor",skor); istatEkle(ok, soruV.a); puanCiz(); kaydet(); if(ok) motivasyon();
  $("qIpucu").textContent = "💡 " + IPUCU[soruV.a.k][soruV.a.s];
  $("qIpucu").classList.remove("gizli");
  gunlukGoster();
  soyle(soruV.dogru.en,"en-US");
  $("qSonraki").classList.remove("gizli");
  $("yazKontrol").focus();
}
// --- okuma pratiği: öğrenci cümleyi sesli okur, tarayıcının ses tanıması kontrol eder ---
const Tanima = window.SpeechRecognition || window.webkitSpeechRecognition;
let tanima = null;
const kelimelereAyir = t => t.toLowerCase().replace(/’/g,"'").replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean);
// her hedef kelime söylenenlerde sırayla bulundu mu (LCS)
function eslestir(hedef, soylenen){
  const n=hedef.length, m=soylenen.length, d=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--) d[i][j] = hedef[i]===soylenen[j] ? d[i+1][j+1]+1 : Math.max(d[i+1][j], d[i][j+1]);
  const ok = new Array(n).fill(false); let i=0,j=0;
  while(i<n && j<m){ if(hedef[i]===soylenen[j]){ ok[i]=true; i++; j++; } else if(d[i+1][j]>=d[i][j+1]) i++; else j++; }
  return ok;
}
function okuSoru(a, dogru){
  soruV = {dogru, sec:[], a, yaz:true, oku:true, deneme:0};
  $("qEtiket").textContent = "🎤 Bu cümleyi sesli oku";
  $("qMetin").textContent = dogru.en;
  $("qSonraki").classList.add("gizli");
  if(!Tanima){
    $("qSec").innerHTML = `<div class="bos">Bu tarayıcı ses tanımayı desteklemiyor. Okuma pratiği için telefonda <b>Chrome</b> (Android) ya da <b>Safari</b> (iPhone) kullan.</div>`;
    $("qSonraki").classList.remove("gizli");
    return;
  }
  $("qSec").innerHTML = `<div class="dinle-dugmeler"><button class="btn ana" type="button" id="okuBasla">🎤 Okumaya başla</button><button class="btn" type="button" id="okuDinle">🔊 Önce dinle</button></div><div id="okuSonuc"></div>`;
  $("okuDinle").onclick = () => soyle(dogru.en, "en-US", .8);
  $("okuBasla").onclick = okuDinlemeyeBasla;
}
function okuDinlemeyeBasla(){
  if(!soruV || !soruV.oku) return;
  if(tanima){ try{ tanima.abort(); }catch(e){} }
  if("speechSynthesis" in window) speechSynthesis.cancel();
  const v = soruV, dugme = $("okuBasla");
  tanima = new Tanima(); tanima.lang = "en-US"; tanima.interimResults = false; tanima.maxAlternatives = 5; tanima.continuous = false;
  let bitti = false;
  dugme.disabled = true; dugme.textContent = "🔴 Dinliyorum… oku";
  tanima.onresult = e => {
    bitti = true;
    const hedef = kelimelereAyir(v.dogru.en);
    let en = null;
    for(const alt of e.results[0]){ const ok = eslestir(hedef, kelimelereAyir(alt.transcript)); const say = ok.filter(Boolean).length; if(!en || say>en.say) en = {ok, say, metin:alt.transcript}; }
    okuSonucGoster(v, en);
  };
  tanima.onerror = e => {
    bitti = true;
    const msj = e.error==="not-allowed" || e.error==="service-not-allowed" ? "Mikrofon izni verilmedi. Tarayıcı ayarlarından bu siteye mikrofon izni ver."
      : e.error==="no-speech" ? "Sesini duyamadım. Tekrar dene ve biraz daha yüksek sesle oku." : "Ses tanınamadı, tekrar dene.";
    $("okuSonuc").innerHTML = `<div class="yaz-sonuc">${msj}</div>`;
  };
  tanima.onend = () => {
    if(v!==soruV) return;
    dugme.disabled = false; dugme.textContent = "🎤 Tekrar oku";
    if(!bitti) $("okuSonuc").innerHTML = `<div class="yaz-sonuc">Sesini duyamadım. Tekrar dene.</div>`;
  };
  try{ tanima.start(); }catch(e){ dugme.disabled = false; dugme.textContent = "🎤 Okumaya başla"; }
}
function okuSonucGoster(v, en){
  if(v!==soruV) return;
  const kelimeler = v.dogru.en.split(" "), oran = en.say / en.ok.length, ok = oran >= .8;
  $("qMetin").innerHTML = kelimeler.map((k,i)=>`<span class="${en.ok[i] ? "oku-dogru" : "oku-yanlis"}">${kacis(k)}</span>`).join(" ");
  v.deneme++;
  let html = ok ? `<b>${oran===1 ? "✅ Harika, tam doğru okudun!" : "✅ Güzel! Kırmızı kelimelere biraz daha dikkat et."}</b>`
                : `<b>🔁 Biraz daha çalışalım. Kırmızı kelimeleri dinleyip tekrar oku.</b>`;
  html += `<div style="margin-top:.3rem;font-size:.92rem;color:var(--soluk)">Duyduğum: “${kacis(en.metin)}”</div>`;
  $("okuSonuc").innerHTML = `<div class="yaz-sonuc">${html}</div>`;
  // ilk denemenin sonucu skora ve istatistiğe yazılır; tanıma hatası öğrencinin yanlışı sayılmaz
  if(v.deneme===1){
    pratikSay();
    if(ok){ skor.dogru++; skor.seri++; skor.rekor=Math.max(skor.rekor,skor.seri); } else skor.seri=0;
    depo.koy("skor",skor); istatEkle(ok, v.a); puanCiz(); if(ok) motivasyon();
  }
  if(ok || v.deneme>=2){
    $("qIpucu").textContent = "💡 " + IPUCU[v.a.k][v.a.s] + " · Türkçesi: " + v.dogru.tr;
    $("qIpucu").classList.remove("gizli");
    $("qSonraki").classList.remove("gizli");
  }
}
$("qSonraki").onclick = yeniSoru;
$("qSor").onclick = () => soruV && window.hocayaSor && hocayaSor(soruV.dogru.en, soruV.dogru.tr);
$("qDinle").onclick = () => soruV && (mod==="en" || mod==="dinle" || mod==="oku" ? soyle(soruV.dogru.en,"en-US") : soyle(soruV.dogru.tr,"tr-TR"));
const modDugmeleri = document.querySelectorAll("[data-mod]");
modDugmeleri.forEach(b=>b.onclick=()=>{ if(tanima){ try{ tanima.abort(); }catch(e){} } mod=b.dataset.mod; modDugmeleri.forEach(x=>x.classList.toggle("aktif",x===b)); yeniSoru(); });

// --- ilerleme ---
const RENK_ADI = {fiil:"var(--kirmizi)",sifat:"var(--mavi)",isim:"var(--sari)",soru:"var(--kirmizi)"};
function ilerlemeCiz(){
  const yuzdeYaz = y => (y>0 && y<10 ? y.toFixed(1).replace(".",",") : Math.round(y));
  const n = ogrenilen.size, yuzde = yuzdeYaz(n/TOPLAM*100);
  $("halka").style.setProperty("--y", n/TOPLAM*100);
  $("genelYuzde").textContent = "%" + yuzde;
  $("ogrenSay").textContent = n.toLocaleString("tr");
  $("toplamSay").textContent = TOPLAM.toLocaleString("tr");
  $("cubuklar").innerHTML = Object.entries(PLAKALAR).map(([k,p])=>{
    const top = TUM_CUMLELER.filter(c=>c.k===k).length;
    const bil = [...ogrenilen].filter(x=>x.startsWith(k+"|")).length;
    const y = bil/top*100;
    return `<div class="bar"><div class="bar-ust">${p.ad} plakası <span>${bil} / ${top} · %${yuzdeYaz(y)}</span></div><div class="bar-ic"><div style="width:${y}%;background:${RENK_ADI[k]}"></div></div></div>`;
  }).join("");
  $("yanlisBaslik").textContent = yanlislar.length ? `(${yanlislar.length})` : "";
  $("yanlisListe").innerHTML = yanlislar.length
    ? yanlislar.slice().reverse().map(key=>{ const a = coz(key), c = cumle(a.k,a.s,PLAKALAR[a.k].cubuk()[a.w]); return `<div>${c.en}<small>${c.tr}</small></div>`; }).join("")
    : `<div class="bos">Henüz yanlışın yok 👏</div>`;
}

// --- bildirimler (bulut.js: bildirimDurum/Ac/Kapat) ---
// ☰ menüde her zaman aç/kapat düğmesi; kapalıyken Orijinal ve Pro Plus ana sayfalarının üstünde şerit (✕ ile 7 gün gizlenir).
const BILDIRIM_YAZI = {
  acik: "Bildirimler açık. Çalışmadığın günlerde hatırlatma, hocan yazınca haber gelir.",
  kapali: "Bildirimler kapatıldı.",
  engelli: "Bildirimlere izin verilmemiş. Telefon ayarlarından bu siteye bildirim izni ver.",
  ios: "iPhone'da önce Paylaş → Ana Ekrana Ekle ile uygulamayı ekle, oradan açıp tekrar dene.",
  yok: "Bu tarayıcı bildirimleri desteklemiyor.",
  hata: "Açılamadı, biraz sonra tekrar dene."
};
let bildirimHal = null;
function seritCiz(){
  const gizlendi = Date.now() - depo.al("seritKapandi", 0) < 7 * 864e5;
  $("bildirimSerit").classList.toggle("gizli", !(bildirimHal === "kapali" && !gizlendi && ["kutu","pro"].some(x => !$(x).classList.contains("gizli"))));
}
async function bildirimCiz(d){
  if(!window.bildirimDurum) return;
  bildirimHal = d && d !== "hata" ? d : await bildirimDurum().catch(() => "yok");
  $("bildirimHal").textContent = bildirimHal === "acik" ? "Açık" : "Kapalı"; $("bildirimHal").classList.toggle("acik", bildirimHal === "acik");
  seritCiz();
}
async function bildirimDegistir(){
  const b = [$("bildirimBtn"), $("seritAc")]; b.forEach(x => x.disabled = true);
  const s = bildirimHal === "acik" ? await bildirimKapat().catch(() => "hata") : bildirimHal === "kapali" ? await bildirimAc().catch(() => "hata") : bildirimHal || "yok";
  b.forEach(x => x.disabled = false);
  $("bildirimYazi").textContent = BILDIRIM_YAZI[s] || BILDIRIM_YAZI.yok; $("bildirimYazi").classList.remove("gizli");
  await bildirimCiz(s);
  return s;
}
$("bildirimBtn").onclick = bildirimDegistir;
$("seritAc").onclick = async () => { if(await bildirimDegistir() !== "acik") $("svMenu").classList.remove("kapan"); }; // açılamadıysa nedeni menüde yazar
$("seritKapat").onclick = () => { depo.koy("seritKapandi", Date.now()); seritCiz(); };
bildirimCiz();

// --- sayfalar ---
// Sayfalar: Gramermatik sekmesi = plakalar (kutu) + pratik (alistirma) + ilerleme; Orta-Üst Seviye = kelime
function sayfaGoster(s){
  if(s !== etkSayfa) etkinlikBasla(s);
  const sekme = s === "kelime" ? "kelime" : "kutu";
  document.querySelectorAll("nav.alt button").forEach(x=>x.classList.toggle("aktif", x.dataset.sayfa===sekme));
  ["kutu","alistirma","kelime","ilerleme","cocuk","pro","cpratik","ileri","zaman","zamanDetay","zpratik","kalip","kalipDetay","gunluk","gunlukDetay","phrasal","phrasalDetay","phrasalTest","cengel","oyunlar","cumle","konular","ozel","temel","temelTest","temelDetay","hata","hataOyun","cocukTema","kavi","yakala","harf","merdiven","mesajlar"].forEach(id=>$(id).classList.toggle("gizli", id!==s));
  if(s==="alistirma" && !soruV) yeniSoru();
  if(s==="ilerleme"){ ilerlemeCiz(); }
  seritCiz();
  if(s==="kelime" && window.kelimeSayfasi) kelimeSayfasi();
  if(s==="cpratik" && window.cumleSayfasi) cumleSayfasi();
  if(s==="ileri" && window.ileriSayfasi) ileriSayfasi();
  if(s==="cocuk" && window.cocukSayfasi) cocukSayfasi();
  if(s==="kavi" && window.kelimeAviAc) kelimeAviAc();
  if(s!=="kavi" && window.kelimeAviDur) kelimeAviDur();
  if(s==="yakala" && window.yakalaAc) yakalaAc();
  if(s!=="yakala" && window.yakalaDur) yakalaDur();
  if(s==="harf" && window.harfCemberiAc) harfCemberiAc();
  if(s!=="harf" && window.harfCemberiDur) harfCemberiDur();
  if(s==="merdiven" && window.merdivenAc) merdivenAc();
  if(s!=="merdiven" && window.merdivenDur) merdivenDur();
  if(s==="zpratik" && window.zamanPratik) zamanPratik(window.zamanSecili || null);
  if(s==="mesajlar" && window.mesajSayfasi) mesajSayfasi();
  if(s==="cengel" && window.cengelAc) cengelAc();
  if(s==="oyunlar" && window.oyunlarAc) oyunlarAc();
  if(s==="kutu") sigdir();
  window.scrollTo(0,0);
}
// --- Telefonun geri tuşu / kenardan kaydırma: sayfa geçmişi tarayıcı geçmişine yazılır ---
// Kök sayfalar (plaka, kelime sekmesi, Pro Plus, Çocuk menüsü) geçmişin dibidir; oradan geri = uygulamadan çık.
const KOK_SAYFA = new Set(["kutu","kelime"]);
let yigin = [], bekleyenKok = null;
function sayfaAc(s){
  if(!yigin.length){ yigin = [s]; history.replaceState({gm:s, d:0}, ""); return sayfaGoster(s); }
  const ust = yigin.length - 1;
  if(yigin[ust] === s) return sayfaGoster(s);
  if(KOK_SAYFA.has(s)){
    if(ust === 0){ yigin = [s]; history.replaceState({gm:s, d:0}, ""); return sayfaGoster(s); }
    bekleyenKok = s; history.go(-ust); return;          // geçmişi köke sar, popstate'te göster
  }
  const i = yigin.lastIndexOf(s);
  if(i > 0){ history.go(i - ust); return; }             // üst sayfaya dönüş (ör. ◀ Zamanlar): geri git
  yigin.push(s); history.pushState({gm:s, d:yigin.length-1}, ""); sayfaGoster(s);
}
addEventListener("popstate", e => {
  const st = e.state;
  if(!st || !st.gm){ return; }
  if(bekleyenKok){ const k = bekleyenKok; bekleyenKok = null; yigin = [k]; history.replaceState({gm:k, d:0}, ""); return sayfaGoster(k); }
  yigin.length = st.d + 1; yigin[st.d] = st.gm;
  sayfaGoster(st.gm);
});
// iPhone'da ana ekrana eklenmiş uygulamada kaydırma hareketi yok: soldan sağa kenar kaydırması = geri
(function(){
  let x0 = null, y0 = 0;
  addEventListener("touchstart", e => { const t = e.touches[0]; x0 = (yigin.length > 1 && t.clientX < 28) ? t.clientX : null; y0 = t.clientY; }, {passive:true});
  addEventListener("touchend", e => { if(x0 === null) return; const t = e.changedTouches[0]; if(t.clientX - x0 > 70 && Math.abs(t.clientY - y0) < 60) history.back(); x0 = null; }, {passive:true});
})();
document.querySelectorAll("nav.alt button").forEach(b=>b.onclick=()=>sayfaAc(b.dataset.sayfa));
document.querySelectorAll("[data-git]").forEach(b=>b.onclick=()=>sayfaAc(b.dataset.git));
$("pratikYap").onclick = () => sayfaAc("alistirma");
$("ucretsizNot").onclick = () => yukselt();
if (UCRETSIZ) $("pratikYap").innerHTML = `🎯 PRATİK YAP <small>5.029 cümle · ${UCRETSIZ_PRATIK} ücretsiz</small>`;
kaydet();

// --- nasıl çalışır penceresi: 5 sn sonra kendiliğinden kapanır ---
let bilgiZaman;
function bilgiKapat(){ clearTimeout(bilgiZaman); $("bilgi").classList.add("kapan"); }
function bilgiAc(){
  const b = $("bilgi"), s = $("bilgiSure");
  b.classList.remove("kapan");
  s.style.animation = "none"; void s.offsetWidth; s.style.animation = "azal 5s linear forwards";
  clearTimeout(bilgiZaman); bilgiZaman = setTimeout(bilgiKapat, 5000);
}
$("bilgiKapat").onclick = bilgiKapat;
$("bilgi").onclick = e => { if(e.target.id==="bilgi") bilgiKapat(); };
$("yardim").onclick = bilgiAc;

// ilk girişte bir kez: çubuğu kaydırarak cümle kurma bilgisi (o gün "Nasıl çalışır?" penceresi açılmaz)
function surukleBilgiKapat(){ $("surukleBilgi").classList.add("kapan"); depo.koy("surukleBilgi", true); }
$("surukleTamam").onclick = surukleBilgiKapat;
$("surukleBilgi").onclick = e => { if(e.target.id==="surukleBilgi") surukleBilgiKapat(); };
ciz(); puanCiz();
// Orijinal seviyeye girilince bir kez çağrılır (seviye.js)
window.orijinalKarsila = () => { if(!depo.al("surukleBilgi", false)) $("surukleBilgi").classList.remove("kapan"); else bilgiAc(); };

// --- adres taşındıktan sonra bir kez: hoş geldin notu ---
if(localStorage.getItem("gm_tasindi")){
  localStorage.removeItem("gm_tasindi");
  const bildirimVardi = localStorage.getItem("gm_tasindiBildirim"); localStorage.removeItem("gm_tasindiBildirim");
  const k = document.createElement("div");
  k.className = "tasindi-arka";
  k.innerHTML = `<div class="tasindi-kutu"><h3>🎉 Yeni adresimize hoş geldin!</h3>
    <p>Gramermatik artık <b>${location.host}</b> adresinde. İlerlemen buraya taşındı, kaldığın yerden devam edebilirsin.</p>
    <p class="soluk">Telefonunun ana ekranındaki eski Gramermatik kısayolunu silip bu sayfayı yeniden ana ekrana ekle.</p>
    ${bildirimVardi ? `<button class="btn" id="tasBildirim" type="button">🔔 Hatırlatmaları tekrar aç</button>` : ""}
    <button class="btn ana" id="tasTamam" type="button">Tamam</button></div>`;
  document.body.appendChild(k);
  $("tasTamam").onclick = () => { k.remove(); if(window.ekleYardimci) ekleYardimci(); };
  if(bildirimVardi) $("tasBildirim").onclick = async () => { const b = $("tasBildirim"); b.disabled = true; const d = await (window.bildirimAc ? bildirimAc() : Promise.resolve("yok")).catch(() => "hata"); b.textContent = d === "acik" ? "✅ Hatırlatmalar açık" : "Bildirimleri ☰ menüden açabilirsin"; bildirimCiz(d); };
}

// --- bildirim açtırma penceresi: bildirimi kapalı/izinsiz öğrenciye girişte ve sonra her 5 dakikada bir ---
(function(){
  const ACILIS_GECIKME = 8000, ARALIK = 5 * 60 * 1000;
  const engelVar = () => [".kilit", ".svSecim", ".hosgeldin", ".tasindi-arka"].some(s => { const e = document.querySelector(s); return e && !e.classList.contains("gizli") && getComputedStyle(e).display !== "none"; });
  async function goster(){
    if(!window.bildirimDurum || document.hidden || document.getElementById("bpPencere")) return;
    const hal = await bildirimDurum().catch(() => "yok");
    if(hal !== "kapali" && hal !== "engelli") return;
    if(engelVar()) return;
    const p = document.createElement("div");
    p.id = "bpPencere"; p.className = "bp-arka";
    p.innerHTML = `<div class="bp-kutu" role="dialog" aria-modal="true">
      <div class="bp-ikon">🔔</div>
      <b>Bildirimleri aç</b>
      <p>${hal === "kapali" ? "Hatırlatmalar ve hocanın mesajları telefonuna gelsin, hiçbirini kaçırma." : "Bildirimlere izin verilmemiş. Telefon ayarlarından bu siteye bildirim izni ver, sonra ☰ menüden Bildirimler'i aç."}</p>
      ${hal === "kapali" ? `<button class="btn ana" id="bpAc" type="button">Bildirimleri aç</button>` : ""}
      <button class="btn" id="bpSonra" type="button">${hal === "kapali" ? "Şimdi değil" : "Tamam"}</button>
      <small id="bpYazi"></small></div>`;
    document.body.appendChild(p);
    $("bpSonra").onclick = () => p.remove();
    if($("bpAc")) $("bpAc").onclick = async () => {
      $("bpAc").disabled = true;
      const s = await bildirimAc().catch(() => "hata");
      await bildirimCiz(s);
      if(s === "acik") { $("bpYazi").textContent = "✅ Bildirimler açık"; setTimeout(() => p.remove(), 1200); }
      else { $("bpYazi").textContent = BILDIRIM_YAZI[s] || BILDIRIM_YAZI.yok; $("bpAc").remove(); }
    };
  }
  setTimeout(goster, ACILIS_GECIKME);
  setInterval(goster, ARALIK);
})();
