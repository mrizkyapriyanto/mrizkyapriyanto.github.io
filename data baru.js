/* =========================================================
   DATA.JS: FILE YANG PALING SERING KAMU EDIT
   Aturan aman: ubah hanya teks di DALAM tanda kutip "...".
   Jangan hapus tanda koma, kurung { }, atau [ ].
   Bagian bertanda [ISI: ...] masih perlu kamu lengkapi.
   ========================================================= */

/* 1. File dan link. Biarkan kosong "" kalau belum ada. */
const PROFIL = {
  foto: "foto.jpg",        // foto santai untuk Beranda, contoh: "foto.jpg"
  fotoTentang: "foto-tentang.jpg", // foto untuk halaman Tentang, contoh: "foto-tentang.jpg"
  cv: "cv.pdf",          // contoh: "cv.pdf"
  email: "muhamadrizkyapriyanto05@gmail.com",       // contoh: "nama@email.com"
  linkedin: "https://www.linkedin.com/in/muhamad-rizky-apriyanto-b4a7a4368",    // contoh: "https://www.linkedin.com/in/namakamu"
  instagram: "https://www.instagram.com/rzkycum_?igsi=MWJwNWc1NndqbnR6Zw%3D%3D&utm_source=qr"    // contoh: "https://www.instagram.com/namakamu"
};

/* 2. Angka ringkasan. "akhiran" ditulis di belakang angka. */
const ANGKA = [
  { nilai: 5, akhiran: "+", label: { id: "Organisasi", en: "Organizations" } },
  { nilai: 4, akhiran: "",  label: { id: "Lomba",      en: "Competitions" } },
  { nilai: 9, akhiran: "",  label: { id: "Skill",      en: "Skills" } }
];

/* 3. Skill software. Simpan file logo di folder yang sama, namanya persis seperti di "logo".
      "singkat" hanya tampil kalau file logonya belum ada. */
const SKILL = [
  { judul: "Excel", logo: "excel.svg", singkat: "Ex" },
  { judul: "Word", logo: "word.svg", singkat: "W" },
  { judul: "PowerPoint", logo: "powerpoint.svg", singkat: "P" },
  { judul: "Visio", logo: "visio.svg", singkat: "V" },
  { judul: "Minitab", logo: "minitab.png", singkat: "Mt" },
  { judul: "AutoCAD", logo: "autocad.png", singkat: "Ac" },
  { judul: "CATIA", logo: "catia.png", singkat: "Ct" },
  { judul: "Canva", logo: "canva.png", singkat: "Cv" },
  { judul: "CapCut", logo: "capcut.svg", singkat: "Cc" }
];

/* 4. Soft skill */
const SOFT_SKILL = [
  "Communication",
  "Problem Solving",
  "Team Collaboration",
  "Adaptability",
  "Team Management",
  "Critical Thinking",
  "Leadership",
  "Continuous Learning",
  "Flexibility"
];

/* 5. Pengalaman. Mau menambah? Salin satu blok { ... }, lalu tempel di bawahnya.
      "judul" = nama organisasi/kegiatan, "ket" = deskripsi singkat yang tampil di bawahnya. */
const PENGALAMAN = [
  {
    judul: { id: "OSIS SMK Darus Syifa Cilegon", en: "Student Council, SMK Darus Syifa Cilegon" },
    ket:   { id: "Organisasi. Ketua OSIS, Nov 2023 - Des 2024. Memprakarsai program mingguan \"Jumat Religius\", memimpin acara sekolah seperti classmeet dan peringatan 17 Agustus, serta membimbing dan mengevaluasi kinerja seluruh bidang OSIS.",
             en: "Organization. President of Student Council, Nov 2023 - Dec 2024. Started the weekly \"Jumat Religius\" program, led school events such as classmeet and Independence Day, and mentored and evaluated every council department." }
  },
  {
    judul: { id: "HMTI Trainee Program 2025", en: "HMTI Trainee Program 2025" },
    ket:   { id: "Organisasi. Peserta Departemen Kaderisasi HMTI. Mengikuti pelatihan kepemimpinan dan menjadi Koordinator Logistik program kerja \"Leadership Development\" (konsep acara, sesi interaktif, FGD).",
             en: "Organization. Trainee at the HMTI Cadreship Department. Joined leadership training and served as Logistics Coordinator for the \"Leadership Development\" work program (event concept, interactive sessions, FGD)." }
  },
  {
    judul: { id: "Untirta Islamic Fair 2026", en: "Untirta Islamic Fair 2026" },
    ket:   { id: "Kepanitiaan. Anggota Divisi Hubungan Masyarakat, Jul - Sep 2026. Menjaga komunikasi dengan sponsor dan menjadi operator lomba saat acara berlangsung.",
             en: "Committee. Member of the Public Relations Division, Jul - Sep 2026. Maintained communication with sponsors and worked as a competition operator during the event." }
  },
  {
    judul: { id: "Ramadhan Dikampus Untirta 2025", en: "Ramadhan Dikampus Untirta 2025" },
    ket:   { id: "Kepanitiaan. Anggota Divisi Hubungan Masyarakat. Berkoordinasi dengan pemateri, menjalin kerja sama dengan media partner, dan mengajukan proposal ke sponsor.",
             en: "Committee. Member of the Public Relations Division. Coordinated with guest speakers, built media partnerships, and presented proposals to sponsors." }
  },
  {
    judul: { id: "Fakultas Teknik Untirta (LKMM dan PPLKMM)", en: "Faculty of Engineering Untirta (LKMM and PPLKMM)" },
    ket:   { id: "Pelatihan organisasi. LKMM Pra-Dasar (Nov 2025), LKMM Tingkat Dasar (Apr 2026), dan PPLKMM Facilitator Training (Jul 2026) tentang manajemen organisasi, kepemimpinan, dan cara menyampaikan materi.",
             en: "Organizational training. LKMM Pre-Basic (Nov 2025), LKMM Basic Level (Apr 2026), and PPLKMM Facilitator Training (Jul 2026) on organizational management, leadership, and delivering material." }
  },
  {
    judul: { id: "Laboratorium Sistem Produksi Untirta", en: "Production Systems Laboratory, Untirta" },
    ket:   { id: "Praktikum. Peserta Praktikum Menggambar Teknik (Okt - Nov 2025, AutoCAD) dan Praktikum Proses Manufaktur (Mar - Mei 2026, dari desain sampai produk jadi).",
             en: "Practicum. Participant in the Technical Drawing Practicum (Oct - Nov 2025, AutoCAD) and the Manufacturing Process Practicum (Mar - May 2026, from design to finished product)." }
  },
  {
    judul: { id: "Krakatau Tirta Industri", en: "Krakatau Tirta Industri" },
    ket:   { id: "Pengalaman kerja. Field Practice. Mendigitalisasi lebih dari 100 dokumen fisik ke database, mengelola data dengan Excel, mengecek stok alat tulis kantor, dan merapikan arsip.",
             en: "Work experience. Field Practice. Digitized over 100 physical documents into a database, managed data with Excel, checked office supply stock, and organized the archive." }
  },
  {
    judul: { id: "[ISI: lomba 1]", en: "[FILL IN: competition 1]" },
    ket:   { id: "Lomba. [ISI: penyelenggara, tahun, hasil]", en: "Competition. [FILL IN: organizer, year, result]" }
  },
  {
    judul: { id: "[ISI: lomba 2]", en: "[FILL IN: competition 2]" },
    ket:   { id: "Lomba. [ISI: penyelenggara, tahun, hasil]", en: "Competition. [FILL IN: organizer, year, result]" }
  },
  {
    judul: { id: "[ISI: lomba 3]", en: "[FILL IN: competition 3]" },
    ket:   { id: "Lomba. [ISI: penyelenggara, tahun, hasil]", en: "Competition. [FILL IN: organizer, year, result]" }
  },
  {
    judul: { id: "[ISI: lomba 4]", en: "[FILL IN: competition 4]" },
    ket:   { id: "Lomba. [ISI: penyelenggara, tahun, hasil]", en: "Competition. [FILL IN: organizer, year, result]" }
  }
];

/* 6. Proyek. gambar: "" artinya belum ada gambar. Contoh: "proyek1.jpg" */
const PROYEK = [
  { gambar: "", judul: { id: "[ISI: judul proyek 1]", en: "[FILL IN: project 1 title]" },
    ket: { id: "[ISI: apa yang kamu kerjakan dan alatnya]", en: "[FILL IN: what you did and the tools]" } },
  { gambar: "", judul: { id: "[ISI: judul proyek 2]", en: "[FILL IN: project 2 title]" },
    ket: { id: "[ISI: apa yang kamu kerjakan dan alatnya]", en: "[FILL IN: what you did and the tools]" } },
  { gambar: "", judul: { id: "[ISI: judul proyek 3]", en: "[FILL IN: project 3 title]" },
    ket: { id: "[ISI: apa yang kamu kerjakan dan alatnya]", en: "[FILL IN: what you did and the tools]" } }
];

/* 7. Teks tetap dalam dua bahasa.
      Deskripsi diri ("Tentang saya") ada di baris "bio" di bawah, satu untuk id dan satu untuk en. */
const TEKS = {
  id: {
    judulBesar: "portofolio", jurusan: "Teknik Industri",
    menuBeranda: "Beranda", menuTentang: "Tentang", menuPengalaman: "Pengalaman",
    menuProyek: "Proyek", menuCv: "CV", menuKontak: "Kontak",
    pengantar: "Mahasiswa Teknik Industri Universitas Sultan Ageng Tirtayasa, mencari kesempatan magang di bidang PPIC.",
    unduhCv: "Unduh CV", hubungi: "Hubungi saya",
    judulTentang: "Tentang saya", judulSkill: "Software",
    bio: "Saya mahasiswa Teknik Industri dengan minat pada perencanaan produksi dan pengendalian persediaan (PPIC). Saya terbiasa mengelola data dan dokumen secara sistematis, berkoordinasi lintas tim, dan aktif di organisasi serta kepanitiaan kampus. Saat ini saya mencari kesempatan magang untuk menerapkan sekaligus memperdalam ilmu tersebut.",
    judulPengalaman: "Pengalaman", judulProyek: "Proyek", judulCv: "Curriculum vitae",
    cvKosong: "CV belum diunggah.", emailKosong: "[ISI di data.js]", gambarKosong: "Gambar proyek",
    fotoKosong: "Foto kamu",
    ajakan: "Tertarik bekerja sama? Hubungi saya", ajakanIsi: "Saya terbuka untuk peluang magang dan kolaborasi."
  },
  en: {
    judulBesar: "portfolio", jurusan: "Industrial Engineering",
    menuBeranda: "Home", menuTentang: "About", menuPengalaman: "Experience",
    menuProyek: "Projects", menuCv: "CV", menuKontak: "Contact",
    pengantar: "Industrial Engineering student at Universitas Sultan Ageng Tirtayasa, looking for a PPIC internship.",
    unduhCv: "Download CV", hubungi: "Contact me",
    judulTentang: "About me", judulSkill: "Software",
    bio: "I am an Industrial Engineering student interested in production planning and inventory control (PPIC). I am used to managing data and documents systematically, coordinating across teams, and taking active roles in campus organizations and committees. I am currently looking for an internship to apply and deepen these skills.",
    judulPengalaman: "Experience", judulProyek: "Projects", judulCv: "Curriculum vitae",
    cvKosong: "The CV has not been uploaded yet.", emailKosong: "[FILL IN in data.js]", gambarKosong: "Project image",
    fotoKosong: "Your photo",
    ajakan: "Interested in working together? Contact me", ajakanIsi: "I am open to internships and collaboration."
  }
};
