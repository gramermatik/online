// Berkay Hoca Özel — En çok kullanılan fiiller, isimler, sıfatlar, bağlaçlar, zarflar, edatlar.
// Her kategori: gruplar (renkli filtre) + liste: [kelime, grup, emoji, Türkçe anlam, [[İngilizce, Türkçe] x3], vurgulanacak ek biçimler "went|gone"]
const TEMEL = {
  fiil: {
    ad: "En Çok Kullanılan Fiiller", ikon: "🏃", tekil: "fiil",
    giris: "Günlük İngilizcede en sık kullanılan fiiller. Bir fiile dokun, örnek cümleleri dinle, sonra test et.",
    gruplar: [
      { e: "günlük", ok: "☀️", renk: "#e09f1f", anlam: "her gün yaptığımız işler" },
      { e: "hareket", ok: "🚶", renk: "#2a9d5c", anlam: "gitmek, gelmek, yer değiştirmek" },
      { e: "iletişim", ok: "💬", renk: "#3b82c4", anlam: "konuşmak, sormak, anlatmak" },
      { e: "zihin", ok: "🧠", renk: "#8b5cf6", anlam: "düşünmek, bilmek, istemek" },
      { e: "alma-verme", ok: "🤲", renk: "#d8453b", anlam: "almak, vermek, tutmak" },
      { e: "yapma", ok: "🛠️", renk: "#0f9b9b", anlam: "yapmak, başlamak, değiştirmek" },
    ],
    liste: [
      ["be", "günlük", "🙂", "olmak", [["I am tired today.", "Bugün yorgunum."], ["We were at home.", "Evdeydik."], ["Be careful!", "Dikkatli ol!"]], "am|is|are|was|were|been|being"],
      ["have", "alma-verme", "🎒", "sahip olmak", [["I have two brothers.", "İki erkek kardeşim var."], ["Do you have a pen?", "Kalemin var mı?"], ["We had a small car.", "Küçük bir arabamız vardı."]], "has|had|having"],
      ["do", "yapma", "✅", "yapmak (iş, ödev)", [["I do my homework at night.", "Ödevimi akşam yaparım."], ["What did you do yesterday?", "Dün ne yaptın?"], ["Do your best.", "Elinden geleni yap."]], "does|did|done|doing"],
      ["make", "yapma", "🍰", "yapmak (üretmek)", [["I made a cake.", "Bir kek yaptım."], ["Don't make noise.", "Gürültü yapma."], ["She makes her own clothes.", "Kendi kıyafetlerini kendisi yapar."]], "made|making"],
      ["go", "hareket", "🚶", "gitmek", [["I go to work by bus.", "İşe otobüsle giderim."], ["We went to the beach.", "Sahile gittik."], ["Where are you going?", "Nereye gidiyorsun?"]], "goes|went|gone|going"],
      ["come", "hareket", "👋", "gelmek", [["Come here, please.", "Buraya gel lütfen."], ["He came home late.", "Eve geç geldi."], ["Are you coming with us?", "Bizimle geliyor musun?"]], "came|coming"],
      ["get", "alma-verme", "📦", "almak, elde etmek", [["I got a message.", "Bir mesaj aldım."], ["Where can I get a ticket?", "Nereden bilet alabilirim?"], ["It's getting cold.", "Hava soğuyor."]], "got|gotten|getting"],
      ["take", "alma-verme", "✋", "almak, götürmek", [["Take an umbrella.", "Bir şemsiye al."], ["It takes ten minutes.", "On dakika sürer."], ["I took the kids to school.", "Çocukları okula götürdüm."]], "took|taken|taking"],
      ["give", "alma-verme", "🎁", "vermek", [["Give me the keys.", "Anahtarları bana ver."], ["She gave me a gift.", "Bana bir hediye verdi."], ["Can you give me a minute?", "Bana bir dakika verir misin?"]], "gave|given|giving"],
      ["say", "iletişim", "🗨️", "söylemek", [["What did you say?", "Ne dedin?"], ["Say hello to your mom.", "Annene selam söyle."], ["He says he is busy.", "Meşgul olduğunu söylüyor."]], "said|saying"],
      ["tell", "iletişim", "📢", "anlatmak, söylemek (birine)", [["Tell me the truth.", "Bana doğruyu söyle."], ["She told me a story.", "Bana bir hikâye anlattı."], ["Don't tell anyone.", "Kimseye söyleme."]], "told|telling"],
      ["ask", "iletişim", "❓", "sormak, istemek", [["Can I ask a question?", "Bir soru sorabilir miyim?"], ["Ask your teacher.", "Öğretmenine sor."], ["He asked for help.", "Yardım istedi."]], "asked|asking"],
      ["speak", "iletişim", "🗣️", "konuşmak (dil)", [["Do you speak English?", "İngilizce konuşuyor musun?"], ["Speak slowly, please.", "Yavaş konuş lütfen."], ["I spoke to the manager.", "Müdürle konuştum."]], "spoke|spoken|speaking"],
      ["talk", "iletişim", "💬", "konuşmak, sohbet etmek", [["We need to talk.", "Konuşmamız lazım."], ["They talked for hours.", "Saatlerce konuştular."], ["Who are you talking to?", "Kiminle konuşuyorsun?"]], ""],
      ["call", "iletişim", "📞", "aramak (telefonla)", [["Call me later.", "Beni sonra ara."], ["I called you twice.", "Seni iki kez aradım."], ["What do you call this in English?", "Buna İngilizcede ne denir?"]], ""],
      ["know", "zihin", "💡", "bilmek, tanımak", [["I don't know.", "Bilmiyorum."], ["Do you know her?", "Onu tanıyor musun?"], ["I knew it!", "Biliyordum!"]], "knew|known|knowing"],
      ["think", "zihin", "🤔", "düşünmek", [["I think you are right.", "Bence haklısın."], ["What do you think?", "Ne düşünüyorsun?"], ["I thought about it.", "Bunu düşündüm."]], "thought|thinking"],
      ["want", "zihin", "🙏", "istemek", [["I want a coffee.", "Bir kahve istiyorum."], ["Do you want to come?", "Gelmek ister misin?"], ["She wanted to leave.", "Gitmek istedi."]], ""],
      ["need", "zihin", "🆘", "ihtiyacı olmak", [["I need help.", "Yardıma ihtiyacım var."], ["You need to rest.", "Dinlenmen lazım."], ["We don't need it.", "Ona ihtiyacımız yok."]], ""],
      ["like", "zihin", "👍", "sevmek, hoşlanmak", [["I like this song.", "Bu şarkıyı seviyorum."], ["Do you like coffee?", "Kahve sever misin?"], ["I'd like a glass of water.", "Bir bardak su rica ediyorum."]], "liked|liking|'d like"],
      ["love", "zihin", "❤️", "çok sevmek", [["I love my family.", "Ailemi çok seviyorum."], ["I love this place.", "Burayı çok seviyorum."], ["She loves cooking.", "Yemek yapmayı çok sever."]], ""],
      ["see", "zihin", "👀", "görmek", [["I can see the sea.", "Denizi görebiliyorum."], ["I saw him yesterday.", "Onu dün gördüm."], ["See you tomorrow!", "Yarın görüşürüz!"]], "saw|seen|seeing"],
      ["look", "zihin", "🔍", "bakmak, görünmek", [["Look at this!", "Şuna bak!"], ["You look tired.", "Yorgun görünüyorsun."], ["I'm looking for my phone.", "Telefonumu arıyorum."]], ""],
      ["watch", "günlük", "📺", "izlemek", [["I watch TV at night.", "Akşam televizyon izlerim."], ["We watched a movie.", "Bir film izledik."], ["Watch out!", "Dikkat et!"]], ""],
      ["hear", "zihin", "👂", "duymak", [["Can you hear me?", "Beni duyabiliyor musun?"], ["I heard a noise.", "Bir ses duydum."], ["I'm happy to hear that.", "Bunu duyduğuma sevindim."]], "heard|hearing"],
      ["listen", "iletişim", "🎧", "dinlemek", [["Listen to me.", "Beni dinle."], ["I listen to music every day.", "Her gün müzik dinlerim."], ["Are you listening?", "Dinliyor musun?"]], ""],
      ["feel", "zihin", "😌", "hissetmek", [["I feel good today.", "Bugün kendimi iyi hissediyorum."], ["How do you feel?", "Nasıl hissediyorsun?"], ["I felt sick.", "Kendimi hasta hissettim."]], "felt|feeling"],
      ["understand", "zihin", "🧩", "anlamak", [["I don't understand.", "Anlamıyorum."], ["Do you understand me?", "Beni anlıyor musun?"], ["I understood everything.", "Her şeyi anladım."]], "understood|understanding"],
      ["remember", "zihin", "📌", "hatırlamak", [["I remember you.", "Seni hatırlıyorum."], ["Remember to call me.", "Beni aramayı unutma."], ["I can't remember his name.", "Adını hatırlayamıyorum."]], ""],
      ["forget", "zihin", "🙈", "unutmak", [["Don't forget your bag.", "Çantanı unutma."], ["I forgot my password.", "Şifremi unuttum."], ["I'll never forget this day.", "Bu günü asla unutmayacağım."]], "forgot|forgotten|forgetting"],
      ["learn", "zihin", "📖", "öğrenmek", [["I want to learn English.", "İngilizce öğrenmek istiyorum."], ["We learn new words every day.", "Her gün yeni kelimeler öğreniriz."], ["I learned a lot.", "Çok şey öğrendim."]], "learnt"],
      ["try", "yapma", "🎯", "denemek, çalışmak", [["Try again.", "Tekrar dene."], ["I tried my best.", "Elimden geleni yaptım."], ["Can I try this on?", "Bunu deneyebilir miyim?"]], "tries|tried|trying"],
      ["use", "yapma", "🔧", "kullanmak", [["Can I use your phone?", "Telefonunu kullanabilir miyim?"], ["I use this app every day.", "Bu uygulamayı her gün kullanırım."], ["We used a map.", "Harita kullandık."]], ""],
      ["work", "günlük", "💼", "çalışmak", [["I work in an office.", "Bir ofiste çalışırım."], ["Does it work?", "Çalışıyor mu?"], ["She worked all day.", "Bütün gün çalıştı."]], ""],
      ["start", "yapma", "▶️", "başlamak", [["The class starts at nine.", "Ders dokuzda başlar."], ["Let's start!", "Hadi başlayalım!"], ["I started a new job.", "Yeni bir işe başladım."]], ""],
      ["finish", "yapma", "🏁", "bitirmek", [["I finished my work.", "İşimi bitirdim."], ["When does the film finish?", "Film ne zaman bitiyor?"], ["Finish your dinner.", "Yemeğini bitir."]], "finishes"],
      ["stop", "yapma", "🛑", "durmak, durdurmak", [["Stop the car!", "Arabayı durdur!"], ["It stopped raining.", "Yağmur durdu."], ["Please stop talking.", "Lütfen konuşmayı bırak."]], "stopped|stopping"],
      ["open", "yapma", "🔓", "açmak", [["Open the door, please.", "Kapıyı aç lütfen."], ["The shop opens at ten.", "Dükkân onda açılır."], ["I opened the window.", "Pencereyi açtım."]], ""],
      ["close", "yapma", "🔒", "kapatmak", [["Close your eyes.", "Gözlerini kapat."], ["The bank is closed.", "Banka kapalı."], ["Did you close the window?", "Pencereyi kapattın mı?"]], ""],
      ["put", "alma-verme", "📥", "koymak", [["Put it on the table.", "Onu masaya koy."], ["Where did you put my keys?", "Anahtarlarımı nereye koydun?"], ["I put sugar in my tea.", "Çayıma şeker koyarım."]], "putting"],
      ["keep", "alma-verme", "🗄️", "tutmak, saklamak", [["Keep the change.", "Para üstü kalsın."], ["Keep calm.", "Sakin ol."], ["I kept your letter.", "Mektubunu sakladım."]], "kept|keeping"],
      ["bring", "alma-verme", "🧺", "getirmek", [["Bring me some water.", "Bana biraz su getir."], ["I brought a cake.", "Bir kek getirdim."], ["Can I bring a friend?", "Bir arkadaşımı getirebilir miyim?"]], "brought|bringing"],
      ["buy", "alma-verme", "🛒", "satın almak", [["I want to buy a new phone.", "Yeni bir telefon almak istiyorum."], ["I bought some bread.", "Biraz ekmek aldım."], ["Where did you buy it?", "Onu nereden aldın?"]], "bought|buying"],
      ["pay", "alma-verme", "💳", "ödemek", [["Can I pay by card?", "Kartla ödeyebilir miyim?"], ["I paid the bill.", "Faturayı ödedim."], ["Who is paying?", "Kim ödüyor?"]], "paid|paying"],
      ["send", "iletişim", "📨", "göndermek", [["Send me a message.", "Bana mesaj at."], ["I sent the email.", "E-postayı gönderdim."], ["Can you send the photos?", "Fotoğrafları gönderir misin?"]], "sent|sending"],
      ["find", "zihin", "🔎", "bulmak", [["I can't find my keys.", "Anahtarlarımı bulamıyorum."], ["I found a wallet.", "Bir cüzdan buldum."], ["Did you find it?", "Onu buldun mu?"]], "found|finding"],
      ["leave", "hareket", "🚪", "ayrılmak, bırakmak", [["I leave home at eight.", "Evden sekizde çıkarım."], ["Leave me alone.", "Beni yalnız bırak."], ["The train left.", "Tren gitti."]], "left|leaving"],
      ["stay", "hareket", "🏨", "kalmak", [["Stay here.", "Burada kal."], ["We stayed at a hotel.", "Bir otelde kaldık."], ["How long are you staying?", "Ne kadar kalıyorsun?"]], ""],
      ["walk", "hareket", "🚶‍♂️", "yürümek", [["I walk to school.", "Okula yürüyerek giderim."], ["Let's walk together.", "Birlikte yürüyelim."], ["We walked by the sea.", "Deniz kenarında yürüdük."]], ""],
      ["run", "hareket", "🏃‍♀️", "koşmak", [["I run every morning.", "Her sabah koşarım."], ["Don't run!", "Koşma!"], ["He ran to the bus.", "Otobüse koştu."]], "ran|running"],
      ["drive", "hareket", "🚗", "araba sürmek", [["Can you drive?", "Araba sürebilir misin?"], ["I drive to work.", "İşe arabayla giderim."], ["She drove very fast.", "Çok hızlı sürdü."]], "drove|driven|driving"],
      ["sit", "hareket", "🪑", "oturmak", [["Sit down, please.", "Oturun lütfen."], ["Can I sit here?", "Buraya oturabilir miyim?"], ["We sat in the garden.", "Bahçede oturduk."]], "sat|sitting"],
      ["stand", "hareket", "🧍", "ayakta durmak", [["Stand up!", "Ayağa kalk!"], ["I can't stand the cold.", "Soğuğa dayanamam."], ["He stood near the door.", "Kapının yanında durdu."]], "stood|standing"],
      ["live", "günlük", "🏠", "yaşamak, oturmak", [["I live in Istanbul.", "İstanbul'da yaşıyorum."], ["Where do you live?", "Nerede oturuyorsun?"], ["They lived in London.", "Londra'da yaşadılar."]], ""],
      ["eat", "günlük", "🍽️", "yemek", [["Let's eat something.", "Bir şey yiyelim."], ["I ate too much.", "Çok fazla yedim."], ["What do you eat for breakfast?", "Kahvaltıda ne yersin?"]], "ate|eaten|eating"],
      ["drink", "günlük", "🥤", "içmek", [["I drink tea every morning.", "Her sabah çay içerim."], ["Drink some water.", "Biraz su iç."], ["We drank coffee together.", "Birlikte kahve içtik."]], "drank|drunk|drinking"],
      ["sleep", "günlük", "😴", "uyumak", [["I sleep eight hours.", "Sekiz saat uyurum."], ["Did you sleep well?", "İyi uyudun mu?"], ["The baby is sleeping.", "Bebek uyuyor."]], "slept|sleeping"],
      ["read", "günlük", "📚", "okumak", [["I read before bed.", "Yatmadan önce okurum."], ["Read the question again.", "Soruyu tekrar oku."], ["Have you read this book?", "Bu kitabı okudun mu?"]], "reading"],
      ["write", "günlük", "✍️", "yazmak", [["Write your name here.", "Adını buraya yaz."], ["I wrote a letter.", "Bir mektup yazdım."], ["She is writing a book.", "Bir kitap yazıyor."]], "wrote|written|writing"],
      ["help", "iletişim", "🤝", "yardım etmek", [["Can you help me?", "Bana yardım edebilir misin?"], ["Thanks for helping.", "Yardım ettiğin için teşekkürler."], ["I helped my dad.", "Babama yardım ettim."]], ""],
      ["wait", "günlük", "⏳", "beklemek", [["Wait for me!", "Beni bekle!"], ["I waited for an hour.", "Bir saat bekledim."], ["I can't wait to see you.", "Seni görmek için sabırsızlanıyorum."]], ""],
      ["change", "yapma", "🔄", "değiştirmek, değişmek", [["I changed my mind.", "Fikrimi değiştirdim."], ["Things change.", "Her şey değişir."], ["Can I change my seat?", "Yerimi değiştirebilir miyim?"]], ""],
      ["play", "günlük", "⚽", "oynamak, çalmak", [["Let's play a game.", "Bir oyun oynayalım."], ["I play the guitar.", "Gitar çalarım."], ["The kids are playing outside.", "Çocuklar dışarıda oynuyor."]], ""],
      ["cook", "günlük", "🍳", "yemek pişirmek", [["I cook dinner every night.", "Her akşam yemek pişiririm."], ["Can you cook?", "Yemek yapabilir misin?"], ["My mom cooked rice.", "Annem pilav pişirdi."]], ""],
      ["clean", "günlük", "🧹", "temizlemek", [["Clean your room.", "Odanı temizle."], ["We cleaned the house.", "Evi temizledik."], ["I clean the kitchen every day.", "Mutfağı her gün temizlerim."]], ""],
      ["meet", "iletişim", "🤝", "buluşmak, tanışmak", [["Nice to meet you.", "Tanıştığımıza memnun oldum."], ["Let's meet at six.", "Altıda buluşalım."], ["I met an old friend.", "Eski bir arkadaşıma rastladım."]], "met|meeting"],
      ["show", "iletişim", "👉", "göstermek", [["Show me your photos.", "Bana fotoğraflarını göster."], ["Can you show me the way?", "Bana yolu gösterebilir misin?"], ["He showed me his new car.", "Bana yeni arabasını gösterdi."]], "shown"],
      ["become", "yapma", "🌱", "olmak (dönüşmek)", [["I want to become a doctor.", "Doktor olmak istiyorum."], ["It became cold.", "Hava soğudu."], ["They became friends.", "Arkadaş oldular."]], "became|becoming"],
      ["turn", "hareket", "↪️", "dönmek, çevirmek", [["Turn left here.", "Burada sola dön."], ["Turn on the light.", "Işığı aç."], ["He turned around.", "Arkasına döndü."]], ""],
      ["move", "hareket", "📦", "taşınmak, hareket etmek", [["We moved to a new house.", "Yeni bir eve taşındık."], ["Don't move!", "Kıpırdama!"], ["Can you move your car?", "Arabanı çekebilir misin?"]], ""],
      ["believe", "zihin", "🙌", "inanmak", [["I believe you.", "Sana inanıyorum."], ["I can't believe it!", "İnanamıyorum!"], ["Do you believe in luck?", "Şansa inanır mısın?"]], ""],
      ["hope", "zihin", "🌈", "umut etmek", [["I hope you are well.", "Umarım iyisindir."], ["I hope so.", "Umarım öyledir."], ["We hope to see you soon.", "Seni yakında görmeyi umuyoruz."]], ""],
      ["lose", "alma-verme", "😟", "kaybetmek", [["I lost my wallet.", "Cüzdanımı kaybettim."], ["Don't lose hope.", "Umudunu kaybetme."], ["We lost the game.", "Maçı kaybettik."]], "lost|losing"],
      ["win", "alma-verme", "🏆", "kazanmak (yarış)", [["We won the match.", "Maçı kazandık."], ["Who is winning?", "Kim kazanıyor?"], ["I want to win.", "Kazanmak istiyorum."]], "won|winning"],
      ["sell", "alma-verme", "🏷️", "satmak", [["I sold my old car.", "Eski arabamı sattım."], ["Do you sell coffee here?", "Burada kahve satıyor musunuz?"], ["They sell fresh bread.", "Taze ekmek satıyorlar."]], "sold|selling"],
      ["carry", "alma-verme", "🧳", "taşımak", [["Can you carry this bag?", "Bu çantayı taşıyabilir misin?"], ["I carried the boxes.", "Kutuları taşıdım."], ["She always carries a book.", "Hep yanında bir kitap taşır."]], "carries|carried|carrying"],
      ["wear", "günlük", "👕", "giymek, takmak", [["I wear glasses.", "Gözlük takarım."], ["What should I wear?", "Ne giymeliyim?"], ["She wore a red dress.", "Kırmızı bir elbise giydi."]], "wore|worn|wearing"],
      ["spend", "alma-verme", "💸", "harcamak, geçirmek", [["I spent too much money.", "Çok fazla para harcadım."], ["We spent the day at the beach.", "Günü sahilde geçirdik."], ["How do you spend your free time?", "Boş zamanını nasıl geçirirsin?"]], "spent|spending"],
      ["travel", "hareket", "✈️", "seyahat etmek", [["I love to travel.", "Seyahat etmeyi çok severim."], ["We travelled by train.", "Trenle seyahat ettik."], ["Do you travel a lot?", "Çok seyahat eder misin?"]], "travelled|traveled|travelling|traveling"],
      ["visit", "hareket", "🏛️", "ziyaret etmek", [["I visited my grandma.", "Büyükannemi ziyaret ettim."], ["Come and visit us.", "Gel bizi ziyaret et."], ["We want to visit Paris.", "Paris'i gezmek istiyoruz."]], ""],
      ["answer", "iletişim", "🙋", "cevap vermek", [["Answer the phone, please.", "Telefona bak lütfen."], ["He didn't answer my question.", "Soruma cevap vermedi."], ["Can you answer this?", "Bunu cevaplayabilir misin?"]], ""],
      ["break", "yapma", "💥", "kırmak, bozmak", [["I broke my phone.", "Telefonumu kırdım."], ["Don't break the glass.", "Bardağı kırma."], ["Let's take a break.", "Biraz mola verelim."]], "broke|broken|breaking"],
    ],
  },
  isim: {
    ad: "En Çok Kullanılan İsimler", ikon: "📦", tekil: "isim",
    giris: "Günlük hayatta en sık geçen isimler (nesneler, kişiler, yerler). Bir isme dokun, cümlelerde nasıl kullanıldığını gör.",
    gruplar: [
      { e: "insanlar", ok: "👥", renk: "#d8453b", anlam: "aile, kişiler, meslekler" },
      { e: "zaman", ok: "⏰", renk: "#e09f1f", anlam: "gün, hafta, yıl…" },
      { e: "yerler", ok: "📍", renk: "#2a9d5c", anlam: "ev, okul, şehir…" },
      { e: "eşyalar", ok: "🏠", renk: "#3b82c4", anlam: "evde ve üstümüzde olanlar" },
      { e: "yiyecek", ok: "🍎", renk: "#c2507a", anlam: "yemek ve içecekler" },
      { e: "soyut", ok: "💡", renk: "#8b5cf6", anlam: "iş, fikir, sorun gibi elle tutulmayanlar" },
    ],
    liste: [
      ["person", "insanlar", "🧑", "kişi", [["She is a nice person.", "O iyi bir insan."], ["Two people are waiting.", "İki kişi bekliyor."], ["He is the right person for this job.", "Bu iş için doğru kişi o."]], "people"],
      ["man", "insanlar", "👨", "adam", [["Who is that man?", "O adam kim?"], ["He is a good man.", "O iyi bir adam."], ["Three men came in.", "Üç adam içeri girdi."]], "men"],
      ["woman", "insanlar", "👩", "kadın", [["That woman is my teacher.", "O kadın benim öğretmenim."], ["She is a strong woman.", "O güçlü bir kadın."], ["Two women are talking.", "İki kadın konuşuyor."]], "women"],
      ["child", "insanlar", "🧒", "çocuk", [["I have one child.", "Bir çocuğum var."], ["The children are playing.", "Çocuklar oynuyor."], ["When I was a child, I lived here.", "Çocukken burada yaşıyordum."]], "children"],
      ["friend", "insanlar", "🫂", "arkadaş", [["She is my best friend.", "O benim en iyi arkadaşım."], ["I met my friends.", "Arkadaşlarımla buluştum."], ["Can I bring a friend?", "Bir arkadaşımı getirebilir miyim?"]], ""],
      ["family", "insanlar", "👨‍👩‍👧", "aile", [["I love my family.", "Ailemi çok seviyorum."], ["How is your family?", "Ailen nasıl?"], ["We have a big family.", "Kalabalık bir ailemiz var."]], "families"],
      ["mother", "insanlar", "👩‍👧", "anne", [["My mother is a teacher.", "Annem öğretmen."], ["Call your mother.", "Anneni ara."], ["I look like my mother.", "Anneme benziyorum."]], ""],
      ["father", "insanlar", "👨‍👦", "baba", [["My father works in a bank.", "Babam bir bankada çalışıyor."], ["His father is very tall.", "Babası çok uzun boylu."], ["I talked to my father.", "Babamla konuştum."]], ""],
      ["teacher", "insanlar", "👩‍🏫", "öğretmen", [["Our teacher is very kind.", "Öğretmenimiz çok nazik."], ["Ask the teacher.", "Öğretmene sor."], ["I want to be a teacher.", "Öğretmen olmak istiyorum."]], ""],
      ["doctor", "insanlar", "🩺", "doktor", [["I need a doctor.", "Bir doktora ihtiyacım var."], ["Go to the doctor.", "Doktora git."], ["The doctor said I'm fine.", "Doktor iyi olduğumu söyledi."]], ""],
      ["time", "zaman", "⏱️", "zaman, vakit", [["What time is it?", "Saat kaç?"], ["I don't have time.", "Vaktim yok."], ["We had a great time.", "Çok güzel vakit geçirdik."]], ""],
      ["day", "zaman", "📅", "gün", [["Have a nice day!", "İyi günler!"], ["I work five days a week.", "Haftada beş gün çalışırım."], ["What a beautiful day!", "Ne güzel bir gün!"]], ""],
      ["week", "zaman", "🗓️", "hafta", [["See you next week.", "Haftaya görüşürüz."], ["I go to the gym twice a week.", "Haftada iki kez spor salonuna giderim."], ["Last week was busy.", "Geçen hafta yoğundu."]], ""],
      ["month", "zaman", "🌙", "ay", [["I moved here last month.", "Geçen ay buraya taşındım."], ["It costs 100 lira a month.", "Ayda 100 lira tutuyor."], ["We have a holiday next month.", "Gelecek ay tatilimiz var."]], ""],
      ["year", "zaman", "🎆", "yıl", [["Happy New Year!", "Mutlu yıllar!"], ["I'm thirty years old.", "Otuz yaşındayım."], ["We met two years ago.", "İki yıl önce tanıştık."]], ""],
      ["morning", "zaman", "🌅", "sabah", [["Good morning!", "Günaydın!"], ["I drink coffee in the morning.", "Sabah kahve içerim."], ["See you tomorrow morning.", "Yarın sabah görüşürüz."]], ""],
      ["night", "zaman", "🌃", "gece", [["Good night!", "İyi geceler!"], ["I work at night.", "Geceleri çalışırım."], ["Last night was fun.", "Dün gece eğlenceliydi."]], ""],
      ["hour", "zaman", "🕐", "saat (süre)", [["I waited for an hour.", "Bir saat bekledim."], ["The film is two hours long.", "Film iki saat sürüyor."], ["I'll be back in an hour.", "Bir saate dönerim."]], ""],
      ["minute", "zaman", "⏲️", "dakika", [["Wait a minute.", "Bir dakika bekle."], ["The bus comes in five minutes.", "Otobüs beş dakika içinde geliyor."], ["Do you have a minute?", "Bir dakikan var mı?"]], ""],
      ["weekend", "zaman", "🛋️", "hafta sonu", [["Have a nice weekend!", "İyi hafta sonları!"], ["What did you do at the weekend?", "Hafta sonu ne yaptın?"], ["I relax at the weekend.", "Hafta sonu dinlenirim."]], ""],
      ["home", "yerler", "🏡", "ev, yuva", [["I'm at home.", "Evdeyim."], ["Let's go home.", "Hadi eve gidelim."], ["Make yourself at home.", "Kendi evindeymiş gibi rahat ol."]], ""],
      ["house", "yerler", "🏠", "ev (bina)", [["They live in a big house.", "Büyük bir evde yaşıyorlar."], ["Come to my house.", "Benim eve gel."], ["This house is very old.", "Bu ev çok eski."]], ""],
      ["room", "yerler", "🛏️", "oda", [["My room is small.", "Odam küçük."], ["Is there a room for tonight?", "Bu gece için boş oda var mı?"], ["Clean your room.", "Odanı temizle."]], ""],
      ["school", "yerler", "🏫", "okul", [["I go to school by bus.", "Okula otobüsle giderim."], ["School starts at eight.", "Okul sekizde başlar."], ["Is he at school?", "Okulda mı?"]], ""],
      ["city", "yerler", "🏙️", "şehir", [["Istanbul is a big city.", "İstanbul büyük bir şehir."], ["I live in the city center.", "Şehir merkezinde yaşıyorum."], ["Which city are you from?", "Hangi şehirdensin?"]], "cities"],
      ["country", "yerler", "🗺️", "ülke", [["Which country are you from?", "Hangi ülkedensin?"], ["I want to visit many countries.", "Birçok ülkeyi gezmek istiyorum."], ["It's a beautiful country.", "Güzel bir ülke."]], "countries"],
      ["street", "yerler", "🛣️", "sokak, cadde", [["I live on this street.", "Bu sokakta yaşıyorum."], ["Cross the street carefully.", "Caddeden dikkatli geç."], ["The street is very busy.", "Cadde çok kalabalık."]], ""],
      ["office", "yerler", "🏢", "ofis", [["I'm at the office.", "Ofisteyim."], ["Our office is on the third floor.", "Ofisimiz üçüncü katta."], ["I left the office early.", "Ofisten erken çıktım."]], ""],
      ["shop", "yerler", "🏪", "dükkân, mağaza", [["The shop is closed.", "Dükkân kapalı."], ["Is there a shop near here?", "Buralarda bir dükkân var mı?"], ["I bought it from that shop.", "Onu o dükkândan aldım."]], ""],
      ["hospital", "yerler", "🏥", "hastane", [["He is in hospital.", "Hastanede."], ["Where is the nearest hospital?", "En yakın hastane nerede?"], ["We went to the hospital.", "Hastaneye gittik."]], ""],
      ["phone", "eşyalar", "📱", "telefon", [["Where is my phone?", "Telefonum nerede?"], ["My phone is dead.", "Telefonumun şarjı bitti."], ["Can I use your phone?", "Telefonunu kullanabilir miyim?"]], ""],
      ["car", "eşyalar", "🚗", "araba", [["I have a new car.", "Yeni bir arabam var."], ["Let's go by car.", "Arabayla gidelim."], ["Where did you park the car?", "Arabayı nereye park ettin?"]], ""],
      ["door", "eşyalar", "🚪", "kapı", [["Close the door, please.", "Kapıyı kapat lütfen."], ["Someone is at the door.", "Kapıda biri var."], ["The door is open.", "Kapı açık."]], ""],
      ["table", "eşyalar", "🍽️", "masa", [["Put it on the table.", "Onu masaya koy."], ["A table for two, please.", "İki kişilik bir masa lütfen."], ["The keys are on the table.", "Anahtarlar masanın üstünde."]], ""],
      ["book", "eşyalar", "📕", "kitap", [["I'm reading a good book.", "İyi bir kitap okuyorum."], ["Open your books.", "Kitaplarınızı açın."], ["This book is mine.", "Bu kitap benim."]], ""],
      ["bag", "eşyalar", "👜", "çanta", [["My bag is heavy.", "Çantam ağır."], ["Don't forget your bag.", "Çantanı unutma."], ["Do you need a bag?", "Poşet ister misiniz?"]], ""],
      ["money", "eşyalar", "💰", "para", [["I don't have much money.", "Çok param yok."], ["Save your money.", "Paranı biriktir."], ["How much money do you need?", "Ne kadar paraya ihtiyacın var?"]], ""],
      ["key", "eşyalar", "🔑", "anahtar", [["I lost my keys.", "Anahtarlarımı kaybettim."], ["Here is the key.", "İşte anahtar."], ["This is the key to success.", "Başarının anahtarı bu."]], ""],
      ["computer", "eşyalar", "💻", "bilgisayar", [["My computer is slow.", "Bilgisayarım yavaş."], ["I work on a computer.", "Bilgisayarda çalışırım."], ["Turn off the computer.", "Bilgisayarı kapat."]], ""],
      ["clothes", "eşyalar", "👕", "kıyafetler", [["I need new clothes.", "Yeni kıyafetlere ihtiyacım var."], ["Put on your clothes.", "Kıyafetlerini giy."], ["These clothes are dirty.", "Bu kıyafetler kirli."]], ""],
      ["water", "yiyecek", "💧", "su", [["Can I have some water?", "Biraz su alabilir miyim?"], ["Drink more water.", "Daha fazla su iç."], ["The water is cold.", "Su soğuk."]], ""],
      ["food", "yiyecek", "🍲", "yemek, yiyecek", [["The food is delicious.", "Yemek çok lezzetli."], ["I love Turkish food.", "Türk yemeklerini çok severim."], ["Is there any food at home?", "Evde yiyecek bir şey var mı?"]], ""],
      ["bread", "yiyecek", "🍞", "ekmek", [["Buy some bread, please.", "Lütfen biraz ekmek al."], ["This bread is fresh.", "Bu ekmek taze."], ["I eat bread with cheese.", "Ekmeği peynirle yerim."]], ""],
      ["coffee", "yiyecek", "☕", "kahve", [["Let's have a coffee.", "Bir kahve içelim."], ["I drink my coffee black.", "Kahvemi sade içerim."], ["Would you like some coffee?", "Kahve ister misin?"]], ""],
      ["tea", "yiyecek", "🍵", "çay", [["I drink tea every morning.", "Her sabah çay içerim."], ["Two teas, please.", "İki çay lütfen."], ["The tea is too hot.", "Çay çok sıcak."]], "teas"],
      ["breakfast", "yiyecek", "🥐", "kahvaltı", [["What's for breakfast?", "Kahvaltıda ne var?"], ["I never skip breakfast.", "Kahvaltıyı asla atlamam."], ["We had breakfast together.", "Birlikte kahvaltı yaptık."]], ""],
      ["dinner", "yiyecek", "🍝", "akşam yemeği", [["Dinner is ready.", "Akşam yemeği hazır."], ["Let's have dinner together.", "Birlikte akşam yemeği yiyelim."], ["What did you have for dinner?", "Akşam yemeğinde ne yedin?"]], ""],
      ["fruit", "yiyecek", "🍓", "meyve", [["I eat fruit every day.", "Her gün meyve yerim."], ["What's your favorite fruit?", "En sevdiğin meyve ne?"], ["This fruit is sweet.", "Bu meyve tatlı."]], ""],
      ["work", "soyut", "💼", "iş", [["I'm at work.", "İşteyim."], ["I have a lot of work.", "Çok işim var."], ["Good work!", "Güzel iş!"]], ""],
      ["job", "soyut", "👔", "iş, meslek", [["I found a new job.", "Yeni bir iş buldum."], ["What's your job?", "Mesleğin ne?"], ["You did a great job.", "Harika bir iş çıkardın."]], ""],
      ["life", "soyut", "🌿", "hayat", [["Life is beautiful.", "Hayat güzel."], ["This is my life.", "Bu benim hayatım."], ["I've never seen it in my life.", "Hayatımda hiç görmedim."]], "lives"],
      ["problem", "soyut", "⚠️", "sorun", [["No problem!", "Sorun değil!"], ["What's the problem?", "Sorun ne?"], ["We have a big problem.", "Büyük bir sorunumuz var."]], ""],
      ["idea", "soyut", "💡", "fikir", [["That's a good idea!", "Bu iyi bir fikir!"], ["I have no idea.", "Hiçbir fikrim yok."], ["Do you have any ideas?", "Hiç fikrin var mı?"]], ""],
      ["question", "soyut", "❓", "soru", [["Can I ask a question?", "Bir soru sorabilir miyim?"], ["That's a good question.", "Güzel soru."], ["Answer the questions.", "Soruları cevapla."]], ""],
      ["name", "soyut", "🏷️", "isim, ad", [["What's your name?", "Adın ne?"], ["My name is Ali.", "Benim adım Ali."], ["I forgot his name.", "Onun adını unuttum."]], ""],
      ["way", "soyut", "🧭", "yol, yöntem", [["Is this the right way?", "Doğru yol bu mu?"], ["There is no other way.", "Başka yolu yok."], ["I like the way you talk.", "Konuşma tarzını seviyorum."]], ""],
      ["thing", "soyut", "🧸", "şey", [["I have many things to do.", "Yapacak çok şeyim var."], ["What's that thing?", "O şey ne?"], ["I bought a few things.", "Birkaç şey aldım."]], ""],
      ["help", "soyut", "🛟", "yardım", [["Thanks for your help.", "Yardımın için teşekkürler."], ["Do you need help?", "Yardıma ihtiyacın var mı?"], ["I need some help.", "Biraz yardıma ihtiyacım var."]], ""],
    ],
  },
  sifat: {
    ad: "En Çok Kullanılan Sıfatlar", ikon: "🎨", tekil: "sıfat",
    giris: "İsimleri anlatan, en sık kullanılan sıfatlar. Zıt anlamlıları birlikte öğrenmek akılda kalmayı kolaylaştırır.",
    gruplar: [
      { e: "duygu", ok: "😊", renk: "#e09f1f", anlam: "hisler ve ruh hâli" },
      { e: "boyut", ok: "📏", renk: "#2a9d5c", anlam: "büyüklük, uzunluk, ağırlık" },
      { e: "nitelik", ok: "⭐", renk: "#3b82c4", anlam: "iyi, kötü, kolay, zor…" },
      { e: "görünüş", ok: "👀", renk: "#c2507a", anlam: "renk, temizlik, yaş, sıcaklık" },
      { e: "kişilik", ok: "🧑", renk: "#8b5cf6", anlam: "insanları anlatan sıfatlar" },
    ],
    liste: [
      ["good", "nitelik", "👍", "iyi", [["That's a good idea.", "Bu iyi bir fikir."], ["Have a good day!", "İyi günler!"], ["The food was very good.", "Yemek çok iyiydi."]], "better|best"],
      ["bad", "nitelik", "👎", "kötü", [["I had a bad day.", "Kötü bir gün geçirdim."], ["That's not bad.", "Fena değil."], ["The weather is bad today.", "Bugün hava kötü."]], "worse|worst"],
      ["new", "görünüş", "✨", "yeni", [["I bought a new phone.", "Yeni bir telefon aldım."], ["Is this new?", "Bu yeni mi?"], ["Happy New Year!", "Mutlu yıllar!"]], "newer|newest"],
      ["old", "görünüş", "👴", "eski, yaşlı", [["This is an old house.", "Bu eski bir ev."], ["How old are you?", "Kaç yaşındasın?"], ["My grandpa is very old.", "Dedem çok yaşlı."]], "older|oldest"],
      ["young", "görünüş", "👶", "genç", [["She is very young.", "O çok genç."], ["When I was young, I played football.", "Gençken futbol oynardım."], ["He looks young.", "Genç görünüyor."]], "younger|youngest"],
      ["big", "boyut", "🐘", "büyük", [["They have a big house.", "Büyük bir evleri var."], ["This shirt is too big.", "Bu gömlek çok büyük."], ["It's a big problem.", "Bu büyük bir sorun."]], "bigger|biggest"],
      ["small", "boyut", "🐭", "küçük", [["I live in a small town.", "Küçük bir kasabada yaşıyorum."], ["This room is small.", "Bu oda küçük."], ["Can I have a small coffee?", "Küçük bir kahve alabilir miyim?"]], "smaller|smallest"],
      ["long", "boyut", "📏", "uzun", [["She has long hair.", "Uzun saçları var."], ["It was a long day.", "Uzun bir gündü."], ["How long is the film?", "Film ne kadar uzun?"]], "longer|longest"],
      ["short", "boyut", "📐", "kısa", [["He is short.", "O kısa boylu."], ["Life is short.", "Hayat kısa."], ["Let's take a short break.", "Kısa bir mola verelim."]], "shorter|shortest"],
      ["tall", "boyut", "🦒", "uzun boylu", [["My brother is very tall.", "Erkek kardeşim çok uzun boylu."], ["How tall are you?", "Boyun kaç?"], ["It's a tall building.", "Yüksek bir bina."]], "taller|tallest"],
      ["heavy", "boyut", "🏋️", "ağır", [["This bag is heavy.", "Bu çanta ağır."], ["There is heavy traffic.", "Yoğun trafik var."], ["It was a heavy rain.", "Şiddetli bir yağmurdu."]], "heavier|heaviest"],
      ["light", "boyut", "🪶", "hafif, açık (renk)", [["This box is light.", "Bu kutu hafif."], ["I want a light lunch.", "Hafif bir öğle yemeği istiyorum."], ["She has light blue eyes.", "Açık mavi gözleri var."]], "lighter|lightest"],
      ["happy", "duygu", "😄", "mutlu", [["I'm so happy!", "Çok mutluyum!"], ["Happy birthday!", "İyi ki doğdun!"], ["Are you happy here?", "Burada mutlu musun?"]], "happier|happiest"],
      ["sad", "duygu", "😢", "üzgün", [["Why are you sad?", "Neden üzgünsün?"], ["It's a sad story.", "Üzücü bir hikâye."], ["I felt sad yesterday.", "Dün üzgündüm."]], "sadder|saddest"],
      ["tired", "duygu", "🥱", "yorgun", [["I'm very tired.", "Çok yorgunum."], ["You look tired.", "Yorgun görünüyorsun."], ["I'm tired of waiting.", "Beklemekten bıktım."]], ""],
      ["hungry", "duygu", "🍔", "aç", [["I'm hungry.", "Acıktım."], ["Are you hungry?", "Aç mısın?"], ["The kids are hungry.", "Çocuklar aç."]], "hungrier"],
      ["angry", "duygu", "😠", "kızgın", [["Don't be angry.", "Kızma."], ["She is angry with me.", "Bana kızgın."], ["Why are you so angry?", "Neden bu kadar kızgınsın?"]], "angrier"],
      ["afraid", "duygu", "😨", "korkmuş", [["I'm afraid of dogs.", "Köpeklerden korkarım."], ["Don't be afraid.", "Korkma."], ["I'm afraid I can't come.", "Korkarım gelemeyeceğim."]], ""],
      ["bored", "duygu", "😑", "sıkılmış", [["I'm bored.", "Sıkıldım."], ["Are you bored?", "Sıkıldın mı?"], ["The kids got bored.", "Çocuklar sıkıldı."]], ""],
      ["excited", "duygu", "🤩", "heyecanlı", [["I'm so excited!", "Çok heyecanlıyım!"], ["We're excited about the trip.", "Gezi için heyecanlıyız."], ["The children are excited.", "Çocuklar heyecanlı."]], ""],
      ["easy", "nitelik", "🟢", "kolay", [["It's easy.", "Kolay."], ["English is not easy.", "İngilizce kolay değil."], ["Take it easy.", "Sakin ol."]], "easier|easiest"],
      ["difficult", "nitelik", "🔴", "zor", [["This question is difficult.", "Bu soru zor."], ["It was a difficult day.", "Zor bir gündü."], ["Is it difficult to learn?", "Öğrenmesi zor mu?"]], ""],
      ["hard", "nitelik", "🪨", "zor, sert", [["This exam is hard.", "Bu sınav zor."], ["The bed is too hard.", "Yatak çok sert."], ["It's hard to say.", "Söylemesi zor."]], "harder|hardest"],
      ["important", "nitelik", "❗", "önemli", [["This is very important.", "Bu çok önemli."], ["Family is important to me.", "Aile benim için önemli."], ["I have an important meeting.", "Önemli bir toplantım var."]], ""],
      ["right", "nitelik", "✔️", "doğru, haklı", [["You are right.", "Haklısın."], ["Is this the right answer?", "Doğru cevap bu mu?"], ["That's right!", "Aynen öyle!"]], ""],
      ["wrong", "nitelik", "✖️", "yanlış", [["That's wrong.", "Bu yanlış."], ["What's wrong?", "Sorun ne?"], ["I took the wrong bus.", "Yanlış otobüse bindim."]], ""],
      ["true", "nitelik", "✅", "doğru, gerçek", [["Is it true?", "Doğru mu?"], ["That's not true.", "Bu doğru değil."], ["It's a true story.", "Gerçek bir hikâye."]], ""],
      ["same", "nitelik", "🟰", "aynı", [["We have the same shoes.", "Aynı ayakkabılarımız var."], ["It's the same thing.", "Aynı şey."], ["Same to you!", "Sana da!"]], ""],
      ["different", "nitelik", "🔀", "farklı", [["We are very different.", "Biz çok farklıyız."], ["Try a different way.", "Farklı bir yol dene."], ["It's different here.", "Burası farklı."]], ""],
      ["free", "nitelik", "🆓", "boş, ücretsiz", [["Are you free tonight?", "Bu akşam boş musun?"], ["The entry is free.", "Giriş ücretsiz."], ["Is this seat free?", "Bu koltuk boş mu?"]], ""],
      ["busy", "nitelik", "📆", "meşgul, yoğun", [["I'm busy now.", "Şu an meşgulüm."], ["It was a busy week.", "Yoğun bir haftaydı."], ["The road is busy.", "Yol kalabalık."]], "busier|busiest"],
      ["expensive", "nitelik", "💎", "pahalı", [["This car is expensive.", "Bu araba pahalı."], ["Is it expensive?", "Pahalı mı?"], ["Istanbul is an expensive city.", "İstanbul pahalı bir şehir."]], ""],
      ["cheap", "nitelik", "🪙", "ucuz", [["This shirt is cheap.", "Bu gömlek ucuz."], ["I found a cheap hotel.", "Ucuz bir otel buldum."], ["It's not cheap.", "Ucuz değil."]], "cheaper|cheapest"],
      ["beautiful", "görünüş", "🌸", "güzel", [["What a beautiful day!", "Ne güzel bir gün!"], ["You look beautiful.", "Çok güzel görünüyorsun."], ["It's a beautiful city.", "Güzel bir şehir."]], ""],
      ["nice", "nitelik", "😊", "hoş, güzel", [["Nice to meet you.", "Tanıştığımıza memnun oldum."], ["Have a nice day!", "İyi günler!"], ["That's a nice dress.", "Güzel bir elbise."]], "nicer|nicest"],
      ["hot", "görünüş", "🔥", "sıcak", [["It's very hot today.", "Bugün hava çok sıcak."], ["The soup is hot.", "Çorba sıcak."], ["I want a hot drink.", "Sıcak bir içecek istiyorum."]], "hotter|hottest"],
      ["cold", "görünüş", "🥶", "soğuk", [["It's cold outside.", "Dışarısı soğuk."], ["I'm cold.", "Üşüyorum."], ["A cold drink, please.", "Soğuk bir içecek lütfen."]], "colder|coldest"],
      ["clean", "görünüş", "🧼", "temiz", [["The room is clean.", "Oda temiz."], ["Keep your hands clean.", "Ellerini temiz tut."], ["I need a clean towel.", "Temiz bir havluya ihtiyacım var."]], "cleaner|cleanest"],
      ["dirty", "görünüş", "🦠", "kirli", [["My shoes are dirty.", "Ayakkabılarım kirli."], ["Don't touch it, it's dirty.", "Dokunma, kirli."], ["The kitchen is dirty.", "Mutfak kirli."]], ""],
      ["full", "görünüş", "🈵", "dolu, tok", [["The bus is full.", "Otobüs dolu."], ["I'm full, thanks.", "Doydum, teşekkürler."], ["The glass is full.", "Bardak dolu."]], ""],
      ["empty", "görünüş", "🫙", "boş", [["The fridge is empty.", "Buzdolabı boş."], ["The streets were empty.", "Sokaklar boştu."], ["Is this box empty?", "Bu kutu boş mu?"]], ""],
      ["fast", "nitelik", "⚡", "hızlı", [["This car is fast.", "Bu araba hızlı."], ["Don't drive so fast.", "Bu kadar hızlı sürme."], ["He is a fast runner.", "Hızlı bir koşucu."]], "faster|fastest"],
      ["slow", "nitelik", "🐢", "yavaş", [["The internet is slow.", "İnternet yavaş."], ["Please be slow.", "Lütfen yavaş ol."], ["It was a slow day.", "Ağır geçen bir gündü."]], "slower|slowest"],
      ["kind", "kişilik", "🤗", "nazik, iyi kalpli", [["She is very kind.", "O çok nazik."], ["That's very kind of you.", "Çok naziksin."], ["Be kind to others.", "Başkalarına iyi davran."]], "kinder|kindest"],
      ["funny", "kişilik", "😂", "komik", [["He is so funny.", "O çok komik."], ["It's a funny film.", "Komik bir film."], ["That's not funny!", "Hiç komik değil!"]], "funnier|funniest"],
      ["smart", "kişilik", "🧠", "zeki", [["She is very smart.", "O çok zeki."], ["That's a smart idea.", "Akıllıca bir fikir."], ["You are smarter than me.", "Benden daha zekisin."]], "smarter|smartest"],
      ["lazy", "kişilik", "🛌", "tembel", [["Don't be lazy.", "Tembellik yapma."], ["I feel lazy today.", "Bugün tembellik çöktü."], ["My cat is very lazy.", "Kedim çok tembel."]], "lazier|laziest"],
      ["friendly", "kişilik", "🫶", "cana yakın", [["People here are friendly.", "Buradaki insanlar cana yakın."], ["He is a friendly dog.", "Uysal bir köpek."], ["She was very friendly to me.", "Bana çok sıcak davrandı."]], ""],
      ["ready", "nitelik", "🚀", "hazır", [["Are you ready?", "Hazır mısın?"], ["Dinner is ready.", "Yemek hazır."], ["I'm not ready yet.", "Henüz hazır değilim."]], ""],
      ["sure", "nitelik", "👌", "emin", [["Are you sure?", "Emin misin?"], ["I'm not sure.", "Emin değilim."], ["Sure, no problem.", "Tabii, sorun değil."]], ""],
    ],
  },
  baglac: {
    ad: "En Çok Kullanılan Bağlaçlar", ikon: "🔗", tekil: "bağlaç",
    giris: "Cümleleri birbirine bağlayan kelimeler. Bağlaç bilen, kısa cümlelerden uzun ve akıcı cümlelere geçer.",
    gruplar: [
      { e: "ekleme", ok: "➕", renk: "#2a9d5c", anlam: "ve, de, hem… hem…" },
      { e: "zıtlık", ok: "↔️", renk: "#d8453b", anlam: "ama, rağmen, oysa" },
      { e: "sebep-sonuç", ok: "🔁", renk: "#3b82c4", anlam: "çünkü, bu yüzden, ki" },
      { e: "zaman", ok: "⏰", renk: "#e09f1f", anlam: "-dığında, önce, sonra, -e kadar" },
      { e: "koşul", ok: "❓", renk: "#8b5cf6", anlam: "eğer, -medikçe, ya da" },
    ],
    liste: [
      ["and", "ekleme", "➕", "ve", [["I like tea and coffee.", "Çay ve kahveyi severim."], ["She sings and dances.", "Şarkı söyler ve dans eder."], ["Come in and sit down.", "İçeri gir ve otur."]], ""],
      ["also", "ekleme", "📎", "ayrıca, de/da", [["I also speak German.", "Almanca da konuşurum."], ["She is also a teacher.", "O da öğretmen."], ["It's cheap and also good.", "Ucuz ve ayrıca iyi."]], ""],
      ["too", "ekleme", "🙋", "de/da (cümle sonunda)", [["I want to come too.", "Ben de gelmek istiyorum."], ["I love you too.", "Ben de seni seviyorum."], ["She is a doctor too.", "O da doktor."]], ""],
      ["both … and", "ekleme", "✌️", "hem … hem de", [["Both my mom and dad work.", "Hem annem hem babam çalışıyor."], ["She is both smart and kind.", "Hem zeki hem nazik."], ["I like both tea and coffee.", "Hem çayı hem kahveyi severim."]], "both"],
      ["not only … but also", "ekleme", "🌟", "sadece … değil, … de", [["He is not only smart but also funny.", "Sadece zeki değil, komik de."], ["She speaks not only English but also French.", "Sadece İngilizce değil, Fransızca da konuşuyor."], ["It's not only cheap but also good.", "Sadece ucuz değil, iyi de."]], "not only|but also"],
      ["but", "zıtlık", "🔀", "ama, fakat", [["I'm tired but happy.", "Yorgunum ama mutluyum."], ["It's small but nice.", "Küçük ama güzel."], ["I called him but he didn't answer.", "Onu aradım ama açmadı."]], ""],
      ["although", "zıtlık", "🌧️", "-e rağmen, -se de", [["Although it was raining, we went out.", "Yağmur yağmasına rağmen dışarı çıktık."], ["Although she is young, she is wise.", "Genç olmasına rağmen bilge."], ["I went to work although I was sick.", "Hasta olmama rağmen işe gittim."]], ""],
      ["however", "zıtlık", "⚖️", "ancak, yine de", [["It's expensive. However, it's very good.", "Pahalı. Ancak çok iyi."], ["I wanted to go. However, I was busy.", "Gitmek istedim. Ancak meşguldüm."], ["The film was long. However, I liked it.", "Film uzundu. Yine de beğendim."]], ""],
      ["while", "zıtlık", "🔄", "oysa; -iken", [["I like tea, while my wife likes coffee.", "Ben çayı severim, oysa eşim kahveyi sever."], ["Don't use your phone while driving.", "Araba sürerken telefon kullanma."], ["He arrived while I was sleeping.", "Ben uyurken geldi."]], ""],
      ["even though", "zıtlık", "💪", "-dığı hâlde", [["Even though I was tired, I finished it.", "Yorgun olduğum hâlde bitirdim."], ["She smiled even though she was sad.", "Üzgün olduğu hâlde gülümsedi."], ["Even though it's cold, he's wearing a T-shirt.", "Hava soğuk olduğu hâlde tişört giyiyor."]], ""],
      ["instead", "zıtlık", "🔃", "onun yerine", [["Let's walk instead.", "Onun yerine yürüyelim."], ["I had tea instead of coffee.", "Kahve yerine çay içtim."], ["Call me instead of texting.", "Mesaj atmak yerine beni ara."]], "instead of"],
      ["because", "sebep-sonuç", "💬", "çünkü", [["I'm late because of the traffic.", "Trafik yüzünden geç kaldım."], ["I stayed home because I was sick.", "Hasta olduğum için evde kaldım."], ["Why? Because I love you.", "Neden mi? Çünkü seni seviyorum."]], "because of"],
      ["so", "sebep-sonuç", "➡️", "bu yüzden, o yüzden", [["It was cold, so I wore a coat.", "Hava soğuktu, o yüzden mont giydim."], ["I was hungry, so I ate.", "Açtım, bu yüzden yedim."], ["It's late, so let's go.", "Geç oldu, o yüzden gidelim."]], ""],
      ["so that", "sebep-sonuç", "🎯", "-sın diye, -mek için", [["Speak slowly so that I can understand.", "Anlayabileyim diye yavaş konuş."], ["I left early so that I wouldn't be late.", "Geç kalmayayım diye erken çıktım."], ["Write it down so that you remember.", "Hatırlayasın diye not al."]], ""],
      ["since", "sebep-sonuç", "📍", "-dığı için; -den beri", [["Since you are here, let's start.", "Madem buradasın, başlayalım."], ["I've lived here since 2010.", "2010'dan beri burada yaşıyorum."], ["Since it was late, we took a taxi.", "Geç olduğu için taksiye bindik."]], ""],
      ["therefore", "sebep-sonuç", "∴", "bu nedenle", [["He was ill; therefore, he didn't come.", "Hastaydı; bu nedenle gelmedi."], ["It's raining; therefore, the match is cancelled.", "Yağmur yağıyor; bu nedenle maç iptal."], ["I think; therefore, I am.", "Düşünüyorum, öyleyse varım."]], ""],
      ["that", "sebep-sonuç", "👉", "ki, -dığı", [["I think that you are right.", "Bence haklısın."], ["I know that he is busy.", "Meşgul olduğunu biliyorum."], ["She said that she was tired.", "Yorgun olduğunu söyledi."]], ""],
      ["when", "zaman", "🕒", "-dığında, -ınca", [["Call me when you arrive.", "Varınca beni ara."], ["When I was a child, I loved cartoons.", "Çocukken çizgi filmleri çok severdim."], ["I was happy when I saw you.", "Seni görünce mutlu oldum."]], ""],
      ["before", "zaman", "⏮️", "-meden önce", [["Wash your hands before you eat.", "Yemeden önce ellerini yıka."], ["I read before I sleep.", "Uyumadan önce okurum."], ["Call me before you come.", "Gelmeden önce beni ara."]], ""],
      ["after", "zaman", "⏭️", "-dıktan sonra", [["After I finish work, I go to the gym.", "İşi bitirdikten sonra spora giderim."], ["We went out after we ate.", "Yedikten sonra dışarı çıktık."], ["Call me after the meeting.", "Toplantıdan sonra beni ara."]], ""],
      ["until", "zaman", "⏸️", "-e kadar, -ene dek", [["Wait until I come back.", "Ben dönene kadar bekle."], ["I'll stay until Friday.", "Cumaya kadar kalacağım."], ["Don't go until I call you.", "Ben seni arayana kadar gitme."]], "till"],
      ["as soon as", "zaman", "⚡", "-ır -maz", [["Call me as soon as you arrive.", "Varır varmaz beni ara."], ["I'll do it as soon as possible.", "Mümkün olan en kısa sürede yaparım."], ["She left as soon as she heard the news.", "Haberi duyar duymaz çıktı."]], ""],
      ["if", "koşul", "🤔", "eğer, -se", [["If it rains, we'll stay home.", "Yağmur yağarsa evde kalırız."], ["If you want, I can help.", "İstersen yardım edebilirim."], ["Call me if you need anything.", "Bir şeye ihtiyacın olursa beni ara."]], ""],
      ["unless", "koşul", "🚫", "-medikçe, -mezse", [["Don't call me unless it's important.", "Önemli olmadıkça beni arama."], ["I won't go unless you come.", "Sen gelmezsen gitmem."], ["You'll be late unless you hurry.", "Acele etmezsen geç kalacaksın."]], ""],
      ["or", "koşul", "🔁", "ya da, veya", [["Tea or coffee?", "Çay mı kahve mi?"], ["Hurry up, or we'll miss the bus.", "Acele et, yoksa otobüsü kaçıracağız."], ["You can call or text me.", "Beni arayabilir ya da mesaj atabilirsin."]], ""],
      ["either … or", "koşul", "☝️", "ya … ya da", [["Either you come or I go.", "Ya sen gelirsin ya da ben giderim."], ["We can either walk or take a taxi.", "Ya yürüyebiliriz ya da taksiye binebiliriz."], ["Either today or tomorrow.", "Ya bugün ya yarın."]], "either"],
      ["neither … nor", "koşul", "🙅", "ne … ne de", [["I like neither tea nor coffee.", "Ne çayı ne kahveyi severim."], ["Neither he nor I knew.", "Ne o biliyordu ne de ben."], ["It's neither hot nor cold.", "Ne sıcak ne soğuk."]], "neither|nor"],
    ],
  },
  zarf: {
    ad: "En Çok Kullanılan Zarflar", ikon: "⏩", tekil: "zarf",
    giris: "Fiilin nasıl, ne zaman, ne sıklıkla ve ne kadar yapıldığını anlatan kelimeler.",
    gruplar: [
      { e: "sıklık", ok: "🔁", renk: "#2a9d5c", anlam: "her zaman, bazen, asla…" },
      { e: "zaman", ok: "⏰", renk: "#e09f1f", anlam: "şimdi, sonra, zaten…" },
      { e: "derece", ok: "📶", renk: "#d8453b", anlam: "çok, biraz, oldukça…" },
      { e: "tarz", ok: "🎨", renk: "#3b82c4", anlam: "yavaşça, dikkatlice, iyi…" },
      { e: "yer", ok: "📍", renk: "#8b5cf6", anlam: "burada, orada, dışarıda…" },
    ],
    liste: [
      ["always", "sıklık", "♾️", "her zaman", [["I always drink coffee in the morning.", "Sabahları her zaman kahve içerim."], ["You are always late.", "Hep geç kalıyorsun."], ["I'll always love you.", "Seni her zaman seveceğim."]], ""],
      ["usually", "sıklık", "📊", "genellikle", [["I usually walk to work.", "Genellikle işe yürüyerek giderim."], ["What do you usually do at the weekend?", "Hafta sonu genelde ne yaparsın?"], ["It's usually quiet here.", "Burası genelde sessizdir."]], ""],
      ["often", "sıklık", "🔂", "sık sık", [["I often go to the cinema.", "Sık sık sinemaya giderim."], ["How often do you exercise?", "Ne sıklıkla spor yaparsın?"], ["It often rains here.", "Burada sık sık yağmur yağar."]], ""],
      ["sometimes", "sıklık", "🌗", "bazen", [["I sometimes cook dinner.", "Bazen akşam yemeğini ben yaparım."], ["Sometimes I feel lonely.", "Bazen kendimi yalnız hissediyorum."], ["We sometimes meet on Sundays.", "Bazen pazar günleri buluşuruz."]], ""],
      ["rarely", "sıklık", "🦄", "nadiren", [["I rarely eat meat.", "Nadiren et yerim."], ["He rarely calls me.", "Beni nadiren arar."], ["It rarely snows here.", "Burada nadiren kar yağar."]], ""],
      ["never", "sıklık", "🚫", "asla, hiç", [["I never smoke.", "Asla sigara içmem."], ["I've never been to London.", "Hiç Londra'ya gitmedim."], ["Never give up!", "Asla pes etme!"]], ""],
      ["ever", "sıklık", "❔", "hiç (soruda)", [["Have you ever been to Italy?", "Hiç İtalya'ya gittin mi?"], ["It's the best film ever.", "Gelmiş geçmiş en iyi film."], ["Do you ever cook?", "Hiç yemek yapar mısın?"]], ""],
      ["again", "sıklık", "🔄", "tekrar, yine", [["Say it again, please.", "Tekrar söyle lütfen."], ["See you again!", "Tekrar görüşmek üzere!"], ["He is late again.", "Yine geç kaldı."]], ""],
      ["now", "zaman", "⏺️", "şimdi", [["I'm busy now.", "Şu an meşgulüm."], ["Let's go now.", "Hadi şimdi gidelim."], ["Where are you now?", "Şimdi neredesin?"]], ""],
      ["today", "zaman", "📅", "bugün", [["What day is it today?", "Bugün günlerden ne?"], ["I'm free today.", "Bugün boşum."], ["It's hot today.", "Bugün hava sıcak."]], ""],
      ["tomorrow", "zaman", "🌅", "yarın", [["See you tomorrow!", "Yarın görüşürüz!"], ["I'll call you tomorrow.", "Seni yarın ararım."], ["Tomorrow is Sunday.", "Yarın pazar."]], ""],
      ["yesterday", "zaman", "🌇", "dün", [["I saw him yesterday.", "Onu dün gördüm."], ["Where were you yesterday?", "Dün neredeydin?"], ["It rained yesterday.", "Dün yağmur yağdı."]], ""],
      ["soon", "zaman", "⏳", "yakında", [["See you soon!", "Görüşmek üzere!"], ["I'll be there soon.", "Birazdan oradayım."], ["The summer is coming soon.", "Yaz yakında geliyor."]], ""],
      ["later", "zaman", "🕗", "sonra, daha sonra", [["See you later!", "Sonra görüşürüz!"], ["I'll do it later.", "Sonra yaparım."], ["Call me later.", "Beni sonra ara."]], ""],
      ["already", "zaman", "✔️", "zaten, çoktan", [["I've already eaten.", "Ben zaten yedim."], ["Are you leaving already?", "Şimdiden gidiyor musun?"], ["It's already ten o'clock.", "Saat çoktan on oldu."]], ""],
      ["yet", "zaman", "⌛", "henüz, daha", [["I haven't finished yet.", "Henüz bitirmedim."], ["Is he here yet?", "Geldi mi daha?"], ["Not yet.", "Henüz değil."]], ""],
      ["still", "zaman", "🧘", "hâlâ", [["I'm still at work.", "Hâlâ işteyim."], ["Do you still live there?", "Hâlâ orada mı yaşıyorsun?"], ["It's still raining.", "Hâlâ yağmur yağıyor."]], ""],
      ["just", "zaman", "🆕", "az önce; sadece", [["I just arrived.", "Az önce geldim."], ["Just a minute!", "Bir dakika!"], ["I just want to sleep.", "Sadece uyumak istiyorum."]], ""],
      ["early", "zaman", "🐓", "erken", [["I get up early.", "Erken kalkarım."], ["You are early!", "Erken geldin!"], ["Let's leave early.", "Erken çıkalım."]], "earlier"],
      ["late", "zaman", "🦉", "geç", [["Sorry, I'm late.", "Pardon, geç kaldım."], ["I went to bed late.", "Geç yattım."], ["It's too late now.", "Artık çok geç."]], "later"],
      ["very", "derece", "🔝", "çok", [["It's very hot.", "Çok sıcak."], ["Thank you very much.", "Çok teşekkür ederim."], ["She is very kind.", "O çok nazik."]], ""],
      ["really", "derece", "💯", "gerçekten, çok", [["I really like it.", "Gerçekten beğendim."], ["Really?", "Gerçekten mi?"], ["It's really cold today.", "Bugün gerçekten soğuk."]], ""],
      ["too", "derece", "🆙", "fazla, aşırı", [["It's too expensive.", "Fazla pahalı."], ["You drive too fast.", "Fazla hızlı sürüyorsun."], ["I'm too tired to cook.", "Yemek yapamayacak kadar yorgunum."]], ""],
      ["quite", "derece", "📈", "oldukça", [["It's quite cold today.", "Bugün hava oldukça soğuk."], ["She speaks English quite well.", "Oldukça iyi İngilizce konuşuyor."], ["I'm quite sure.", "Oldukça eminim."]], ""],
      ["enough", "derece", "🆗", "yeterince", [["Is it big enough?", "Yeterince büyük mü?"], ["I don't have enough time.", "Yeterince vaktim yok."], ["That's enough!", "Yeter!"]], ""],
      ["almost", "derece", "🔜", "neredeyse", [["I'm almost ready.", "Neredeyse hazırım."], ["It's almost five o'clock.", "Saat neredeyse beş."], ["I almost forgot!", "Neredeyse unutuyordum!"]], ""],
      ["only", "derece", "1️⃣", "sadece, yalnızca", [["I have only one brother.", "Sadece bir erkek kardeşim var."], ["It's only ten lira.", "Sadece on lira."], ["Only you can do it.", "Bunu sadece sen yapabilirsin."]], ""],
      ["a little", "derece", "🤏", "biraz", [["I speak a little English.", "Biraz İngilizce konuşurum."], ["I'm a little tired.", "Biraz yorgunum."], ["Wait a little.", "Biraz bekle."]], ""],
      ["a lot", "derece", "📦", "çok, epey", [["Thanks a lot!", "Çok teşekkürler!"], ["I like it a lot.", "Onu çok seviyorum."], ["He travels a lot.", "Çok seyahat ediyor."]], ""],
      ["well", "tarz", "🌟", "iyi (bir şekilde)", [["You speak English well.", "İngilizceyi iyi konuşuyorsun."], ["Did you sleep well?", "İyi uyudun mu?"], ["Well done!", "Aferin!"]], ""],
      ["fast", "tarz", "💨", "hızlı (bir şekilde)", [["Don't eat so fast.", "Bu kadar hızlı yeme."], ["He runs fast.", "Hızlı koşar."], ["Time goes fast.", "Zaman hızlı geçiyor."]], ""],
      ["slowly", "tarz", "🐌", "yavaşça", [["Please speak slowly.", "Lütfen yavaş konuş."], ["Drive slowly here.", "Burada yavaş sür."], ["He walked slowly.", "Yavaşça yürüdü."]], ""],
      ["quickly", "tarz", "🏎️", "çabucak", [["Come here quickly!", "Çabuk buraya gel!"], ["I finished it quickly.", "Çabucak bitirdim."], ["She quickly closed the door.", "Kapıyı hemen kapattı."]], ""],
      ["carefully", "tarz", "🧐", "dikkatlice", [["Listen carefully.", "Dikkatlice dinle."], ["Drive carefully!", "Dikkatli sür!"], ["Read the question carefully.", "Soruyu dikkatlice oku."]], ""],
      ["together", "tarz", "🤝", "birlikte", [["Let's go together.", "Birlikte gidelim."], ["We work together.", "Birlikte çalışıyoruz."], ["They live together.", "Birlikte yaşıyorlar."]], ""],
      ["here", "yer", "📌", "burada, buraya", [["Come here!", "Buraya gel!"], ["I live here.", "Burada yaşıyorum."], ["Here you are.", "Buyurun."]], ""],
      ["there", "yer", "👉", "orada, oraya", [["I'm going there now.", "Şimdi oraya gidiyorum."], ["Who is there?", "Orada kim var?"], ["There is a cat on the roof.", "Çatıda bir kedi var."]], ""],
      ["outside", "yer", "🌳", "dışarıda", [["Let's eat outside.", "Dışarıda yiyelim."], ["It's cold outside.", "Dışarısı soğuk."], ["The kids are playing outside.", "Çocuklar dışarıda oynuyor."]], ""],
      ["inside", "yer", "🏠", "içeride", [["Let's go inside.", "Hadi içeri girelim."], ["It's warm inside.", "İçerisi sıcak."], ["Stay inside, it's raining.", "İçeride kal, yağmur yağıyor."]], ""],
      ["everywhere", "yer", "🌍", "her yerde", [["I looked everywhere.", "Her yere baktım."], ["There are cats everywhere.", "Her yerde kedi var."], ["She takes her dog everywhere.", "Köpeğini her yere götürür."]], ""],
      ["abroad", "yer", "✈️", "yurt dışında", [["I want to study abroad.", "Yurt dışında okumak istiyorum."], ["He lives abroad.", "Yurt dışında yaşıyor."], ["Have you ever been abroad?", "Hiç yurt dışına çıktın mı?"]], ""],
    ],
  },
  edat: {
    ad: "En Çok Kullanılan Edatlar", ikon: "📍", tekil: "edat",
    giris: "Yer, zaman ve yön bildiren küçük ama çok önemli kelimeler (in, on, at, to…). Türkçede çoğu bir ekle karşılanır.",
    gruplar: [
      { e: "yer", ok: "📍", renk: "#2a9d5c", anlam: "-de, içinde, üstünde, yanında" },
      { e: "zaman", ok: "⏰", renk: "#e09f1f", anlam: "-de, -den beri, sırasında" },
      { e: "yön", ok: "➡️", renk: "#3b82c4", anlam: "-e, -den, içinden, karşıdan" },
      { e: "diğer", ok: "🔗", renk: "#8b5cf6", anlam: "ile, için, hakkında, gibi" },
    ],
    liste: [
      ["in", "yer", "📥", "içinde, -de", [["The keys are in my bag.", "Anahtarlar çantamda."], ["I live in Ankara.", "Ankara'da yaşıyorum."], ["He is in the kitchen.", "Mutfakta."]], ""],
      ["on", "yer", "🔝", "üstünde, -de", [["The book is on the table.", "Kitap masanın üstünde."], ["There is a picture on the wall.", "Duvarda bir resim var."], ["I'm on the bus.", "Otobüsteyim."]], ""],
      ["at", "yer", "📌", "-de (belirli nokta)", [["I'm at home.", "Evdeyim."], ["Meet me at the station.", "Benimle istasyonda buluş."], ["She is at work.", "İşte."]], ""],
      ["under", "yer", "⬇️", "altında", [["The cat is under the bed.", "Kedi yatağın altında."], ["Children under 12 are free.", "12 yaş altı çocuklar ücretsiz."], ["I found it under the sofa.", "Onu kanepenin altında buldum."]], ""],
      ["next to", "yer", "↔️", "yanında", [["Sit next to me.", "Yanıma otur."], ["The bank is next to the café.", "Banka kafenin yanında."], ["Who lives next to you?", "Senin yanında kim oturuyor?"]], ""],
      ["near", "yer", "🧲", "yakınında", [["I live near the school.", "Okulun yakınında oturuyorum."], ["Is there a pharmacy near here?", "Buralarda eczane var mı?"], ["Don't go near the fire.", "Ateşe yaklaşma."]], ""],
      ["behind", "yer", "🔙", "arkasında", [["The car is behind the house.", "Araba evin arkasında."], ["Who is behind you?", "Arkandaki kim?"], ["I sat behind him.", "Onun arkasına oturdum."]], ""],
      ["in front of", "yer", "🔜", "önünde", [["Wait in front of the door.", "Kapının önünde bekle."], ["There is a tree in front of my house.", "Evimin önünde bir ağaç var."], ["Don't stand in front of the TV.", "Televizyonun önünde durma."]], ""],
      ["between", "yer", "↕️", "arasında", [["The shop is between the bank and the café.", "Dükkân bankayla kafenin arasında."], ["It's between you and me.", "Bu aramızda kalsın."], ["Come between two and three.", "İkiyle üç arasında gel."]], ""],
      ["above", "yer", "⏫", "yukarısında", [["The lamp is above the table.", "Lamba masanın yukarısında."], ["We flew above the clouds.", "Bulutların üstünde uçtuk."], ["The temperature is above 30 degrees.", "Sıcaklık 30 derecenin üstünde."]], ""],
      ["opposite", "yer", "🪞", "karşısında", [["The bank is opposite the school.", "Banka okulun karşısında."], ["She sat opposite me.", "Karşıma oturdu."], ["The hotel is opposite the station.", "Otel istasyonun karşısında."]], ""],
      ["at (zaman)", "zaman", "🕗", "-de (saat)", [["The class starts at nine.", "Ders dokuzda başlar."], ["I'll see you at noon.", "Öğlen görüşürüz."], ["I work at night.", "Geceleri çalışırım."]], "at"],
      ["on (zaman)", "zaman", "📆", "-de (gün, tarih)", [["See you on Monday.", "Pazartesi görüşürüz."], ["My birthday is on May 5th.", "Doğum günüm 5 Mayıs'ta."], ["I don't work on Sundays.", "Pazar günleri çalışmam."]], "on"],
      ["in (zaman)", "zaman", "🗓️", "-de (ay, yıl, mevsim); … sonra", [["I was born in 1995.", "1995'te doğdum."], ["It's cold in winter.", "Kışın hava soğuk olur."], ["I'll be back in ten minutes.", "On dakika sonra dönerim."]], "in"],
      ["for", "zaman", "⏳", "boyunca, -dır", [["I waited for an hour.", "Bir saat bekledim."], ["I've lived here for five years.", "Beş yıldır burada yaşıyorum."], ["We stayed there for a week.", "Orada bir hafta kaldık."]], ""],
      ["since", "zaman", "🏁", "-den beri", [["I've known him since 2015.", "Onu 2015'ten beri tanıyorum."], ["I've been here since morning.", "Sabahtan beri buradayım."], ["It has rained since Monday.", "Pazartesiden beri yağmur yağıyor."]], ""],
      ["during", "zaman", "🎬", "sırasında, boyunca", [["Don't talk during the film.", "Film sırasında konuşma."], ["I slept during the flight.", "Uçuş boyunca uyudum."], ["We met during the summer.", "Yazın tanıştık."]], ""],
      ["before", "zaman", "⏮️", "-den önce", [["Call me before noon.", "Öğleden önce beni ara."], ["I'll finish before Friday.", "Cumadan önce bitiririm."], ["Wash your hands before dinner.", "Yemekten önce ellerini yıka."]], ""],
      ["after", "zaman", "⏭️", "-den sonra", [["Let's meet after work.", "İşten sonra buluşalım."], ["I go for a walk after dinner.", "Akşam yemeğinden sonra yürüyüşe çıkarım."], ["Call me after six.", "Altıdan sonra beni ara."]], ""],
      ["to", "yön", "➡️", "-e, -a", [["I'm going to the market.", "Markete gidiyorum."], ["Give it to me.", "Onu bana ver."], ["I talked to my boss.", "Patronumla konuştum."]], ""],
      ["from", "yön", "⬅️", "-den, -dan", [["I'm from Turkey.", "Türkiye'denim."], ["I got a gift from my friend.", "Arkadaşımdan bir hediye aldım."], ["The shop is open from 9 to 5.", "Dükkân 9'dan 5'e kadar açık."]], ""],
      ["into", "yön", "📥", "içine", [["Come into the room.", "Odaya gir."], ["Put it into the box.", "Onu kutunun içine koy."], ["He jumped into the pool.", "Havuza atladı."]], ""],
      ["out of", "yön", "📤", "-in dışına, -den", [["Get out of the car.", "Arabadan in."], ["She ran out of the house.", "Evden koşarak çıktı."], ["We are out of milk.", "Sütümüz bitti."]], ""],
      ["through", "yön", "🚇", "içinden, -den geçerek", [["We drove through the city.", "Şehrin içinden geçtik."], ["Look through the window.", "Pencereden bak."], ["The train goes through a tunnel.", "Tren bir tünelden geçer."]], ""],
      ["across", "yön", "🌉", "karşıya, karşısında", [["Walk across the bridge.", "Köprüden karşıya yürü."], ["The shop is across the street.", "Dükkân caddenin karşısında."], ["We swam across the river.", "Nehrin karşısına yüzdük."]], ""],
      ["with", "diğer", "🤝", "ile, -le", [["I live with my parents.", "Ailemle yaşıyorum."], ["Tea with milk, please.", "Sütlü çay lütfen."], ["Cut it with a knife.", "Onu bıçakla kes."]], ""],
      ["without", "diğer", "🚫", "-sız, -meden", [["I can't live without you.", "Sensiz yaşayamam."], ["Coffee without sugar, please.", "Şekersiz kahve lütfen."], ["He left without saying goodbye.", "Hoşça kal demeden gitti."]], ""],
      ["for (amaç)", "diğer", "🎁", "için", [["This gift is for you.", "Bu hediye senin için."], ["Thanks for your help.", "Yardımın için teşekkürler."], ["What's for dinner?", "Akşam yemeğinde ne var?"]], "for"],
      ["about", "diğer", "💭", "hakkında", [["What is the film about?", "Film ne hakkında?"], ["Tell me about yourself.", "Bana kendinden bahset."], ["I'm thinking about you.", "Seni düşünüyorum."]], ""],
      ["like", "diğer", "🪞", "gibi", [["You look like your mother.", "Annene benziyorsun."], ["It tastes like chicken.", "Tavuk gibi tadı var."], ["Don't talk like that.", "Öyle konuşma."]], ""],
      ["by", "diğer", "🚌", "ile (araç); tarafından", [["I go to work by bus.", "İşe otobüsle giderim."], ["This book was written by a doctor.", "Bu kitap bir doktor tarafından yazıldı."], ["Can I pay by card?", "Kartla ödeyebilir miyim?"]], ""],
      ["of", "diğer", "🧩", "-in, -ın (aitlik)", [["A cup of tea, please.", "Bir fincan çay lütfen."], ["She is a friend of mine.", "O benim bir arkadaşım."], ["The end of the film was sad.", "Filmin sonu hüzünlüydü."]], ""],
    ],
  },
};

// --- Sayfa: Phrasal Verbs ile aynı düzen (gruplar, arama, detay kartı, 3 kez aralıklı doğru = öğrenildi testi) ---
(function(){
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const kucuk = s => s.toLocaleLowerCase("tr");
  const gor = w => w.replace(/\s*\(.*?\)/, "");          // "at (zaman)" → "at"
  const HEDEF = 3, ARA_AZ = 5, ARA_COK = 80;
  let K = null, kat = "", liste = [], grup = "hepsi", ara = "", secili = 0, gorunen = [];
  let havuz = [], hepsi = depo.al("temel", {}), say = depo.al("temelSay", 0), kayit = {}, soru = null, tmod = "normal";
  const grupBul = e => K.gruplar.find(x => x.e === e) || K.gruplar[0];
  function vurgula(en, x){
    const parca = gor(x.w).split(/\s*…\s*/).filter(Boolean);
    const bic = [];
    for (const p of parca) {
      const tek = !p.includes(" "), kok = p.replace(/e$/, "");
      bic.push(p);
      if (tek) bic.push(p + "s", p + "es", p + "ed", p + "d", kok + "ing", p + "ing", p.replace(/y$/, "ies"), p.replace(/y$/, "ied"), p + p.slice(-1) + "ing", p + p.slice(-1) + "ed");
    }
    (x.f || "").split("|").filter(Boolean).forEach(f => bic.push(f));
    const uniq = [...new Set(bic)].sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['’]"));
    return kac(en).replace(new RegExp("(^|[^A-Za-z])(" + uniq.join("|") + ")(?![A-Za-z])", "gi"), (m, a, b) => `${a}<mark>${b}</mark>`);
  }
  function grupCiz(){
    $("tmGruplar").innerHTML = `<button class="p-ek${grup === "hepsi" ? " aktif" : ""}" data-tg="hepsi" style="--pr:var(--kirmizi)">Hepsi</button>` +
      K.gruplar.map(x => `<button class="p-ek${grup === x.e ? " aktif" : ""}" data-tg="${kac(x.e)}" style="--pr:${x.renk}">${x.ok} ${kac(x.e.toLocaleUpperCase("tr"))}</button>`).join("");
    const b = grup === "hepsi" ? null : grupBul(grup);
    $("tmGrupBilgi").innerHTML = b ? `${b.ok} <b>${kac(b.e.toLocaleUpperCase("tr"))}</b>: ${kac(b.anlam)}` : "";
  }
  function listeCiz(){
    const a = kucuk(ara.trim());
    gorunen = liste.filter(x => (grup === "hepsi" || x.g === grup) && (!a || kucuk(x.w).includes(a) || kucuk(x.tr).includes(a)));
    $("tmListe").innerHTML = gorunen.length ? gorunen.map(x => {
      const ok = kayit[x.w] && kayit[x.w].d >= HEDEF;
      return `<button class="p-kart" data-ti="${x.i}" style="--pr:${grupBul(x.g).renk}">${ok ? '<em title="Öğrenildi">🏆</em>' : ""}<i>${x.e}</i><b>${kac(gor(x.w))}</b><span>${kac(x.tr)}</span></button>`;
    }).join("") : `<div class="p-bos">Sonuç bulunamadı.</div>`;
  }
  function katAc(k){
    K = TEMEL[k]; if (!K) return;
    if (kat !== k) { kat = k; grup = "hepsi"; ara = ""; $("tmAra").value = ""; }
    liste = K.liste.map(([w, g, e, tr, o, f], i) => ({ i, w, g, e, tr, o, f }));
    kayit = hepsi[kat] || (hepsi[kat] = {});
    $("tmBaslik").textContent = `${K.ikon} ${K.ad.replace("En Çok Kullanılan ", "")}`;
    $("tmGiris").textContent = K.giris;
    $("tmBasla").textContent = `🎮 Bu ${K.tekil === "isim" ? "isimlerin" : K.tekil + "lerin"} testini yap`.replace("sıfatlerin", "sıfatların").replace("bağlaçlerin", "bağlaçların").replace("zarflerin", "zarfların").replace("edatlerin", "edatların");
    document.querySelectorAll("#temelDetay [data-git], #temelTest [data-git]").forEach(b => b.textContent = "◀ " + K.ad.replace("En Çok Kullanılan ", ""));
    grupCiz(); listeCiz();
    sayfaAc("temel");
  }
  function detayAc(i){
    secili = i;
    const x = liste[i], b = grupBul(x.g), s = gorunen.findIndex(y => y.i === i);
    $("tdSira").textContent = s >= 0 ? `${s + 1} / ${gorunen.length}` : "";
    $("tdIcerik").innerHTML = `<div class="p-hero" style="--pr:${b.renk}"><div class="p-emoji">${x.e}</div>
        <div class="p-denklem"><span>${kac(gor(x.w).toUpperCase())}</span></div>
        <p>${kac(x.tr)}</p></div>
      <div class="p-ayrilir">${b.ok} <b>${kac(b.e.toLocaleUpperCase("tr"))}</b>: ${kac(b.anlam)}</div>
      <div style="--pr:${b.renk}">${x.o.map(([en, tr], j) => `<button class="p-ornek" data-to="${j}"><em>${j + 1}</em><b>${vurgula(en, x)}</b><small>${kac(tr)}</small><i>🔊</i></button>`).join("")}</div>`;
    $("tdOnceki").disabled = s <= 0; $("tdSonraki").disabled = s < 0 || s >= gorunen.length - 1;
    sayfaAc("temelDetay");
  }
  $("ozel").addEventListener("click", e => { const b = e.target.closest("[data-tm]"); if (b) katAc(b.dataset.tm); });
  $("tmGruplar").onclick = e => { const b = e.target.closest("[data-tg]"); if (!b) return; grup = b.dataset.tg; grupCiz(); listeCiz(); };
  $("tmAra").oninput = e => { ara = e.target.value; listeCiz(); };
  $("tmListe").onclick = e => { const b = e.target.closest("[data-ti]"); if (b) detayAc(+b.dataset.ti); };
  $("tdIcerik").onclick = e => {
    const b = e.target.closest("[data-to]"); if (!b) return;
    document.querySelectorAll("#tdIcerik .p-ornek").forEach(y => y.classList.toggle("caliyor", y === b));
    soyle(liste[secili].o[+b.dataset.to][0], "en-US");
  };
  const komsu = d => { const s = gorunen.findIndex(y => y.i === secili); if (gorunen[s + d]) detayAc(gorunen[s + d].i); };
  $("tdOnceki").onclick = () => komsu(-1);
  $("tdSonraki").onclick = () => komsu(1);
  $("tdHepsi").onclick = () => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    liste[secili].o.forEach(([en]) => { const u = new SpeechSynthesisUtterance(en); u.lang = "en-US"; u.rate = .9; speechSynthesis.speak(u); });
  };

  // --- Test: Türkçe anlam verilir, doğru İngilizcesi seçilir ---
  const ara2 = () => ARA_AZ + rastgele(ARA_COK - ARA_AZ + 1);
  const sirasi = s => (s.q || 0) <= say;
  const ogrenildi = w => kayit[w] && kayit[w].d >= HEDEF;
  const yanlislar = () => havuz.filter(x => kayit[x.w] && kayit[x.w].w);
  const vadeli = () => havuz.filter(x => { const s = kayit[x.w]; return s && !s.w && s.d > 0 && s.d < HEDEF && sirasi(s); });
  const noktalar = d => "●".repeat(Math.min(d, HEDEF)) + "○".repeat(Math.max(0, HEDEF - d));
  // Yeni, vadesi gelen ve yanlış kelime kalmadıysa: tekrarı en yakın olan öne alınır ve sırası gelmiş sayılır.
  // (Yoksa doğru cevap sayaca işlenmez, kelime "öğrenildi"ye geçmeden sorulup durur.) Az önce sorulan mümkünse atlanır.
  function oneAl(kalan){
    const once = soru && soru.x, aday = kalan.length > 1 ? kalan.filter(x => x !== once) : kalan;
    const x = aday.reduce((a, b) => (kayit[b.w].q || 0) < (kayit[a.w].q || 0) ? b : a);
    kayit[x.w].q = say;
    return x;
  }
  function testSec(){
    if (tmod === "yanlis") { const y = yanlislar(); return y.length ? y[rastgele(y.length)] : null; }
    const v = vadeli(), y = yanlislar(), yeni = havuz.filter(x => !kayit[x.w]), r = Math.random();
    if (v.length && r < .5) return v[rastgele(v.length)];
    if (y.length && r < .75) return y[rastgele(y.length)];
    if (yeni.length) return yeni[rastgele(yeni.length)];
    if (v.length) return v[rastgele(v.length)];
    if (y.length) return y[rastgele(y.length)];
    const k = havuz.filter(x => !ogrenildi(x.w)); return k.length ? oneAl(k) : havuz[rastgele(havuz.length)];
  }
  const anlamlar = tr => new Set(kucuk(tr).replace(/\(.*?\)/g, "").split(/[,;]/).map(s => s.trim()).filter(Boolean));
  function celdirici(x){
    const benim = anlamlar(x.tr), adlar = new Set([gor(x.w)]);
    const uygun = y => y.w !== x.w && !adlar.has(gor(y.w)) && ![...anlamlar(y.tr)].some(a => benim.has(a));
    const sonuc = [];
    for (const g of [liste.filter(y => uygun(y) && y.g === x.g), liste.filter(uygun)]) {
      const a = g.filter(y => !sonuc.includes(y));
      while (sonuc.length < 3 && a.length) { const y = a.splice(rastgele(a.length), 1)[0]; if (!adlar.has(gor(y.w))) { adlar.add(gor(y.w)); sonuc.push(y); } }
    }
    return sonuc;
  }
  function ustTest(){
    $("ttOgren").textContent = `${havuz.filter(x => ogrenildi(x.w)).length} / ${havuz.length}`;
    $("ttYolda").textContent = havuz.filter(x => { const s = kayit[x.w]; return s && !s.w && s.d > 0 && s.d < HEDEF; }).length;
    $("ttVade").textContent = vadeli().length;
    $("ttYanlisSay").textContent = yanlislar().length;
  }
  function yeniTest(){
    ustTest(); $("ttSonuc").innerHTML = ""; $("ttSonraki").classList.add("gizli");
    const x = testSec();
    if (!x) { soru = null; $("ttUyari").classList.add("gizli"); $("ttNokta").textContent = ""; $("ttMetin").textContent = "🎉 Tekrar edilecek yanlışın yok!"; $("ttSec").innerHTML = `<div class="bos">Yanlış yaptıkların buraya gelir. Doğru bildikçe listeden çıkar.</div>`; return; }
    const s = kayit[x.w], dort = [x, ...celdirici(x)].sort(() => Math.random() - .5);
    soru = { x, dort };
    $("ttMetin").innerHTML = `<span class="pt-emoji">${x.e}</span> ${kac(x.tr)}`;
    $("ttNokta").textContent = s ? noktalar(s.d) : "";
    $("ttUyari").classList.toggle("gizli", !(s && s.y > 0));
    $("ttSec").innerHTML = dort.map((y, i) => `<button data-i="${i}">${kac(gor(y.w))}</button>`).join("");
  }
  $("ttSec").onclick = e => {
    const b = e.target.closest("button"); if (!b || !soru || !$("ttSonraki").classList.contains("gizli")) return;
    const x = soru.x, ok = soru.dort[+b.dataset.i].w === x.w;
    say++; depo.koy("temelSay", say);
    [...$("ttSec").children].forEach((el, i) => { if (soru.dort[i].w === x.w) el.classList.add("dogru"); });
    const s = kayit[x.w] || (kayit[x.w] = { d: 0, q: 0, w: 0, y: 0 });
    let not;
    if (ok) {
      if (s.w) { s.w = 0; s.d = 1; s.q = say + ara2(); not = "Yanlışlar listenden çıktı. İleride tekrar karşına çıkacak."; }
      else if (s.d === 0 || sirasi(s)) { s.d++; if (s.d >= HEDEF) not = "🏆 Bunu öğrendin!"; else { s.q = say + ara2(); not = "İleride rastgele bir anda tekrar karşına çıkacak."; } }
      else not = "Güzel! Sayaç, sırası gelip tekrar karşına çıktığında artar.";
    } else {
      b.classList.add("yanlis"); s.d = 0; s.w = 1; s.y++; s.q = say;
      not = "Yanlışlar listene eklendi. Öğrenildi sayılması için baştan 3 kez doğru bilmelisin.";
      if (navigator.vibrate) navigator.vibrate(120);
    }
    depo.koy("temel", hepsi); window.etkinlikSoru && etkinlikSoru(ok);
    $("ttNokta").textContent = noktalar(s.d);
    const [en, tr] = x.o[rastgele(x.o.length)];
    $("ttSonuc").innerHTML = `<div class="ipucu kelime-ornek"><b>${kac(gor(x.w))}</b> = ${kac(x.tr)}<div class="orn">“${vurgula(en, x)}”</div><small>${kac(tr)}</small><div class="kn">${ok ? "✅" : "❌"} ${not}</div></div>`;
    soyle(en, "en-US");
    $("ttSonraki").classList.remove("gizli");
    ustTest(); listeCiz();
  };
  $("ttSonraki").onclick = yeniTest;
  $("ttDinle").onclick = () => { if (!soru) return; $("ttSonraki").classList.contains("gizli") ? soyle(soru.x.tr, "tr-TR") : soyle(gor(soru.x.w), "en-US"); };
  $("ttYanlisBtn").onclick = () => { tmod = tmod === "yanlis" ? "normal" : "yanlis"; $("ttYanlisBtn").classList.toggle("aktif", tmod === "yanlis"); yeniTest(); };
  $("tmBasla").onclick = () => {
    havuz = gorunen.length ? gorunen : liste;
    $("ttBaslik").textContent = havuz.length === liste.length ? `🎮 ${K.ikon} Test` : `🎮 Test (${havuz.length})`;
    tmod = "normal"; $("ttYanlisBtn").classList.remove("aktif");
    sayfaAc("temelTest"); yeniTest();
  };
  // kart sayıları
  document.querySelectorAll("#ozel [data-tm]").forEach(b => { const k = TEMEL[b.dataset.tm]; if (k) b.querySelector("small").textContent = `${k.liste.length} ${k.tekil}, örnek cümleler ve test`; });
})();
