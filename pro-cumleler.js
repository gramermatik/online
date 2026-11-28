// Pro Plus — Cümle Pratiği: bağlaç, zarf ve bağlayıcı ifadeler.
// [ifade (TR), ifade (EN), cümle (TR), cümle (EN)]. Yeni cümleler hep SONA eklenir (ilerleme İngilizce cümleye göre tutulur).
const PRO_CUMLE = [
  ["Acaba", "I wonder", "Acaba yarın yağmur yağacak mı?", "I wonder if it will rain tomorrow."],
  ["Acaba", "I wonder", "Acaba o neden aramadı?", "I wonder why she didn't call."],
  ["Acaba", "I wonder", "Acaba anahtarlarımı nereye koydum?", "I wonder where I put my keys."],
  ["Ama", "but", "Yorgunum ama mutluyum.", "I am tired but happy."],
  ["Ama", "but", "Onu aradım ama açmadı.", "I called him but he didn't answer."],
  ["Ama", "but", "Pahalı ama çok güzel.", "It is expensive but very nice."],
  ["Acilen", "urgently", "Acilen bir doktora ihtiyacım var.", "I urgently need a doctor."],
  ["Acilen", "urgently", "Bu işin acilen bitmesi gerekiyor.", "This work needs to be finished urgently."],
  ["Ait", "belong to", "Bu çanta bana ait.", "This bag belongs to me."],
  ["Ait", "belong to", "Bu ev kime ait?", "Who does this house belong to?"],
  ["Ait", "belong to", "Buraya ait hissetmiyorum.", "I don't feel like I belong here."],
  ["Akşam", "evening", "Akşam ne yapıyorsun?", "What are you doing this evening?"],
  ["Akşam", "evening", "Her akşam yürüyüşe çıkarız.", "We go for a walk every evening."],
  ["Ancak", "however", "Planımız iyiydi. Ancak hava çok kötüydü.", "Our plan was good. However, the weather was very bad."],
  ["Ancak", "however", "Seni anlıyorum. Ancak katılmıyorum.", "I understand you. However, I don't agree."],
  ["Anında", "instantly", "Mesajım anında gitti.", "My message went instantly."],
  ["Anında", "instantly", "Onu anında tanıdım.", "I recognized him instantly."],
  ["Aniden", "suddenly", "Işıklar aniden söndü.", "The lights suddenly went out."],
  ["Aniden", "suddenly", "Aniden yağmur başladı.", "Suddenly it started to rain."],
  ["Aniden", "suddenly", "Araba aniden durdu.", "The car stopped suddenly."],
  ["Artık", "anymore", "Artık orada yaşamıyorum.", "I don't live there anymore."],
  ["Artık", "anymore", "O artık beni sevmiyor.", "She doesn't love me anymore."],
  ["Artık", "anymore", "Artık sigara içmiyorum.", "I don't smoke anymore."],
  ["Asla", "never", "Bu günü asla unutmayacağım.", "I will never forget this day."],
  ["Asla", "never", "O asla geç kalmaz.", "He is never late."],
  ["Asla", "never", "Asla pes etme!", "Never give up!"],
  ["Aslında", "actually", "Aslında ben öğretmenim.", "Actually, I am a teacher."],
  ["Aslında", "actually", "Aslında film o kadar kötü değildi.", "Actually, the film wasn't that bad."],
  ["Aslında", "actually", "Aslında seni aramak istedim.", "Actually, I wanted to call you."],
  ["Aynen", "exactly", "Aynen öyle düşünüyorum.", "That is exactly what I think."],
  ["Aynen", "exactly", "Aynen dediğim gibi yap.", "Do exactly as I said."],
  ["Az", "little", "Bugün çok az uyudum.", "I slept very little today."],
  ["Az", "little", "Çayıma az şeker koy.", "Put a little sugar in my tea."],
  ["Ay", "month", "Gelecek ay tatile gidiyoruz.", "We are going on holiday next month."],
  ["Ay", "month", "Bu ay çok çalıştım.", "I worked a lot this month."],
  ["Az önce", "just now", "Az önce eve geldim.", "I just came home."],
  ["Az önce", "just now", "O az önce çıktı.", "She left just now."],
  ["Az önce", "just now", "Az önce seni aradım.", "I called you just now."],
  ["Başında", "at the beginning of", "Yılın başında yeni bir işe başladım.", "I started a new job at the beginning of the year."],
  ["Başında", "at the beginning of", "Filmin başında uyudum.", "I fell asleep at the beginning of the film."],
  ["Bazen", "sometimes", "Bazen yalnız kalmak isterim.", "Sometimes I want to be alone."],
  ["Bazen", "sometimes", "Bazen işe bisikletle giderim.", "I sometimes go to work by bike."],
  ["Bazen", "sometimes", "O bazen çok sinirli olur.", "He is sometimes very angry."],
  ["Bazıları", "some of them", "Bazıları erken geldi.", "Some of them came early."],
  ["Bazıları", "some of them", "Kitapları okudum, bazıları çok güzeldi.", "I read the books, some of them were very good."],
  ["Bakalım", "let's see", "Bakalım ne olacak.", "Let's see what will happen."],
  ["Bakalım", "let's see", "Bakalım kim kazanacak.", "Let's see who will win."],
  ["Bence", "I think", "Bence o haklı.", "I think he is right."],
  ["Bence", "I think", "Bence bu fikir harika.", "I think this idea is great."],
  ["Bence", "I think", "Bence erken gitmeliyiz.", "I think we should leave early."],
  ["Beraber", "together", "Akşam yemeğini beraber yiyelim.", "Let's have dinner together."],
  ["Beraber", "together", "Biz beraber büyüdük.", "We grew up together."],
  ["Beraber", "together", "Beraber çalışırsak daha hızlı biter.", "If we work together, it will finish faster."],
  ["Bile", "even", "O benim adımı bile bilmiyor.", "He doesn't even know my name."],
  ["Bile", "even", "Çocuklar bile bunu yapabilir.", "Even children can do this."],
  ["Bile", "even", "Bana teşekkür bile etmedi.", "She didn't even thank me."],
  ["Birazdan", "soon", "Birazdan geliyorum.", "I am coming soon."],
  ["Birazdan", "soon", "Film birazdan başlayacak.", "The film will start soon."],
  ["Birazdan", "soon", "Birazdan seni ararım.", "I will call you soon."],
  ["Biraz", "a little", "Biraz yorgunum.", "I am a little tired."],
  ["Biraz", "a little", "Biraz su içebilir miyim?", "Can I drink a little water?"],
  ["Biraz", "a little", "Biraz İngilizce konuşuyorum.", "I speak a little English."],
  ["Biraz daha", "a little more", "Biraz daha bekle.", "Wait a little more."],
  ["Biraz daha", "a little more", "Biraz daha çay ister misin?", "Would you like a little more tea?"],
  ["Biraz daha", "a little more", "Biraz daha çalışmam gerekiyor.", "I need to study a little more."],
  ["Bir de", "also", "Bir de ekmek al.", "Also buy some bread."],
  ["Bir de", "also", "Bir de sana bir şey söylemek istiyorum.", "I also want to tell you something."],
  ["Bir daha", "again / one more time", "Bunu bir daha yapma.", "Don't do this again."],
  ["Bir daha", "again / one more time", "Bir daha söyler misin?", "Can you say it one more time?"],
  ["Bir daha", "again / one more time", "Onu bir daha görmedim.", "I never saw him again."],
  ["Bir dahaki sefer", "next time", "Bir dahaki sefer ben öderim.", "I will pay next time."],
  ["Bir dahaki sefer", "next time", "Bir dahaki sefer daha dikkatli ol.", "Be more careful next time."],
  ["Bir dahaki sefer", "next time", "Bir dahaki sefer beni de çağır.", "Invite me too next time."],
  ["Birinci", "first", "Yarışmada birinci oldu.", "She came first in the competition."],
  ["Birinci", "first", "Birinci kattayız.", "We are on the first floor."],
  ["Birer birer", "one by one", "Öğrenciler birer birer içeri girdi.", "The students came in one by one."],
  ["Birer birer", "one by one", "Soruları birer birer cevapla.", "Answer the questions one by one."],
  ["Bir an önce", "as soon as possible", "Bir an önce eve gitmek istiyorum.", "I want to go home as soon as possible."],
  ["Bir an önce", "as soon as possible", "Bu sorunu bir an önce çözmeliyiz.", "We must solve this problem as soon as possible."],
  ["Bir an önce", "as soon as possible", "Bir an önce iyileş.", "Get well as soon as possible."],
  ["Bir şey", "something", "Sana bir şey sormak istiyorum.", "I want to ask you something."],
  ["Bir şey", "something", "Yemek için bir şey var mı?", "Is there something to eat?"],
  ["Bir şey", "something", "Bir şey mi oldu?", "Did something happen?"],
  ["Birlikte", "together", "Birlikte sinemaya gittik.", "We went to the cinema together."],
  ["Birlikte", "together", "Onlar birlikte yaşıyor.", "They live together."],
  ["Birlikte", "together", "Her şeyi birlikte yapıyoruz.", "We do everything together."],
  ["Birbiriyle", "each other", "Onlar birbiriyle hiç konuşmuyor.", "They never talk to each other."],
  ["Birbiriyle", "each other", "Birbirimizi çok seviyoruz.", "We love each other very much."],
  ["Birbiriyle", "each other", "Çocuklar birbirine yardım etti.", "The children helped each other."],
  ["Biliyorum ki", "I know that", "Biliyorum ki haklısın.", "I know that you are right."],
  ["Biliyorum ki", "I know that", "Biliyorum ki bunu yapabilirsin.", "I know that you can do this."],
  ["Biliyorum ki", "I know that", "Biliyorum ki o yalan söyledi.", "I know that he lied."],
  ["Böyle", "like this", "Böyle konuşma!", "Don't talk like this!"],
  ["Böyle", "like this", "Hep böyle mi oluyor?", "Does it always happen like this?"],
  ["Böyle", "like this", "Bunu böyle yapmalısın.", "You should do it like this."],
  ["Bu", "this", "Bu benim en sevdiğim kitap.", "This is my favorite book."],
  ["Bu", "this", "Bu kim?", "Who is this?"],
  ["Bu", "this", "Bu sabah erken kalktım.", "I got up early this morning."],
  ["Bundan sonra", "from now on", "Bundan sonra daha çok çalışacağım.", "From now on, I will study harder."],
  ["Bundan sonra", "from now on", "Bundan sonra sigara içmeyeceğim.", "From now on, I won't smoke."],
  ["Bundan sonra", "from now on", "Bundan sonra her şey farklı olacak.", "From now on, everything will be different."],
  ["Burada", "here", "Burada ne yapıyorsun?", "What are you doing here?"],
  ["Burada", "here", "Ben burada bekliyorum.", "I am waiting here."],
  ["Burada", "here", "Burada sigara içmek yasak.", "Smoking is forbidden here."],
  ["Bu arada", "by the way", "Bu arada, yarın boş musun?", "By the way, are you free tomorrow?"],
  ["Bu arada", "by the way", "Bu arada, annen nasıl?", "By the way, how is your mother?"],
  ["Bu arada", "meanwhile", "Ben yemek yaptım, bu arada o masayı kurdu.", "I cooked, meanwhile he set the table."],
  ["Bu yüzden", "so / that's why", "Hastaydım, bu yüzden gelmedim.", "I was ill, so I didn't come."],
  ["Bu yüzden", "so / that's why", "Geç kaldım, bu yüzden otobüsü kaçırdım.", "I was late, so I missed the bus."],
  ["Bu yüzden", "so / that's why", "Bu yüzden seni aradım.", "That's why I called you."],
  ["Ben dedim ki", "I said that", "Ben dedim ki yarın gelirim.", "I said that I would come tomorrow."],
  ["Ben dedim ki", "I said that", "Ben dedim ki bu iş zor.", "I said that this job was hard."],
  ["Çünkü", "because", "Gelmedim çünkü hastaydım.", "I didn't come because I was ill."],
  ["Çünkü", "because", "Mutluyum çünkü tatildeyim.", "I am happy because I am on holiday."],
  ["Çünkü", "because", "Erken yattım çünkü çok yorgundum.", "I went to bed early because I was very tired."],
  ["Çoğunlukla", "mostly", "Çoğunlukla evde çalışırım.", "I mostly work at home."],
  ["Çoğunlukla", "mostly", "Kahvaltıda çoğunlukla yumurta yerim.", "I mostly eat eggs for breakfast."],
  ["Çoğunlukla", "mostly", "Hava burada çoğunlukla güneşli.", "The weather is mostly sunny here."],
  ["Çabucak", "quickly", "Çabucak giyindim ve çıktım.", "I got dressed quickly and left."],
  ["Çabucak", "quickly", "Ödevini çabucak bitirdi.", "He finished his homework quickly."],
  ["Çabucak", "quickly", "Çabucak buraya gel!", "Come here quickly!"],
  ["Çok", "too", "Bu ayakkabı çok küçük.", "These shoes are too small."],
  ["Çok", "too", "Çay çok sıcak, içemiyorum.", "The tea is too hot, I can't drink it."],
  ["Çok", "very", "Bugün hava çok güzel.", "The weather is very nice today."],
  ["Çok", "very", "O çok akıllı bir çocuk.", "He is a very clever child."],
  ["Çok", "so much", "Seni çok özledim.", "I missed you so much."],
  ["Çok", "so much", "Bu şarkıyı çok seviyorum.", "I love this song so much."],
  ["Çok", "a lot", "Dün çok yürüdük.", "We walked a lot yesterday."],
  ["Çok", "a lot", "O çok konuşur.", "She talks a lot."],
  ["Ciddi", "serious", "Ciddi misin?", "Are you serious?"],
  ["Ciddi", "serious", "Bu ciddi bir sorun.", "This is a serious problem."],
  ["Ciddi", "serious", "Neden bu kadar ciddisin?", "Why are you so serious?"],
  ["Daha önce", "before", "Bu filmi daha önce izledim.", "I have watched this film before."],
  ["Daha önce", "before", "Daha önce hiç Paris'e gittin mi?", "Have you ever been to Paris before?"],
  ["Daha önce", "before", "Onu daha önce hiç görmedim.", "I have never seen her before."],
  ["Daha sonra", "later", "Daha sonra konuşalım.", "Let's talk later."],
  ["Daha sonra", "later", "Seni daha sonra ararım.", "I will call you later."],
  ["Daha sonra", "later", "Daha sonra fikrimi değiştirdim.", "Later, I changed my mind."],
  ["Dakika", "minute", "Beş dakika bekler misin?", "Can you wait five minutes?"],
  ["Dakika", "minute", "Otobüs on dakika sonra kalkıyor.", "The bus leaves in ten minutes."],
  ["Dakika", "minute", "Bir dakika lütfen.", "One minute, please."],
  ["-dan, -den", "from", "İstanbul'dan geliyorum.", "I am coming from Istanbul."],
  ["-dan, -den", "from", "Bu mektup annemden geldi.", "This letter came from my mother."],
  ["-dan, -den", "from", "Okuldan eve yürüdüm.", "I walked home from school."],
  ["-den sonra", "after", "Yemekten sonra yürüyüşe çıktık.", "We went for a walk after dinner."],
  ["-den sonra", "after", "İşten sonra spora gidiyorum.", "I go to the gym after work."],
  ["-den sonra", "after", "Dersten sonra beni ara.", "Call me after the lesson."],
  ["-den beri", "since", "2015'ten beri burada yaşıyorum.", "I have lived here since 2015."],
  ["-den beri", "since", "Sabahtan beri bir şey yemedim.", "I haven't eaten anything since the morning."],
  ["-den beri", "since", "Çocukluğumdan beri onu tanıyorum.", "I have known him since my childhood."],
  ["Demek ki", "it means / so", "Işıklar kapalı, demek ki evde yoklar.", "The lights are off, so they aren't at home."],
  ["Demek ki", "it means / so", "Demek ki beni dinlemedin.", "It means you didn't listen to me."],
  ["Demek ki", "it means / so", "Telefonu açmıyor, demek ki meşgul.", "She isn't answering, so she is busy."],
  ["Dedi ki", "said that", "Doktor dedi ki dinlenmelisin.", "The doctor said that you should rest."],
  ["Dedi ki", "said that", "Annem dedi ki geç kalma.", "My mother said that I shouldn't be late."],
  ["Diye", "that / so that", "Geç kalırım diye taksiye bindim.", "I took a taxi so that I wouldn't be late."],
  ["Diye", "that", "Yağmur yağacak diye şemsiye aldım.", "I took an umbrella because I thought it would rain."],
  ["Diye", "that", "Bana yarın geleceğim diye söz verdi.", "He promised me that he would come tomorrow."],
  ["Diğeri", "another / the other", "Bu kalem bozuk, diğerini ver.", "This pen is broken, give me the other one."],
  ["Diğeri", "another / the other", "Diğerleri nerede?", "Where are the others?"],
  ["Diğeri", "another / the other", "İki kardeşim var, biri doktor, diğeri öğretmen.", "I have two brothers, one is a doctor, the other is a teacher."],
  ["-dığı zaman", "when", "Eve geldiğim zaman seni ararım.", "When I come home, I will call you."],
  ["-dığı zaman", "when", "Çocuk olduğum zaman çok utangaçtım.", "When I was a child, I was very shy."],
  ["-dığı zaman", "when", "Yorulduğun zaman dinlen.", "Rest when you get tired."],
  ["-dığı kadar", "as long as / as much as", "İstediğin kadar kalabilirsin.", "You can stay as long as you want."],
  ["-dığı kadar", "as long as / as much as", "İstediğin kadar ye.", "Eat as much as you want."],
  ["Durmadan", "nonstop", "Bebek durmadan ağladı.", "The baby cried nonstop."],
  ["Durmadan", "nonstop", "Bütün gün durmadan çalıştım.", "I worked nonstop all day."],
  ["Durmadan", "nonstop", "Durmadan konuşuyor.", "She talks nonstop."],
  ["Dün", "yesterday", "Dün çok yağmur yağdı.", "It rained a lot yesterday."],
  ["Dün", "yesterday", "Dün neredeydin?", "Where were you yesterday?"],
  ["Dün", "yesterday", "Dün gece iyi uyuyamadım.", "I couldn't sleep well last night."],
  ["Düzenli olarak", "regularly", "Düzenli olarak spor yaparım.", "I do sports regularly."],
  ["Düzenli olarak", "regularly", "Düzenli olarak kitap okumalısın.", "You should read books regularly."],
  ["Düzenli olarak", "regularly", "İlacını düzenli olarak al.", "Take your medicine regularly."],
  ["En azından", "at least", "En azından denedin.", "At least you tried."],
  ["En azından", "at least", "En azından bir mesaj at.", "At least send a message."],
  ["En azından", "at least", "Her gün en azından bir saat yürürüm.", "I walk at least one hour every day."],
  ["En sonunda", "finally", "En sonunda eve vardık.", "We finally arrived home."],
  ["En sonunda", "finally", "En sonunda işi buldum.", "I finally found a job."],
  ["En sonunda", "finally", "En sonunda gerçeği söyledi.", "He finally told the truth."],
  ["En iyisi", "the best", "Sen en iyisisin!", "You are the best!"],
  ["En iyisi", "the best", "Bu şehirdeki en iyi restoran bu.", "This is the best restaurant in this city."],
  ["En iyisi", "the best", "En iyisi şimdi gitmek.", "The best thing is to go now."],
  ["En kötüsü", "the worst", "Bu hayatımın en kötü günüydü.", "This was the worst day of my life."],
  ["En kötüsü", "the worst", "En kötüsü geride kaldı.", "The worst is over."],
  ["En kötüsü", "the worst", "En kötüsü, telefonumu da kaybettim.", "The worst thing is that I lost my phone too."],
  ["En başında", "at the beginning of", "Toplantının en başında bunu söyledim.", "I said this at the beginning of the meeting."],
  ["En başında", "at the beginning of", "Kitabın en başında bir harita var.", "There is a map at the beginning of the book."],
  ["En çok", "most", "En çok neyi seversin?", "What do you like most?"],
  ["En çok", "most", "En çok annemi özledim.", "I missed my mother most."],
  ["En çok", "most", "En çok hangi şarkıyı dinliyorsun?", "Which song do you listen to most?"],
  ["Eskiden", "used to", "Eskiden sigara içerdim.", "I used to smoke."],
  ["Eskiden", "used to", "Eskiden bu sokakta yaşardık.", "We used to live on this street."],
  ["Eskiden", "used to", "Eskiden her yaz denize giderdik.", "We used to go to the sea every summer."],
  ["Eğer", "if", "Eğer yağmur yağarsa evde kalırız.", "If it rains, we will stay at home."],
  ["Eğer", "if", "Eğer istersen sana yardım ederim.", "If you want, I will help you."],
  ["Eğer", "if", "Eğer zamanım olsaydı gelirdim.", "If I had time, I would come."],
  ["-e kadar", "until", "Saat beşe kadar çalışırım.", "I work until five o'clock."],
  ["-e kadar", "until", "Ben gelene kadar bekle.", "Wait until I come."],
  ["-e kadar", "until", "Pazartesiye kadar buradayım.", "I am here until Monday."],
  ["-e göre", "according to", "Habere göre yarın kar yağacak.", "According to the news, it will snow tomorrow."],
  ["-e göre", "according to", "Bana göre bu doğru değil.", "In my opinion, this is not true."],
  ["-e göre", "according to", "Doktora göre çok su içmeliyim.", "According to the doctor, I should drink a lot of water."],
  ["-e bağlı", "depend on", "Bu hava durumuna bağlı.", "It depends on the weather."],
  ["-e bağlı", "depend on", "Her şey sana bağlı.", "Everything depends on you."],
  ["-e bağlı", "depend on", "Fiyat boyuta bağlı.", "The price depends on the size."],
  ["Farkındayım", "I realize", "Hata yaptığımın farkındayım.", "I realize that I made a mistake."],
  ["Farkındayım", "I realize", "Geç olduğunun farkındayım.", "I realize that it is late."],
  ["Farkındayım", "I realize", "Bunun zor olduğunun farkındayım.", "I realize that this is difficult."],
  ["Farketmez", "it doesn't matter", "Çay ya da kahve, farketmez.", "Tea or coffee, it doesn't matter."],
  ["Farketmez", "it doesn't matter", "Ne zaman gelirsen gel, farketmez.", "It doesn't matter when you come."],
  ["Farketmez", "it doesn't matter", "Bana farketmez.", "It doesn't matter to me."],
  ["Fakat", "but / however", "Çok çalıştı fakat sınavı geçemedi.", "He studied a lot but he couldn't pass the exam."],
  ["Fakat", "but / however", "Gitmek istiyorum fakat param yok.", "I want to go but I don't have money."],
  ["Fakat", "but / however", "Ev küçük fakat çok rahat.", "The house is small but very comfortable."],
  ["Galiba", "I guess", "Galiba yağmur yağacak.", "I guess it will rain."],
  ["Galiba", "I guess", "Galiba kaybolduk.", "I guess we are lost."],
  ["Galiba", "I guess", "Galiba o haklı.", "I guess she is right."],
  ["Geçen sefer", "last time", "Geçen sefer sen ödedin.", "You paid last time."],
  ["Geçen sefer", "last time", "Geçen sefer buraya geldiğimizde kapalıydı.", "Last time we came here, it was closed."],
  ["Geçen sefer", "last time", "Geçen sefer ne konuşmuştuk?", "What did we talk about last time?"],
  ["Geçen hafta", "last week", "Geçen hafta Ankara'daydım.", "I was in Ankara last week."],
  ["Geçen hafta", "last week", "Geçen hafta yeni bir araba aldık.", "We bought a new car last week."],
  ["Geçen hafta", "last week", "Geçen hafta çok hastaydım.", "I was very ill last week."],
  ["Geçen gün", "the other day", "Geçen gün Ali'yi gördüm.", "I saw Ali the other day."],
  ["Geçen gün", "the other day", "Geçen gün çok komik bir şey oldu.", "Something very funny happened the other day."],
  ["Geçen gün", "the other day", "Geçen gün seni aradım ama açmadın.", "I called you the other day but you didn't answer."],
  ["Genellikle", "usually", "Genellikle yedide kalkarım.", "I usually get up at seven."],
  ["Genellikle", "usually", "Hafta sonları genellikle evde kalırız.", "We usually stay at home at weekends."],
  ["Genellikle", "usually", "O genellikle otobüsle gelir.", "She usually comes by bus."],
  ["Gece", "night", "Gece geç yattım.", "I went to bed late at night."],
  ["Gece", "night", "Bu gece dışarı çıkalım mı?", "Shall we go out tonight?"],
  ["Gece", "night", "Gece çok soğuk oluyor.", "It gets very cold at night."],
  ["Geç", "late", "Yine geç kaldın!", "You are late again!"],
  ["Geç", "late", "Çok geç oldu, gitmeliyim.", "It is very late, I must go."],
  ["Geç", "late", "Dün geç saate kadar çalıştım.", "I worked until late yesterday."],
  ["Geçen", "last", "Geçen yıl İngilizce öğrenmeye başladım.", "I started learning English last year."],
  ["Geçen", "last", "Geçen ay çok yoğundum.", "I was very busy last month."],
  ["Gerek yok", "no need", "Teşekküre gerek yok.", "There is no need to thank me."],
  ["Gerek yok", "no need", "Endişelenmene gerek yok.", "There is no need to worry."],
  ["Gerek yok", "no need", "Acele etmene gerek yok.", "There is no need to hurry."],
  ["Gibi", "like", "Babası gibi konuşuyor.", "He talks like his father."],
  ["Gibi", "like", "Senin gibi bir arkadaşım olduğu için mutluyum.", "I am happy to have a friend like you."],
  ["Gibi", "like", "Bu bir rüya gibi.", "This is like a dream."],
  ["Gittikçe", "more and more", "Hava gittikçe soğuyor.", "The weather is getting colder and colder."],
  ["Gittikçe", "more and more", "İngilizcen gittikçe gelişiyor.", "Your English is getting better and better."],
  ["Gittikçe", "more and more", "Şehir gittikçe kalabalıklaşıyor.", "The city is getting more and more crowded."],
  ["Gelecekte", "in the future", "Gelecekte doktor olmak istiyorum.", "I want to be a doctor in the future."],
  ["Gelecekte", "in the future", "Gelecekte ne olacağını kimse bilmiyor.", "Nobody knows what will happen in the future."],
  ["Gelecekte", "in the future", "Gelecekte daha dikkatli ol.", "Be more careful in the future."],
  ["Gelecek hafta", "next week", "Gelecek hafta sınavım var.", "I have an exam next week."],
  ["Gelecek hafta", "next week", "Gelecek hafta görüşürüz.", "See you next week."],
  ["Gelecek hafta", "next week", "Gelecek hafta tatile çıkıyoruz.", "We are going on holiday next week."],
  ["Görerek", "by looking / by seeing", "Onu görerek öğrendim.", "I learned it by watching him."],
  ["Görerek", "by looking / by seeing", "Haritaya bakarak yolu buldum.", "I found the way by looking at the map."],
  ["Gün", "day", "Bugün güzel bir gün.", "Today is a beautiful day."],
  ["Gün", "day", "Haftada iki gün çalışıyorum.", "I work two days a week."],
  ["Gün", "day", "Her gün kitap okurum.", "I read a book every day."],
  ["Hatta", "even", "Hatta bana bir hediye bile aldı.", "He even bought me a present."],
  ["Hatta", "even", "Çok yoruldum, hatta ayakta uyuyabilirim.", "I am very tired, I could even sleep standing up."],
  ["Hatta", "even", "Herkes geldi, hatta Ayşe bile.", "Everybody came, even Ayşe."],
  ["Hala", "still", "Hala seni bekliyorum.", "I am still waiting for you."],
  ["Hala", "still", "Hala uyuyor musun?", "Are you still sleeping?"],
  ["Hala", "still", "Hala ona kızgınım.", "I am still angry with him."],
  ["Hep", "always", "Hep aynı şeyi söylüyorsun.", "You always say the same thing."],
  ["Hep", "always", "O hep gülümser.", "She always smiles."],
  ["Hep", "always", "Hep seni düşünüyorum.", "I am always thinking of you."],
  ["Her zaman", "always / every time", "Her zaman yanındayım.", "I am always with you."],
  ["Her zaman", "always / every time", "Her zaman doğruyu söyle.", "Always tell the truth."],
  ["Her zaman", "always / every time", "Her zaman kahvaltı yaparım.", "I always have breakfast."],
  ["Herkes", "everyone", "Herkes burada mı?", "Is everyone here?"],
  ["Herkes", "everyone", "Herkes onu seviyor.", "Everyone loves her."],
  ["Herkes", "everyone", "Herkes yorgundu.", "Everyone was tired."],
  ["Her şey", "everything", "Her şey yolunda mı?", "Is everything OK?"],
  ["Her şey", "everything", "Her şey için teşekkürler.", "Thanks for everything."],
  ["Her şey", "everything", "Her şeyi unuttum.", "I forgot everything."],
  ["Her yer", "everywhere", "Her yerde seni aradım.", "I looked for you everywhere."],
  ["Her yer", "everywhere", "Her yer çok kalabalık.", "Everywhere is very crowded."],
  ["Her yer", "everywhere", "Kar her yeri kapladı.", "Snow covered everywhere."],
  ["Her defasında", "each time / every time", "Her defasında aynı hatayı yapıyorsun.", "You make the same mistake every time."],
  ["Her defasında", "each time / every time", "Onu her gördüğümde gülümsüyor.", "Every time I see her, she smiles."],
  ["Her defasında", "each time / every time", "Her defasında geç kalıyor.", "He is late each time."],
  ["Hemen", "immediately / right now", "Hemen buraya gel!", "Come here right now!"],
  ["Hemen", "immediately / right now", "Hemen seni ararım.", "I will call you immediately."],
  ["Hemen", "immediately / right now", "Hemen uyudu.", "He fell asleep immediately."],
  ["Her zamanki gibi", "as usual", "Her zamanki gibi geç kaldı.", "She was late as usual."],
  ["Her zamanki gibi", "as usual", "Her zamanki gibi çok güzelsin.", "You look very beautiful as usual."],
  ["Her zamanki gibi", "as usual", "Her zamanki gibi kahve içtik.", "We drank coffee as usual."],
  ["Her neyse", "anyway", "Her neyse, konuyu değiştirelim.", "Anyway, let's change the subject."],
  ["Her neyse", "anyway", "Her neyse, ben gidiyorum.", "Anyway, I am leaving."],
  ["Her neyse", "anyway", "Her neyse, önemli değil.", "Anyway, it is not important."],
  ["Henüz", "yet", "Henüz bitirmedim.", "I haven't finished yet."],
  ["Henüz", "yet", "Henüz karar vermedin mi?", "Haven't you decided yet?"],
  ["Henüz", "yet", "O henüz gelmedi.", "He hasn't come yet."],
  ["Hariç", "except", "Pazar hariç her gün çalışırım.", "I work every day except Sunday."],
  ["Hariç", "except", "Ali hariç herkes geldi.", "Everyone came except Ali."],
  ["Hariç", "except", "Balık hariç her şeyi yerim.", "I eat everything except fish."],
  ["Hepsi", "all of them", "Hepsi benim arkadaşım.", "All of them are my friends."],
  ["Hepsi", "all of them", "Hepsini yedin mi?", "Did you eat all of them?"],
  ["Hepsi", "all of them", "Kitapların hepsini okudum.", "I read all of the books."],
  ["Hiçbiri", "none of them", "Hiçbiri gelmedi.", "None of them came."],
  ["Hiçbiri", "none of them", "Hiçbirini tanımıyorum.", "I don't know any of them."],
  ["Hiçbiri", "none of them", "Sorulardan hiçbiri zor değildi.", "None of the questions were difficult."],
  ["İçin", "for", "Bu hediye senin için.", "This present is for you."],
  ["İçin", "for", "Sağlık için spor yapıyorum.", "I do sports for my health."],
  ["İçin", "for", "Yardımın için teşekkür ederim.", "Thank you for your help."],
  ["İçinde", "in", "Anahtarlar çantanın içinde.", "The keys are in the bag."],
  ["İçinde", "in", "Bir saat içinde dönerim.", "I will be back in an hour."],
  ["İçinde", "in", "Kutunun içinde ne var?", "What is in the box?"],
  ["İnşallah", "I hope", "İnşallah yarın hava güzel olur.", "I hope the weather will be nice tomorrow."],
  ["İnşallah", "I hope", "İnşallah sınavı geçersin.", "I hope you pass the exam."],
  ["İnşallah", "I hope", "İnşallah yakında görüşürüz.", "I hope we see each other soon."],
  ["İkinci", "second", "Bu benim ikinci kahvem.", "This is my second coffee."],
  ["İkinci", "second", "Yarışmada ikinci oldum.", "I came second in the competition."],
  ["İkinci", "second", "İkinci soruyu anlamadım.", "I didn't understand the second question."],
  ["İkisi de", "both of them", "İkisi de doktor.", "Both of them are doctors."],
  ["İkisi de", "both of them", "İkisini de çok seviyorum.", "I love both of them very much."],
  ["İkisi de", "both of them", "İkisi de aynı anda konuştu.", "Both of them spoke at the same time."],
  ["İlk olarak", "first", "İlk olarak ellerini yıka.", "First, wash your hands."],
  ["İlk olarak", "first", "İlk olarak kendini tanıt.", "First, introduce yourself."],
  ["İlk olarak", "first", "İlk olarak bir plan yapalım.", "First, let's make a plan."],
  ["İle", "with", "Arkadaşımla sinemaya gittim.", "I went to the cinema with my friend."],
  ["İle", "with", "Çayı şekerle mi içersin?", "Do you drink tea with sugar?"],
  ["İle", "with", "Kimle konuşuyorsun?", "Who are you talking with?"],
  ["-ınca, -ince", "when / as soon as", "Eve gelince beni ara.", "Call me when you get home."],
  ["-ınca, -ince", "when / as soon as", "Onu görünce çok sevindim.", "I was very happy when I saw her."],
  ["-ınca, -ince", "when / as soon as", "Yağmur durunca dışarı çıkarız.", "We will go out as soon as the rain stops."],
  ["İken", "while", "Ben yemek yaparken o televizyon izledi.", "While I was cooking, he watched TV."],
  ["İken", "while", "Araba sürerken telefonla konuşma.", "Don't talk on the phone while driving."],
  ["İken", "while", "Okurken müzik dinlerim.", "I listen to music while reading."],
  ["İki kere", "twice", "Haftada iki kere yüzerim.", "I swim twice a week."],
  ["İki kere", "twice", "Bu filmi iki kere izledim.", "I watched this film twice."],
  ["İki kere", "twice", "Seni iki kere aradım.", "I called you twice."],
  ["-e karşı", "against", "Bu kurala karşıyım.", "I am against this rule."],
  ["-e karşı", "against", "Yarın Almanya'ya karşı oynuyoruz.", "We are playing against Germany tomorrow."],
  ["-e karşı", "against", "Duvara karşı durma.", "Don't stand against the wall."],
  ["Karar verdim ki", "I decided to", "Spor yapmaya karar verdim.", "I decided to do sports."],
  ["Karar verdim ki", "I decided to", "İngilizce öğrenmeye karar verdim.", "I decided to learn English."],
  ["Karar verdim ki", "I decided to", "Bu yaz Londra'ya gitmeye karar verdim.", "I decided to go to London this summer."],
  ["Keşke", "I wish", "Keşke burada olsaydın.", "I wish you were here."],
  ["Keşke", "I wish", "Keşke daha çok zamanım olsa.", "I wish I had more time."],
  ["Keşke", "I wish", "Keşke o sözü söylemeseydim.", "I wish I hadn't said that."],
  ["Kim", "who", "Kapıdaki kim?", "Who is at the door?"],
  ["Kim", "who", "Bunu kim yaptı?", "Who did this?"],
  ["Kim", "who", "Sence kim kazanacak?", "Who do you think will win?"],
  ["Kimin", "whose", "Bu kimin telefonu?", "Whose phone is this?"],
  ["Kimin", "whose", "Bu kimin fikriydi?", "Whose idea was this?"],
  ["Kimin", "whose", "Kimin arabasıyla gideceğiz?", "Whose car will we go in?"],
  ["Kime", "to whom", "Bu mektubu kime yazdın?", "Who did you write this letter to?"],
  ["Kime", "to whom", "Kime soracağımı bilmiyorum.", "I don't know who to ask."],
  ["Kime", "to whom", "Hediyeyi kime verdin?", "Who did you give the present to?"],
  ["Kesinlikle", "definitely", "Kesinlikle haklısın.", "You are definitely right."],
  ["Kesinlikle", "definitely", "Yarın kesinlikle geleceğim.", "I will definitely come tomorrow."],
  ["Kesinlikle", "definitely", "Bu filmi kesinlikle izlemelisin.", "You should definitely watch this film."],
  ["Kendi kendime", "myself", "Bunu kendi kendime öğrendim.", "I learned this myself."],
  ["Kendi kendime", "myself", "Bazen kendi kendime konuşurum.", "Sometimes I talk to myself."],
  ["Kendi kendime", "myself", "Pastayı kendim yaptım.", "I made the cake myself."],
  ["Kendi kendine", "yourself / himself", "Kendi kendine yapabilirsin.", "You can do it yourself."],
  ["Kendi kendine", "yourself / himself", "Kapı kendi kendine açıldı.", "The door opened by itself."],
  ["Kendi kendine", "yourself / himself", "O kendi kendine giyindi.", "He got dressed by himself."],
  ["Kolay", "easy", "Bu soru çok kolay.", "This question is very easy."],
  ["Kolay", "easy", "İngilizce öğrenmek kolay değil.", "Learning English is not easy."],
  ["Kolay", "easy", "Bu yemeği yapmak çok kolay.", "This dish is very easy to make."],
  ["Kolayca", "easily", "Sınavı kolayca geçti.", "He passed the exam easily."],
  ["Kolayca", "easily", "Evi kolayca bulduk.", "We found the house easily."],
  ["Kolayca", "easily", "Bu kapı kolayca açılmıyor.", "This door doesn't open easily."],
  ["Lazım", "need", "Bana biraz para lazım.", "I need some money."],
  ["Lazım", "need", "Yardım lazım mı?", "Do you need help?"],
  ["Lazım", "need", "Yeni bir telefon lazım.", "I need a new phone."],
  ["Nadiren", "rarely", "Nadiren televizyon izlerim.", "I rarely watch TV."],
  ["Nadiren", "rarely", "O nadiren hasta olur.", "She is rarely ill."],
  ["Nadiren", "rarely", "Burada nadiren kar yağar.", "It rarely snows here."],
  ["Nasıl", "how", "Nasılsın?", "How are you?"],
  ["Nasıl", "how", "Bunu nasıl yaptın?", "How did you do this?"],
  ["Nasıl", "how", "İstasyona nasıl gidebilirim?", "How can I get to the station?"],
  ["Nerede", "where", "Neredesin?", "Where are you?"],
  ["Nerede", "where", "Tuvalet nerede?", "Where is the toilet?"],
  ["Nerede", "where", "Nerede yaşıyorsun?", "Where do you live?"],
  ["Neden", "why", "Neden ağlıyorsun?", "Why are you crying?"],
  ["Neden", "why", "Neden gelmedin?", "Why didn't you come?"],
  ["Neden", "why", "Neden bu kadar geç kaldın?", "Why are you so late?"],
  ["Neredeyse", "almost", "Neredeyse bitirdim.", "I have almost finished."],
  ["Neredeyse", "almost", "Neredeyse düşüyordum.", "I almost fell."],
  ["Neredeyse", "almost", "Saat neredeyse on iki.", "It is almost twelve o'clock."],
  ["Ne zaman", "when", "Ne zaman geliyorsun?", "When are you coming?"],
  ["Ne zaman", "when", "Doğum günün ne zaman?", "When is your birthday?"],
  ["Ne zaman", "when", "Ne zaman başlıyoruz?", "When do we start?"],
  ["Ne", "what", "Ne yapıyorsun?", "What are you doing?"],
  ["Ne", "what", "Adın ne?", "What is your name?"],
  ["Ne", "what", "Ne düşünüyorsun?", "What do you think?"],
  ["Ne oldu", "what happened", "Ne oldu?", "What happened?"],
  ["Ne oldu", "what happened", "Dün gece ne oldu?", "What happened last night?"],
  ["Ne oldu", "what happened", "Yüzüne ne oldu?", "What happened to your face?"],
  ["Maalesef", "unfortunately", "Maalesef gelemiyorum.", "Unfortunately, I can't come."],
  ["Maalesef", "unfortunately", "Maalesef bilet kalmadı.", "Unfortunately, there are no tickets left."],
  ["Maalesef", "unfortunately", "Maalesef sınavı geçemedim.", "Unfortunately, I couldn't pass the exam."],
  ["Mesela", "for example", "Mesela ben her gün koşarım.", "For example, I run every day."],
  ["Mesela", "for example", "Meyve ye, mesela elma.", "Eat fruit, for example apples."],
  ["Mesela", "for example", "Bazı hayvanlar, mesela kediler, çok uyur.", "Some animals, for example cats, sleep a lot."],
  ["Merak ediyorum", "I wonder", "Ne düşündüğünü merak ediyorum.", "I wonder what you think."],
  ["Merak ediyorum", "I wonder", "Nereye gittiğini merak ediyorum.", "I wonder where he went."],
  ["Merak ediyorum", "I wonder", "Merak ediyorum, o beni hatırlıyor mu?", "I wonder if she remembers me."],
  ["-medikçe", "unless", "Çalışmadıkça başaramazsın.", "You can't succeed unless you study."],
  ["-medikçe", "unless", "Sen söylemedikçe kimse bilmeyecek.", "Nobody will know unless you tell."],
  ["-medikçe", "unless", "Acele etmedikçe treni kaçıracağız.", "We will miss the train unless we hurry."],
  ["-mek için", "to / in order to", "Ekmek almak için markete gittim.", "I went to the market to buy bread."],
  ["-mek için", "to / in order to", "İngilizce öğrenmek için Londra'ya gitti.", "She went to London to learn English."],
  ["-mek için", "to / in order to", "Seni görmek için geldim.", "I came to see you."],
  ["Mutlaka", "absolutely / definitely", "Mutlaka gel!", "You must definitely come!"],
  ["Mutlaka", "absolutely / definitely", "Bu kitabı mutlaka oku.", "You should definitely read this book."],
  ["Mutlaka", "absolutely / definitely", "Mutlaka bir yolu vardır.", "There is definitely a way."],
  ["Muhtemelen", "probably", "Muhtemelen geç kalacağım.", "I will probably be late."],
  ["Muhtemelen", "probably", "O muhtemelen evdedir.", "She is probably at home."],
  ["Muhtemelen", "probably", "Muhtemelen yarın yağmur yağacak.", "It will probably rain tomorrow."],
  ["-meden, -madan", "without ...ing", "Kahvaltı etmeden çıktım.", "I left without having breakfast."],
  ["-meden, -madan", "without ...ing", "Bir şey söylemeden gitti.", "He left without saying anything."],
  ["-meden, -madan", "without ...ing", "Düşünmeden konuşma.", "Don't speak without thinking."],
  ["Olmadan", "without", "Sen olmadan yapamam.", "I can't do it without you."],
  ["Olmadan", "without", "Kahveyi şeker olmadan içerim.", "I drink coffee without sugar."],
  ["Olmadan", "without", "İzin olmadan giremezsin.", "You can't enter without permission."],
  ["Ondan sonra", "and then / after that", "Kahvaltı ettim, ondan sonra işe gittim.", "I had breakfast, and then I went to work."],
  ["Ondan sonra", "and then / after that", "Ondan sonra ne oldu?", "What happened after that?"],
  ["Ondan sonra", "and then / after that", "Önce ödevini yap, ondan sonra oyna.", "Do your homework first, and then play."],
  ["Onlardan biri", "one of them", "Onlardan biri benim kardeşim.", "One of them is my brother."],
  ["Onlardan biri", "one of them", "Onlardan birini seç.", "Choose one of them."],
  ["Onlardan biri", "one of them", "Onlardan biri yalan söylüyor.", "One of them is lying."],
  ["Onların çoğu", "most of them", "Onların çoğu öğrenci.", "Most of them are students."],
  ["Onların çoğu", "most of them", "Onların çoğu partiye geldi.", "Most of them came to the party."],
  ["Onların çoğu", "most of them", "Onların çoğunu tanımıyorum.", "I don't know most of them."],
  ["Onların hepsi", "all of them", "Onların hepsi çok kibar.", "All of them are very kind."],
  ["Onların hepsi", "all of them", "Onların hepsini davet ettim.", "I invited all of them."],
  ["O dedi ki", "he said that / she said that", "O dedi ki yarın gelecek.", "He said that he would come tomorrow."],
  ["O dedi ki", "he said that / she said that", "O dedi ki çok yorgun.", "She said that she was very tired."],
  ["O dedi ki", "he said that / she said that", "O dedi ki beni seviyor.", "She said that she loved me."],
  ["Onlar dedi ki", "they said that", "Onlar dedi ki toplantı iptal.", "They said that the meeting was cancelled."],
  ["Onlar dedi ki", "they said that", "Onlar dedi ki yolda trafik var.", "They said that there was traffic on the road."],
  ["Orası", "there", "Orası çok güzel.", "It is very beautiful there."],
  ["Orası", "there", "Orası çok uzak mı?", "Is it very far there?"],
  ["Orası", "there", "Orada kimse yoktu.", "There was nobody there."],
  ["O anda", "at that moment", "O anda kapı çaldı.", "At that moment, the doorbell rang."],
  ["O anda", "at that moment", "O anda ne diyeceğimi bilemedim.", "At that moment, I didn't know what to say."],
  ["O anda", "at that moment", "O anda her şeyi anladım.", "At that moment, I understood everything."],
  ["O zaman", "then / in that case", "O zaman yarın görüşürüz.", "Then see you tomorrow."],
  ["O zaman", "then / in that case", "Yorgunsan o zaman dinlen.", "If you are tired, then rest."],
  ["O zaman", "then / in that case", "O zaman çok gençtim.", "I was very young then."],
  ["Öğlen", "noon", "Öğlen buluşalım.", "Let's meet at noon."],
  ["Öğlen", "noon", "Öğlen yemeğinde ne yedin?", "What did you eat for lunch?"],
  ["Öğlen", "noon", "Öğlene kadar uyudum.", "I slept until noon."],
  ["Önce", "before / first", "Yemekten önce ellerini yıka.", "Wash your hands before eating."],
  ["Önce", "before / first", "Önce ben konuşayım.", "Let me speak first."],
  ["Önce", "before / first", "İki yıl önce evlendik.", "We got married two years ago."],
  ["Öyleyse", "so / then", "Öyleyse hemen başlayalım.", "So let's start right now."],
  ["Öyleyse", "so / then", "Açsın, öyleyse bir şey ye.", "You are hungry, then eat something."],
  ["Öyleyse", "so / then", "Öyle mi düşünüyorsun?", "Do you think so?"],
  ["Özellikle", "especially", "Meyve severim, özellikle çilek.", "I like fruit, especially strawberries."],
  ["Özellikle", "especially", "Kışın, özellikle sabahları çok soğuk.", "It is very cold in winter, especially in the mornings."],
  ["Özellikle", "especially", "Bu şarkıyı özellikle senin için seçtim.", "I chose this song especially for you."],
  ["Pardon", "sorry / excuse me", "Pardon, geç kaldım.", "Sorry, I am late."],
  ["Pardon", "sorry / excuse me", "Pardon, saat kaç?", "Excuse me, what time is it?"],
  ["Pardon", "sorry / excuse me", "Pardon, ne dedin?", "Sorry, what did you say?"],
  ["Peş peşe", "back to back", "Peş peşe üç maç kazandık.", "We won three matches back to back."],
  ["Peş peşe", "back to back", "Peş peşe iki film izledik.", "We watched two films back to back."],
  ["Peş peşe", "back to back", "Telefon peş peşe çaldı.", "The phone rang again and again."],
  ["Tabii ki", "of course", "Tabii ki sana yardım ederim.", "Of course I will help you."],
  ["Tabii ki", "of course", "Tabii ki seni hatırlıyorum.", "Of course I remember you."],
  ["Tabii ki", "of course", "Gelebilir miyim? Tabii ki!", "Can I come? Of course!"],
  ["Tamamen", "completely", "Tamamen unuttum.", "I completely forgot."],
  ["Tamamen", "completely", "Sana tamamen katılıyorum.", "I completely agree with you."],
  ["Tamamen", "completely", "Ev tamamen boştu.", "The house was completely empty."],
  ["Tekrar", "again", "Tekrar görüşmek üzere!", "See you again!"],
  ["Tekrar", "again", "Lütfen tekrar söyler misiniz?", "Could you say it again, please?"],
  ["Tekrar", "again", "Yarın tekrar deneyeceğim.", "I will try again tomorrow."],
  ["Tesadüfen", "by chance", "Onu tesadüfen markette gördüm.", "I saw her at the market by chance."],
  ["Tesadüfen", "by chance", "Bu kitabı tesadüfen buldum.", "I found this book by chance."],
  ["Tesadüfen", "by chance", "Tesadüfen aynı otelde kaldık.", "We stayed at the same hotel by chance."],
  ["Tebrikler", "congratulations", "Tebrikler, sınavı geçtin!", "Congratulations, you passed the exam!"],
  ["Tebrikler", "congratulations", "Yeni işin için tebrikler.", "Congratulations on your new job."],
  ["Tebrikler", "congratulations", "Bebeğiniz için tebrikler!", "Congratulations on your baby!"],
  ["Rağmen", "although / despite", "Yağmura rağmen dışarı çıktık.", "We went out despite the rain."],
  ["Rağmen", "although / despite", "Yorgun olmasına rağmen çalışmaya devam etti.", "Although he was tired, he continued working."],
  ["Rağmen", "although / despite", "Çok çalışmasına rağmen sınavı geçemedi.", "Although she studied hard, she couldn't pass the exam."],
  ["Rahatça", "easily / comfortably", "Burada rahatça çalışabilirsin.", "You can work comfortably here."],
  ["Rahatça", "easily / comfortably", "Dün gece rahatça uyudum.", "I slept comfortably last night."],
  ["Rahatça", "easily / comfortably", "Rahatça nefes alamıyorum.", "I can't breathe easily."],
  ["Saat", "hour / o'clock", "Saat kaç?", "What time is it?"],
  ["Saat", "hour / o'clock", "İki saattir bekliyorum.", "I have been waiting for two hours."],
  ["Saat", "hour / o'clock", "Saat dokuzda buluşalım.", "Let's meet at nine o'clock."],
  ["Sabah", "morning", "Sabah erken kalkarım.", "I get up early in the morning."],
  ["Sabah", "morning", "Günaydın, sabah kahveni içtin mi?", "Good morning, did you drink your morning coffee?"],
  ["Sabah", "morning", "Yarın sabah yola çıkıyoruz.", "We are leaving tomorrow morning."],
  ["Sadece", "only", "Sadece bir dakika istiyorum.", "I only want one minute."],
  ["Sadece", "only", "Sadece sen beni anlıyorsun.", "Only you understand me."],
  ["Sadece", "only", "Sadece şaka yapıyordum.", "I was only joking."],
  ["Şimdi", "now", "Şimdi ne yapıyoruz?", "What are we doing now?"],
  ["Şimdi", "now", "Şimdi gitmem lazım.", "I need to go now."],
  ["Şimdi", "now", "Şimdi her şey daha iyi.", "Everything is better now."],
  ["Sanırım", "I suppose / I think", "Sanırım haklısın.", "I suppose you are right."],
  ["Sanırım", "I suppose / I think", "Sanırım hasta oluyorum.", "I think I am getting ill."],
  ["Sanırım", "I suppose / I think", "Sanırım yolu kaybettik.", "I think we have lost our way."],
  ["Sonra", "after / later", "Sonra görüşürüz.", "See you later."],
  ["Sonra", "after / later", "Bir saat sonra dönerim.", "I will be back after an hour."],
  ["Sonra", "after / later", "Önce düşün, sonra konuş.", "Think first, then speak."],
  ["Sonunda", "finally", "Sonunda bitti!", "It is finally over!"],
  ["Sonunda", "finally", "Sonunda yaz geldi.", "Summer has finally come."],
  ["Sonunda", "finally", "Sonunda ehliyetimi aldım.", "I finally got my driving licence."],
  ["Son zamanlarda", "recently", "Son zamanlarda çok yorgunum.", "I have been very tired recently."],
  ["Son zamanlarda", "recently", "Son zamanlarda onu gördün mü?", "Have you seen him recently?"],
  ["Son zamanlarda", "recently", "Son zamanlarda çok kitap okuyorum.", "I have been reading a lot of books recently."],
  ["Sık sık", "often", "Sık sık annemi ararım.", "I often call my mother."],
  ["Sık sık", "often", "Burada sık sık yağmur yağar.", "It often rains here."],
  ["Sık sık", "often", "Sık sık buraya gelir misin?", "Do you often come here?"],
  ["Sonuç olarak", "as a result", "Çok çalıştı, sonuç olarak başardı.", "He worked hard, and as a result he succeeded."],
  ["Sonuç olarak", "as a result", "Trafik vardı, sonuç olarak geç kaldık.", "There was traffic, and as a result we were late."],
  ["Sonuç olarak", "as a result", "Sonuç olarak her şey yolunda gitti.", "As a result, everything went well."],
  ["Son anda", "at the last moment", "Son anda fikrini değiştirdi.", "He changed his mind at the last moment."],
  ["Son anda", "at the last moment", "Treni son anda yakaladık.", "We caught the train at the last moment."],
  ["Son anda", "at the last moment", "Son anda iptal ettiler.", "They cancelled at the last moment."],
  ["Süresince", "during", "Film süresince konuşma.", "Don't talk during the film."],
  ["Süresince", "during", "Tatil süresince çok dinlendim.", "I rested a lot during the holiday."],
  ["Süresince", "during", "Toplantı süresince telefonumu kapattım.", "I turned off my phone during the meeting."],
  ["Şimdilik", "for now", "Şimdilik bu kadar.", "That's all for now."],
  ["Şimdilik", "for now", "Şimdilik her şey yolunda.", "Everything is fine for now."],
  ["Şimdilik", "for now", "Şimdilik burada kalıyorum.", "I am staying here for now."],
  ["Şimdiye kadar", "until now / so far", "Şimdiye kadar hiç uçağa binmedim.", "I have never been on a plane until now."],
  ["Şimdiye kadar", "until now / so far", "Şimdiye kadar her şey yolunda.", "So far everything is fine."],
  ["Şimdiye kadar", "until now / so far", "Şimdiye kadar nerdeydin?", "Where have you been until now?"],
  ["-se bile", "even if", "Yağmur yağsa bile gideceğim.", "I will go even if it rains."],
  ["-se bile", "even if", "İstesen bile yapamazsın.", "You can't do it even if you want."],
  ["-se bile", "even if", "Pahalı olsa bile alacağım.", "I will buy it even if it is expensive."],
  ["Uzun zamandır", "for a long time", "Uzun zamandır seni görmedim.", "I haven't seen you for a long time."],
  ["Uzun zamandır", "for a long time", "Uzun zamandır bu işte çalışıyorum.", "I have been working in this job for a long time."],
  ["Uzun zamandır", "for a long time", "Uzun zamandır tatile çıkmadım.", "I haven't been on holiday for a long time."],
  ["Umarım", "I hope", "Umarım beğenirsin.", "I hope you like it."],
  ["Umarım", "I hope", "Umarım yakında iyileşirsin.", "I hope you get well soon."],
  ["Umarım", "I hope", "Umarım geç kalmam.", "I hope I won't be late."],
  ["Üstelik", "also / besides", "Ev çok büyük, üstelik ucuz.", "The house is very big, and besides it is cheap."],
  ["Üstelik", "also / besides", "Geç kaldı, üstelik özür bile dilemedi.", "He was late, and besides he didn't even apologize."],
  ["Üstelik", "also / besides", "Bu telefon hızlı, üstelik çok hafif.", "This phone is fast, and it is also very light."],
  ["Üstünde", "on", "Kitap masanın üstünde.", "The book is on the table."],
  ["Üstünde", "on", "Kedi yatağın üstünde uyuyor.", "The cat is sleeping on the bed."],
  ["Üstünde", "on", "Anahtarları kapının üstünde bıraktım.", "I left the keys on the door."],
  ["Var", "there is / there are", "Masada bir elma var.", "There is an apple on the table."],
  ["Var", "there is / there are", "Bu yakında bir eczane var mı?", "Is there a pharmacy near here?"],
  ["Var", "there is / there are", "Bahçede çok çiçek var.", "There are a lot of flowers in the garden."],
  ["Veya", "or", "Çay veya kahve?", "Tea or coffee?"],
  ["Veya", "or", "Bugün veya yarın gelebilirsin.", "You can come today or tomorrow."],
  ["Veya", "or", "Otobüsle veya trenle gideriz.", "We will go by bus or by train."],
  ["Ve", "and", "Ben ve kardeşim aynı okula gidiyoruz.", "My brother and I go to the same school."],
  ["Ve", "and", "Ekmek ve süt aldım.", "I bought bread and milk."],
  ["Ve", "and", "O çok güzel ve akıllı.", "She is very beautiful and clever."],
  ["Yalnız", "only", "Yalnız bir sorun var.", "There is only one problem."],
  ["Yalnız", "alone", "Yalnız yaşıyorum.", "I live alone."],
  ["Yalnız", "alone", "Beni yalnız bırak.", "Leave me alone."],
  ["Yalnız", "alone", "Yalnız seyahat etmeyi severim.", "I like travelling alone."],
  ["Yarın", "tomorrow", "Yarın görüşürüz.", "See you tomorrow."],
  ["Yarın", "tomorrow", "Yarın ne yapacaksın?", "What will you do tomorrow?"],
  ["Yarın", "tomorrow", "Yarın erken kalkmam lazım.", "I need to get up early tomorrow."],
  ["Yaklaşık", "nearly / about", "Yaklaşık bir saat bekledik.", "We waited for about an hour."],
  ["Yaklaşık", "nearly / about", "Yaklaşık yüz kişi geldi.", "About a hundred people came."],
  ["Yaklaşık", "nearly / about", "Saat yaklaşık on bir.", "It is nearly eleven o'clock."],
  ["Yanlışlıkla", "accidentally", "Yanlışlıkla bardağı kırdım.", "I accidentally broke the glass."],
  ["Yanlışlıkla", "accidentally", "Mesajı yanlışlıkla sildim.", "I accidentally deleted the message."],
  ["Yanlışlıkla", "accidentally", "Yanlışlıkla senin çantanı aldım.", "I accidentally took your bag."],
  ["Ya da", "or", "Sinemaya ya da tiyatroya gidelim.", "Let's go to the cinema or the theatre."],
  ["Ya da", "or", "Şimdi ya da asla!", "Now or never!"],
  ["Ya da", "or", "Beni ara ya da mesaj at.", "Call me or send a message."],
  ["Ya ...ise", "what if", "Ya gelmezse?", "What if he doesn't come?"],
  ["Ya ...ise", "what if", "Ya yağmur yağarsa?", "What if it rains?"],
  ["Ya ...ise", "what if", "Ya kaybolursak?", "What if we get lost?"],
  ["Yarım", "half", "Yarım saat sonra buluşalım.", "Let's meet in half an hour."],
  ["Yarım", "half", "Yarım ekmek aldım.", "I bought half a loaf of bread."],
  ["Yarım", "half", "Pastanın yarısını yedim.", "I ate half of the cake."],
  ["Yeterli", "enough", "Bu kadar yeterli.", "This is enough."],
  ["Yeterli", "enough", "Yeterli zamanımız yok.", "We don't have enough time."],
  ["Yeterli", "enough", "Yeterli param var mı?", "Do I have enough money?"],
  ["Yerine", "instead of", "Kahve yerine çay içtim.", "I drank tea instead of coffee."],
  ["Yerine", "instead of", "Otobüs yerine yürüdük.", "We walked instead of taking the bus."],
  ["Yerine", "instead of", "Benim yerime sen git.", "You go instead of me."],
  ["Yıl", "year", "Bu yıl çok şey öğrendim.", "I learned a lot this year."],
  ["Yıl", "year", "Üç yıldır İngilizce çalışıyorum.", "I have been studying English for three years."],
  ["Yıl", "year", "Gelecek yıl üniversiteye başlayacağım.", "I will start university next year."],
  ["Yüzünden", "because of", "Yağmur yüzünden maç iptal oldu.", "The match was cancelled because of the rain."],
  ["Yüzünden", "because of", "Senin yüzünden geç kaldım.", "I was late because of you."],
  ["Yüzünden", "because of", "Trafik yüzünden toplantıyı kaçırdım.", "I missed the meeting because of the traffic."],
  ["Yoksa", "otherwise", "Acele et, yoksa geç kalacağız.", "Hurry up, otherwise we will be late."],
  ["Yoksa", "otherwise", "Mont giy, yoksa üşürsün.", "Wear a coat, otherwise you will be cold."],
  ["Yoksa", "otherwise", "Çalış, yoksa sınavı geçemezsin.", "Study, otherwise you won't pass the exam."],
  ["Yukarı", "up", "Yukarı bak!", "Look up!"],
  ["Yukarı", "up", "Yukarı çıkalım mı?", "Shall we go up?"],
  ["Yukarı", "up", "Asansörle yukarı çıktık.", "We went up in the lift."],
  ["Zaten", "already", "Zaten biliyordum.", "I already knew."],
  ["Zaten", "already", "Zaten yemek yedim.", "I have already eaten."],
  ["Zaten", "already", "O zaten gitmiş.", "He has already left."],
  ["Öte yandan", "on the other hand", "Bu ev güzel. Öte yandan çok pahalı.", "This house is nice. On the other hand, it is very expensive."],
  ["Öte yandan", "on the other hand", "Şehirde yaşamak kolay. Öte yandan çok gürültülü.", "Living in the city is easy. On the other hand, it is very noisy."],
  ["Öte yandan", "on the other hand", "Öte yandan, onun da haklı olduğu noktalar var.", "On the other hand, he is also right about some things."],
  ["Ayrıca", "besides / also", "Ayrıca, bugün çok yorgunum.", "Besides, I am very tired today."],
  ["Ayrıca", "besides / also", "Ayrıca sana bir hediye aldım.", "I also bought you a present."],
  ["Ayrıca", "besides / also", "Çok iyi bir öğretmen, ayrıca çok sabırlı.", "She is a very good teacher, and she is also very patient."],
  ["Sanki", "as if", "Sanki beni tanımıyor gibi davrandı.", "He acted as if he didn't know me."],
  ["Sanki", "as if", "Sanki yağmur yağacak gibi.", "It looks as if it is going to rain."],
  ["Sanki", "as if", "Sanki her şeyi biliyormuş gibi konuşuyor.", "She talks as if she knows everything."],
  ["Olur da", "in case", "Olur da geç kalırsam beni bekleme.", "In case I am late, don't wait for me."],
  ["Olur da", "in case", "Olur da yağmur yağarsa şemsiye al.", "Take an umbrella in case it rains."],
  ["Olur da", "in case", "Olur da acıkırsan buzdolabında yemek var.", "In case you get hungry, there is food in the fridge."],
  ["-sın diye", "so that", "Duyabilsin diye yüksek sesle konuştum.", "I spoke loudly so that he could hear."],
  ["-sın diye", "so that", "Uyanmasın diye sessizce girdim.", "I came in quietly so that she wouldn't wake up."],
  ["-sın diye", "so that", "Unutmayayım diye not aldım.", "I took notes so that I wouldn't forget."],
  ["-dığı sürece", "as long as", "Benimle olduğun sürece mutluyum.", "I am happy as long as you are with me."],
  ["-dığı sürece", "as long as", "Dikkatli olduğun sürece sorun yok.", "There is no problem as long as you are careful."],
  ["-dığı sürece", "as long as", "Çalıştığın sürece başarırsın.", "You will succeed as long as you work."],
  ["Ne... ne...", "neither... nor", "Ne çay ne kahve içerim.", "I drink neither tea nor coffee."],
  ["Ne... ne...", "neither... nor", "Ne o ne ben haklıyız.", "Neither he nor I am right."],
  ["Ne... ne...", "neither... nor", "Ne aradı ne de mesaj attı.", "He neither called nor sent a message."],
  ["Ya... ya...", "either... or", "Ya bugün ya yarın gelecek.", "He will come either today or tomorrow."],
  ["Ya... ya...", "either... or", "Ya şimdi ya hiç.", "Either now or never."],
  ["Ya... ya...", "either... or", "Ya benimle gel ya da burada kal.", "Either come with me or stay here."],
  ["-ıp -madığı", "whether", "Gelip gelmeyeceğini bilmiyorum.", "I don't know whether he will come."],
  ["-ıp -madığı", "whether", "Doğru olup olmadığını sor.", "Ask whether it is true."],
  ["-ıp -madığı", "whether", "Kapıyı kilitleyip kilitlemediğimi hatırlamıyorum.", "I don't remember whether I locked the door."],
  ["Görünüşe göre", "apparently", "Görünüşe göre bugün kimse gelmeyecek.", "Apparently nobody will come today."],
  ["Görünüşe göre", "apparently", "Görünüşe göre o çok mutlu.", "Apparently she is very happy."],
  ["Görünüşe göre", "apparently", "Görünüşe göre yolu kaybettik.", "Apparently we have lost our way."],
  ["Açıkçası", "honestly", "Açıkçası bu fikri sevmedim.", "Honestly, I didn't like this idea."],
  ["Açıkçası", "honestly", "Açıkçası çok yorgunum.", "Honestly, I am very tired."],
  ["Açıkçası", "honestly", "Açıkçası ne diyeceğimi bilmiyorum.", "Honestly, I don't know what to say."],
  ["Oldukça", "quite / rather", "Film oldukça uzundu.", "The film was quite long."],
  ["Oldukça", "quite / rather", "Bugün oldukça soğuk.", "It is rather cold today."],
  ["Oldukça", "quite / rather", "O oldukça iyi İngilizce konuşuyor.", "She speaks English quite well."],
  ["-dığında çoktan", "by the time", "Eve vardığımda film çoktan başlamıştı.", "By the time I got home, the film had already started."],
  ["-dığında çoktan", "by the time", "Oraya vardığımızda tren çoktan gitmişti.", "By the time we arrived, the train had already left."],
  ["-dığında çoktan", "by the time", "Uyandığımda herkes çoktan çıkmıştı.", "By the time I woke up, everyone had already left."]
];

// Aynı anlama gelen diğer doğru çeviriler (İngilizce cümle → kabul edilen diğer cevaplar)
const PRO_ALT = {
"I wonder why she didn't call.": [
"I wonder why he didn't call.",
"I wonder why she hasn't called.",
"I wonder why he hasn't called."
],
"I wonder where I put my keys.": [
"I wonder where I have put my keys."
],
"I called him but he didn't answer.": [
"I called her but she didn't answer.",
"I called him but he did not pick up.",
"I called her but she did not pick up."
],
"It is expensive but very nice.": [
"It is expensive but very beautiful.",
"It is expensive but really nice."
],
"I urgently need a doctor.": [
"I need a doctor urgently."
],
"This work needs to be finished urgently.": [
"This job needs to be finished urgently.",
"This work must be finished urgently.",
"This job must be finished urgently."
],
"This bag belongs to me.": [
"This bag is mine."
],
"Who does this house belong to?": [
"Whose house is this?",
"To whom does this house belong?"
],
"I don't feel like I belong here.": [
"I don't feel that I belong here.",
"I don't feel I belong here."
],
"What are you doing this evening?": [
"What are you doing in the evening?",
"What are you doing tonight?",
"What will you do this evening?"
],
"Our plan was good. However, the weather was very bad.": [
"Our plan was good, but the weather was very bad."
],
"I understand you. However, I don't agree.": [
"I understand you, but I don't agree.",
"I understand you. However, I do not agree with you.",
"I understand you. However, I don't agree with you."
],
"My message went instantly.": [
"My message was sent instantly.",
"My message was delivered instantly."
],
"I recognized him instantly.": [
"I recognised him instantly.",
"I recognized her instantly.",
"I instantly recognized him.",
"I instantly recognized her."
],
"The lights suddenly went out.": [
"Suddenly the lights went out.",
"The lights went out suddenly."
],
"Suddenly it started to rain.": [
"Suddenly it started raining.",
"It suddenly started to rain.",
"It suddenly started raining.",
"Suddenly it began to rain."
],
"The car stopped suddenly.": [
"The car suddenly stopped.",
"Suddenly the car stopped."
],
"She doesn't love me anymore.": [
"He doesn't love me anymore.",
"She doesn't love me any more."
],
"I don't smoke anymore.": [
"I don't smoke any more.",
"I no longer smoke."
],
"I don't live there anymore.": [
"I don't live there any more.",
"I no longer live there."
],
"He is never late.": [
"She is never late."
],
"Actually, I am a teacher.": [
"In fact, I am a teacher."
],
"Actually, the film wasn't that bad.": [
"Actually, the film wasn't so bad.",
"Actually, the movie wasn't that bad."
],
"Actually, I wanted to call you.": [
"Actually, I wanted to phone you."
],
"That is exactly what I think.": [
"I think exactly that.",
"Exactly, that is what I think."
],
"Do exactly as I said.": [
"Do exactly what I said.",
"Do it exactly as I said.",
"Do exactly as I told you."
],
"I slept very little today.": [
"I slept too little today."
],
"Put a little sugar in my tea.": [
"Put some sugar in my tea."
],
"We are going on holiday next month.": [
"We will go on holiday next month.",
"We are going on vacation next month."
],
"I worked a lot this month.": [
"I have worked a lot this month."
],
"I just came home.": [
"I have just come home.",
"I just got home.",
"I have just got home.",
"I came home a moment ago."
],
"She left just now.": [
"He left just now.",
"She just left.",
"He just left.",
"She has just left.",
"He has just left."
],
"I called you just now.": [
"I just called you.",
"I have just called you."
],
"I started a new job at the beginning of the year.": [
"At the beginning of the year, I started a new job."
],
"I fell asleep at the beginning of the film.": [
"I fell asleep at the beginning of the movie.",
"I slept at the beginning of the film."
],
"Sometimes I want to be alone.": [
"I sometimes want to be alone.",
"Sometimes I would like to be alone."
],
"I sometimes go to work by bike.": [
"Sometimes I go to work by bike.",
"Sometimes I go to work by bicycle.",
"I sometimes go to work by bicycle.",
"I sometimes cycle to work."
],
"He is sometimes very angry.": [
"She is sometimes very angry.",
"Sometimes he is very angry.",
"Sometimes she is very angry.",
"He sometimes gets very angry.",
"She sometimes gets very angry."
],
"Some of them came early.": [
"Some came early."
],
"I read the books, some of them were very good.": [
"I read the books and some of them were very good.",
"I have read the books, some of them were very good."
],
"Let's see what will happen.": [
"Let's see what happens."
],
"Let's see who will win.": [
"Let's see who wins."
],
"I think he is right.": [
"I think she is right."
],
"I think this idea is great.": [
"In my opinion, this idea is great.",
"I think that this idea is great."
],
"I think we should leave early.": [
"I think we should go early.",
"I think that we should leave early."
],
"Let's have dinner together.": [
"Let's eat dinner together.",
"Let us have dinner together."
],
"If we work together, it will finish faster.": [
"If we work together, we will finish faster.",
"If we work together, it will be finished faster."
],
"He doesn't even know my name.": [
"She doesn't even know my name."
],
"She didn't even thank me.": [
"He didn't even thank me.",
"She did not even say thank you."
],
"I am coming soon.": [
"I will come soon.",
"I will be there soon."
],
"The film will start soon.": [
"The movie will start soon.",
"The film is starting soon.",
"The movie is starting soon."
],
"I will call you soon.": [
"I will call you in a minute.",
"I'll call you shortly."
],
"I am a little tired.": [
"I am a bit tired."
],
"Can I drink a little water?": [
"Can I have a little water?",
"Can I drink some water?",
"Can I have some water?",
"May I have a little water?"
],
"I speak a little English.": [
"I can speak a little English."
],
"Wait a little more.": [
"Wait a bit more.",
"Wait a little longer.",
"Wait a bit longer."
],
"Would you like a little more tea?": [
"Do you want a little more tea?",
"Would you like some more tea?",
"Do you want some more tea?"
],
"I need to study a little more.": [
"I have to study a little more.",
"I need to work a little more.",
"I have to work a little more."
],
"Also buy some bread.": [
"Also buy bread.",
"Buy some bread too.",
"Buy bread too.",
"Buy some bread as well."
],
"I also want to tell you something.": [
"I want to tell you something too.",
"I want to tell you something else.",
"I also want to say something to you."
],
"Don't do this again.": [
"Don't do it again.",
"Don't do that again.",
"Never do this again."
],
"Can you say it one more time?": [
"Can you say it again?",
"Could you say it again?",
"Could you say it one more time?"
],
"I never saw him again.": [
"I never saw her again.",
"I didn't see him again.",
"I didn't see her again."
],
"I will pay next time.": [
"Next time I will pay.",
"I'll pay next time."
],
"Be more careful next time.": [
"Next time be more careful."
],
"Invite me too next time.": [
"Next time invite me too.",
"Invite me as well next time.",
"Call me too next time."
],
"She came first in the competition.": [
"He came first in the competition.",
"She was first in the competition.",
"He was first in the competition.",
"She won first place in the competition."
],
"I want to go home as soon as possible.": [
"I want to go home asap."
],
"We must solve this problem as soon as possible.": [
"We have to solve this problem as soon as possible.",
"We need to solve this problem as soon as possible."
],
"Get well as soon as possible.": [
"Get well soon."
],
"Is there something to eat?": [
"Is there anything to eat?",
"Is there something for eating?"
],
"Did something happen?": [
"Has something happened?",
"Did anything happen?",
"Has anything happened?"
],
"We went to the cinema together.": [
"We went to the movies together."
],
"They live together.": [
"They are living together."
],
"We do everything together.": [
"We are doing everything together."
],
"They never talk to each other.": [
"They don't talk to each other at all.",
"They never speak to each other."
],
"We love each other very much.": [
"We love each other so much.",
"We love each other a lot."
],
"I know that you are right.": [
"I know you are right."
],
"I know that you can do this.": [
"I know you can do this.",
"I know that you can do it.",
"I know you can do it."
],
"I know that he lied.": [
"I know he lied.",
"I know that she lied.",
"I know she lied.",
"I know that he told a lie."
],
"Don't talk like this!": [
"Don't talk like that!",
"Don't speak like this!",
"Don't speak like that!"
],
"Does it always happen like this?": [
"Is it always like this?",
"Does it always happen like that?"
],
"You should do it like this.": [
"You must do it like this.",
"You need to do it like this.",
"You have to do it like this."
],
"I got up early this morning.": [
"I woke up early this morning."
],
"From now on, I will study harder.": [
"From now on, I will study more.",
"From now on, I will work harder.",
"From now on, I am going to study harder."
],
"From now on, I won't smoke.": [
"From now on, I will not smoke.",
"I won't smoke from now on.",
"From now on, I am not going to smoke."
],
"I am waiting here.": [
"I will wait here.",
"I'll be waiting here."
],
"Smoking is forbidden here.": [
"Smoking is not allowed here.",
"It is forbidden to smoke here.",
"You can't smoke here."
],
"By the way, how is your mother?": [
"By the way, how is your mom?",
"By the way, how's your mum?"
],
"I cooked, meanwhile he set the table.": [
"I cooked, meanwhile she set the table.",
"I cooked and meanwhile he set the table.",
"I cooked and meanwhile she set the table."
],
"I was ill, so I didn't come.": [
"I was sick, so I didn't come.",
"I was ill, that's why I didn't come.",
"I was sick, that's why I didn't come."
],
"I was late, so I missed the bus.": [
"I was late, that's why I missed the bus."
],
"I said that I would come tomorrow.": [
"I said I would come tomorrow.",
"I said that I will come tomorrow."
],
"I said that this job was hard.": [
"I said this job was hard.",
"I said that this job is hard.",
"I said that this work was hard."
],
"I didn't come because I was ill.": [
"I didn't come because I was sick."
],
"I am happy because I am on holiday.": [
"I am happy because I am on vacation."
],
"I went to bed early because I was very tired.": [
"I slept early because I was very tired."
],
"I mostly work at home.": [
"I mostly work from home.",
"Mostly I work at home."
],
"I mostly eat eggs for breakfast.": [
"Mostly I eat eggs for breakfast."
],
"I got dressed quickly and left.": [
"I dressed quickly and left.",
"I got dressed quickly and went out."
],
"He finished his homework quickly.": [
"She finished her homework quickly.",
"He quickly finished his homework.",
"She quickly finished her homework."
],
"These shoes are too small.": [
"This shoe is too small."
],
"The tea is too hot, I can't drink it.": [
"The tea is too hot, I cannot drink it.",
"The tea is too hot to drink."
],
"He is a very clever child.": [
"He is a very smart child.",
"She is a very clever child.",
"She is a very smart child.",
"He is a very clever kid."
],
"I missed you so much.": [
"I missed you a lot.",
"I have missed you so much.",
"I missed you very much."
],
"I love this song so much.": [
"I love this song very much.",
"I really love this song."
],
"We walked a lot yesterday.": [
"Yesterday we walked a lot."
],
"She talks a lot.": [
"He talks a lot."
],
"Why are you so serious?": [
"Why are you this serious?"
],
"I have watched this film before.": [
"I watched this film before.",
"I have seen this film before.",
"I have watched this movie before.",
"I have seen this movie before."
],
"Have you ever been to Paris before?": [
"Have you been to Paris before?",
"Did you ever go to Paris before?"
],
"I have never seen her before.": [
"I have never seen him before.",
"I never saw her before.",
"I never saw him before."
],
"Let's talk later.": [
"We can talk later."
],
"Later, I changed my mind.": [
"Then I changed my mind.",
"I changed my mind later."
],
"Can you wait five minutes?": [
"Could you wait five minutes?",
"Can you wait for five minutes?",
"Could you wait for five minutes?"
],
"The bus leaves in ten minutes.": [
"The bus departs in ten minutes.",
"The bus will leave in ten minutes."
],
"One minute, please.": [
"Just a minute, please.",
"Wait a minute, please."
],
"I am coming from Istanbul.": [
"I come from Istanbul.",
"I'm from Istanbul."
],
"This letter came from my mother.": [
"This letter is from my mother.",
"This letter came from my mom."
],
"I walked home from school.": [
"I walked from school to home."
],
"We went for a walk after dinner.": [
"We took a walk after dinner.",
"We went for a walk after the meal."
],
"I go to the gym after work.": [
"I go to the gym after I finish work."
],
"Call me after the lesson.": [
"Call me after class.",
"Call me after the class."
],
"I have lived here since 2015.": [
"I have been living here since 2015."
],
"I haven't eaten anything since the morning.": [
"I haven't eaten anything since morning.",
"I have not eaten anything since this morning."
],
"I have known him since my childhood.": [
"I have known him since I was a child.",
"I have known her since my childhood.",
"I have known her since I was a child."
],
"The lights are off, so they aren't at home.": [
"The lights are off, so they are not home.",
"The lights are off, it means they aren't at home."
],
"It means you didn't listen to me.": [
"So you didn't listen to me.",
"That means you didn't listen to me."
],
"She isn't answering, so she is busy.": [
"She isn't answering the phone, so she is busy.",
"He isn't answering, so he is busy."
],
"The doctor said that you should rest.": [
"The doctor said you should rest.",
"The doctor said that you must rest."
],
"My mother said that I shouldn't be late.": [
"My mother said I shouldn't be late.",
"My mother said don't be late.",
"My mom said that I shouldn't be late."
],
"I took a taxi so that I wouldn't be late.": [
"I took a taxi so I wouldn't be late.",
"I took a taxi in order not to be late.",
"I took a taxi not to be late."
],
"He promised me that he would come tomorrow.": [
"He promised me he would come tomorrow.",
"She promised me that she would come tomorrow."
],
"I took an umbrella because I thought it would rain.": [
"I took an umbrella in case it rained.",
"I took an umbrella because it was going to rain."
],
"This pen is broken, give me the other one.": [
"This pen doesn't work, give me the other one.",
"This pen is broken, give me another one."
],
"Where are the others?": [
"Where are the other ones?"
],
"I have two brothers, one is a doctor, the other is a teacher.": [
"I have two siblings, one is a doctor, the other is a teacher.",
"I have two sisters, one is a doctor, the other is a teacher."
],
"When I come home, I will call you.": [
"I will call you when I come home.",
"When I get home, I will call you.",
"I will call you when I get home."
],
"When I was a child, I was very shy.": [
"I was very shy when I was a child."
],
"Rest when you get tired.": [
"Rest when you are tired.",
"When you get tired, rest.",
"When you are tired, rest."
],
"You can stay as long as you want.": [
"You can stay as long as you like."
],
"Eat as much as you want.": [
"Eat as much as you like."
],
"The baby cried nonstop.": [
"The baby cried non-stop.",
"The baby cried without stopping.",
"The baby didn't stop crying."
],
"I worked nonstop all day.": [
"I worked non-stop all day.",
"I worked all day without stopping."
],
"She talks nonstop.": [
"She talks non-stop.",
"She talks without stopping.",
"He talks nonstop.",
"She never stops talking."
],
"I couldn't sleep well last night.": [
"I couldn't sleep well yesterday night."
],
"I do sports regularly.": [
"I exercise regularly.",
"I do sport regularly."
],
"You should read books regularly.": [
"You should read regularly."
],
"At least send a message.": [
"At least send me a message.",
"At least text me."
],
"I walk at least one hour every day.": [
"I walk for at least one hour every day.",
"Every day I walk at least one hour."
],
"We finally arrived home.": [
"We finally got home.",
"Finally we arrived home.",
"Finally we got home.",
"In the end we arrived home."
],
"I finally found a job.": [
"Finally I found a job.",
"In the end I found a job.",
"I finally found the job."
],
"He finally told the truth.": [
"She finally told the truth.",
"Finally he told the truth.",
"In the end he told the truth."
],
"This is the best restaurant in this city.": [
"This is the best restaurant in the city."
],
"The best thing is to go now.": [
"It is best to go now.",
"The best thing is to leave now.",
"It is best to leave now."
],
"This was the worst day of my life.": [
"It was the worst day of my life."
],
"The worst is over.": [
"The worst is behind us."
],
"The worst thing is that I lost my phone too.": [
"Worst of all, I lost my phone too.",
"The worst thing is I lost my phone too."
],
"I said this at the beginning of the meeting.": [
"I said it at the beginning of the meeting.",
"I said that at the beginning of the meeting."
],
"What do you like most?": [
"What do you like the most?",
"What do you love most?"
],
"I missed my mother most.": [
"I missed my mother the most.",
"I missed my mom most.",
"I missed my mom the most."
],
"Which song do you listen to most?": [
"Which song do you listen to the most?"
],
"We used to live on this street.": [
"We used to live in this street."
],
"We used to go to the sea every summer.": [
"We used to go to the seaside every summer."
],
"If it rains, we will stay at home.": [
"If it rains, we will stay home.",
"We will stay at home if it rains."
],
"If you want, I will help you.": [
"If you want, I can help you.",
"I will help you if you want."
],
"If I had time, I would come.": [
"If I had had time, I would have come.",
"I would come if I had time."
],
"I work until five o'clock.": [
"I work until five.",
"I work till five o'clock."
],
"Wait until I come.": [
"Wait until I arrive.",
"Wait till I come."
],
"I am here until Monday.": [
"I will be here until Monday."
],
"According to the news, it will snow tomorrow.": [
"According to the news, it is going to snow tomorrow."
],
"In my opinion, this is not true.": [
"According to me, this is not true.",
"I think this is not true.",
"I don't think this is true."
],
"According to the doctor, I should drink a lot of water.": [
"According to the doctor, I must drink a lot of water.",
"According to the doctor, I should drink lots of water."
],
"It depends on the weather.": [
"That depends on the weather.",
"This depends on the weather."
],
"I realize that I made a mistake.": [
"I realize I made a mistake.",
"I realise that I made a mistake.",
"I am aware that I made a mistake."
],
"I realize that it is late.": [
"I realize it is late.",
"I realise that it is late.",
"I am aware that it is late."
],
"I realize that this is difficult.": [
"I realize this is difficult.",
"I realise that this is difficult.",
"I know that this is difficult."
],
"It doesn't matter when you come.": [
"Whenever you come, it doesn't matter."
],
"He studied a lot but he couldn't pass the exam.": [
"He studied a lot but he couldn't pass the test.",
"He studied a lot but he failed the exam.",
"She studied a lot but she couldn't pass the exam."
],
"I want to go but I don't have money.": [
"I want to go but I don't have any money.",
"I want to go but I have no money."
],
"The house is small but very comfortable.": [
"The house is small but very cozy."
],
"I guess it will rain.": [
"I guess it is going to rain."
],
"I guess we are lost.": [
"I guess we got lost.",
"I guess we have got lost."
],
"You paid last time.": [
"Last time you paid."
],
"Last time we came here, it was closed.": [
"When we came here last time, it was closed.",
"The last time we came here, it was closed."
],
"What did we talk about last time?": [
"What had we talked about last time?"
],
"I was in Ankara last week.": [
"Last week I was in Ankara."
],
"We bought a new car last week.": [
"Last week we bought a new car."
],
"I was very ill last week.": [
"I was very sick last week.",
"Last week I was very ill."
],
"I saw Ali the other day.": [
"The other day I saw Ali."
],
"Something very funny happened the other day.": [
"The other day something very funny happened."
],
"I usually get up at seven.": [
"I usually wake up at seven."
],
"We usually stay at home at weekends.": [
"We usually stay home at weekends.",
"We usually stay at home on weekends.",
"We usually stay home on weekends."
],
"I went to bed late at night.": [
"I slept late at night.",
"I went to bed late last night."
],
"Shall we go out tonight?": [
"Should we go out tonight?",
"Let's go out tonight?",
"Shall we go out this evening?"
],
"It gets very cold at night.": [
"It is very cold at night."
],
"You are late again!": [
"You are late again."
],
"It is very late, I must go.": [
"It is very late, I have to go.",
"It is very late, I need to go.",
"It got very late, I must go."
],
"I worked until late yesterday.": [
"Yesterday I worked until late.",
"I worked late yesterday."
],
"I started learning English last year.": [
"I started to learn English last year.",
"I began learning English last year."
],
"I was very busy last month.": [
"Last month I was very busy."
],
"There is no need to thank me.": [
"No need to thank me.",
"You don't need to thank me."
],
"There is no need to worry.": [
"No need to worry.",
"You don't need to worry."
],
"There is no need to hurry.": [
"No need to hurry.",
"You don't need to hurry."
],
"He talks like his father.": [
"She talks like her father.",
"He speaks like his father."
],
"I am happy to have a friend like you.": [
"I am glad to have a friend like you.",
"I am happy because I have a friend like you."
],
"This is like a dream.": [
"It is like a dream."
],
"The weather is getting colder and colder.": [
"It is getting colder and colder.",
"The weather is getting colder."
],
"Your English is getting better and better.": [
"Your English is getting better.",
"Your English is improving more and more."
],
"The city is getting more and more crowded.": [
"The city is getting more crowded."
],
"Nobody knows what will happen in the future.": [
"No one knows what will happen in the future."
],
"I have an exam next week.": [
"I have a test next week."
],
"We are going on holiday next week.": [
"We are going on vacation next week.",
"We will go on holiday next week."
],
"I learned it by watching him.": [
"I learnt it by watching him.",
"I learned it by watching her.",
"I learned it by seeing him."
],
"I found the way by looking at the map.": [
"I found the way by checking the map."
],
"Today is a beautiful day.": [
"It is a beautiful day today.",
"Today is a nice day."
],
"I read a book every day.": [
"I read books every day.",
"Every day I read a book."
],
"He even bought me a present.": [
"He even bought me a gift.",
"She even bought me a present.",
"She even bought me a gift."
],
"I am very tired, I could even sleep standing up.": [
"I am so tired, I could even sleep standing up."
],
"Everybody came, even Ayşe.": [
"Everyone came, even Ayşe."
],
"I am still waiting for you.": [
"I'm still waiting for you."
],
"Are you still sleeping?": [
"Are you still asleep?"
],
"I am still angry with him.": [
"I am still angry at him.",
"I am still mad at him.",
"I am still angry with her."
],
"You always say the same thing.": [
"You are always saying the same thing."
],
"She always smiles.": [
"He always smiles."
],
"I am always thinking of you.": [
"I always think of you.",
"I am always thinking about you.",
"I always think about you."
],
"I am always with you.": [
"I am always by your side.",
"I am always there for you."
],
"Always tell the truth.": [
"Tell the truth always."
],
"Is everyone here?": [
"Is everybody here?"
],
"Everyone loves her.": [
"Everybody loves her.",
"Everyone loves him."
],
"Everyone was tired.": [
"Everybody was tired."
],
"Is everything OK?": [
"Is everything okay?",
"Is everything all right?",
"Is everything alright?",
"Is everything fine?"
],
"Thanks for everything.": [
"Thank you for everything."
],
"I forgot everything.": [
"I have forgotten everything."
],
"I looked for you everywhere.": [
"I searched for you everywhere.",
"I have looked for you everywhere."
],
"Everywhere is very crowded.": [
"It is very crowded everywhere."
],
"Snow covered everywhere.": [
"The snow covered everywhere.",
"Snow covered everything."
],
"You make the same mistake every time.": [
"You make the same mistake each time.",
"Every time you make the same mistake."
],
"Every time I see her, she smiles.": [
"She smiles every time I see her.",
"Whenever I see her, she smiles."
],
"He is late each time.": [
"He is late every time.",
"She is late every time."
],
"Come here right now!": [
"Come here immediately!",
"Come here now!"
],
"I will call you immediately.": [
"I will call you right now.",
"I will call you right away."
],
"He fell asleep immediately.": [
"She fell asleep immediately.",
"He fell asleep right away.",
"He slept immediately."
],
"She was late as usual.": [
"He was late as usual.",
"As usual, she was late.",
"As usual, he was late."
],
"You look very beautiful as usual.": [
"You are very beautiful as usual.",
"As usual, you look very beautiful."
],
"We drank coffee as usual.": [
"As usual, we drank coffee.",
"We had coffee as usual."
],
"Anyway, it is not important.": [
"Anyway, it doesn't matter."
],
"I haven't finished yet.": [
"I have not finished yet."
],
"Haven't you decided yet?": [
"Have you not decided yet?",
"Didn't you decide yet?"
],
"He hasn't come yet.": [
"She hasn't come yet.",
"He has not come yet.",
"He hasn't arrived yet."
],
"I work every day except Sunday.": [
"I work every day except Sundays.",
"I work every day except for Sunday."
],
"Everyone came except Ali.": [
"Everybody came except Ali.",
"Everyone came except for Ali."
],
"I eat everything except fish.": [
"I eat everything except for fish."
],
"Did you eat all of them?": [
"Have you eaten all of them?",
"Did you eat them all?"
],
"I read all of the books.": [
"I read all the books.",
"I have read all of the books.",
"I have read all the books."
],
"I don't know any of them.": [
"I know none of them."
],
"None of the questions were difficult.": [
"None of the questions was difficult."
],
"I do sports for my health.": [
"I do sport for my health.",
"I exercise for my health."
],
"Thank you for your help.": [
"Thanks for your help."
],
"The keys are in the bag.": [
"The keys are inside the bag."
],
"I will be back in an hour.": [
"I will come back in an hour.",
"I will return in an hour.",
"I will be back within an hour."
],
"What is in the box?": [
"What is inside the box?",
"What's in the box?"
],
"I hope the weather will be nice tomorrow.": [
"I hope the weather is nice tomorrow.",
"Hopefully the weather will be nice tomorrow."
],
"I hope you pass the exam.": [
"I hope you will pass the exam.",
"Hopefully you will pass the exam."
],
"I hope we see each other soon.": [
"I hope we will see each other soon.",
"I hope to see you soon.",
"Hopefully we will see each other soon."
],
"I came second in the competition.": [
"I was second in the competition."
],
"I didn't understand the second question.": [
"I did not understand the second question."
],
"Both of them are doctors.": [
"They are both doctors.",
"Both are doctors."
],
"I love both of them very much.": [
"I love them both very much.",
"I love both of them so much."
],
"Both of them spoke at the same time.": [
"They both spoke at the same time.",
"Both of them talked at the same time."
],
"First, wash your hands.": [
"First wash your hands.",
"Firstly, wash your hands."
],
"First, introduce yourself.": [
"Firstly, introduce yourself.",
"First introduce yourself."
],
"First, let's make a plan.": [
"Firstly, let's make a plan.",
"First let's make a plan."
],
"I went to the cinema with my friend.": [
"I went to the movies with my friend."
],
"Do you drink tea with sugar?": [
"Do you drink your tea with sugar?",
"Do you have tea with sugar?"
],
"Who are you talking with?": [
"Who are you talking to?",
"Who are you speaking with?",
"Who are you speaking to?"
],
"Call me when you get home.": [
"Call me when you arrive home.",
"When you get home, call me."
],
"I was very happy when I saw her.": [
"I was very happy when I saw him.",
"When I saw her, I was very happy."
],
"We will go out as soon as the rain stops.": [
"We will go out when the rain stops.",
"As soon as the rain stops, we will go out."
],
"While I was cooking, he watched TV.": [
"While I was cooking, he was watching TV.",
"He watched TV while I was cooking.",
"While I was cooking, she watched TV."
],
"Don't talk on the phone while driving.": [
"Don't talk on the phone while you are driving.",
"Don't speak on the phone while driving."
],
"I listen to music while reading.": [
"I listen to music while I am reading.",
"I listen to music while I read."
],
"I watched this film twice.": [
"I have watched this film twice.",
"I watched this movie twice.",
"I have seen this film twice."
],
"I called you twice.": [
"I have called you twice."
],
"We are playing against Germany tomorrow.": [
"We will play against Germany tomorrow.",
"Tomorrow we are playing against Germany."
],
"I wish you were here.": [
"I wish you had been here."
],
"I wish I had more time.": [
"I wish I had more free time."
],
"I wish I hadn't said that.": [
"I wish I had not said that.",
"I wish I didn't say that."
],
"Who is at the door?": [
"Who is that at the door?"
],
"Who do you think will win?": [
"In your opinion, who will win?"
],
"Whose car will we go in?": [
"Whose car are we going in?",
"Whose car will we go with?",
"Whose car are we taking?"
],
"Who did you write this letter to?": [
"To whom did you write this letter?",
"Who have you written this letter to?"
],
"I don't know who to ask.": [
"I don't know whom to ask.",
"I don't know who I should ask."
],
"Who did you give the present to?": [
"Who did you give the gift to?",
"To whom did you give the present?"
],
"You are definitely right.": [
"You are absolutely right.",
"Definitely, you are right."
],
"I will definitely come tomorrow.": [
"I'll definitely be there tomorrow."
],
"I learned this myself.": [
"I learnt this myself.",
"I learned this by myself.",
"I learned it by myself.",
"I taught myself this."
],
"I made the cake myself.": [
"I made the cake by myself.",
"I baked the cake myself."
],
"You can do it yourself.": [
"You can do it by yourself."
],
"The door opened by itself.": [
"The door opened on its own."
],
"He got dressed by himself.": [
"He dressed by himself.",
"He got dressed himself.",
"She got dressed by herself."
],
"Learning English is not easy.": [
"It is not easy to learn English."
],
"This dish is very easy to make.": [
"It is very easy to make this dish.",
"Making this dish is very easy."
],
"He passed the exam easily.": [
"She passed the exam easily.",
"He easily passed the exam."
],
"We found the house easily.": [
"We easily found the house."
],
"I need some money.": [
"I need a little money.",
"I need money."
],
"Do you need help?": [
"Do you need any help?"
],
"I rarely watch TV.": [
"I rarely watch television.",
"I seldom watch TV."
],
"She is rarely ill.": [
"She is rarely sick.",
"She rarely gets ill.",
"She rarely gets sick."
],
"It rarely snows here.": [
"It seldom snows here."
],
"How did you do this?": [
"How did you do it?",
"How did you do that?"
],
"How can I get to the station?": [
"How can I go to the station?",
"How do I get to the station?"
],
"Where is the toilet?": [
"Where is the bathroom?",
"Where is the restroom?"
],
"Where do you live?": [
"Where are you living?"
],
"Why didn't you come?": [
"Why did you not come?"
],
"Why are you so late?": [
"Why are you this late?",
"Why were you so late?"
],
"I have almost finished.": [
"I almost finished.",
"I am almost done.",
"I have nearly finished."
],
"I almost fell.": [
"I nearly fell.",
"I almost fell down."
],
"It is almost twelve o'clock.": [
"It is nearly twelve o'clock.",
"It is almost twelve."
],
"When is your birthday?": [
"When's your birthday?"
],
"When do we start?": [
"When are we starting?",
"When will we start?"
],
"What do you think?": [
"What are you thinking?"
],
"What happened last night?": [
"What happened yesterday night?"
],
"Unfortunately, I can't come.": [
"Unfortunately, I cannot come.",
"Unfortunately, I am not able to come."
],
"Unfortunately, there are no tickets left.": [
"Unfortunately, there aren't any tickets left.",
"Unfortunately, there is no ticket left."
],
"Unfortunately, I couldn't pass the exam.": [
"Unfortunately, I failed the exam.",
"Unfortunately, I didn't pass the exam."
],
"For example, I run every day.": [
"For instance, I run every day."
],
"Eat fruit, for example apples.": [
"Eat fruit, for instance apples.",
"Eat fruits, for example apples."
],
"Some animals, for example cats, sleep a lot.": [
"Some animals, for instance cats, sleep a lot.",
"Some animals, like cats, sleep a lot."
],
"I wonder where he went.": [
"I wonder where she went."
],
"I wonder if she remembers me.": [
"I wonder whether she remembers me.",
"I wonder if he remembers me."
],
"You can't succeed unless you study.": [
"You can't succeed if you don't study.",
"You can't be successful unless you study.",
"You won't succeed unless you study."
],
"Nobody will know unless you tell.": [
"No one will know unless you tell.",
"Nobody will know unless you tell them.",
"Nobody will know if you don't tell."
],
"We will miss the train unless we hurry.": [
"We will miss the train if we don't hurry.",
"Unless we hurry, we will miss the train."
],
"I went to the market to buy bread.": [
"I went to the market to buy some bread.",
"I went to the supermarket to buy bread.",
"I went to the shop to buy bread."
],
"She went to London to learn English.": [
"She went to London in order to learn English.",
"He went to London to learn English."
],
"I came to see you.": [
"I came in order to see you.",
"I came here to see you."
],
"You must definitely come!": [
"You must come!",
"Definitely come!",
"You should definitely come!"
],
"There is definitely a way.": [
"There must be a way.",
"There is certainly a way."
],
"I will probably be late.": [
"I'll probably be late.",
"Probably I will be late."
],
"She is probably at home.": [
"He is probably at home.",
"She is probably home.",
"Probably she is at home."
],
"It will probably rain tomorrow.": [
"It is probably going to rain tomorrow.",
"Probably it will rain tomorrow."
],
"I left without having breakfast.": [
"I left without eating breakfast.",
"I went out without having breakfast."
],
"He left without saying anything.": [
"She left without saying anything.",
"He went without saying anything."
],
"I can't do it without you.": [
"I can't do this without you.",
"I cannot do it without you."
],
"You can't enter without permission.": [
"You cannot enter without permission.",
"You can't come in without permission."
],
"I had breakfast, and then I went to work.": [
"I had breakfast and then went to work.",
"I had breakfast, after that I went to work."
],
"What happened after that?": [
"What happened then?",
"What happened next?"
],
"Do your homework first, and then play.": [
"First do your homework, then play.",
"Do your homework first, then play.",
"First do your homework, and then play."
],
"One of them is my brother.": [
"One of them is my sister."
],
"Choose one of them.": [
"Pick one of them.",
"Select one of them."
],
"I don't know most of them.": [
"I do not know most of them."
],
"All of them are very kind.": [
"They are all very kind.",
"All of them are very nice."
],
"I invited all of them.": [
"I invited them all."
],
"He said that he would come tomorrow.": [
"He said he would come tomorrow.",
"She said that she would come tomorrow.",
"He said that he will come tomorrow."
],
"She said that she was very tired.": [
"She said she was very tired.",
"He said that he was very tired.",
"She said that she is very tired."
],
"She said that she loved me.": [
"She said she loved me.",
"He said that he loved me.",
"She said that she loves me."
],
"They said that the meeting was cancelled.": [
"They said the meeting was cancelled.",
"They said that the meeting is cancelled.",
"They said that the meeting was canceled."
],
"They said that there was traffic on the road.": [
"They said there was traffic on the road.",
"They said that there is traffic on the road."
],
"Is it very far there?": [
"Is that place very far?",
"Is it far from here?"
],
"At that moment, the doorbell rang.": [
"At that moment, someone knocked on the door.",
"At that moment, the door rang."
],
"At that moment, I didn't know what to say.": [
"At that moment, I couldn't know what to say.",
"I didn't know what to say at that moment."
],
"Then see you tomorrow.": [
"See you tomorrow then.",
"In that case, see you tomorrow."
],
"If you are tired, then rest.": [
"If you are tired, rest.",
"If you're tired, then rest."
],
"I was very young then.": [
"I was very young at that time.",
"At that time I was very young."
],
"Let's meet at noon.": [
"Let's meet at midday."
],
"What did you eat for lunch?": [
"What did you have for lunch?"
],
"Wash your hands before eating.": [
"Wash your hands before you eat.",
"Wash your hands before the meal."
],
"Let me speak first.": [
"Let me talk first."
],
"So let's start right now.": [
"Then let's start right now.",
"So let's start now."
],
"You are hungry, then eat something.": [
"If you are hungry, eat something.",
"You are hungry, so eat something."
],
"I like fruit, especially strawberries.": [
"I love fruit, especially strawberries.",
"I like fruits, especially strawberries."
],
"I chose this song especially for you.": [
"I picked this song especially for you."
],
"Sorry, I am late.": [
"Sorry I am late.",
"Sorry for being late."
],
"Excuse me, what time is it?": [
"Sorry, what time is it?",
"Excuse me, do you have the time?"
],
"Sorry, what did you say?": [
"Pardon, what did you say?",
"Excuse me, what did you say?"
],
"We won three matches back to back.": [
"We won three games back to back.",
"We won three matches in a row.",
"We won three games in a row."
],
"We watched two films back to back.": [
"We watched two movies back to back.",
"We watched two films in a row.",
"We watched two movies in a row."
],
"The phone rang again and again.": [
"The phone rang back to back.",
"The phone kept ringing."
],
"Of course I will help you.": [
"Of course I'll help you.",
"Of course I can help you."
],
"Of course I remember you.": [
"Of course I remember you!"
],
"I completely forgot.": [
"I forgot completely.",
"I have completely forgotten."
],
"I completely agree with you.": [
"I totally agree with you.",
"I agree with you completely."
],
"The house was completely empty.": [
"The house was totally empty."
],
"See you again!": [
"See you again.",
"Hope to see you again!"
],
"Could you say it again, please?": [
"Can you say it again, please?",
"Could you repeat it, please?",
"Can you repeat it, please?"
],
"I will try again tomorrow.": [
"I'll try again tomorrow.",
"Tomorrow I will try again."
],
"I saw her at the market by chance.": [
"I saw her in the market by chance.",
"I saw her at the supermarket by chance.",
"By chance I saw her at the market."
],
"I found this book by chance.": [
"I found the book by chance."
],
"We stayed at the same hotel by chance.": [
"We stayed in the same hotel by chance."
],
"Congratulations on your new job.": [
"Congratulations on your new job!"
],
"We went out despite the rain.": [
"We went out in spite of the rain.",
"Although it was raining, we went out."
],
"Although he was tired, he continued working.": [
"Although he was tired, he kept working.",
"Although he was tired, he continued to work.",
"Despite being tired, he continued working."
],
"Although she studied hard, she couldn't pass the exam.": [
"Although she studied a lot, she couldn't pass the exam.",
"Although she studied hard, she failed the exam."
],
"You can work comfortably here.": [
"You can work here comfortably."
],
"I slept comfortably last night.": [
"I slept well last night."
],
"I can't breathe easily.": [
"I cannot breathe easily.",
"I can't breathe comfortably."
],
"I have been waiting for two hours.": [
"I have waited for two hours.",
"I have been waiting for 2 hours."
],
"Let's meet at nine o'clock.": [
"Let's meet at nine.",
"Let's meet at 9 o'clock.",
"Let's meet at 9."
],
"I get up early in the morning.": [
"I wake up early in the morning."
],
"We are leaving tomorrow morning.": [
"We will leave tomorrow morning.",
"We are setting off tomorrow morning."
],
"I only want one minute.": [
"I just want one minute.",
"I want just one minute.",
"I only want a minute."
],
"I was only joking.": [
"I was just joking."
],
"I need to go now.": [
"I have to go now.",
"I must go now."
],
"Everything is better now.": [
"Now everything is better."
],
"I think I am getting ill.": [
"I think I am getting sick.",
"I suppose I am getting ill."
],
"I think we have lost our way.": [
"I think we lost our way.",
"I think we are lost.",
"I suppose we have lost our way."
],
"I will be back after an hour.": [
"I will come back after an hour.",
"I will be back in an hour.",
"I'll be back in an hour."
],
"Think first, then speak.": [
"First think, then speak.",
"Think first, then talk."
],
"It is finally over!": [
"It is finally over.",
"It's finally over!",
"Finally it is over!",
"It is finally finished!"
],
"Summer has finally come.": [
"Summer finally came.",
"Finally summer has come.",
"Finally summer came."
],
"I finally got my driving licence.": [
"I finally got my driver's license.",
"I finally got my driving license."
],
"I have been very tired recently.": [
"I have been very tired lately.",
"I am very tired recently.",
"Recently I have been very tired."
],
"Have you seen him recently?": [
"Have you seen him lately?",
"Did you see him recently?",
"Have you seen her recently?"
],
"I have been reading a lot of books recently.": [
"I have been reading a lot of books lately.",
"Recently I have been reading a lot of books.",
"I have read a lot of books recently."
],
"I often call my mother.": [
"I often call my mom.",
"I often phone my mother."
],
"It often rains here.": [
"Here it often rains."
],
"Do you often come here?": [
"Do you come here often?"
],
"He worked hard, and as a result he succeeded.": [
"He worked hard, as a result he succeeded.",
"He worked hard and as a result he was successful."
],
"There was traffic, and as a result we were late.": [
"There was traffic, as a result we were late.",
"There was a traffic jam, as a result we were late."
],
"As a result, everything went well.": [
"In the end, everything went well."
],
"He changed his mind at the last moment.": [
"He changed his mind at the last minute.",
"She changed her mind at the last moment."
],
"We caught the train at the last moment.": [
"We caught the train at the last minute."
],
"They cancelled at the last moment.": [
"They canceled at the last moment.",
"They cancelled at the last minute.",
"They canceled at the last minute."
],
"Don't talk during the film.": [
"Don't talk during the movie.",
"Don't speak during the film."
],
"I rested a lot during the holiday.": [
"I rested a lot during the vacation.",
"I relaxed a lot during the holiday."
],
"I turned off my phone during the meeting.": [
"I switched off my phone during the meeting.",
"I turned my phone off during the meeting."
],
"That's all for now.": [
"That is all for now."
],
"Everything is fine for now.": [
"For now, everything is fine.",
"Everything is OK for now.",
"Everything is okay for now."
],
"I am staying here for now.": [
"I will stay here for now.",
"For now, I am staying here."
],
"I have never been on a plane until now.": [
"I have never flown until now.",
"Until now I have never been on a plane.",
"I have never been on a plane so far."
],
"So far everything is fine.": [
"Everything is fine so far.",
"So far everything is OK.",
"Until now everything is fine."
],
"Where have you been until now?": [
"Where have you been so far?",
"Where have you been all this time?"
],
"I will go even if it rains.": [
"Even if it rains, I will go."
],
"You can't do it even if you want.": [
"You can't do it even if you want to.",
"Even if you want, you can't do it."
],
"I will buy it even if it is expensive.": [
"Even if it is expensive, I will buy it."
],
"I haven't seen you for a long time.": [
"I haven't seen you in a long time.",
"I have not seen you for a long time.",
"Long time no see."
],
"I have been working in this job for a long time.": [
"I have worked in this job for a long time.",
"I have been working at this job for a long time."
],
"I haven't been on holiday for a long time.": [
"I haven't been on vacation for a long time.",
"I haven't gone on holiday for a long time."
],
"I hope you like it.": [
"I hope you will like it.",
"Hopefully you will like it."
],
"I hope you get well soon.": [
"I hope you will get well soon.",
"I hope you feel better soon."
],
"I hope I won't be late.": [
"I hope I am not late.",
"Hopefully I won't be late."
],
"The house is very big, and besides it is cheap.": [
"The house is very big, and it is also cheap.",
"The house is very big and moreover it is cheap.",
"The house is very big, besides it is cheap."
],
"He was late, and besides he didn't even apologize.": [
"He was late and he didn't even apologize.",
"He was late, and moreover he didn't even apologize.",
"He was late, besides he didn't even apologise."
],
"This phone is fast, and it is also very light.": [
"This phone is fast and also very light.",
"This phone is fast, besides it is very light."
],
"The cat is sleeping on the bed.": [
"The cat sleeps on the bed."
],
"I left the keys on the door.": [
"I left the keys in the door."
],
"Is there a pharmacy near here?": [
"Is there a pharmacy nearby?",
"Is there a chemist near here?"
],
"There are a lot of flowers in the garden.": [
"There are many flowers in the garden.",
"There are lots of flowers in the garden."
],
"You can come today or tomorrow.": [
"You can come either today or tomorrow."
],
"We will go by bus or by train.": [
"We will go by bus or train."
],
"My brother and I go to the same school.": [
"My sister and I go to the same school.",
"My brother and I are going to the same school."
],
"I bought bread and milk.": [
"I bought some bread and milk.",
"I bought bread and some milk."
],
"She is very beautiful and clever.": [
"She is very beautiful and smart.",
"She is very pretty and clever."
],
"There is only one problem.": [
"There is just one problem.",
"But there is one problem."
],
"I live alone.": [
"I live by myself.",
"I am living alone."
],
"Leave me alone.": [
"Leave me alone!"
],
"I like travelling alone.": [
"I like traveling alone.",
"I like to travel alone.",
"I love travelling alone."
],
"What will you do tomorrow?": [
"What are you going to do tomorrow?",
"What are you doing tomorrow?"
],
"I need to get up early tomorrow.": [
"I have to get up early tomorrow.",
"I need to wake up early tomorrow.",
"I have to wake up early tomorrow."
],
"We waited for about an hour.": [
"We waited about an hour.",
"We waited for nearly an hour.",
"We waited for approximately an hour."
],
"About a hundred people came.": [
"Nearly a hundred people came.",
"Approximately a hundred people came.",
"About 100 people came."
],
"It is nearly eleven o'clock.": [
"It is almost eleven o'clock.",
"It is about eleven o'clock.",
"It is nearly eleven."
],
"I accidentally broke the glass.": [
"I broke the glass accidentally.",
"I broke the glass by accident."
],
"I accidentally deleted the message.": [
"I deleted the message accidentally.",
"I deleted the message by mistake."
],
"I accidentally took your bag.": [
"I took your bag by mistake.",
"I took your bag accidentally."
],
"Let's go to the cinema or the theatre.": [
"Let's go to the cinema or the theater.",
"Let's go to the cinema or to the theatre.",
"Let's go to the movies or the theater."
],
"Call me or send a message.": [
"Call me or text me.",
"Call me or send me a message."
],
"What if he doesn't come?": [
"What if she doesn't come?",
"What if he does not come?"
],
"What if we get lost?": [
"What if we lose our way?"
],
"Let's meet in half an hour.": [
"Let's meet after half an hour."
],
"I bought half a loaf of bread.": [
"I bought half a bread.",
"I bought a half loaf of bread."
],
"I ate half of the cake.": [
"I ate half the cake."
],
"This is enough.": [
"That is enough.",
"This much is enough.",
"That's enough."
],
"We don't have enough time.": [
"We do not have enough time.",
"We haven't got enough time."
],
"Do I have enough money?": [
"Have I got enough money?"
],
"I drank tea instead of coffee.": [
"I had tea instead of coffee."
],
"We walked instead of taking the bus.": [
"We walked instead of getting the bus.",
"Instead of taking the bus, we walked."
],
"You go instead of me.": [
"Go instead of me."
],
"I learned a lot this year.": [
"I learnt a lot this year.",
"I have learned a lot this year.",
"This year I learned a lot."
],
"I have been studying English for three years.": [
"I have studied English for three years.",
"I have been learning English for three years.",
"I have been studying English for 3 years."
],
"I will start university next year.": [
"I am going to start university next year.",
"Next year I will start university."
],
"The match was cancelled because of the rain.": [
"The match was canceled because of the rain.",
"The game was cancelled because of the rain.",
"The match was cancelled due to the rain."
],
"I was late because of you.": [
"I am late because of you."
],
"I missed the meeting because of the traffic.": [
"I missed the meeting because of traffic.",
"I missed the meeting due to the traffic."
],
"Hurry up, otherwise we will be late.": [
"Hurry up, or we will be late.",
"Hurry, otherwise we will be late.",
"Hurry up or else we will be late."
],
"Wear a coat, otherwise you will be cold.": [
"Wear a coat, or you will be cold.",
"Put on a coat, otherwise you will be cold.",
"Wear a coat, otherwise you will get cold."
],
"Study, otherwise you won't pass the exam.": [
"Study, or you won't pass the exam.",
"Study, otherwise you will not pass the exam.",
"Study, otherwise you will fail the exam."
],
"Shall we go up?": [
"Should we go up?",
"Let's go up?"
],
"We went up in the lift.": [
"We went up in the elevator.",
"We went up by lift.",
"We went up by elevator."
],
"I already knew.": [
"I already knew it.",
"I knew it already.",
"I knew already."
],
"I have already eaten.": [
"I already ate.",
"I've already eaten."
],
"He has already left.": [
"He already left.",
"She has already left.",
"He has already gone."
],
"This house is nice. On the other hand, it is very expensive.": [
"This house is nice, but on the other hand it is very expensive.",
"This house is beautiful. On the other hand, it is very expensive."
],
"Living in the city is easy. On the other hand, it is very noisy.": [
"Living in the city is easy, but on the other hand it is very noisy.",
"Life in the city is easy. On the other hand, it is very noisy."
],
"On the other hand, he is also right about some things.": [
"On the other hand, he is right about some things too.",
"On the other hand, there are points where he is right too."
],
"Besides, I am very tired today.": [
"Also, I am very tired today.",
"Moreover, I am very tired today."
],
"I also bought you a present.": [
"I also bought you a gift.",
"Also, I bought you a present.",
"I bought you a present too.",
"I bought you a present as well."
],
"She is a very good teacher, and she is also very patient.": [
"She is a very good teacher and also very patient.",
"She is a very good teacher, besides she is very patient."
],
"He acted as if he didn't know me.": [
"He behaved as if he didn't know me.",
"He acted like he didn't know me.",
"She acted as if she didn't know me."
],
"It looks as if it is going to rain.": [
"It looks like it is going to rain.",
"It seems as if it is going to rain.",
"It looks as if it will rain."
],
"She talks as if she knows everything.": [
"She speaks as if she knows everything.",
"She talks like she knows everything.",
"He talks as if he knows everything."
],
"In case I am late, don't wait for me.": [
"If I am late, don't wait for me.",
"Don't wait for me in case I am late."
],
"Take an umbrella in case it rains.": [
"In case it rains, take an umbrella."
],
"In case you get hungry, there is food in the fridge.": [
"If you get hungry, there is food in the fridge.",
"There is food in the fridge in case you get hungry."
],
"I spoke loudly so that he could hear.": [
"I spoke loudly so he could hear.",
"I spoke loudly so that she could hear.",
"I talked loudly so that he could hear."
],
"I came in quietly so that she wouldn't wake up.": [
"I came in quietly so she wouldn't wake up.",
"I entered quietly so that she wouldn't wake up.",
"I came in quietly so that he wouldn't wake up."
],
"I took notes so that I wouldn't forget.": [
"I took notes so I wouldn't forget.",
"I took notes in order not to forget.",
"I took notes not to forget."
],
"I am happy as long as you are with me.": [
"As long as you are with me, I am happy."
],
"There is no problem as long as you are careful.": [
"As long as you are careful, there is no problem.",
"It is not a problem as long as you are careful."
],
"You will succeed as long as you work.": [
"As long as you work, you will succeed.",
"You will succeed as long as you work hard."
],
"Neither he nor I am right.": [
"Neither he nor I are right.",
"Neither of us is right."
],
"He neither called nor sent a message.": [
"He neither called nor texted.",
"She neither called nor sent a message."
],
"He will come either today or tomorrow.": [
"He will come today or tomorrow.",
"She will come either today or tomorrow."
],
"Either now or never.": [
"Now or never."
],
"Either come with me or stay here.": [
"Come with me or stay here."
],
"I don't know whether he will come.": [
"I don't know if he will come.",
"I don't know whether he will come or not.",
"I don't know whether she will come."
],
"Ask whether it is true.": [
"Ask if it is true.",
"Ask whether it is true or not."
],
"I don't remember whether I locked the door.": [
"I don't remember if I locked the door.",
"I can't remember whether I locked the door.",
"I can't remember if I locked the door."
],
"Apparently nobody will come today.": [
"Apparently no one will come today.",
"Apparently nobody is coming today."
],
"Apparently she is very happy.": [
"Apparently he is very happy.",
"She seems very happy."
],
"Apparently we have lost our way.": [
"Apparently we lost our way.",
"Apparently we are lost.",
"It seems we have lost our way."
],
"Honestly, I didn't like this idea.": [
"Honestly, I didn't like the idea.",
"To be honest, I didn't like this idea.",
"Frankly, I didn't like this idea."
],
"Honestly, I am very tired.": [
"To be honest, I am very tired.",
"Frankly, I am very tired."
],
"Honestly, I don't know what to say.": [
"To be honest, I don't know what to say.",
"Frankly, I don't know what to say."
],
"The film was quite long.": [
"The movie was quite long.",
"The film was rather long.",
"The film was pretty long."
],
"It is rather cold today.": [
"It is quite cold today.",
"It is pretty cold today.",
"Today it is quite cold."
],
"She speaks English quite well.": [
"She speaks English rather well.",
"She speaks English pretty well.",
"He speaks English quite well."
],
"By the time I got home, the film had already started.": [
"By the time I got home, the movie had already started.",
"By the time I arrived home, the film had already started."
],
"By the time we arrived, the train had already left.": [
"By the time we got there, the train had already left.",
"By the time we arrived there, the train had already left."
],
"By the time I woke up, everyone had already left.": [
"By the time I woke up, everybody had already left.",
"By the time I woke up, everyone had already gone."
]
};
