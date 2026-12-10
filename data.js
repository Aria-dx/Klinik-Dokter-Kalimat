// ============================================================
// data.js - Basis Data Sentence Clinic (Klinik Dokter Kalimat untuk Siswa SD)
// Versi bahasa sederhana untuk kelas 1 sampai 6.
// Dimuat SEBELUM script.js. Tidak ada emoji di seluruh berkas.
//
// Kode unsur (f) pada setiap balok bedah unsur:
//   S = Subjek (pelaku atau tokoh), P = Predikat (kegiatan),
//   O = Objek (sasaran kegiatan), Pel = Pelengkap (pelengkap kegiatan),
//   Ket = Keterangan (tempat, waktu, alat, cara),
//   X = bagian lain, M = bagian yang hilang atau berlebih
//
// Struktur setiap kasus:
//   id, title, focus, img
//   before, beforeReadings[{label, parts[{f, label?, t}]}]
//   after, afterParts[{f, label?, t}]
//   diagnosis (hasil periksa dokter), analysis (catatan dokter), fix (cara menyembuhkan)
//   pr: latihan interaktif  { q, o: [[teks, benar?, umpanBalik], ...] }
//   ev: soal evaluasi       { q, o: [teks, ...], k: indeks kunci (0-3), w: pembahasan }
// ============================================================

const CLINIC_CASES = [
{
  id: 1,
  title: `Kalimat Tanpa Pelaku`,
  focus: `Kalimat harus punya pelaku (Subjek). Tempat adalah Keterangan.`,
  img: "assets/images/kasus-01.png",
  before: `Di perpustakaan sekolah sedang membaca buku dongeng.`,
  beforeReadings: [{label: "", parts: [
    {f:"Ket", t:`Di perpustakaan sekolah`},
    {f:"P", t:`sedang membaca`},
    {f:"O", t:`buku dongeng`},
    {f:"M", label:"Hilang", t:`Pelakunya tidak ada`}
  ]}],
  after: `Siswa kelas empat sedang membaca buku dongeng di perpustakaan sekolah.`,
  afterParts: [
    {f:"S", t:`Siswa kelas empat`},
    {f:"P", t:`sedang membaca`},
    {f:"O", t:`buku dongeng`},
    {f:"Ket", t:`di perpustakaan sekolah`}
  ],
  diagnosis: `Kalimat ini sakit karena tidak ada pelakunya. Kita tahu ada yang membaca buku dongeng, tetapi siapa yang membaca? Bagian "di perpustakaan sekolah" hanya memberi tahu tempatnya.`,
  analysis: `Setiap kalimat lengkap perlu pelaku. Pelaku disebut Subjek. Kalimat ini dimulai dari tempat, lalu langsung ke kegiatan. Padahal pelakunya belum disebut. Kita sering lupa menyebut pelaku saat bicara, karena lawan bicara sudah tahu. Saat menulis, pembaca tidak bisa menebak. Jadi pelaku harus ditulis.`,
  fix: `Kita tambahkan pelaku di depan: "Siswa kelas empat". Lalu kegiatannya "sedang membaca" dan bendanya "buku dongeng". Terakhir, tempatnya "di perpustakaan sekolah" ditaruh di belakang. Sekarang kalimatnya lengkap.`,
  pr: {
    q: `Sembuhkan kalimat ini agar ada pelakunya: "Di lapangan sekolah sedang bermain sepak bola."`,
    o: [
      [`Di lapangan sekolah yang luas sedang bermain sepak bola.`, false, `Belum tepat. Kamu hanya menambah keterangan tempat. Pelakunya masih belum ada.`],
      [`Raka dan teman-temannya sedang bermain sepak bola di lapangan sekolah.`, true, `Betul! "Raka dan teman-temannya" adalah pelakunya, jadi kalimatnya lengkap.`],
      [`Sedang bermain sepak bola di lapangan sekolah.`, false, `Belum tepat. Kalimat ini masih tidak punya pelaku.`]
    ]
  },
  ev: {
    q: `Kalimat mana yang sudah lengkap karena ada pelaku dan kegiatannya?`,
    o: [
      `"Di ruang kelas sedang mengerjakan tugas menggambar."`,
      `"Pada hari Minggu pagi berolahraga di taman kota."`,
      `"Dina dan ibunya menanam bunga matahari di halaman rumah."`,
      `"Di kantin sekolah membeli roti dan susu cokelat."`
    ],
    k: 2,
    w: `Jawaban C benar. Pelakunya "Dina dan ibunya", kegiatannya "menanam". Kalimat A, B, dan D hanya diawali tempat atau waktu, dan tidak menyebut siapa pelakunya.`
  }
},
{
  id: 2,
  title: `Kalimat Tanpa Kegiatan`,
  focus: `Kalimat harus punya kegiatan atau keadaan (Predikat).`,
  img: "assets/images/kasus-02.png",
  before: `Anak laki-laki yang memakai topi merah dan membawa tas biru itu.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", label:"S (panjang)", t:`Anak laki-laki yang memakai topi merah dan membawa tas biru itu`},
    {f:"M", label:"Hilang", t:`Kegiatannya tidak ada`}
  ]}],
  after: `Anak laki-laki yang memakai topi merah dan membawa tas biru itu sedang menunggu jemputan.`,
  afterParts: [
    {f:"S", t:`Anak laki-laki yang memakai topi merah dan membawa tas biru itu`},
    {f:"P", t:`sedang menunggu`},
    {f:"O", t:`jemputan`}
  ],
  diagnosis: `Kalimat ini baru memperkenalkan seorang anak laki-laki dengan topi merah dan tas biru. Tetapi apa yang dilakukan anak itu? Ceritanya jadi menggantung.`,
  analysis: `Bagian yang panjang itu semuanya hanya menceritakan siapa anaknya. Itu masih bagian pelaku (Subjek). Kata "memakai" dan "membawa" hanya menjelaskan ciri-ciri anak itu. Kalimat ini masih butuh kegiatan utama, yaitu Predikat.`,
  fix: `Kita tambahkan kegiatan utama setelah kata "itu", yaitu "sedang menunggu". Lalu kita tambahkan sasarannya, yaitu "jemputan". Sekarang ceritanya selesai.`,
  pr: {
    q: `Lengkapi kalimat yang menggantung ini: "Kucing belang tiga yang tidur di teras rumah nenek."`,
    o: [
      [`Kucing belang tiga yang tidur di teras rumah nenek dan berbulu lebat.`, false, `Belum tepat. Kamu hanya menambah ciri-ciri kucing. Belum ada kegiatan utamanya.`],
      [`Kucing belang tiga yang tidur di teras rumah nenek terlihat sangat gemuk.`, true, `Betul! "Terlihat sangat gemuk" menceritakan keadaan kucing, jadi kalimatnya selesai.`],
      [`Kucing belang tiga yang tidur di teras rumah nenek setiap sore hari.`, false, `Belum tepat. "Setiap sore hari" hanya memberi tahu waktu. Kegiatan utamanya masih belum ada.`]
    ]
  },
  ev: {
    q: `Perhatikan kalimat ini: "Sepeda baru berwarna kuning yang dibeli ayah kemarin sore." Bagian apa yang belum ada?`,
    o: [
      `Pelaku (Subjek)`,
      `Kegiatan atau keadaan (Predikat)`,
      `Keterangan waktu`,
      `Kata penghubung`
    ],
    k: 1,
    w: `Jawaban B benar. Semua kata di kalimat itu hanya menceritakan sepedanya. Belum ada kata yang menceritakan apa yang terjadi pada sepeda itu, misalnya "dipakai kakak" atau "sangat bagus".`
  }
},
{
  id: 3,
  title: `Kata Benda Harus Duluan`,
  focus: `Dalam frasa, nama benda ditulis lebih dulu, baru sifatnya.`,
  img: "assets/images/kasus-03.png",
  before: `Kemarin ayah membelikan aku baru sepeda di toko.`,
  beforeReadings: [{label: "", parts: [
    {f:"Ket", t:`Kemarin`},
    {f:"S", t:`ayah`},
    {f:"P", t:`membelikan`},
    {f:"O", t:`aku`},
    {f:"Pel", label:"Pel (urutan salah)", t:`baru sepeda`},
    {f:"Ket", t:`di toko`}
  ]}],
  after: `Kemarin ayah membelikan aku sepeda baru di toko.`,
  afterParts: [
    {f:"Ket", t:`Kemarin`},
    {f:"S", t:`ayah`},
    {f:"P", t:`membelikan`},
    {f:"O", t:`aku`},
    {f:"Pel", label:"Pel (urutan benar)", t:`sepeda baru`},
    {f:"Ket", t:`di toko`}
  ],
  diagnosis: `Kata "baru sepeda" terdengar terbalik. Dalam bahasa Indonesia, nama bendanya disebut lebih dulu, yaitu "sepeda". Setelah itu baru sifatnya, yaitu "baru".`,
  analysis: `Ada aturan sederhana untuk menyusun dua kata: sebut dulu bendanya, lalu sebut sifatnya. Contohnya "rumah besar", "buku tebal", dan "baju merah". Dalam bahasa Inggris urutannya terbalik, misalnya "big house". Karena itu kadang kita terbawa dan menulis "besar rumah". Urutan ini harus kita perbaiki.`,
  fix: `Kita tukar tempat kedua kata itu. "Sepeda" (benda) ditaruh di depan. "Baru" (sifat) ditaruh di belakangnya. Jadi menjadi "sepeda baru".`,
  pr: {
    q: `Perbaiki urutan kata yang terbalik: "Sinta memakai merah baju saat pergi ke pesta ulang tahun."`,
    o: [
      [`Sinta memakai baju merah saat pergi ke pesta ulang tahun.`, true, `Betul! "Baju" (benda) ditulis lebih dulu, lalu "merah" (sifat).`],
      [`Sinta merah memakai baju saat pergi ke pesta ulang tahun.`, false, `Belum tepat. Kata "merah" jadi menempel pada Sinta, bukan pada baju.`],
      [`Sinta memakai baju yang merah warna saat pergi ke pesta ulang tahun.`, false, `Belum tepat. "Merah warna" masih terbalik.`]
    ]
  },
  ev: {
    q: `Kalimat mana yang urutan nama benda dan sifatnya sudah benar?`,
    o: [
      `"Ibu menyimpan dingin air di dalam lemari es."`,
      `"Adik menggambar besar rumah di buku gambarnya."`,
      `"Budi meminjam penggaris panjang milik teman sebangkunya."`,
      `"Kakak merapikan rapi kamar sebelum berangkat tidur."`
    ],
    k: 2,
    w: `Jawaban C benar. "Penggaris" adalah benda, jadi ditulis lebih dulu. "Panjang" adalah sifat, jadi ditulis sesudahnya. Yang benar untuk pilihan lain adalah "air dingin", "rumah besar", dan "kamar rapi".`
  }
},
{
  id: 4,
  title: `Jangan Pisahkan Kegiatan dan Bendanya`,
  focus: `Kegiatan (Predikat) dan bendanya (Objek) harus berdekatan.`,
  img: "assets/images/kasus-04.png",
  before: `Rani meminjam kemarin buku cerita dari perpustakaan.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", t:`Rani`},
    {f:"P", t:`meminjam`},
    {f:"Ket", label:"Ket (salah tempat)", t:`kemarin`},
    {f:"O", t:`buku cerita`},
    {f:"Ket", t:`dari perpustakaan`}
  ]}],
  after: `Kemarin Rani meminjam buku cerita dari perpustakaan.`,
  afterParts: [
    {f:"Ket", t:`Kemarin`},
    {f:"S", t:`Rani`},
    {f:"P", t:`meminjam`},
    {f:"O", t:`buku cerita`},
    {f:"Ket", t:`dari perpustakaan`}
  ],
  diagnosis: `Kata "kemarin" menyelip di antara "meminjam" dan "buku cerita". Kegiatan dan benda yang dipinjam seharusnya duduk berdampingan. Kata waktu lebih enak di awal atau di akhir kalimat.`,
  analysis: `Kata kerja seperti "meminjam" butuh sasaran, yaitu benda yang dipinjam. Sasaran itu disebut Objek. Kata kerja dan Objeknya bersahabat erat, jadi jangan dipisahkan. Kata waktu seperti "kemarin" lebih baik ditaruh di awal atau di akhir kalimat.`,
  fix: `Kita pindahkan "kemarin" ke awal kalimat. Sekarang "meminjam" berdampingan dengan "buku cerita". Kalimatnya jadi enak dibaca.`,
  pr: {
    q: `Rapikan kalimat ini supaya kegiatan dan bendanya tidak terpisah: "Adik menyiram setiap pagi bunga mawar di halaman."`,
    o: [
      [`Adik menyiram setiap pagi bunga mawar di halaman.`, false, `Belum tepat. Kalimat ini sama saja dengan kalimat sakitnya. "Menyiram" dan "bunga mawar" masih terpisah.`],
      [`Setiap pagi adik menyiram bunga mawar di halaman.`, true, `Betul! "Setiap pagi" pindah ke depan, jadi "menyiram" berdampingan dengan "bunga mawar".`],
      [`Adik menyiram bunga setiap pagi mawar di halaman.`, false, `Belum tepat. Kata "bunga mawar" malah terpisah.`]
    ]
  },
  ev: {
    q: `Perhatikan kalimat ini: "Ayah mencuci tadi pagi motor di garasi." Mengapa kalimat ini kurang tepat?`,
    o: [
      `Karena tidak ada pelakunya.`,
      `Karena "tadi pagi" menyelip di antara "mencuci" dan "motor".`,
      `Karena "di garasi" harus di depan kata "mencuci".`,
      `Karena tidak ada kata kerjanya.`
    ],
    k: 1,
    w: `Jawaban B benar. "Mencuci" dan "motor" harus berdampingan. Perbaikannya: "Tadi pagi ayah mencuci motor di garasi."`
  }
},
{
  id: 5,
  title: `Kata Depan yang Tidak Perlu`,
  focus: `Kata kerja berakhiran -kan langsung diikuti sasarannya (Objek).`,
  img: "assets/images/kasus-05.png",
  before: `Para siswa sedang mendiskusikan tentang rencana kerja bakti.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", t:`Para siswa`},
    {f:"P", label:"P (kata kerja)", t:`sedang mendiskusikan`},
    {f:"X", label:"Berlebihan", t:`tentang`},
    {f:"X", label:"Benda sasaran", t:`rencana kerja bakti`}
  ]}],
  after: `Para siswa sedang mendiskusikan rencana kerja bakti.`,
  afterParts: [
    {f:"S", t:`Para siswa`},
    {f:"P", label:"P (kata kerja)", t:`sedang mendiskusikan`},
    {f:"O", t:`rencana kerja bakti`}
  ],
  diagnosis: `Kata "tentang" di kalimat ini tidak perlu. Kata "mendiskusikan" sudah cukup kuat untuk langsung memegang sasarannya. Kata "tentang" malah menjadi penghalang di tengah.`,
  analysis: `Ada dua cara yang benar. Cara pertama: "berdiskusi tentang rencana kerja bakti", yaitu memakai "tentang". Cara kedua: "mendiskusikan rencana kerja bakti", yaitu tanpa "tentang". Kalimat sakit ini mencampur kedua cara itu. Jadi kata "tentang" ada dua kali kerjanya.`,
  fix: `Kita hapus kata "tentang". Sekarang "mendiskusikan" langsung bertemu sasarannya, yaitu "rencana kerja bakti".`,
  pr: {
    q: `Buang kata depan yang tidak perlu: "Ketua kelas menjelaskan mengenai aturan piket harian."`,
    o: [
      [`Ketua kelas menjelaskan aturan piket harian.`, true, `Betul! "Menjelaskan" langsung diikuti "aturan piket harian".`],
      [`Ketua kelas menjelaskan tentang mengenai aturan piket harian.`, false, `Belum tepat. Sekarang ada dua kata depan sekaligus. Itu makin berlebihan.`],
      [`Ketua kelas menjelaskan pada aturan piket harian.`, false, `Belum tepat. Kata "pada" juga tidak perlu di sini.`]
    ]
  },
  ev: {
    q: `Kalimat mana yang kata kerja dan sasarannya paling tepat?`,
    o: [
      `"Ibu guru sedang menerangkan tentang cara membuat pantun."`,
      `"Kami sedang membicarakan mengenai rencana kunjungan ke museum."`,
      `"Rina menceritakan pengalaman liburannya di depan kelas."`,
      `"Paman menanyakan tentang kabar kesehatan nenek di desa."`
    ],
    k: 2,
    w: `Jawaban C benar. "Menceritakan" langsung diikuti "pengalaman liburannya". Pada pilihan lain ada kata "tentang" atau "mengenai" yang tidak perlu.`
  }
},
{
  id: 6,
  title: `Tidak Semua Kalimat Bisa Dibalik`,
  focus: `Perbedaan Pelengkap dan Objek. Kata kerja berawalan ber- tidak bisa dibalik.`,
  img: "assets/images/kasus-06.png",
  before: `Bola sepak dimain oleh Beni di halaman.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", label:"S (hasil dibalik)", t:`Bola sepak`},
    {f:"P", label:"P (tidak baku)", t:`dimain`},
    {f:"Ket", t:`oleh Beni`},
    {f:"Ket", t:`di halaman`}
  ]}],
  after: `Beni bermain bola sepak di halaman.`,
  afterParts: [
    {f:"S", t:`Beni`},
    {f:"P", label:"P (kegiatan)", t:`bermain`},
    {f:"Pel", t:`bola sepak`},
    {f:"Ket", t:`di halaman`}
  ],
  diagnosis: `Kata kerja "bermain" berawalan ber-. Kata "bola sepak" setelahnya bukan sasaran, tetapi pelengkap. Karena itu "bola sepak" tidak bisa dipindah ke depan dengan kata "dimain". Kalimat "Bola sepak dimain" terdengar aneh.`,
  analysis: `Ada kata benda di belakang kata kerja yang disebut Objek, yaitu sasaran kegiatan, seperti "membaca buku". Ada juga yang disebut Pelengkap, yaitu pelengkap kegiatan, seperti "bermain bola sepak". Objek bisa dibalik menjadi "Buku dibaca". Pelengkap tidak bisa dibalik. Jadi tidak boleh ada "Bola sepak dimain".`,
  fix: `Kita kembalikan ke bentuk aslinya. Pelakunya "Beni" ditulis di depan. Kegiatannya "bermain" di tengah. "Bola sepak" melengkapi kegiatan itu sebagai Pelengkap.`,
  pr: {
    q: `Perbaiki kalimat yang aneh ini: "Sepeda roda tiga dinaik oleh adik di teras."`,
    o: [
      [`Adik naik sepeda roda tiga di teras.`, true, `Betul! "Adik" jadi pelaku di depan, "naik" kegiatannya, dan "sepeda roda tiga" pelengkapnya.`],
      [`Sepeda roda tiga ternaik oleh adik di teras.`, false, `Belum tepat. Kata "ternaik" tidak dipakai seperti itu.`],
      [`Oleh adik sepeda roda tiga dinaik di teras.`, false, `Belum tepat. Kata "dinaik" masih tidak tepat.`]
    ]
  },
  ev: {
    q: `Perhatikan kalimat ini: "Andi belajar bahasa Inggris setiap hari Jumat." Bagian "bahasa Inggris" berfungsi sebagai apa?`,
    o: [
      `Pelaku (Subjek)`,
      `Objek, karena bisa dipindah ke depan kalimat.`,
      `Pelengkap, karena melengkapi kata "belajar" dan tidak bisa dipindah ke depan.`,
      `Keterangan tempat`
    ],
    k: 2,
    w: `Jawaban C benar. Kata "belajar" berawalan ber-, jadi "bahasa Inggris" adalah Pelengkap. Kalimat "Bahasa Inggris dibelajar Andi" terdengar aneh, jadi tidak bisa dibalik.`
  }
},
{
  id: 7,
  title: `Kata Penghubung untuk Alat`,
  focus: `Keterangan alat memakai kata "dengan", bukan "sama".`,
  img: "assets/images/kasus-07.png",
  before: `Rina menulis surat sama pensil baru.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", t:`Rina`},
    {f:"P", t:`menulis`},
    {f:"O", t:`surat`},
    {f:"Ket", label:"Ket Alat (kurang baku)", t:`sama pensil baru`}
  ]}],
  after: `Rina menulis surat dengan pensil baru.`,
  afterParts: [
    {f:"S", t:`Rina`},
    {f:"P", t:`menulis`},
    {f:"O", t:`surat`},
    {f:"Ket", label:"Ket Alat (baku)", t:`dengan pensil baru`}
  ],
  diagnosis: `Kata "sama" cocok dipakai saat mengobrol dengan teman. Tetapi untuk menulis, dan untuk menyebut alat yang dipakai, kita memakai kata "dengan".`,
  analysis: `Kata "sama" dipakai dalam percakapan sehari-hari, misalnya "main sama kakak". Saat menulis, kita pakai bahasa yang baku. Untuk menyebut alat yang dipakai, kata yang tepat adalah "dengan". Bagian ini disebut Keterangan alat.`,
  fix: `Kita ganti kata "sama" dengan "dengan". Jadi "dengan pensil baru" menjelaskan alat yang dipakai Rina untuk menulis.`,
  pr: {
    q: `Ganti kata yang kurang baku: "Ayah membelah kayu bakar sama kapak tajam."`,
    o: [
      [`Ayah membelah kayu bakar bersama kapak tajam.`, false, `Belum tepat. "Bersama" dipakai untuk teman atau orang yang ikut serta, bukan untuk alat.`],
      [`Ayah membelah kayu bakar dengan kapak tajam.`, true, `Betul! "Dengan kapak tajam" menyebut alat yang dipakai ayah.`],
      [`Ayah membelah kayu bakar ke kapak tajam.`, false, `Belum tepat. Kata "ke" dipakai untuk arah tujuan, bukan untuk alat.`]
    ]
  },
  ev: {
    q: `Perhatikan kalimat ini: "Ibu mengaduk adonan kue dengan sendok kayu." Bagian "dengan sendok kayu" adalah...`,
    o: [
      `Objek`,
      `Pelengkap`,
      `Keterangan alat`,
      `Predikat`
    ],
    k: 2,
    w: `Jawaban C benar. "Dengan sendok kayu" menjelaskan alat yang dipakai ibu untuk mengaduk. Bagian seperti itu disebut Keterangan alat.`
  }
},
{
  id: 8,
  title: `Satu Kata Penghubung Sudah Cukup`,
  focus: `Dua bagian cerita dihubungkan dengan satu kata penghubung saja.`,
  img: "assets/images/kasus-08.png",
  before: `Meskipun hujan turun sangat deras, tetapi Dito tetap berangkat ke sekolah.`,
  beforeReadings: [{label: "", parts: [
    {f:"X", label:"Kata penghubung", t:`Meskipun`},
    {f:"X", label:"Cerita pertama", t:`hujan turun sangat deras`},
    {f:"M", label:"Berlebihan", t:`tetapi`},
    {f:"X", label:"Cerita kedua", t:`Dito tetap berangkat ke sekolah`}
  ]}],
  after: `Meskipun hujan turun sangat deras, Dito tetap berangkat ke sekolah.`,
  afterParts: [
    {f:"X", label:"Kata penghubung", t:`Meskipun`},
    {f:"X", label:"Cerita pertama", t:`hujan turun sangat deras`},
    {f:"X", label:"Cerita kedua", t:`Dito tetap berangkat ke sekolah`}
  ],
  diagnosis: `Kalimat ini berisi dua bagian cerita. Satu kata penghubung sudah cukup. Kalimat ini memakai "meskipun" dan "tetapi" sekaligus, jadi terasa bertabrakan dan berat.`,
  analysis: `"Meskipun" dan "tetapi" sama-sama bermakna pertentangan. Kalau satu sudah dipakai, yang satu lagi tidak perlu. Kata penghubung yang dobel membuat kalimat bertele-tele. Cukup pilih salah satu.`,
  fix: `Kita hapus kata "tetapi" setelah tanda koma. Sekarang kalimatnya lebih singkat dan jelas.`,
  pr: {
    q: `Perbaiki kalimat ini supaya hanya ada satu kata penghubung: "Karena bangun kesiangan, sehingga Toni terlambat datang ke upacara."`,
    o: [
      [`Karena bangun kesiangan, sehingga Toni pun terlambat datang ke upacara.`, false, `Belum tepat. Kata "karena" dan "sehingga" masih sama-sama ada.`],
      [`Karena bangun kesiangan, Toni terlambat datang ke upacara.`, true, `Betul! Kata "sehingga" dibuang, jadi sebab dan akibatnya jelas.`],
      [`Sebab karena bangun kesiangan, Toni terlambat datang ke upacara.`, false, `Belum tepat. Sekarang malah ada dua kata penghubung di depan.`]
    ]
  },
  ev: {
    q: `Bagaimana cara memperbaiki kalimat ini: "Walaupun soal ujian itu sulit, namun Siti berhasil mengerjakannya dengan baik."?`,
    o: [
      `"Walaupun soal ujian itu sulit, tetapi Siti berhasil mengerjakannya dengan baik."`,
      `"Walaupun soal ujian itu sulit, Siti berhasil mengerjakannya dengan baik."`,
      `"Meskipun walaupun soal ujian itu sulit, Siti berhasil mengerjakannya dengan baik."`,
      `"Walaupun soal ujian itu sulit, sedangkan Siti berhasil mengerjakannya dengan baik."`
    ],
    k: 1,
    w: `Jawaban B benar. Kata "walaupun" sudah ada di depan, jadi kata "namun" harus dibuang. Pilihan A masih memakai dua kata penghubung. Pilihan C dan D membuat kalimat makin rancu.`
  }
},
{
  id: 9,
  title: `Kalimat dengan Dua Arti`,
  focus: `Kalimat harus jelas. Jangan sampai punya dua arti.`,
  img: "assets/images/kasus-09.png",
  before: `Kakak membawa kucing tetangga yang baru lahir.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", t:`Kakak`},
    {f:"P", t:`membawa`},
    {f:"O", label:"O (bisa dua arti)", t:`kucing tetangga yang baru lahir`}
  ]}],
  after: `Kakak membawa anak kucing yang baru lahir milik tetangga.`,
  afterParts: [
    {f:"S", t:`Kakak`},
    {f:"P", t:`membawa`},
    {f:"O", label:"O (arti jelas)", t:`anak kucing yang baru lahir milik tetangga`}
  ],
  diagnosis: `Kalimat ini membingungkan karena ada dua tebakan. Yang baru lahir itu kucingnya, atau tetangganya? Tentu kucingnya, tetapi kalimat sakit ini bisa dibaca dua cara.`,
  analysis: `Kata "yang baru lahir" ada di akhir, jadi bisa menempel ke "tetangga" atau ke "kucing". Pembaca bisa salah paham. Kalau kalimatnya bisa dibaca dua arti, kalimat itu disebut ambigu. Kita harus menaruh kata penjelas tepat di samping benda yang dijelaskan.`,
  fix: `Kita ubah menjadi "anak kucing yang baru lahir". Kata "yang baru lahir" menempel pada anak kucing. Setelah itu baru kita tambah "milik tetangga". Sekarang artinya hanya satu.`,
  pr: {
    q: `Buat arti kalimat ini jelas bahwa lukisannya yang indah, bukan pamannya: "Ibu membeli lukisan paman yang sangat indah."`,
    o: [
      [`Ibu membeli lukisan sangat indah karya paman.`, true, `Betul! "Sangat indah" menempel langsung pada "lukisan".`],
      [`Ibu membeli lukisan milik paman yang sangat indah.`, false, `Belum tepat. Pembaca masih bisa mengira pamannya yang sangat indah.`],
      [`Ibu yang sangat indah membeli lukisan paman.`, false, `Belum tepat. Sekarang artinya jadi ibu yang sangat indah.`]
    ]
  },
  ev: {
    q: `Perhatikan kalimat ini: "Anak ibu guru yang ramah itu menyapa tetangga." Mengapa kalimat ini punya dua arti?`,
    o: [
      `Karena tidak ada tanda titik di akhir kalimat.`,
      `Karena kata "menyapa" tidak butuh sasaran.`,
      `Karena bisa berarti anaknya yang ramah, atau ibu gurunya yang ramah.`,
      `Karena kalimatnya terlalu pendek.`
    ],
    k: 2,
    w: `Jawaban C benar. Kata "yang ramah" bisa menempel ke "anak" atau ke "ibu guru". Pembaca jadi bingung siapa yang ramah.`
  }
},
{
  id: 10,
  title: `Kata "Baru" yang Membingungkan`,
  focus: `Satu kata bisa menempel ke depan atau ke belakang. Buat batasnya jelas.`,
  img: "assets/images/kasus-10.png",
  before: `Ibu guru baru datang ke kelas kami.`,
  beforeReadings: [
    {label: "Cara baca 1", parts: [
      {f:"S", t:`Ibu guru baru`},
      {f:"P", t:`datang`}
    ]},
    {label: "Cara baca 2", parts: [
      {f:"S", t:`Ibu guru`},
      {f:"P", t:`baru datang`}
    ]}
  ],
  after: `Ibu guru baru saja datang ke kelas kami.`,
  afterParts: [
    {f:"S", t:`Ibu guru`},
    {f:"P", label:"P (arti jelas)", t:`baru saja datang`},
    {f:"Ket", t:`ke kelas kami`}
  ],
  diagnosis: `Kata "baru" di tengah kalimat ini bisa menempel ke kata di depan atau di belakangnya. Kalau menempel ke "ibu guru", artinya guru yang baru mulai mengajar. Kalau menempel ke "datang", artinya ibu guru baru saja tiba. Tambahkan kata "saja" agar jelas!`,
  analysis: `Kata "baru" punya dua tugas. Pertama, bisa menjelaskan orang, seperti "ibu guru baru". Kedua, bisa menjelaskan waktu, seperti "baru datang". Karena "baru" duduk di tengah, pembaca tidak tahu ia milik siapa. Kita perlu menambah kata agar batasnya terlihat jelas.`,
  fix: `Kita tambahkan kata "saja" sehingga menjadi "baru saja datang". Sekarang "baru saja" jelas menempel pada kegiatan "datang". Artinya hanya satu, yaitu ibu guru barusan tiba.`,
  pr: {
    q: `Buat kalimat ini jelas bahwa kepala sekolah barusan masuk ke ruang guru: "Kepala sekolah baru masuk ke ruang guru."`,
    o: [
      [`Kepala sekolah yang baru itu masuk ke ruang guru.`, false, `Belum tepat. Artinya jadi kepala sekolah yang baru bertugas, bukan yang barusan masuk.`],
      [`Kepala sekolah baru saja masuk ke ruang guru.`, true, `Betul! Kata "saja" mengunci "baru" pada kegiatan "masuk".`],
      [`Baru kepala sekolah masuk ke ruang guru.`, false, `Belum tepat. Artinya berubah menjadi hanya kepala sekolah yang masuk.`]
    ]
  },
  ev: {
    q: `Apa beda arti "Siswa yang baru itu pergi ke kantin" dan "Siswa itu baru saja pergi ke kantin"?`,
    o: [
      `Tidak ada bedanya.`,
      `Kalimat pertama tentang murid baru, kalimat kedua tentang siswa yang barusan pergi.`,
      `Kalimat pertama tentang siswa yang barusan pergi, kalimat kedua tentang murid baru.`,
      `Kedua kalimat itu tidak punya kegiatan.`
    ],
    k: 1,
    w: `Jawaban B benar. Pada kalimat pertama, "baru" menjelaskan siswanya, yaitu murid baru. Pada kalimat kedua, "baru saja" menjelaskan waktunya, yaitu barusan terjadi.`
  }
}
];

// ============================================================
// Legenda kode warna balok unsur kalimat
// (dipakai oleh Bedah Warna di Tab 1 dan tabel legenda di Tab 2)
// ============================================================
const CLINIC_LEGEND = [
  {f:"S",   name:"Subjek",     code:"S",   bg:"#D6EAF8", fg:"#1B4F72", color:"Biru Pastel"},
  {f:"P",   name:"Predikat",   code:"P",   bg:"#FADBD8", fg:"#78281F", color:"Merah Muda Pastel"},
  {f:"O",   name:"Objek",      code:"O",   bg:"#D5F5E3", fg:"#145A32", color:"Hijau Mint Pastel"},
  {f:"Pel", name:"Pelengkap",  code:"Pel", bg:"#E8DAEF", fg:"#4A235A", color:"Ungu Lavender Pastel"},
  {f:"Ket", name:"Keterangan", code:"Ket", bg:"#FCF3CF", fg:"#7D6608", color:"Kuning Hangat Pastel"}
];
