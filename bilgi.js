// --- Bilgi yazıları: her bölüme ilk girişte bir kez, 3 saniyelik yarı saydam not (pratiğin önemi) ---
(function(){
  const NOT = {
    kutu: "💡 Dil, bilerek değil kurarak öğrenilir. Her gün 10 cümle kur, farkı 1 haftada gör.",
    alistirma: "🔁 Aynı kalıbı tekrar tekrar kurmak, onu konuşurken otomatik hâle getirir.",
    kelime: "🧠 Bir kelimeyi 3 farklı günde hatırlayan, onu kalıcı olarak öğrenir.",
    pro: "🚀 Konu anlatımı izlemek yetmez. İngilizceyi açan şey, bol bol pratik.",
    cpratik: "💬 Cümleyi kafanda kurmak, konuşmanın ta kendisi. Her doğru cümle bir adım.",
    ileri: "🔥 Zorlandığın cümleler, en çok geliştiğin cümlelerdir.",
    zaman: "🧮 Zamanlar formülle anlaşılır, pratikle oturur.",
    zpratik: "⏱️ Her soru, zamanı konuşurken düşünmeden kullanmana bir adım daha yaklaştırır.",
    kalip: "🗣️ Kalıpları ezberleyen değil, kullanan konuşur. Her kalıpla kendi cümleni kur.",
    gunluk: "🏙️ Günlük cümleleri sesli tekrar et. Ağzın alıştıkça dilin açılır.",
    phrasal: "🔗 Phrasal verb'ler testle pekişir. Listeye bak, sonra kendini dene.",
    kavi: "🔤 Oyunla tekrar edilen kelime, ders kitabındakinden daha uzun akılda kalır.",
    yakala: "🎯 Hızlı tanımak, hızlı konuşmanın ilk adımı.",
    harf: "🔠 Kelimeyi harf harf hatırlamak, yazarken de konuşurken de işine yarar.",
    merdiven: "🪜 Her basamak bir tekrar. Tekrar eden kazanır.",
    cengel: "🧩 Bulmacada kendin yazdığın kelimeyi kolay kolay unutmazsın.",
    oyunlar: "🎮 Oynarken tekrar eden, fark etmeden öğrenir. Her oyun puanın kelime hazinene yatırım.",
    hata: "⚠️ Hatanı bilmek yarısı. Doğrusunu birkaç kez kurmak öbür yarısı.",
    ilerleme: "📈 Küçük ama her gün yapılan pratik, haftada bir yapılan uzun dersten daha etkilidir.",
    cocuk: "🧒 Çocuklar tekrar ederek öğrenir. Her gün biraz, eğlenerek."
  };
  const anahtar = "gm_bilgi";
  const gorulen = () => { try { return JSON.parse(localStorage.getItem(anahtar) || "{}"); } catch (e) { return {}; } };
  let kutu = null, zaman = null;
  function goster(s){
    if (!NOT[s]) return;
    const g = gorulen(); if (g[s]) return;
    g[s] = 1; localStorage.setItem(anahtar, JSON.stringify(g));
    if (!kutu) { kutu = document.createElement("div"); kutu.className = "bilgi-not"; kutu.onclick = () => kutu.classList.remove("acik"); document.body.appendChild(kutu); }
    kutu.textContent = NOT[s];
    clearTimeout(zaman);
    requestAnimationFrame(() => kutu.classList.add("acik"));
    zaman = setTimeout(() => kutu.classList.remove("acik"), 3000);
  }
  // seviye seçimi / hoş geldin ekranı açıkken bekle
  const engel = () => { const sv = document.getElementById("svSecim"); return (sv && !sv.classList.contains("gizli")) || document.querySelector(".hosgeldin"); };
  function sirada(s){
    const dene = (n) => { if (engel() && n < 60) return setTimeout(() => dene(n + 1), 1000); goster(s); };
    setTimeout(() => dene(0), 700);
  }
  if (typeof sayfaGoster === "function") {
    const eski = sayfaGoster;
    sayfaGoster = function(s){ const r = eski.apply(this, arguments); sirada(s); return r; };
  }
  const acik = ["kutu"].concat(Object.keys(NOT)).find(id => { const e = document.getElementById(id); return e && !e.classList.contains("gizli"); });
  if (acik) sirada(acik);
})();
