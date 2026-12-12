/* Tek Kare mağaza sayfası ayarları.
   Linkleri ve görselleri sadece buradan değiştir. Boş ("") bırakılan alanlar sayfada gizlenir. */
window.TEK_KARE_STORE = {
  version: "",            // örn: "v0.1"
  downloadUrl: "",        // build'in indirme linki (hazır olunca)
  wishlistUrl: "",        // istek listesi / takip linki (boşsa buton sadece bu tarayıcıda işaretler)
  feedbackUrl: "",        // geri bildirim formu linki
  tiktokUrl: "",          // TikTok / Instagram linki

  youtubeUrl: "",         // fragman: YouTube linki (asıl kaynak)
  localVideo: "",         // yedek video, örn: "assets/fragman.mp4" (100 MB altı)
  cover: "",              // fragman kapağı, örn: "assets/kapak.jpg" (1920x1080)
  headerImage: "",        // başlık görseli, örn: "assets/baslik.jpg" (920x430)
  aboutImage: "",         // açıklama görseli / GIF, örn: "assets/aciklama.gif"
  screenshots: [],        // örn: ["assets/ekran1.jpg", "assets/ekran2.jpg"] (1920x1080)

  requirements: {         // boş bırakılan satırlar gizlenir
    min: { os: "Windows 10 64-bit", cpu: "", ram: "", gpu: "", storage: "" },
    rec: { os: "Windows 10/11 64-bit", cpu: "", ram: "", gpu: "", storage: "" }
  }
};
