// ============================================================
// script.js - Logika Sentence Clinic
// Bergantung pada data.js (CLINIC_CASES, CLINIC_LEGEND) yang dimuat lebih dulu.
// ============================================================

// ------------------------------------------------------------
// KONFIGURASI BACKEND GOOGLE SPREADSHEET
// ------------------------------------------------------------
const CLINIC_CONFIG = {
  // Tempelkan URL Web App Google Apps Script di dalam tanda kutip di bawah ini:
  SPREADSHEET_URL: "https://script.google.com/macros/s/AKfycbyPH3Hm2lj_iSVHTIFRtUOdWpV7To95FMd7D7tLoKrG3svT7XdWta5Nnyux_NmAekEe/exec",
  APP_VERSION: "1.0.0"
};

const CASES = CLINIC_CASES;
const LEGEND = CLINIC_LEGEND;
const LETTERS = ["A", "B", "C", "D"];

// ------------------------------------------------------------
// UTILITAS DAN PENYIMPANAN LOKAL
// ------------------------------------------------------------
const KEY_PROGRESS = "sentenceClinic.progress";
const KEY_HISTORY = "sentenceClinic.history";

function esc(s){
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function loadJSON(key, fallback){
  try{ const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; }
}
function saveJSON(key, val){
  try{ localStorage.setItem(key, JSON.stringify(val)); return true; }catch(e){ return false; }
}

const S = {
  tab: "clinic",
  view: "home",
  caseId: null,
  prog: loadJSON(KEY_PROGRESS, {opened:{}, practice:{}}),
  color: {},
  picks: {},
  exam: {step:"form", nama:"", kelas:"", idx:0, answers:[], warn:false, result:null, status:"", formError:""}
};
if(!S.prog.opened) S.prog.opened = {};
if(!S.prog.practice) S.prog.practice = {};

function saveProgress(){ saveJSON(KEY_PROGRESS, S.prog); }

// ------------------------------------------------------------
// KOMPONEN TAMPILAN
// ------------------------------------------------------------
function imgBox(src, alt, w, h, label, plain){
  return `<div class="imgbox${plain ? " plain" : ""}" style="width:${w}px;aspect-ratio:${w}/${h}" data-label="${esc(label)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></div>`;
}

function blocks(parts){
  return `<div class="blocks">` + parts.map(p =>
    `<span class="blk f-${p.f}"><b class="bdg">${esc(p.label || p.f)}</b><span>${esc(p.t)}</span></span>`
  ).join("") + `</div>`;
}

function readingsHTML(c){
  return c.beforeReadings.map(r =>
    (r.label ? `<div class="reading-label">${esc(r.label)}</div>` : "") + blocks(r.parts)
  ).join("");
}

function statusOf(c){
  if(S.prog.practice[c.id] === "ok") return ["Latihan benar", "ok"];
  if(S.prog.opened[c.id]) return ["Sudah diperiksa", "info"];
  return ["Belum diperiksa", "warn"];
}

function beforeAfterCards(c, withColor){
  return `<div class="ba">
    <div class="side before">
      <div class="tag">Kalimat Sakit (Before)</div>
      <div class="sentence">"${esc(c.before)}"</div>
      ${withColor ? `<h4>Bedah Unsur Before</h4>` + readingsHTML(c) : ""}
    </div>
    <div class="side after">
      <div class="tag">Kalimat Sehat (After)</div>
      <div class="sentence">"${esc(c.after)}"</div>
      ${withColor ? `<h4>Bedah Unsur After</h4>` + blocks(c.afterParts) : ""}
    </div>
  </div>`;
}

// ---------- BERANDA KLINIK ----------
function renderHome(){
  const done = CASES.filter(c => S.prog.opened[c.id]).length;
  const hist = loadJSON(KEY_HISTORY, []);
  let h = `
  <section class="card">
    <div class="row">
      ${imgBox("assets/images/dokter-kalimat.png", "Karakter Dokter Kalimat yang ramah menyambut pasien kalimat", 180, 180, "Dokter Kalimat", true)}
      <div class="grow">
        <h2>Selamat datang di Sentence Clinic!</h2>
        <p>Halo, Dokter Cilik! Di klinik ini ada 10 Pasien Kalimat yang sedang sakit. Tugasmu adalah memeriksa mereka dengan stetoskop, mencari tahu penyakitnya, lalu menyembuhkan kalimat itu.</p>
        <p><span class="badge info">${done} dari 10 pasien sudah diperiksa</span></p>
      </div>
      ${imgBox("assets/images/stetoskop-banner.png", "Ruang pemeriksaan klinik dengan stetoskop untuk memeriksa kalimat", 320, 200, "Ruang Pemeriksaan")}
    </div>
  </section>

  <h2>Daftar Pasien Kalimat</h2>
  <div class="grid">` +
  CASES.map(c => {
    const st = statusOf(c);
    return `<article class="card patient">
      <div class="num">Pasien Kalimat ${c.id}</div>
      ${imgBox(c.img, "Ilustrasi cerita pasien kalimat nomor " + c.id, 240, 160, "Kasus " + c.id)}
      <h3>${esc(c.title)}</h3>
      <div><span class="badge ${st[1]}">${st[0]}</span></div>
      <p class="muted small">"${esc(c.before)}"</p>
      <button class="primary" data-act="open" data-id="${c.id}">Periksa Pasien ${c.id}</button>
    </article>`;
  }).join("") + `</div>

  <section class="card" style="margin-top:18px">
    <h2>Ruang Ujian Dokter Cilik</h2>
    <p>Sudah siap menjadi dokter kalimat? Kerjakan 10 soal evaluasi dan dapatkan sertifikat nilaimu.</p>
    <button class="good" data-act="exam">Masuk Ruang Ujian</button>
    ${hist.length ? `<h3 style="margin-top:20px">Riwayat Skor di Perangkat Ini</h3><ul class="hist">` +
      hist.slice(0,5).map(x => `<li>${esc(x.nama_siswa)} (${esc(x.kelas)}): skor ${x.skor_akhir}, benar ${x.jumlah_benar} dari 10 soal, ${esc(new Date(x.timestamp).toLocaleString("id-ID"))}</li>`).join("") + `</ul>` : ""}
  </section>`;
  return h;
}

// ---------- DETAIL KASUS ----------
function renderCase(){
  const c = CASES.find(x => x.id === S.caseId);
  const opened = !!S.prog.opened[c.id];
  const col = !!S.color[c.id];
  const picks = S.picks[c.id] || [];
  const solved = S.prog.practice[c.id] === "ok";
  const st = statusOf(c);

  let h = `<div class="noprint"><button data-act="home">Kembali ke Daftar Pasien</button></div>
  <section class="card" style="margin-top:16px">
    <div class="row">
      ${imgBox(c.img, "Ilustrasi cerita pasien kalimat nomor " + c.id, 240, 160, "Kasus " + c.id)}
      <div class="grow">
        <div class="num" style="font-weight:800;color:var(--blue)">Pasien Kalimat ${c.id} dari 10</div>
        <h2>${esc(c.title)}</h2>
        <p class="muted"><b>Fokus sintaksis:</b> ${esc(c.focus)}</p>
        <span class="badge ${st[1]}">${st[0]}</span>
      </div>
    </div>
  </section>

  ${beforeAfterCards(c, col)}

  <div class="row" style="margin:16px 0">
    <button class="primary" data-act="check" data-id="${c.id}">Periksa dengan Stetoskop</button>
    <button class="warn" data-act="color" data-id="${c.id}">${col ? "Tutup Bedah Warna" : "Bedah Warna S-P-O-Pel-Ket"}</button>
  </div>`;

  if(col){
    h += `<div class="card"><h3>Legenda Warna</h3><div class="blocks">` +
      LEGEND.map(l => `<span class="blk f-${l.f}"><b class="bdg">${l.code}</b><span>${l.name}</span></span>`).join("") +
      `<span class="blk f-X"><b class="bdg">Lain</b><span>Unsur lain</span></span>` +
      `<span class="blk f-M"><b class="bdg">Hilang</b><span>Unsur yang hilang atau berlebih</span></span></div></div>`;
  }

  if(opened){
    h += `<section class="diag">
      <div class="row">
        ${imgBox("assets/images/dokter-kalimat.png", "Dokter Kalimat sedang membacakan hasil diagnosis", 180, 180, "Dokter Kalimat", true)}
        <div class="grow">
          <h3>Hasil Diagnosis Dokter Kalimat</h3>
          <p>${esc(c.diagnosis)}</p>
        </div>
      </div>
      <h4>Catatan Analisis Sintaksis</h4>
      <p>${esc(c.analysis)}</p>
      <h4>Penjelasan Perbaikan</h4>
      <p>${esc(c.fix)}</p>
    </section>`;
  } else {
    h += `<div class="note">Tekan tombol Periksa dengan Stetoskop untuk melihat diagnosis, catatan analisis, dan penjelasan perbaikan.</div>`;
  }

  h += `<section class="card">
    <h3>Latihan Mandiri</h3>
    <p>${esc(c.pr.q)}</p>`;
  c.pr.o.forEach((o, i) => {
    const picked = picks.includes(i);
    const cls = picked ? (o[1] ? "right" : "wrong") : "";
    h += `<button class="opt ${cls}" data-act="pick" data-id="${c.id}" data-i="${i}">Opsi ${LETTERS[i]}. ${esc(o[0])}</button>`;
    if(picked) h += `<div class="fb ${o[1] ? "right" : "wrong"}">${esc(o[2])}</div>`;
  });
  if(solved) h += `<div class="fb right">Hebat! Kamu sudah menyembuhkan pasien ini.</div>`;
  h += `</section>`;

  h += `<div class="nav-row noprint">
    <button data-act="gocase" data-id="${c.id - 1}" ${c.id === 1 ? "disabled" : ""}>Pasien Sebelumnya</button>
    ${c.id < 10 ? `<button class="primary" data-act="gocase" data-id="${c.id + 1}">Pasien Berikutnya</button>` : `<button class="good" data-act="exam">Ke Ruang Ujian</button>`}
  </div>`;
  return h;
}

// ---------- RUANG UJIAN ----------
function renderExam(){
  const E = S.exam;
  let h = `<div class="noprint"><button data-act="home">Kembali ke Daftar Pasien</button></div><div style="height:16px"></div>`;

  if(E.step === "form"){
    h += `<section class="card">
      <h2>Ruang Ujian Dokter Cilik</h2>
      <p>Sebelum ujian dimulai, isi identitasmu dulu ya.</p>
      <label class="f" for="nama">Nama Lengkap Siswa</label>
      <input type="text" id="nama" autocomplete="name" value="${esc(E.nama)}" placeholder="Tulis nama lengkapmu">
      <label class="f" for="kelas">Kelas</label>
      <input type="text" id="kelas" value="${esc(E.kelas)}" placeholder="Contoh: 4A">
      ${E.formError ? `<div class="fb wrong" style="margin-top:12px">${esc(E.formError)}</div>` : ""}
      <div style="margin-top:16px"><button class="good" data-act="startExam">Mulai Ujian</button></div>
    </section>`;
    return h;
  }

  if(E.step === "quiz"){
    const q = CASES[E.idx].ev;
    const answered = E.answers.filter(a => a !== undefined && a !== null).length;
    h += `<section class="card">
      <h2>Soal Evaluasi Nomor ${E.idx + 1} dari 10</h2>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${answered}"><i style="width:${answered * 10}%"></i></div>
      <p><b>${esc(q.q)}</b></p>` +
      q.o.map((t, i) => `<button class="opt ${E.answers[E.idx] === i ? "right" : ""}" data-act="ans" data-i="${i}">${LETTERS[i]}. ${esc(t)}</button>`).join("") +
      `<p class="muted small">Terjawab: ${answered} dari 10 soal.</p>
      ${E.warn ? `<div class="fb wrong">Masih ada ${10 - answered} soal yang belum dijawab. Jawab semua soal dulu, ya.</div>` : ""}
      <div class="nav-row">
        <button data-act="prev" ${E.idx === 0 ? "disabled" : ""}>Soal Sebelumnya</button>
        ${E.idx < 9 ? `<button class="primary" data-act="next">Soal Berikutnya</button>` : `<button class="good" data-act="submit">Kirim Hasil Evaluasi</button>`}
      </div>
      <div class="blocks" style="margin-top:14px">` +
      CASES.map((c, i) => `<button data-act="jump" data-i="${i}" style="min-width:48px;padding:6px 8px;${E.answers[i] !== undefined && E.answers[i] !== null ? "background:var(--green-bg);border-color:var(--green)" : ""}${i === E.idx ? ";outline:3px solid var(--yellow)" : ""}" aria-label="Soal ${i + 1}">${i + 1}</button>`).join("") +
      `</div>
    </section>`;
    return h;
  }

  // layar hasil
  const R = E.result;
  h += `<section class="card cert">
    <h2>Sertifikat Dokter Cilik</h2>
    <div style="display:flex;justify-content:center;margin:10px 0">${imgBox("assets/images/medali-lulus.png", "Medali kelulusan dokter cilik Sentence Clinic", 160, 160, "Medali Lulus", true)}</div>
    <p>Diberikan kepada</p>
    <h3 style="font-size:1.5rem">${esc(R.nama_siswa)}</h3>
    <p>Kelas ${esc(R.kelas)}</p>
    <div class="score">${R.skor_akhir}</div>
    <p class="muted">dari skala 0 sampai 100, ${R.jumlah_benar} dari 10 soal benar</p>
    <p><span class="badge ${R.skor_akhir >= 80 ? "ok" : (R.skor_akhir >= 60 ? "info" : "warn")}">${esc(R.predikat)}</span></p>
  </section>
  <div class="note noprint">${esc(E.status)}</div>
  <section class="card">
    <h3>Rincian Jawaban</h3>
    <div class="tablewrap"><table>
      <tr><th>No</th><th>Jawabanmu</th><th>Kunci</th><th>Hasil</th></tr>` +
      R.detail.map(d => `<tr><td>${d.no}</td><td>${d.jawab || "Belum dijawab"}</td><td>${d.kunci}</td><td><span class="badge ${d.benar ? "ok" : "bad"}">${d.benar ? "Benar" : "Salah"}</span></td></tr>`).join("") +
    `</table></div>
    <h3>Pembahasan Soal</h3>` +
    CASES.map((c, i) => `<p><b>Soal ${i + 1}.</b> ${esc(c.ev.w)}</p>`).join("") +
  `</section>
  <div class="row noprint">
    <button class="primary" data-act="print">Cetak Sertifikat</button>
    <button data-act="restart">Ulangi Ujian</button>
    <button data-act="home">Kembali ke Klinik</button>
  </div>`;
  return h;
}

// ---------- BUKU PANDUAN REKAM MEDIS (E-BOOK) ----------
function renderEbook(){
  let h = `<div class="ebook">
  <section class="sheet">
    <h2>Buku Panduan Rekam Medis Digital: Sentence Clinic</h2>
    <p class="muted">Untuk Dosen Penguji. Seluruh isi disajikan linear dan terbuka tanpa teks tersembunyi. Versi aplikasi ${esc(CLINIC_CONFIG.APP_VERSION)}.</p>
    <h3>Pengantar Klinik</h3>
    <p>Sentence Clinic adalah aplikasi web edukasi sintaksis bahasa Indonesia untuk siswa sekolah dasar. Setiap kalimat bermasalah diperlakukan sebagai pasien yang diperiksa oleh Dokter Kalimat. Siswa membandingkan Kalimat Sakit (Before) dengan Kalimat Sehat (After), membaca diagnosis berbahasa ramah anak, membedah unsur kalimat dengan kode warna, berlatih mandiri dengan umpan balik langsung, lalu mengerjakan 10 soal evaluasi.</p>
    <p>Buku ini memuat 10 lembar rekam medis. Setiap lembar berisi kalimat sakit dan sehat beserta bedah unsurnya, diagnosis ramah anak, analisis penyebab sintaksis, penjelasan perbaikan, latihan interaktif, soal evaluasi, serta kunci jawaban dan pembahasan.</p>
  </section>

  <section class="sheet">
    <h2>Legenda Kode Warna Balok Unsur Sintaksis</h2>
    <div class="tablewrap"><table>
      <tr><th>Unsur Sintaksis</th><th>Kode Singkatan</th><th>Warna Latar Lencana</th><th>Warna Teks</th><th>Contoh</th></tr>` +
      LEGEND.map(l => `<tr><td>${l.name}</td><td>${l.code}</td><td>${l.color} (${l.bg})</td><td>${l.fg}</td><td><span class="blk f-${l.f}"><b class="bdg">${l.code}</b><span>${l.name}</span></span></td></tr>`).join("") +
    `</table></div>
  </section>

  <section class="sheet">
    <h2>Tabel Ringkasan Perbandingan Before-After Writing</h2>
    <div class="tablewrap"><table>
      <tr><th>No</th><th>Fokus Kasus</th><th>Kalimat Sakit (Before)</th><th>Kalimat Sehat (After)</th></tr>` +
      CASES.map(c => `<tr><td>${c.id}</td><td>${esc(c.title)}</td><td>${esc(c.before)}</td><td>${esc(c.after)}</td></tr>`).join("") +
    `</table></div>
  </section>`;

  CASES.forEach(c => {
    h += `<section class="sheet" id="rm-${c.id}">
      <h2>Lembar Rekam Medis ${c.id}: ${esc(c.title)}</h2>
      <p><b>Fokus sintaksis:</b> ${esc(c.focus)}</p>
      <p class="muted small">Jalur gambar: ${esc(c.img)}</p>
      ${imgBox(c.img, "Ilustrasi cerita pasien kalimat nomor " + c.id, 240, 160, "Kasus " + c.id)}
      <h3 style="margin-top:14px">Kalimat Sakit (Before)</h3>
      <p><b>"${esc(c.before)}"</b></p>
      <h4>Bedah Unsur Before</h4>
      ${readingsHTML(c)}
      <h3>Kalimat Sehat (After)</h3>
      <p><b>"${esc(c.after)}"</b></p>
      <h4>Bedah Unsur After</h4>
      ${blocks(c.afterParts)}
      <h3>Diagnosis Ramah Anak SD</h3>
      <p>${esc(c.diagnosis)}</p>
      <h3>Analisis Penyebab Sintaksis</h3>
      <p>${esc(c.analysis)}</p>
      <h3>Penjelasan Perbaikan</h3>
      <p>${esc(c.fix)}</p>
      <h3>Latihan Interaktif</h3>
      <p>${esc(c.pr.q)}</p>
      <ul>` + c.pr.o.map((o, i) => `<li><b>Opsi ${LETTERS[i]}.</b> ${esc(o[0])}<br><span class="muted">${esc(o[2])}</span></li>`).join("") + `</ul>
      <h3>Soal Evaluasi Nomor ${c.id}</h3>
      <p>${esc(c.ev.q)}</p>
      <ol type="A">` + c.ev.o.map(t => `<li>${esc(t)}</li>`).join("") + `</ol>
      <div class="key"><b>Kunci dan Pembahasan: ${LETTERS[c.ev.k]}.</b> ${esc(c.ev.w)}</div>
    </section>`;
  });
  h += `</div>`;
  return h;
}

// ------------------------------------------------------------
// RENDER UTAMA
// ------------------------------------------------------------
function render(scrollTop){
  const app = document.getElementById("app");
  document.getElementById("tab-clinic").setAttribute("aria-selected", S.tab === "clinic");
  document.getElementById("tab-ebook").setAttribute("aria-selected", S.tab === "ebook");
  if(S.tab === "ebook") app.innerHTML = renderEbook();
  else if(S.view === "case") app.innerHTML = renderCase();
  else if(S.view === "exam") app.innerHTML = renderExam();
  else app.innerHTML = renderHome();
  if(scrollTop) window.scrollTo({top: 0});
}

// ------------------------------------------------------------
// PENILAIAN KUIS, localStorage, DAN PENGIRIMAN KE SPREADSHEET
// ------------------------------------------------------------
function submitExam(){
  const E = S.exam;
  const answered = E.answers.filter(a => a !== undefined && a !== null).length;
  if(answered < 10){ E.warn = true; render(false); return; }
  E.warn = false;

  const detail = CASES.map((c, i) => {
    const a = E.answers[i];
    return {
      no: i + 1,
      jawab: a === undefined || a === null ? "" : LETTERS[a],
      kunci: LETTERS[c.ev.k],
      benar: a === c.ev.k
    };
  });
  const benar = detail.filter(d => d.benar).length;
  const skor = benar * 10;
  const predikat = skor >= 80 ? "Dokter Kalimat Ahli" : (skor >= 60 ? "Dokter Kalimat Terampil" : "Dokter Cilik yang Terus Berlatih");
  const rincian = detail.map(d => "No" + d.no + ": " + (d.jawab || "-") + " (" + (d.benar ? "Benar" : "Salah") + ", kunci " + d.kunci + ")").join("; ");

  const payload = {
    timestamp: new Date().toISOString(),
    nama_siswa: E.nama,
    kelas: E.kelas,
    skor_akhir: skor,
    jumlah_benar: benar,
    rincian_jawaban: rincian
  };

  // 1. Simpan ke localStorage lebih dulu
  const hist = loadJSON(KEY_HISTORY, []);
  hist.unshift(Object.assign({}, payload, {versi: CLINIC_CONFIG.APP_VERSION}));
  const savedLocal = saveJSON(KEY_HISTORY, hist.slice(0, 50));

  E.result = Object.assign({}, payload, {detail: detail, predikat: predikat});
  E.step = "result";

  // 2. Kirim ke Google Spreadsheet jika URL diisi
  if(CLINIC_CONFIG.SPREADSHEET_URL !== ""){
    E.status = (savedLocal ? "Hasil tersimpan di perangkat ini. " : "Penyimpanan lokal tidak tersedia. ") + "Sedang mengirim hasil ke server spreadsheet...";
    render(true);
    fetch(CLINIC_CONFIG.SPREADSHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(payload)
    }).then(() => {
      E.status = "Hasil tersimpan di perangkat ini dan permintaan pengiriman ke server spreadsheet sudah dikirim.";
      if(S.view === "exam" && E.step === "result") render(false);
    }).catch(() => {
      E.status = "Hasil tersimpan di perangkat ini, tetapi pengiriman ke server spreadsheet gagal. Periksa koneksi internet atau tautan Web App.";
      if(S.view === "exam" && E.step === "result") render(false);
    });
  } else {
    E.status = savedLocal
      ? "Hasil tersimpan di perangkat lokal. Tautan spreadsheet belum diatur, sehingga data belum dikirim ke server."
      : "Penyimpanan lokal tidak tersedia di peramban ini dan tautan spreadsheet belum diatur.";
    render(true);
  }
}

// ------------------------------------------------------------
// PENANGAN KLIK (delegasi event)
// ------------------------------------------------------------
document.addEventListener("click", function(ev){
  const t = ev.target.closest("[data-act]");
  if(!t) return;
  const act = t.dataset.act;
  const id = t.dataset.id ? parseInt(t.dataset.id, 10) : null;
  const i = t.dataset.i !== undefined ? parseInt(t.dataset.i, 10) : null;
  const E = S.exam;

  switch(act){
    case "tab":
      S.tab = t.dataset.v;
      render(true);
      break;
    case "home":
      S.tab = "clinic"; S.view = "home"; render(true);
      break;
    case "open":
      S.tab = "clinic"; S.view = "case"; S.caseId = id; render(true);
      break;
    case "gocase":
      S.caseId = id; render(true);
      break;
    case "check":
      S.prog.opened[id] = true; saveProgress(); render(false);
      break;
    case "color":
      S.color[id] = !S.color[id]; render(false);
      break;
    case "pick": {
      const c = CASES.find(x => x.id === id);
      if(!S.picks[id]) S.picks[id] = [];
      if(!S.picks[id].includes(i)) S.picks[id].push(i);
      if(c.pr.o[i][1]){ S.prog.practice[id] = "ok"; S.prog.opened[id] = true; saveProgress(); }
      render(false);
      break;
    }
    case "exam":
      S.tab = "clinic"; S.view = "exam"; render(true);
      break;
    case "startExam": {
      const nama = document.getElementById("nama").value.trim();
      const kelas = document.getElementById("kelas").value.trim();
      E.nama = nama; E.kelas = kelas;
      if(!nama || !kelas){ E.formError = "Isi Nama Lengkap Siswa dan Kelas terlebih dahulu."; render(false); break; }
      E.formError = ""; E.step = "quiz"; E.idx = 0; E.answers = []; E.warn = false;
      render(true);
      break;
    }
    case "ans":
      E.answers[E.idx] = i; render(false);
      break;
    case "next":
      if(E.idx < 9){ E.idx++; render(true); }
      break;
    case "prev":
      if(E.idx > 0){ E.idx--; render(true); }
      break;
    case "jump":
      E.idx = i; render(true);
      break;
    case "submit":
      submitExam();
      break;
    case "restart":
      E.step = "quiz"; E.idx = 0; E.answers = []; E.warn = false; E.result = null; E.status = "";
      render(true);
      break;
    case "print":
      window.print();
      break;
  }
});

// Gambar yang belum ada di assets/images tetap tampil sebagai kotak berukuran tetap
document.addEventListener("error", function(ev){
  const el = ev.target;
  if(el && el.tagName === "IMG"){
    el.style.display = "none";
    if(el.parentElement) el.parentElement.classList.add("noimg");
  }
}, true);

render(false);
