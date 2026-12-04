/* =========================================================
   FILE NÀY LÀ NƠI DUY NHẤT BẠN CẦN SỬA NỘI DUNG
   - Giữ nguyên dấu ngoặc kép "..." và dấu phẩy cuối dòng
   - Muốn xuống dòng trong thư: thêm một đoạn mới vào paragraphs
   ========================================================= */

const CONFIG = {
  herName: "LyLy",            // Tên bạn gái
  yourName: "Chị KaLy",          // Tên của bạn
  dateText: "05 · 12 · 2026",   // Ngày sinh nhật

  heroMessage:
    "Chị làm trang này chỉ cho một người. Kéo xuống từ từ nha — có ảnh, có thư, và một món quà nhỏ đang chờ em mở.",

  // Ảnh lớn ở đầu trang (tự đổi qua lại mỗi vài giây). Nên dùng ảnh DỌC.
  heroPhotos: [
    "asset/photo/hero1.JPG",
    "asset/photo/hero2.JPG",
    "asset/photo/hero3.JPG",
  ],
  heroCaption: "Cục cưng của chị",

  // Bộ sưu tập ảnh. Thêm/bớt bao nhiêu ảnh cũng được.
  gallery: [
    { src: "asset/photo/1.JPG", caption: "Dễ thương quáaaaaa" },
    { src: "asset/photo/2.JPG", caption: "Tone hồng đáng iu" },
    { src: "asset/photo/3.JPG", caption: "Em ngắm cá còn chị ngắm em :>>" },
    { src: "asset/photo/4.JPG", caption: "Em và biển" },
    { src: "asset/photo/5.jpg", caption: "Giờ thì ngồi với chị" },
    { src: "asset/photo/6.jpg", caption: "Mãi bên nhau" },
  ],

  // Lá thư — hiện ra như đang gõ từng chữ
  letter: {
    greeting: "Dear mylove,",
    paragraphs: [
      "Happy birthday LyLy của chị.",
      "Hôm nay là sinh nhật của em, chị có đôi lời chúc đến với em rằng mong em sẽ luôn khỏe mạnh và xinh đẹp, có sức khỏe rồi thì làm việc gì cũng sẽ đạt hiệu quả, luôn được mọi người yêu quý và đặc biệt là sống vui vẻ hạnh phúc cùng với chị hehehe. Chúc mừng sinh nhật LyLy.",
      "Cảm ơn em đã cùng chị trải qua từ vui vẻ, buồn bã đến khi giận hờn nhưng chưa bao giờ em chọn rời bỏ chị.",
      "Chị yêu em nhiều lắm....Moah"
    ],
    signature: "Yêu em, Kaly",
  },

  // Bài hát bạn tự thu âm (.mp3 hoặc .m4a đều được)
  song: {
    src: "asset/music/Hoa Ra.mp4",
    title: "Hóa Ra - GreyD",
    note: "Hát không hay lắm, nhưng là thật lòng đó.",
  },

  // Số nến trên bánh kem (1 đến 7)
  candles: 3,

  // Tốc độ gõ chữ của lá thư (mili-giây / ký tự). Nhỏ hơn = nhanh hơn
  typingSpeed: 35,
  // Thời gian đổi ảnh ở đầu trang (mili-giây)
  heroInterval: 3500,
};
