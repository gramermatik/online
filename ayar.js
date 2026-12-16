// Supabase bağlantı bilgileri (KURULUM.md 2. adım). Bu anahtarlar gizli değildir; güvenlik veritabanı kurallarıyla sağlanır.
window.AYAR = {
  SUPABASE_URL: "https://jezrltqjqwwrhmznkcze.supabase.co",
  SUPABASE_ANON: "sb_publishable_QTVwVprhiB_004EW7JRYxA_L7pH-QER",
  // "Satın al" düğmesinin gideceği Shopier ürün sayfası (ömür boyu). Boşken düğme "yakında" der.
  // Bildirim (Web Push) açık anahtarı. Gizli eşi yalnızca Supabase Edge Function sırlarında durur.
  VAPID_PUBLIC: "BIAG0gMUETtK8s0hIWY_ZLzkZE1odciwXtVob722Lvdv18VOM5B421mgNs2rVmaX8rWIiiOTP3F455mb0Tdt4bg",
  SATIN_AL_URL: "https://www.shopier.com/kurgusalingilizce/54208781",
  // Yükselt penceresindeki paketler. Fiyatı ve satış (Shopier) bağlantısı dolu olanlar görünür; hepsi boşken eski tek "Satın al" düğmesi kalır.
  PLANLAR: [
    { ad: "Aylık",    fiyat: "149 ₺", not: "1 ay · yıl sonu fiyatı",   url: "https://www.shopier.com/kurgusalingilizce/54209177" },
    { ad: "3 Aylık",  fiyat: "399 ₺", not: "3 ay · yıl sonu fiyatı",   url: "https://www.shopier.com/kurgusalingilizce/54209221" },
    { ad: "Yıllık",   fiyat: "899 ₺", not: "12 ay erişim",  url: "https://www.shopier.com/kurgusalingilizce/54209283" },
    { ad: "Ömür Boyu", fiyat: "1.900 ₺", not: "Bir kez öde, hep senin", url: "https://www.shopier.com/kurgusalingilizce/54208781", one: true }
  ]
};
