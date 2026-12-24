/* Tek Kare mağaza sayfası ayarları.
   Linkleri ve görselleri sadece buradan değiştir. Boş ("") bırakılan alanlar sayfada gizlenir. */
window.TEK_KARE_STORE = {
  duration: "10–15 dk (1. gün)",           // hızlı bilgi: oyun süresi, örn: "15-20 dk" (boşsa gizli)
  endings: "",            // hızlı bilgi: kaç son var, örn: "2" (boşsa gizli)
  version: "v0.5",            // örn: "v0.1"
  downloadUrl: "https://github.com/Muratti216/tek-kare-store/releases/latest/download/TekKare-Windows.zip",        // build'in indirme linki (hazır olunca)
  feedbackUrl: "",        // geri bildirim formu linki
  tiktokUrl: "",          // TikTok / Instagram linki
  contactUrl: "https://forms.gle/hyiKFFn5EupqP4ei8",         // iletişim formu (Google Form) linki; boşsa gizli
  reviewFormUrl: "https://forms.gle/eXd7EGU3PBMCfnfo6",      // "İnceleme yaz" düğmesi: Google Form linki
  reviewsCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJOoKf6Csmw9TRuCxU63Y-Ue37FwBtf0VyYcZ50XuvSCQLbPNISBv4ScO2FMKzAZmORTGBWZhMC4jo/pub?gid=860616297&single=true&output=csv",      // formun yanıt tablosu, "Web'de yayınla > CSV" linki (pub?output=csv)

  youtubeUrl: "",         // fragman: YouTube linki (asıl kaynak)
  localVideo: "assets/fragman.mp4",         // yedek video, örn: "assets/fragman.mp4" (100 MB altı)
  cover: "assets/kapak.jpg",              // fragman kapağı, örn: "assets/kapak.jpg" (1920x1080)
  headerImage: "assets/baslik.jpg",        // başlık görseli, örn: "assets/baslik.jpg" (920x430)
  aboutImage: "assets/tekkare_vizor_mektup.gif",         // açıklama görseli / GIF, örn: "assets/aciklama.gif"
  screenshots: ["assets/ekran2.jpg", "assets/ekran14.jpg", "assets/ekran4.jpg", "assets/ekran5.jpg", "assets/ekran10.jpg", "assets/ekran7.jpg", "assets/ekran9.jpg", "assets/ekran6.jpg", "assets/ekran8.jpg"],        // örn: ["assets/ekran1.jpg", "assets/ekran2.jpg"] (1920x1080)

  // Güncellemeler (en yeni en üstte). tarih: YYYY-AA-GG. İngilizcesi yoksa Türkçesi görünür.
  changelog: [
    { surum: "v0.5", tarih: "2026-12-24",
      baslik: { tr: "Jüri sürümü", en: "Jury build" },
      maddeler: {
        tr: ["Yeni açılış: denizin ortasında kanoda uyanış, fenerin ışığına kürek çekip iskeleye yanaşma",
             "Sıfırdan iskele: halat, babalar, sallanan sandalye ve duvar fenerleri",
             "Odunluktan alçak kayaya inen metal merdiven ve yeni fenerler",
             "Yenilenen balık tutma: balık direnir, kaçtığı yönün tersine çek, yorulunca sar",
             "DualSense adaptif tetik ve titreşim, Xbox kontrolcüde titreşim; ayarlardan gücü değiştirilebilir",
             "Galeride yakınlaştırma, polaroidler arasında geçiş, sadeleşen arayüz ve el yazısı polaroid notları"],
        en: ["A new opening: wake up in a canoe at sea and paddle toward the lighthouse beam to the pier",
             "A brand new pier: rope, bollards, a rocking chair and wall lanterns",
             "A metal staircase from the woodshed down to the low rocks, plus new lanterns",
             "Reworked fishing: the fish fights back, pull against it and reel in when it tires",
             "DualSense adaptive triggers and haptics, Xbox controller rumble; strength adjustable in settings",
             "Gallery zoom, browsing between prints, a cleaner HUD and handwritten polaroid notes"] } },
    { surum: "v0.4", tarih: "2026-12-18",
      baslik: { tr: "Playtest sürümü", en: "Playtest build" },
      maddeler: {
        tr: ["Uçurumdan fenere uzanan yeni yol: tahta merdivenler, kaya yarığı ve manzara noktası",
             "Fırın ve vana mini oyunu: odunu at, vanayı kırmızı alanda bırak",
             "Bekçi evinin verandası: sallanan sandalye, radyo ve dedenin piposu",
             "Depoda çekmeceli tezgâh; bazı anılar artık çekmecelerde saklı",
             "Tam Xbox kontrolcü desteği ve İngilizce dil",
             "Gece aydınlatması ve depo atmosferi yenilendi"],
        en: ["A new path from the cliffs to the lighthouse: wooden stairs, a rock crevice and a lookout",
             "Furnace and valve mini-game: throw in the wood, release the valve in the red zone",
             "The keeper's porch: a rocking chair, a radio and Grandpa's pipe",
             "A workbench with drawers in the storeroom; some memories now hide in drawers",
             "Full Xbox controller support and English language",
             "Reworked night lighting and storeroom atmosphere"] } }
  ],

  requirements: {         // boş bırakılan satırlar gizlenir
    min: { os: "Windows 10 64-bit", cpu: "", ram: "", gpu: "", storage: "500 MB" },
    rec: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5 / AMD Ryzen 5", ram: "8 GB RAM", gpu: "NVIDIA GTX 1060 / AMD RX 580", storage: "500 MB" }
  }
};
