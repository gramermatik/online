// Çocuklara Özel: resimli (emoji) temel kelimeler. Okuma bilmeyen çocuk da sesle öğrenebilir.
// Örnek cümlede "a" kelimesi sesli harfle başlayan kelimeden önce otomatik "an" olur.
// { id, ad (TR), en (EN), ikon, renk, cumle: örnek cümle kalıbı ({w} = kelime), k: [[emoji, İngilizce, Türkçe, (renk kodu)]] }
const COCUK = [
  { id: "hayvan", ad: "Hayvanlar", en: "Animals", ikon: "🐶", renk: "#ff8a3d", cumle: "It's a {w}.", k: [
    ["🐶", "dog", "köpek"], ["🐱", "cat", "kedi"], ["🐦", "bird", "kuş"], ["🐟", "fish", "balık"], ["🐴", "horse", "at"], ["🐄", "cow", "inek"],
    ["🐑", "sheep", "koyun"], ["🐔", "chicken", "tavuk"], ["🦁", "lion", "aslan"], ["🐘", "elephant", "fil"], ["🐵", "monkey", "maymun"], ["🐰", "rabbit", "tavşan"],
    ["🐻", "bear", "ayı"], ["🐸", "frog", "kurbağa"], ["🦆", "duck", "ördek"], ["🐢", "turtle", "kaplumbağa"]] },
  { id: "renk", ad: "Renkler", en: "Colors", ikon: "🎨", renk: "#e84393", cumle: "It's {w}.", k: [
    ["🔴", "red", "kırmızı", "#e53935"], ["🔵", "blue", "mavi", "#1e88e5"], ["🟡", "yellow", "sarı", "#fdd835"], ["🟢", "green", "yeşil", "#43a047"],
    ["🟠", "orange", "turuncu", "#fb8c00"], ["🟣", "purple", "mor", "#8e24aa"], ["🩷", "pink", "pembe", "#f48fb1"], ["🟤", "brown", "kahverengi", "#795548"],
    ["⚫", "black", "siyah", "#212121"], ["⚪", "white", "beyaz", "#ffffff"], ["🩶", "gray", "gri", "#9e9e9e"]] },
  { id: "sayi", ad: "Sayılar", en: "Numbers", ikon: "🔢", renk: "#3b82f6", cumle: "Number {w}!", k: [
    ["1️⃣", "one", "bir"], ["2️⃣", "two", "iki"], ["3️⃣", "three", "üç"], ["4️⃣", "four", "dört"], ["5️⃣", "five", "beş"],
    ["6️⃣", "six", "altı"], ["7️⃣", "seven", "yedi"], ["8️⃣", "eight", "sekiz"], ["9️⃣", "nine", "dokuz"], ["🔟", "ten", "on"]] },
  { id: "meyve", ad: "Meyveler", en: "Fruits", ikon: "🍎", renk: "#e53935", cumle: "Yummy, {w}!", k: [
    ["🍎", "apple", "elma"], ["🍌", "banana", "muz"], ["🍊", "orange", "portakal"], ["🍓", "strawberry", "çilek"], ["🍇", "grape", "üzüm"],
    ["🍉", "watermelon", "karpuz"], ["🍐", "pear", "armut"], ["🍒", "cherry", "kiraz"], ["🍑", "peach", "şeftali"], ["🍋", "lemon", "limon"], ["🍍", "pineapple", "ananas"], ["🥝", "kiwi", "kivi"]] },
  { id: "yiyecek", ad: "Yiyecek ve İçecek", en: "Food", ikon: "🍕", renk: "#f59e0b", cumle: "Yummy, {w}!", k: [
    ["🍞", "bread", "ekmek"], ["🥛", "milk", "süt"], ["💧", "water", "su"], ["🧀", "cheese", "peynir"], ["🥚", "egg", "yumurta"], ["🍕", "pizza", "pizza"],
    ["🍰", "cake", "pasta"], ["🍦", "ice cream", "dondurma"], ["🍫", "chocolate", "çikolata"], ["🍚", "rice", "pilav"], ["🧃", "juice", "meyve suyu"], ["🍪", "cookie", "kurabiye"]] },
  { id: "vucut", ad: "Vücudumuz", en: "My Body", ikon: "🙋", renk: "#ec4899", cumle: "Look at my {w}!", k: [
    ["👀", "eyes", "gözler"], ["👂", "ear", "kulak"], ["👃", "nose", "burun"], ["👄", "mouth", "ağız"], ["🦷", "tooth", "diş"], ["✋", "hand", "el"],
    ["🦶", "foot", "ayak"], ["🦵", "leg", "bacak"], ["💪", "arm", "kol"], ["🧠", "head", "kafa"], ["💇", "hair", "saç"], ["❤️", "heart", "kalp"]] },
  { id: "aile", ad: "Ailem", en: "My Family", ikon: "👨‍👩‍👧", renk: "#a855f7", cumle: "This is my {w}.", k: [
    ["👩", "mother", "anne"], ["👨", "father", "baba"], ["👦", "brother", "erkek kardeş"], ["👧", "sister", "kız kardeş"], ["👵", "grandmother", "büyükanne"],
    ["👴", "grandfather", "büyükbaba"], ["👶", "baby", "bebek"], ["🧒", "friend", "arkadaş"], ["👨‍👩‍👧", "family", "aile"]] },
  { id: "giysi", ad: "Giysiler", en: "Clothes", ikon: "👕", renk: "#14b8a6", cumle: "Look at my {w}!", k: [
    ["👕", "T-shirt", "tişört"], ["👖", "trousers", "pantolon"], ["👗", "dress", "elbise"], ["🧥", "coat", "mont"], ["👟", "shoes", "ayakkabı"], ["🧢", "cap", "şapka"],
    ["🧦", "socks", "çorap"], ["🧤", "gloves", "eldiven"], ["🧣", "scarf", "atkı"], ["👓", "glasses", "gözlük"], ["🩳", "shorts", "şort"]] },
  { id: "okul", ad: "Okul Eşyaları", en: "School", ikon: "🎒", renk: "#22c55e", cumle: "Look, a {w}!", k: [
    ["🎒", "bag", "çanta"], ["📕", "book", "kitap"], ["✏️", "pencil", "kurşun kalem"], ["🖊️", "pen", "tükenmez kalem"], ["📏", "ruler", "cetvel"], ["✂️", "scissors", "makas"],
    ["🖍️", "crayon", "boya kalemi"], ["📓", "notebook", "defter"], ["🪑", "chair", "sandalye"], ["👩‍🏫", "teacher", "öğretmen"], ["🏫", "school", "okul"]] },
  { id: "tasit", ad: "Taşıtlar", en: "Vehicles", ikon: "🚗", renk: "#0ea5e9", cumle: "Look, a {w}!", k: [
    ["🚗", "car", "araba"], ["🚌", "bus", "otobüs"], ["🚲", "bike", "bisiklet"], ["🚂", "train", "tren"], ["✈️", "plane", "uçak"], ["🚢", "ship", "gemi"],
    ["🚁", "helicopter", "helikopter"], ["🚕", "taxi", "taksi"], ["🚒", "fire truck", "itfaiye"], ["🚀", "rocket", "roket"], ["🛵", "motorbike", "motosiklet"]] },
  { id: "hava", ad: "Hava Durumu", en: "Weather", ikon: "🌦️", renk: "#38bdf8", cumle: "It's {w} today.", k: [
    ["☀️", "sunny", "güneşli"], ["🌧️", "rainy", "yağmurlu"], ["☁️", "cloudy", "bulutlu"], ["❄️", "snowy", "karlı"], ["💨", "windy", "rüzgârlı"],
    ["🔥", "hot", "sıcak"], ["🥶", "cold", "soğuk"], ["🌫️", "foggy", "sisli"], ["⛈️", "stormy", "fırtınalı"]] },
  { id: "duygu", ad: "Duygular", en: "Feelings", ikon: "😊", renk: "#facc15", cumle: "I'm {w}.", k: [
    ["😊", "happy", "mutlu"], ["😢", "sad", "üzgün"], ["😠", "angry", "kızgın"], ["😨", "scared", "korkmuş"], ["😴", "sleepy", "uykulu"],
    ["😋", "hungry", "aç"], ["🥵", "tired", "yorgun"], ["😲", "surprised", "şaşırmış"], ["🤩", "excited", "heyecanlı"], ["🤒", "sick", "hasta"]] },
  { id: "ev", ad: "Evimiz", en: "My Home", ikon: "🏠", renk: "#f97316", cumle: "This is the {w}.", k: [
    ["🏠", "house", "ev"], ["🚪", "door", "kapı"], ["🪟", "window", "pencere"], ["🛏️", "bed", "yatak"], ["🛋️", "sofa", "kanepe"], ["🍽️", "table", "masa"],
    ["📺", "TV", "televizyon"], ["🛁", "bath", "küvet"], ["💡", "lamp", "lamba"], ["🧸", "toy", "oyuncak"], ["🕰️", "clock", "saat"]] },
  { id: "doga", ad: "Doğa", en: "Nature", ikon: "🌳", renk: "#16a34a", cumle: "Look at the {w}!", k: [
    ["🌳", "tree", "ağaç"], ["🌸", "flower", "çiçek"], ["☀️", "sun", "güneş"], ["🌙", "moon", "ay"], ["⭐", "star", "yıldız"], ["⛰️", "mountain", "dağ"],
    ["🌊", "sea", "deniz"], ["🏖️", "beach", "kumsal"], ["🌲", "forest", "orman"], ["🍃", "leaf", "yaprak"], ["🪨", "stone", "taş"]] },
  { id: "eylem", ad: "Hareketler", en: "Actions", ikon: "🏃", renk: "#ef4444", cumle: "I can {w}!", k: [
    ["🏃", "run", "koşmak"], ["🚶", "walk", "yürümek"], ["🦘", "jump", "zıplamak"], ["🏊", "swim", "yüzmek"], ["💃", "dance", "dans etmek"], ["🎤", "sing", "şarkı söylemek"],
    ["😴", "sleep", "uyumak"], ["🍽️", "eat", "yemek"], ["🥤", "drink", "içmek"], ["📖", "read", "okumak"], ["✍️", "write", "yazmak"], ["🎨", "draw", "resim çizmek"]] },
  { id: "selam", ad: "Sihirli Sözcükler", en: "Magic Words", ikon: "🪄", renk: "#8b5cf6", cumle: "{W}!", k: [
    ["👋", "hello", "merhaba"], ["👋🏻", "goodbye", "hoşça kal"], ["🙏", "please", "lütfen"], ["💐", "thank you", "teşekkür ederim"], ["😔", "sorry", "özür dilerim"],
    ["🌅", "good morning", "günaydın"], ["🌙", "good night", "iyi geceler"], ["👍", "yes", "evet"], ["👎", "no", "hayır"], ["🤗", "I love you", "seni seviyorum"]] },
];
