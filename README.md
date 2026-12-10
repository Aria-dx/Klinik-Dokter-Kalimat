# Sentence Clinic: Klinik Dokter Kalimat untuk Siswa SD

Media pembelajaran digital interaktif berbasis web untuk membantu siswa Sekolah Dasar (SD) mendiagnosis, memahami, dan memperbaiki kesalahan struktur kalimat (sintaksis) bahasa Indonesia melalui pendekatan *before–after writing*.

- **Tautan Aplikasi (GitHub Pages):** [Klinik Dokter Kalimat](https://aria-dx.github.io/Klinik-Dokter-Kalimat/)

## Fitur Utama

Aplikasi ini memadukan dua mode dalam satu halaman web terpadu:

1. **Ruang Klinik Interaktif (Mode Siswa SD):** Simulasi pemeriksaan 10 pasien kalimat yang sakit, fitur *Stetoskop Diagnosis*, pembedah kode warna fungsi sintaksis (Subjek, Predikat, Objek, Pelengkap, Keterangan), latihan mandiri dengan umpan balik langsung, serta kuis evaluasi akhir berpenilaian otomatis.
2. **Buku Panduan Rekam Medis Digital / E-Book (Mode Evaluasi):** Tampilan panduan linear terstruktur yang memuat tabel perbandingan *before–after writing*, diagnosis ramah anak, analisis penyebab sintaksis, pembahasan perbaikan, hingga kunci jawaban evaluasi secara utuh.

## Cakupan Materi Sintaksis

Panduan ini mencakup 10 kasus kesalahan kalimat umum pada siswa SD, meliputi kalimat tidak lengkap (ketiadaan Subjek dan ketiadaan Predikat), pelanggaran hukum Diterangkan–Menerangkan (D-M) pada frasa nominal, urutan unsur kalimat, fungsi Objek pada verba transitif, fungsi Pelengkap pada verba intransitif, ketepatan preposisi Keterangan alat, kehematan konjungsi antarklausa, serta kalimat ambigu.

## Struktur Berkas

```text
klinik-dokter-kalimat/
├── index.html          # Struktur antarmuka utama (Klinik Interaktif & E-Book)
├── style.css           # Gaya visual pastel ramah anak & lencana warna sintaksis
├── data.js             # Basis data 10 kasus sintaksis, latihan, dan soal evaluasi
├── script.js           # Logika interaksi klinik, penilaian otomatis, & konektor Spreadsheet
├── README.md           # Dokumentasi proyek
└── assets/
    └── images/         # Aset ilustrasi karakter dokter dan 10 kasus kalimat
