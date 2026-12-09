// ============================================================
// data.js - Basis Data Sentence Clinic (Klinik Dokter Kalimat untuk Siswa SD)
// Dimuat SEBELUM script.js. Tidak ada emoji di seluruh berkas.
//
// Kode unsur (f) pada setiap balok bedah unsur:
//   S = Subjek, P = Predikat, O = Objek, Pel = Pelengkap,
//   Ket = Keterangan, X = unsur lain, M = unsur hilang atau berlebih
//
// Struktur setiap kasus:
//   id, title, focus, img
//   before, beforeReadings[{label, parts[{f, label?, t}]}]
//   after, afterParts[{f, label?, t}]
//   diagnosis (ramah anak SD), analysis (akademik), fix (penjelasan perbaikan)
//   pr: latihan interaktif  { q, o: [[teks, benar?, umpanBalik], ...] }
//   ev: soal evaluasi       { q, o: [teks, ...], k: indeks kunci (0-3), w: pembahasan }
// ============================================================

const CLINIC_CASES = [
{
  id: 1,
  title: `Kalimat Tidak Lengkap: Ketiadaan Subjek`,
  focus: `Kalimat tidak lengkap, fungsi Subjek, fungsi Keterangan.`,
  img: "assets/images/kasus-01.png",
  before: `Di perpustakaan sekolah sedang membaca buku dongeng.`,
  beforeReadings: [{label: "", parts: [
    {f:"Ket", t:`Di perpustakaan sekolah`},
    {f:"P", t:`sedang membaca`},
    {f:"O", t:`buku dongeng`},
    {f:"M", label:"Hilang", t:`Subjek hilang`}
  ]}],
  after: `Siswa kelas empat sedang membaca buku dongeng di perpustakaan sekolah.`,
  afterParts: [
    {f:"S", t:`Siswa kelas empat`},
    {f:"P", t:`sedang membaca`},
    {f:"O", t:`buku dongeng`},
    {f:"Ket", t:`di perpustakaan sekolah`}
  ],
  diagnosis: `Kalimat ini sakit karena belum punya tokoh utama (Subjek) yang melakukan kegiatan membaca. Bagian "di perpustakaan sekolah" hanya memberi tahu tempatnya saja, bukan siapa orang yang sedang membaca.`,
  analysis: `Konstruksi ini merupakan kalimat tidak lengkap (fragmen kalimat) karena kehilangan konstituen inti Subjek. Siswa mengawali kalimat dengan frasa preposisional penanda Keterangan tempat ("di perpustakaan sekolah") lalu langsung melompat ke Predikat verbal ("sedang membaca") akibat pengaruh tuturan lisan yang melesapkan pelaku karena dianggap sudah dipahami konteksnya.`,
  fix: `Menghadirkan frasa nominal pelaku ("Siswa kelas empat") pada posisi awal sebagai Subjek sebelum Predikat "sedang membaca", lalu memindahkan frasa preposisional "di perpustakaan sekolah" ke akhir kalimat sebagai Keterangan tempat agar pola kalimat dasar S-P-O-Ket terpenuhi secara utuh.`,
  pr: {
    q: `Perbaiki kalimat sakit berikut agar memiliki tokoh utama (Subjek) yang jelas: "Di lapangan sekolah sedang bermain sepak bola."`,
    o: [
      [`Di lapangan sekolah yang luas sedang bermain sepak bola.`, false, `Salah: Masih hanya memperluas keterangan tempat tanpa menghadirkan pelaku.`],
      [`Raka dan teman-temannya sedang bermain sepak bola di lapangan sekolah.`, true, `Benar: Frasa nominal "Raka dan teman-temannya" mengisi fungsi Subjek dengan tepat.`],
      [`Sedang bermain sepak bola di lapangan sekolah.`, false, `Salah: Tetap kehilangan unsur Subjek.`]
    ]
  },
  ev: {
    q: `Manakah di antara kalimat berikut yang sudah menjadi kalimat lengkap karena memiliki Subjek dan Predikat yang jelas?`,
    o: [
      `"Di ruang kelas sedang mengerjakan tugas menggambar."`,
      `"Pada hari Minggu pagi berolahraga di taman kota."`,
      `"Dina dan ibunya menanam bunga matahari di halaman rumah."`,
      `"Di kantin sekolah membeli roti dan susu cokelat."`
    ],
    k: 2,
    w: `Pilihan C memiliki Subjek pelaku yang jelas ("Dina dan ibunya") dan Predikat tindakan ("menanam"), sedangkan pilihan A, B, dan D hanya diawali keterangan tempat atau waktu tanpa Subjek.`
  }
},
{
  id: 2,
  title: `Kalimat Tidak Lengkap: Ketiadaan Predikat`,
  focus: `Kalimat tidak lengkap, perluasan Subjek, fungsi Predikat.`,
  img: "assets/images/kasus-02.png",
  before: `Anak laki-laki yang memakai topi merah dan membawa tas biru itu.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", label:"S (diperluas)", t:`Anak laki-laki yang memakai topi merah dan membawa tas biru itu`},
    {f:"M", label:"Hilang", t:`Predikat hilang`}
  ]}],
  after: `Anak laki-laki yang memakai topi merah dan membawa tas biru itu sedang menunggu jemputan.`,
  afterParts: [
    {f:"S", t:`Anak laki-laki yang memakai topi merah dan membawa tas biru itu`},
    {f:"P", t:`sedang menunggu`},
    {f:"O", t:`jemputan`}
  ],
  diagnosis: `Kalimat ini baru mengenalkan ciri-ciri tokohnya saja secara panjang lebar (Subjek), tetapi belum menceritakan apa yang sedang dilakukan atau dialami oleh anak tersebut (Predikat). Akibatnya, pembaca merasa ceritanya menggantung dan belum selesai.`,
  analysis: `Terjadi kegagalan predikasi karena seluruh untaian kata hanya membentuk satu frasa nominal yang diperluas secara bertingkat menggunakan konjungsi pewatas "yang". Siswa keliru mengira bahwa klausa terikat di dalam perluasan Subjek ("memakai topi merah", "membawa tas biru") sudah cukup menjadi Predikat utama kalimat.`,
  fix: `Menambahkan frasa verbal "sedang menunggu" setelah penanda batas Subjek "itu" untuk menduduki fungsi Predikat utama, diikuti nomina "jemputan" sebagai Objek sehingga hubungan subjek-predikat menjadi tuntas.`,
  pr: {
    q: `Lengkapi kalimat menggantung berikut dengan Predikat yang tepat: "Kucing belang tiga yang tidur di teras rumah nenek."`,
    o: [
      [`Kucing belang tiga yang tidur di teras rumah nenek dan berbulu lebat.`, false, `Salah: Hanya menambah rincian sifat Subjek tanpa Predikat utama.`],
      [`Kucing belang tiga yang tidur di teras rumah nenek terlihat sangat gemuk.`, true, `Benar: Frasa adjektival "terlihat sangat gemuk" hadir sebagai Predikat yang menerangkan keadaan Subjek.`],
      [`Kucing belang tiga yang tidur di teras rumah nenek setiap sore hari.`, false, `Salah: Hanya menambahkan Keterangan waktu tanpa Predikat.`]
    ]
  },
  ev: {
    q: `Perhatikan kalimat berikut: "Sepeda baru berwarna kuning yang dibeli ayah kemarin sore." Unsur inti kalimat apa yang hilang sehingga kalimat tersebut belum lengkap?`,
    o: [
      `Subjek`,
      `Predikat`,
      `Keterangan waktu`,
      `Kata penghubung`
    ],
    k: 1,
    w: `Seluruh rangkaian kata pada soal hanya merupakan perluasan Subjek ("Sepeda baru berwarna kuning yang dibeli ayah kemarin sore") dan belum memiliki Predikat yang menyatakan keadaan atau tindakan atas sepeda tersebut.`
  }
},
{
  id: 3,
  title: `Struktur Frasa: Pelanggaran Hukum Diterangkan-Menerangkan (D-M)`,
  focus: `Struktur frasa nominal (hukum D-M), fungsi Pelengkap/Objek.`,
  img: "assets/images/kasus-03.png",
  before: `Kemarin ayah membelikan aku baru sepeda di toko.`,
  beforeReadings: [{label: "", parts: [
    {f:"Ket", t:`Kemarin`},
    {f:"S", t:`ayah`},
    {f:"P", t:`membelikan`},
    {f:"O", t:`aku`},
    {f:"Pel", label:"Pel (Frasa Keliru)", t:`baru sepeda`},
    {f:"Ket", t:`di toko`}
  ]}],
  after: `Kemarin ayah membelikan aku sepeda baru di toko.`,
  afterParts: [
    {f:"Ket", t:`Kemarin`},
    {f:"S", t:`ayah`},
    {f:"P", t:`membelikan`},
    {f:"O", t:`aku`},
    {f:"Pel", label:"Pel (Frasa Tepat)", t:`sepeda baru`},
    {f:"Ket", t:`di toko`}
  ],
  diagnosis: `Susunan kata "baru sepeda" terdengar terbalik! Dalam bahasa Indonesia, nama bendanya ("sepeda") harus disebutkan terlebih dahulu sebagai inti cerita, barulah sifat atau keadaannya ("baru") disebutkan di belakangnya.`,
  analysis: `Terjadi penyimpangan struktur internal frasa nominal endosentris atributif akibat interferensi kaidah sintaksis bahasa asing (Modifier-Head, seperti new bicycle) atau variasi dialek lokal tertentu. Penempatan adjektiva "baru" di depan nomina inti "sepeda" melanggar hukum Diterangkan-Menerangkan (D-M) yang berlaku pada frasa nominal bahasa Indonesia.`,
  fix: `Susunan konstituen di dalam frasa dibalik agar memenuhi hukum D-M: nomina "sepeda" ditempatkan di depan sebagai unsur Diterangkan (D), sedangkan adjektiva "baru" diletakkan di belakangnya sebagai unsur Menerangkan (M) menjadi "sepeda baru".`,
  pr: {
    q: `Perbaiki susunan frasa yang terbalik dalam kalimat berikut: "Sinta memakai merah baju saat pergi ke pesta ulang tahun."`,
    o: [
      [`Sinta memakai baju merah saat pergi ke pesta ulang tahun.`, true, `Benar: Unsur Diterangkan "baju" mendahului unsur Menerangkan "merah".`],
      [`Sinta merah memakai baju saat pergi ke pesta ulang tahun.`, false, `Salah: Adjektiva "merah" justru memisahkan Subjek dan Predikat.`],
      [`Sinta memakai baju yang merah warna saat pergi ke pesta ulang tahun.`, false, `Salah: Susunan frasa "merah warna" tetap terbalik.`]
    ]
  },
  ev: {
    q: `Manakah penulisan frasa benda di dalam kalimat berikut yang paling sesuai dengan kaidah struktur frasa bahasa Indonesia?`,
    o: [
      `"Ibu menyimpan dingin air di dalam lemari es."`,
      `"Adik menggambar besar rumah di buku gambarnya."`,
      `"Budi meminjam penggaris panjang milik teman sebangkunya."`,
      `"Kakak merapikan rapi kamar sebelum berangkat tidur."`
    ],
    k: 2,
    w: `Frasa "penggaris panjang" mematuhi hukum Diterangkan-Menerangkan (D-M), di mana kata benda inti "penggaris" (D) berada di depan kata sifat "panjang" (M).`
  }
},
{
  id: 4,
  title: `Urutan Unsur Kalimat: Penyisipan Keterangan di Antara Predikat dan Objek`,
  focus: `Urutan unsur kalimat, ikatan Predikat-Objek, fungsi Keterangan.`,
  img: "assets/images/kasus-04.png",
  before: `Rani meminjam kemarin buku cerita dari perpustakaan.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", t:`Rani`},
    {f:"P", t:`meminjam`},
    {f:"Ket", label:"Ket (Salah Letak)", t:`kemarin`},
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
  diagnosis: `Kata keterangan waktu "kemarin" menyelip di tengah-tengah antara kegiatan ("meminjam") dan benda yang dipinjam ("buku cerita"). Kata kerja dan bendanya harus bergandengan erat, sedangkan keterangan waktu sebaiknya diletakkan di awal atau di akhir kalimat.`,
  analysis: `Ketidakteraturan urutan konstituen terjadi karena siswa menyisipkan unsur Keterangan waktu ("kemarin") di antara verba transitif aktif ("meminjam") dan frasa nominal Objek ("buku cerita"). Dalam sintaksis bahasa Indonesia, hubungan antara Predikat transitif dan Objek bersifat kohesif dan tidak dapat disisipi oleh konstituen Keterangan periferal.`,
  fix: `Konstituen Keterangan waktu "kemarin" dipindahkan ke posisi awal kalimat (atau dapat diletakkan di posisi paling akhir) sehingga Predikat "meminjam" berdampingan langsung dengan Objek "buku cerita" membentuk urutan alami Ket-S-P-O-Ket.`,
  pr: {
    q: `Rapikan urutan kata pada kalimat berikut agar kegiatan dan bendanya tidak terpisah: "Adik menyiram setiap pagi bunga mawar di halaman."`,
    o: [
      [`Adik setiap pagi menyiram bunga mawar di halaman.`, false, `Kurang tepat: Masih menyisipkan keterangan di antara Subjek dan Predikat.`],
      [`Setiap pagi adik menyiram bunga mawar di halaman.`, true, `Benar: Keterangan waktu berada di tepi awal kalimat dan Predikat "menyiram" langsung diikuti Objek "bunga mawar".`],
      [`Adik menyiram bunga setiap pagi mawar di halaman.`, false, `Salah: Memecah keutuhan frasa nominal "bunga mawar".`]
    ]
  },
  ev: {
    q: `Perhatikan kalimat berikut: "Ayah mencuci tadi pagi motor di garasi." Mengapa susunan kalimat tersebut kurang tepat?`,
    o: [
      `Karena tidak memiliki Subjek yang melakukan pekerjaan.`,
      `Karena keterangan waktu "tadi pagi" menyelip di antara Predikat "mencuci" dan Objek "motor".`,
      `Karena kata "di garasi" seharusnya berada di depan kata "mencuci".`,
      `Karena kalimat tersebut tidak memiliki kata kerja.`
    ],
    k: 1,
    w: `Predikat transitif "mencuci" harus langsung diikuti oleh Objek "motor". Keterangan waktu "tadi pagi" harus dipindahkan ke awal kalimat ("Tadi pagi ayah mencuci motor di garasi") atau ke akhir kalimat.`
  }
},
{
  id: 5,
  title: `Fungsi Objek: Kehadiran Preposisi Berlebih pada Verba Transitif`,
  focus: `Fungsi Objek, verba transitif berakhiran -kan, kesalahan preposisi.`,
  img: "assets/images/kasus-05.png",
  before: `Para siswa sedang mendiskusikan tentang rencana kerja bakti.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", t:`Para siswa`},
    {f:"P", label:"P (Transitif)", t:`sedang mendiskusikan`},
    {f:"X", label:"Preposisi Berlebih", t:`tentang`},
    {f:"X", label:"Frasa Nominal", t:`rencana kerja bakti`}
  ]}],
  after: `Para siswa sedang mendiskusikan rencana kerja bakti.`,
  afterParts: [
    {f:"S", t:`Para siswa`},
    {f:"P", label:"P (Transitif)", t:`sedang mendiskusikan`},
    {f:"O", t:`rencana kerja bakti`}
  ],
  diagnosis: `Kata kerja "mendiskusikan" sudah punya tenaga untuk langsung menangkap benda sasarannya tanpa perlu bantuan kata depan "tentang". Kehadiran kata "tentang" justru menghalangi hubungan antara kata kerja dan sasarannya.`,
  analysis: `Terjadi gejala kontaminasi sintaktis antara pola klausa intransitif preposisional ("berdiskusi tentang rencana kerja bakti") dengan pola klausa monotransitif aktif ("mendiskusikan rencana kerja bakti"). Verba berafiks meN- -kan menuntut kehadiran argumen nomina secara langsung sebagai Objek tanpa diperantarai preposisi.`,
  fix: `Preposisi "tentang" dihapus dari konstruksi kalimat sehingga frasa nominal "rencana kerja bakti" dapat langsung menduduki fungsi sintaktis Objek di belakang verba transitif "mendiskusikan".`,
  pr: {
    q: `Hilangkan kata depan yang tidak perlu pada kalimat berikut: "Ketua kelas menjelaskan mengenai aturan piket harian."`,
    o: [
      [`Ketua kelas menjelaskan aturan piket harian.`, true, `Benar: Verba transitif "menjelaskan" langsung diikuti Objek "aturan piket harian".`],
      [`Ketua kelas menjelaskan tentang mengenai aturan piket harian.`, false, `Salah: Menumpuk dua preposisi yang tidak diperlukan.`],
      [`Ketua kelas menjelaskan pada aturan piket harian.`, false, `Salah: Preposisi "pada" tetap menghalangi fungsi Objek.`]
    ]
  },
  ev: {
    q: `Pilihlah kalimat yang penggunaan kata kerja dan Objeknya paling tepat!`,
    o: [
      `"Ibu guru sedang menerangkan tentang cara membuat pantun."`,
      `"Kami sedang membicarakan mengenai rencana kunjungan ke museum."`,
      `"Rina menceritakan pengalaman liburannya di depan kelas."`,
      `"Paman menanyakan tentang kabar kesehatan nenek di desa."`
    ],
    k: 2,
    w: `Verba transitif "menceritakan" pada pilihan C langsung diikuti oleh Objek "pengalaman liburannya" tanpa disisipi kata depan seperti "tentang" atau "mengenai".`
  }
},
{
  id: 6,
  title: `Fungsi Pelengkap: Pemasifan Keliru pada Verba Intransitif Berpelengkap`,
  focus: `Perbedaan fungsi Pelengkap dan Objek, verba intransitif berawalan ber-, transformasi pasif.`,
  img: "assets/images/kasus-06.png",
  before: `Bola sepak dimain oleh Beni di halaman.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", label:"S (Hasil Pasif Keliru)", t:`Bola sepak`},
    {f:"P", label:"P (Bentuk Tidak Baku)", t:`dimain`},
    {f:"Ket", t:`oleh Beni`},
    {f:"Ket", t:`di halaman`}
  ]}],
  after: `Beni bermain bola sepak di halaman.`,
  afterParts: [
    {f:"S", t:`Beni`},
    {f:"P", label:"P (Intransitif)", t:`bermain`},
    {f:"Pel", t:`bola sepak`},
    {f:"Ket", t:`di halaman`}
  ],
  diagnosis: `Kata kerja berawalan ber- seperti "bermain" memiliki pasangan kata ("bola sepak") yang bertugas sebagai Pelengkap, bukan Objek. Karena hanya berstatus Pelengkap, kata "bola sepak" tidak bisa dipindahkan ke depan menjadi kalimat pasif "dimain".`,
  analysis: `Siswa melakukan generalisasi berlebihan (overgeneralization) dengan menganggap semua konstituen nominal di sebelah kanan Predikat berstatus sebagai Objek yang dapat dipromosikan menjadi Subjek dalam konstruksi pasif. Dalam tata bahasa baku bahasa Indonesia, frasa nominal di belakang verba intransitif berprefiks ber- ("bermain bola sepak") menduduki fungsi sintaktis Pelengkap yang tidak dapat dipasifkan (kecuali verba diubah menjadi bentuk transitif memainkan).`,
  fix: `Kalimat dikembalikan ke dalam konstruksi aktif berpelengkap dengan menempatkan pelaku "Beni" sebagai Subjek, verba intransitif "bermain" sebagai Predikat, dan frasa nominal "bola sepak" sebagai Pelengkap yang melengkapi makna verba.`,
  pr: {
    q: `Perbaiki kalimat pasif yang tidak tepat berikut ini: "Sepeda roda tiga dinaik oleh adik di teras."`,
    o: [
      [`Adik naik sepeda roda tiga di teras.`, true, `Benar: Verba "naik" diikuti Pelengkap "sepeda roda tiga" dalam susunan aktif yang tepat.`],
      [`Sepeda roda tiga ternaik oleh adik di teras.`, false, `Salah: Bentuk verba "ternaik" tidak gramatikal untuk menyatakan tindakan sengaja.`],
      [`Oleh adik sepeda roda tiga dinaik di teras.`, false, `Salah: Tetap mempertahankan bentuk pasif keliru "dinaik".`]
    ]
  },
  ev: {
    q: `Perhatikan kalimat berikut: "Andi belajar bahasa Inggris setiap hari Jumat." Apakah fungsi sintaktis dari frasa "bahasa Inggris" pada kalimat tersebut?`,
    o: [
      `Subjek`,
      `Objek, karena bisa diubah menjadi "Bahasa Inggris diajar Andi".`,
      `Pelengkap, karena melengkapi kata kerja "belajar" dan tidak bisa dipasifkan.`,
      `Keterangan tempat`
    ],
    k: 2,
    w: `Kata kerja "belajar" merupakan verba intransitif sehingga frasa nominal "bahasa Inggris" di belakangnya berfungsi sebagai Pelengkap (tidak dapat dipasifkan menjadi "Bahasa Inggris dibelajar Andi").`
  }
},
{
  id: 7,
  title: `Fungsi Keterangan Alat: Ketidaktepatan Preposisi Ragam Lisan`,
  focus: `Fungsi Keterangan alat, frasa preposisional, kebakuan preposisi.`,
  img: "assets/images/kasus-07.png",
  before: `Rina menulis surat sama pensil baru.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", t:`Rina`},
    {f:"P", t:`menulis`},
    {f:"O", t:`surat`},
    {f:"Ket", label:"Ket Alat (Preposisi Nonbaku)", t:`sama pensil baru`}
  ]}],
  after: `Rina menulis surat dengan pensil baru.`,
  afterParts: [
    {f:"S", t:`Rina`},
    {f:"P", t:`menulis`},
    {f:"O", t:`surat`},
    {f:"Ket", label:"Ket Alat (Preposisi Baku)", t:`dengan pensil baru`}
  ],
  diagnosis: `Kata "sama" biasanya dipakai dalam percakapan sehari-hari untuk menemani orang, bukan untuk benda. Jika kita ingin menyebutkan benda alat yang dipakai untuk melakukan sesuatu, gunakanlah kata depan "dengan" atau "menggunakan".`,
  analysis: `Terjadi interferensi ragam bahasa lisan nonbaku ke dalam bahasa tulis formal siswa. Siswa menggunakan partikel percakapan "sama" sebagai penanda relasi instrumental untuk membentuk frasa preposisional pengisi fungsi Keterangan alat, padahal dalam sintaksis bahasa Indonesia baku relasi alat wajib ditandai oleh preposisi "dengan".`,
  fix: `Partikel nonbaku "sama" diganti dengan preposisi baku "dengan" sehingga membentuk frasa preposisional "dengan pensil baru" yang secara sah menduduki fungsi Keterangan alat di akhir kalimat.`,
  pr: {
    q: `Gantilah kata penghubung alat pada kalimat berikut agar menjadi baku: "Ayah membelah kayu bakar sama kapak tajam."`,
    o: [
      [`Ayah membelah kayu bakar bersama kapak tajam.`, false, `Salah: Kata "bersama" menunjukkan penyertaan pelaku bernyawa, bukan benda alat.`],
      [`Ayah membelah kayu bakar dengan kapak tajam.`, true, `Benar: Frasa preposisional "dengan kapak tajam" menandai fungsi Keterangan alat secara baku.`],
      [`Ayah membelah kayu bakar ke kapak tajam.`, false, `Salah: Preposisi "ke" menandai Keterangan arah tujuan.`]
    ]
  },
  ev: {
    q: `Perhatikan kalimat berikut: "Ibu mengaduk adonan kue dengan sendok kayu." Apakah fungsi dari frasa "dengan sendok kayu" dalam kalimat tersebut?`,
    o: [
      `Objek`,
      `Pelengkap`,
      `Keterangan alat`,
      `Predikat`
    ],
    k: 2,
    w: `Frasa preposisional yang diawali kata depan "dengan" diikuti nama benda ("sendok kayu") berfungsi menjelaskan alat yang dipakai Subjek untuk melakukan kegiatan, sehingga disebut Keterangan alat.`
  }
},
{
  id: 8,
  title: `Struktur Klausa Majemuk: Penggunaan Konjungsi Ganda Antarklausa`,
  focus: `Struktur klausa majemuk bertingkat, hubungan antarklausa, kehematan konjungsi.`,
  img: "assets/images/kasus-08.png",
  before: `Meskipun hujan turun sangat deras, tetapi Dito tetap berangkat ke sekolah.`,
  beforeReadings: [{label: "", parts: [
    {f:"X", label:"Konj Subordinatif", t:`Meskipun`},
    {f:"X", label:"Klausa Anak", t:`hujan turun sangat deras`},
    {f:"M", label:"Konj Koordinatif Berlebih", t:`tetapi`},
    {f:"X", label:"Klausa Induk", t:`Dito tetap berangkat ke sekolah`}
  ]}],
  after: `Meskipun hujan turun sangat deras, Dito tetap berangkat ke sekolah.`,
  afterParts: [
    {f:"X", label:"Konj Subordinatif", t:`Meskipun`},
    {f:"X", label:"Klausa Anak", t:`hujan turun sangat deras`},
    {f:"X", label:"Klausa Induk", t:`Dito tetap berangkat ke sekolah`}
  ],
  diagnosis: `Dalam satu kalimat yang berisi dua bagian cerita (dua klausa), cukup gunakan satu kata penghubung saja! Memakai "meskipun" sekaligus "tetapi" membuat kalimat menjadi berat dan bertabrakan.`,
  analysis: `Terjadi redundansi konjungsi dalam konstruksi kalimat majemuk bertingkat hubungan konsesif. Siswa menggabungkan konjungsi subordinatif penanda klausa terikat ("meskipun") di awal kalimat dengan konjungsi koordinatif antarklausa ("tetapi") di awal klausa induk karena ingin mempertegas makna pertentangan, yang secara sintaktis mengaburkan hierarki klausa induk dan klausa anak.`,
  fix: `Konjungsi koordinatif "tetapi" dihilangkan setelah tanda koma sehingga hubungan antara klausa anak ("Meskipun hujan turun sangat deras") dan klausa induk ("Dito tetap berangkat ke sekolah") menjadi padu dan efektif.`,
  pr: {
    q: `Perbaiki kalimat majemuk berikut agar hanya memakai satu kata penghubung yang tepat: "Karena bangun kesiangan, sehingga Toni terlambat datang ke upacara."`,
    o: [
      [`Karena bangun kesiangan, sehingga Toni pun terlambat datang ke upacara.`, false, `Salah: Masih mempertahankan dua konjungsi "karena" dan "sehingga".`],
      [`Karena bangun kesiangan, Toni terlambat datang ke upacara.`, true, `Benar: Menghilangkan konjungsi "sehingga" membuat struktur klausa sebab-akibat menjadi tepat.`],
      [`Sebab karena bangun kesiangan, Toni terlambat datang ke upacara.`, false, `Salah: Menumpuk dua konjungsi sebab di awal kalimat.`]
    ]
  },
  ev: {
    q: `Manakah perbaikan yang paling tepat untuk kalimat: "Walaupun soal ujian itu sulit, namun Siti berhasil mengerjakannya dengan baik."?`,
    o: [
      `"Walaupun soal ujian itu sulit, tetapi Siti berhasil mengerjakannya dengan baik."`,
      `"Walaupun soal ujian itu sulit, Siti berhasil mengerjakannya dengan baik."`,
      `"Meskipun walaupun soal ujian itu sulit, Siti berhasil mengerjakannya dengan baik."`,
      `"Walaupun soal ujian itu sulit, sedangkan Siti berhasil mengerjakannya dengan baik."`
    ],
    k: 1,
    w: `Karena konjungsi "walaupun" sudah hadir di awal klausa anak, konjungsi pertentangan "namun" di tengah kalimat harus dihilangkan agar tidak terjadi pemborosan kata penghubung.`
  }
},
{
  id: 9,
  title: `Kalimat Ambigu: Ambiguitas Pengelompokan Konstituen Frasa Bertingkat`,
  focus: `Kalimat ambigu, batas konstituen frasa nominal bertingkat, pewatas klausal (yang).`,
  img: "assets/images/kasus-09.png",
  before: `Kakak membawa kucing tetangga yang baru lahir.`,
  beforeReadings: [{label: "", parts: [
    {f:"S", t:`Kakak`},
    {f:"P", t:`membawa`},
    {f:"O", label:"O (Ambigu)", t:`[kucing tetangga] yang baru lahir`}
  ]}],
  after: `Kakak membawa anak kucing milik tetangga yang baru saja lahir.`,
  afterParts: [
    {f:"S", t:`Kakak`},
    {f:"P", t:`membawa`},
    {f:"O", label:"O (Jelas)", t:`anak kucing [yang baru saja lahir] milik tetangga`}
  ],
  diagnosis: `Kalimat ini bikin pembaca bingung karena punya dua tebakan arti! Apakah kucingnya yang baru lahir, ataukah tetangganya yang baru lahir? Susunan katanya perlu dirapikan agar jelas siapa yang baru lahir.`,
  analysis: `Terjadi ambiguitas struktural pada frasa nominal kompleks akibat penempatan klausa relatif pewatas ("yang baru lahir") di akhir konstruksi bertingkat ("kucing tetangga"). Secara sintaktis, pewatas "yang baru lahir" dapat berkonstituen dengan nomina pemilik ("tetangga") maupun dengan nomina inti ("kucing"), sehingga melahirkan dua pohon sintaksis dan dua interpretasi semantis yang berbeda.`,
  fix: `Ambiguitas dihilangkan dengan memperjelas nomina inti menjadi "anak kucing" serta menyisipkan preposisi kepemilikan "milik tetangga" sehingga makna bahwa anak kucinglah yang baru lahir menjadi tunggal dan tidak terbantahkan.`,
  pr: {
    q: `Hilangkan makna ganda pada kalimat berikut agar jelas bahwa lukisannyalah yang indah, bukan pamannya: "Ibu membeli lukisan paman yang sangat indah."`,
    o: [
      [`Ibu membeli lukisan sangat indah karya paman.`, true, `Benar: Pewatas "sangat indah" langsung menempel pada nomina inti "lukisan".`],
      [`Ibu membeli lukisan milik paman yang sangat indah.`, false, `Salah: Masih berpotensi menafsirkan paman yang sangat indah.`],
      [`Ibu yang sangat indah membeli lukisan paman.`, false, `Salah: Mengubah makna menjadi ibu yang sangat indah.`]
    ]
  },
  ev: {
    q: `Perhatikan kalimat ambigu berikut: "Anak pejabat yang ramah itu menyapa warga." Mengapa kalimat tersebut disebut ambigu?`,
    o: [
      `Karena tidak memiliki tanda baca titik di akhir kalimat.`,
      `Karena kata "menyapa" tidak membutuhkan Objek.`,
      `Karena menimbulkan dua arti: bisa anaknya yang ramah atau pejabatnya yang ramah.`,
      `Karena kalimat tersebut terlalu pendek untuk dibaca.`
    ],
    k: 2,
    w: `Pewatas "yang ramah" berada tepat di belakang frasa "Anak pejabat", sehingga pembaca bisa menafsirkan sifat ramah itu milik si anak maupun milik orang tuanya (pejabat).`
  }
},
{
  id: 10,
  title: `Kalimat Ambigu: Kaburnya Batas Pemenggalan Subjek dan Predikat`,
  focus: `Kalimat ambigu, batas pemenggalan S-P, fungsi atribut nomina vs keterangan aspek verba.`,
  img: "assets/images/kasus-10.png",
  before: `Ibu guru baru datang ke kelas kami.`,
  beforeReadings: [
    {label: "Tafsiran 1", parts: [
      {f:"S", t:`Ibu guru baru`},
      {f:"P", t:`datang`}
    ]},
    {label: "Tafsiran 2", parts: [
      {f:"S", t:`Ibu guru`},
      {f:"P", t:`baru datang`}
    ]}
  ],
  after: `Ibu guru baru saja datang ke kelas kami.`,
  afterParts: [
    {f:"S", t:`Ibu guru`},
    {f:"P", label:"P (Aspek Verba Jelas)", t:`baru saja datang`},
    {f:"Ket", t:`ke kelas kami`}
  ],
  diagnosis: `Kata "baru" di tengah kalimat ini bisa menempel ke depan atau ke belakang! Jika menempel ke "Ibu guru", artinya guru pindahan yang baru mengajar. Jika menempel ke "datang", artinya guru tersebut barusan tiba di kelas. Tambahkan kata "saja" agar artinya langsung jelas!`,
  analysis: `Terjadi ambiguitas batas konstituen antara frasa Subjek ("Ibu guru") dan frasa Predikat ("datang"). Leksem "baru" yang berada di titik perbatasan tersebut memiliki potensi fungsi ganda: dapat berperan sebagai adjektiva atributif yang menerangkan nomina Subjek ("Ibu guru baru") sekaligus dapat berperan sebagai penanda aspek inkoatif/waktu yang menerangkan verba Predikat ("baru datang").`,
  fix: `Untuk mengunci fungsi "baru" ke dalam frasa Predikat (bermakna barusan tiba), ditambahkan partikel penegas aspek "saja" menjadi "baru saja datang" sehingga batas antara Subjek ("Ibu guru") dan Predikat ("baru saja datang") menjadi tegas dan bebas tafsir ganda.`,
  pr: {
    q: `Perjelas kalimat berikut agar bermakna kepala sekolah barusan tiba di ruang guru: "Kepala sekolah baru masuk ke ruang guru."`,
    o: [
      [`Kepala sekolah yang baru itu masuk ke ruang guru.`, false, `Salah: Ini bermakna kepala sekolah pengganti yang baru menjabat.`],
      [`Kepala sekolah baru saja masuk ke ruang guru.`, true, `Benar: Penambahan kata "saja" mengikat kata "baru" pada kata kerja "masuk".`],
      [`Baru kepala sekolah masuk ke ruang guru.`, false, `Salah: Mengubah makna menjadi hanya kepala sekolah yang masuk.`]
    ]
  },
  ev: {
    q: `Apa perbedaan arti antara kalimat "Siswa yang baru itu pergi ke kantin" dan "Siswa itu baru saja pergi ke kantin"?`,
    o: [
      `Tidak ada perbedaan arti sama sekali.`,
      `Kalimat pertama berarti siswa pindahan, sedangkan kalimat kedua berarti siswanya barusan berangkat ke kantin.`,
      `Kalimat pertama berarti siswanya barusan berangkat, sedangkan kalimat kedua berarti siswa pindahan.`,
      `Kedua kalimat tersebut sama-sama tidak memiliki Predikat.`
    ],
    k: 1,
    w: `Penambahan kata "yang ... itu" mengikat kata "baru" sebagai sifat dari siswa (siswa pindahan/murid baru), sedangkan penambahan kata "saja" mengikat kata "baru" pada kata kerja "pergi" (menunjukkan waktu kejadian yang barusan berlalu).`
  }
}
];

// ============================================================
// Legenda kode warna balok unsur sintaksis
// (dipakai oleh Bedah Warna di Tab 1 dan tabel legenda di Tab 2)
// ============================================================
const CLINIC_LEGEND = [
  {f:"S",   name:"Subjek",     code:"S",   bg:"#D6EAF8", fg:"#1B4F72", color:"Biru Pastel"},
  {f:"P",   name:"Predikat",   code:"P",   bg:"#FADBD8", fg:"#78281F", color:"Merah Muda Pastel"},
  {f:"O",   name:"Objek",      code:"O",   bg:"#D5F5E3", fg:"#145A32", color:"Hijau Mint Pastel"},
  {f:"Pel", name:"Pelengkap",  code:"Pel", bg:"#E8DAEF", fg:"#4A235A", color:"Ungu Lavender Pastel"},
  {f:"Ket", name:"Keterangan", code:"Ket", bg:"#FCF3CF", fg:"#7D6608", color:"Kuning Hangat Pastel"}
];
