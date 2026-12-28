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
  instagram: "https://www.instagram.com/rzkycum_?igsi=MWJwNWc1NndqbnR6Zw%3D%3D&utm_source=qr",    // contoh: "https://www.instagram.com/namakamu"
  youtube: "https://youtube.com/@rizkyapriyanto05"
};

/* 2. Angka ringkasan di Beranda sekarang dihitung otomatis dari daftar di bawah. */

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
  "Time Management",
  "Attention to Detail",
  "Public Speaking"
];

/* 5. Pengalaman. Satu blok { ... } = satu baris.
      kelompok: "organisasi", "kerja", "kegiatan", "lomba", atau "praktikum".
      foto: taruh file dengan nama yang tertulis di sini. Hanya foto yang filenya
      ADA yang tampil. Foto pertama jadi foto di kartu.
      tantangan dan solusi: boleh dihapus kalau memang tidak ada ceritanya.
      URUTAN blok di sini = urutan kartu di website. Posisi ke-1, 4, 5, 8, 9
      tampil sebagai kartu besar. */
const PENGALAMAN = [
  {
    kelompok: "kerja",
    judul: { id: "Praktik Kerja Lapangan, Krakatau Tirta Industri",
             en: "Field Work Practice, Krakatau Tirta Industri" },
    waktu: { id: "Januari - Februari 2024",
             en: "January - February 2024" },
    ket:   { id: "Mendigitalisasi lebih dari 100 dokumen fisik, mengelola persediaan perlengkapan kantor dengan pengecekan stok rutin, dan merapikan arsip fisik. Juga mencatat pengeluaran divisi dari nota ke Excel, mendokumentasikan kegiatan perusahaan, dan mengedit hasilnya di Canva.",
             en: "Digitized more than 100 physical documents, managed office supply inventory with routine stock checks, and organized physical archives. Also recorded division expenses from receipts into Excel, documented company activities, and edited the results in Canva." },
    tantangan: { id: "Beberapa tugas sering datang bersamaan: mencatat pengeluaran divisi dari nota ke Excel, sekaligus mendokumentasikan kegiatan perusahaan.",
                 en: "Several tasks often arrived at once: recording division expenses from receipts into Excel while also documenting company activities." },
    solusi: { id: "Mengatur jadwal dan mendahulukan yang paling mendesak, baru lanjut ke tugas berikutnya.",
              en: "Scheduled the work and handled the most urgent task first before moving to the next." },
    foto:  ["pkl-1.jpg", "pkl-2.jpg", "pkl-3.jpg", "pkl-4.jpg", "pkl-5.jpg", "pkl-6.jpg", "pkl-7.jpg", "pkl-8.jpg", "pkl-9.jpg", "pkl-10.jpg", "pkl-11.jpg"]
  },
  {
    kelompok: "organisasi",
    judul: { id: "Industrial Engineering Development and Studies (IDS)",
             en: "Industrial Engineering Development and Studies (IDS)" },
    peran: { id: "Anggota, Strategic Research and Innovation",
             en: "Member, Strategic Research and Innovation" },
    waktu: { id: "Desember 2026 - Sekarang",
             en: "December 2026 - Present" },
    ket:   { id: "Melakukan kajian keilmuan Teknik Industri, mengembangkan wawasan akademik, dan mendorong lahirnya gagasan serta inovasi lewat diskusi, kajian, dan pengembangan ilmu.",
             en: "Study Industrial Engineering topics, broaden academic insight, and encourage new ideas and innovation through discussion, study, and knowledge development." },
    foto:  ["ids-1.jpg", "ids-2.jpg", "ids-3.jpg", "ids-4.jpg"]
  },
  {
    kelompok: "organisasi",
    judul: { id: "Kabinet Pragati, Fakultas Teknik Untirta",
             en: "Pragati Cabinet, Faculty of Engineering, Untirta" },
    peran: { id: "Anggota, Departemen Internal",
             en: "Member, Internal Department" },
    waktu: { id: "Oktober 2026 - Sekarang",
             en: "October 2026 - Present" },
    ket:   { id: "Berperan dalam pengembangan kapasitas pemandu, pembinaan kedekatan dan kekompakan tim, serta penegakan kedisiplinan dalam pelaksanaan kegiatan, sehingga tercipta lingkungan kerja yang suportif dan profesional.",
             en: "Help develop facilitator capacity, build team closeness and cohesion, and uphold discipline during activities to create a supportive and professional working environment." },
    foto:  ["pragati-1.jpg", "pragati-2.jpg", "pragati-3.jpg", "pragati-4.jpg"]
  },
  {
    kelompok: "lomba",
    judul: { id: "DEFINE Business Plan Competition (13th EFFECT, ECOFINSC FEB UNDIP)",
             en: "DEFINE Business Plan Competition (13th EFFECT, ECOFINSC FEB UNDIP)" },
    peran: { id: "CTO, Tim Orion Pax",
             en: "CTO, Team Orion Pax" },
    waktu: { id: "Juli 2026",
             en: "July 2026" },
    hasil: { id: "Semifinalis",
             en: "Semifinalist" },
    ket:   { id: "Bersama tim mengembangkan AERIS (Algae Emission Reduction Intelligent System), konsep reduksi emisi CO2 industri di Cilegon berbasis fotobioreaktor mikroalga dan platform digital yang melibatkan warga sekitar sebagai operator mitra. Saya menangani platform digital dan integrasi sensor IoT. AERIS adalah konsep untuk lomba, bukan usaha yang sudah berjalan.",
             en: "With my team, developed AERIS (Algae Emission Reduction Intelligent System), a concept to reduce industrial CO2 emissions in Cilegon using microalgae photobioreactors and a digital platform that involves local residents as partner operators. I handled the digital platform and IoT sensor integration. AERIS is a competition concept, not an operating business." },
    tantangan: { id: "Menekan emisi CO2 industri di Cilegon.",
                 en: "Reducing industrial CO2 emissions in Cilegon." },
    solusi: { id: "Konsep AERIS, fotobioreaktor mikroalga dengan platform digital yang melibatkan warga.",
              en: "The AERIS concept: microalgae photobioreactors with a digital platform that involves residents." },
    foto:  ["define-1.jpg", "define-2.jpg", "define-3.jpg", "define-4.jpg"]
  },
  {
    kelompok: "kegiatan",
    judul: { id: "Gathering HMTI 2025",
             en: "Gathering HMTI 2025" },
    peran: { id: "Peserta, dinyatakan lulus",
             en: "Participant, passed" },
    waktu: { id: "Mei - Juli 2026",
             en: "May - July 2026" },
    ket:   { id: "Mengikuti sesi FGD interaktif, permainan, dan penugasan berupa makalah dan kajian. Kegiatan ini membangun rasa peduli dan kekeluargaan antar mahasiswa Teknik Industri serta menanamkan kedisiplinan.",
             en: "Joined interactive FGD sessions, games, and assignments including papers and studies. The program builds care and kinship among Industrial Engineering students and instills discipline." },
    tantangan: { id: "Membangun kekompakan dan kepedulian dalam satu angkatan yang besar, sambil tetap menyeimbangkan waktu dengan tiga praktikum dan laporannya.",
                 en: "Building cohesion and care within a large cohort while balancing three lab practicums and their reports." },
    solusi: { id: "Terbuka saat butuh bantuan, meneruskan kendala teman ke penanggung jawab angkatan, saling mem-back up teman yang kekurangan atau kesulitan, serta disiplin dalam mengatur prioritas.",
              en: "Spoke up when help was needed, passed friends' problems on to the cohort coordinator, backed each other up, and stayed disciplined about priorities." },
    foto:  ["gathering-1.jpg", "gathering-2.jpg", "gathering-3.jpg", "gathering-4.jpg", "gathering-5.jpg", "gathering-6.jpg", "gathering-7.jpg", "gathering-8.jpg", "gathering-9.jpg", "gathering-10.jpg", "gathering-11.jpg", "gathering-12.jpg", "gathering-13.jpg", "gathering-14.jpg", "gathering-15.jpg", "gathering-16.jpg", "gathering-17.jpg", "gathering-18.jpg"]
  },
  {
    kelompok: "kegiatan",
    judul: { id: "HMTI Trainee Program",
             en: "HMTI Trainee Program" },
    peran: { id: "Peserta trainee, Departemen Kaderisasi",
             en: "Trainee, Cadre Development Department" },
    waktu: { id: "Agustus 2026",
             en: "August 2026" },
    ket:   { id: "Lanjutan dari Gathering HMTI yang melatih peserta menjadi kader dengan memerankan fungsi sebuah departemen, sebagai gambaran kecil kegiatan di HMTI. Mendapat pelatihan gaya kepemimpinan dan sesi FGD, serta menjadi koordinator logistik FGD program Leadership Development.",
             en: "A follow-up to Gathering HMTI that prepares participants as cadres by acting out the functions of a department, a small picture of HMTI's work. Received leadership style training and FGD sessions, and served as logistics coordinator for the Leadership Development FGD." },
    tantangan: { id: "Berperan sebagai anggota Departemen Kaderisasi dan mengembangkan program kerja agar terlaksana dengan baik serta lebih bermanfaat.",
                 en: "Acting as a member of the Cadre Development Department and improving its programs so they ran well and were more useful." },
    solusi: { id: "Belajar dari pelaksanaan sebelumnya, memanfaatkan pembekalan dan studi kasus, serta menjaga kedisiplinan.",
              en: "Learned from earlier runs, made use of briefings and case studies, and stayed disciplined." },
    foto:  ["trainee-1.jpg", "trainee-2.jpg", "trainee-3.jpg", "trainee-4.jpg", "trainee-5.jpg"]
  },
  {
    kelompok: "kegiatan",
    judul: { id: "PPLKMM (Pelatihan Pemandu LKMM)",
             en: "PPLKMM (LKMM Facilitator Training)" },
    peran: { id: "Peserta, dinyatakan lulus",
             en: "Participant, passed" },
    waktu: { id: "Juli 2026",
             en: "July 2026" },
    ket:   { id: "Pelatihan khusus pemandu yang menyiapkan peserta untuk memandu sesi LKMM bagi mahasiswa lain. Terdiri dari sesi materi tentang cara menyampaikan materi secara jelas dan aktif, lalu simulasi memandu sesi.",
             en: "Training that prepares participants to facilitate LKMM sessions for other students: lessons on delivering material clearly and actively, followed by facilitation simulations." },
    foto:  ["pplkmm-1.jpg", "pplkmm-2.jpg", "pplkmm-3.jpg", "pplkmm-4.jpg"]
  },
  {
    kelompok: "kegiatan",
    judul: { id: "Ramadan di Kampus (RDK) Untirta 1447 H",
             en: "Ramadan on Campus (RDK) Untirta 1447 H" },
    peran: { id: "Panitia, Divisi Humas",
             en: "Committee, Public Relations Division" },
    waktu: { id: "Maret - April 2026",
             en: "March - April 2026" },
    ket:   { id: "Berkoordinasi secara formal dengan pemateri, menjalin kemitraan dengan media partner untuk memperluas publikasi, serta menyusun dan mempresentasikan proposal sponsor.",
             en: "Coordinated formally with speakers, built media partnerships to widen publicity, and prepared and presented sponsorship proposals." },
    foto:  ["rdk-1.jpg", "rdk-2.jpg", "rdk-3.jpg", "rdk-4.jpg"]
  },
  {
    kelompok: "kegiatan",
    judul: { id: "Untirta Islamic Fair 2026",
             en: "Untirta Islamic Fair 2026" },
    peran: { id: "Panitia, Divisi Humas",
             en: "Committee, Public Relations Division" },
    waktu: { id: "Juli - September 2026 (acara 5-20 September 2026)",
             en: "July - September 2026 (event held 5-20 September 2026)" },
    ket:   { id: "Menjaga komunikasi langsung dengan sponsor dan mengoordinasikan kebutuhan mereka agar kemitraan saling menguntungkan, serta menjadi operator lomba.",
             en: "Maintained direct communication with sponsors and coordinated their needs for a mutually beneficial partnership, and served as competition operator." },
    foto:  ["uif-1.jpg", "uif-2.jpg", "uif-3.jpg", "uif-4.jpg"]
  },
  {
    kelompok: "kegiatan",
    judul: { id: "Ergoclub (Lab Rekayasa Sistem Kerja dan Ergonomi, RSK&E Untirta)",
             en: "Ergoclub (Work System Engineering and Ergonomics Lab, RSK&E Untirta)" },
    peran: { id: "Peserta, Shift 3",
             en: "Participant, Shift 3" },
    waktu: { id: "Oktober 2026",
             en: "October 2026" },
    hasil: { id: "Juara 1 di Shift 3",
             en: "1st place in Shift 3" },
    ket:   { id: "Menerima materi K3, lalu menyelesaikan studi kasus keselamatan kerja dengan metode HAZOP, mencakup solusi, standar yang relevan, dan mitigasi.",
             en: "Received occupational health and safety material, then solved a work safety case study using the HAZOP method, covering solutions, relevant standards, and mitigation." },
    tantangan: { id: "Studi kasus keselamatan kerja.",
                 en: "A work safety case study." },
    solusi: { id: "Analisis HAZOP, lengkap dengan standar dan mitigasinya.",
              en: "A HAZOP analysis, complete with standards and mitigation." },
    foto:  ["ergoclub-1.jpg", "ergoclub-2.jpg", "ergoclub-3.jpg", "ergoclub-4.jpg", "ergoclub-5.jpg"]
  },
  {
    kelompok: "lomba",
    judul: { id: "Banten Energy Transition Festival (BETF) 2026, Essay Competition (SRE Untirta)",
             en: "Banten Energy Transition Festival (BETF) 2026, Essay Competition (SRE Untirta)" },
    peran: { id: "Peserta, individu",
             en: "Participant, individual" },
    waktu: { id: "Oktober - November 2026",
             en: "October - November 2026" },
    hasil: { id: "Peserta",
             en: "Participant" },
    ket:   { id: "Menulis esai berjudul “Biomassa Kerakyatan Berpagar” pada subtema Community Empowerment in Low Carbon Development, tema “Local in Action to Net Zero Emission”. Esai mengusulkan model pasokan biomassa berbasis desa yang transparan dan adil dengan tiga pagar pengaman (lahan, transparansi, serta manfaat dan jalur keluar), berangkat dari kajian program biomassa di Cinangka, Serang, dan pelajaran dari Sri Lanka.",
             en: "Wrote an essay titled “Biomassa Kerakyatan Berpagar” under the subtheme Community Empowerment in Low Carbon Development, theme “Local in Action to Net Zero Emission”. It proposes a transparent and fair village-based biomass supply model with three safeguards (land, transparency, and benefits and exit paths), drawing on a study of a biomass program in Cinangka, Serang, and lessons from Sri Lanka." },
    tantangan: { id: "Pasokan biomassa desa yang transparan dan adil.",
                 en: "A transparent and fair village biomass supply." },
    solusi: { id: "Tiga pagar pengaman: lahan, transparansi, serta manfaat dan jalur keluar.",
              en: "Three safeguards: land, transparency, and benefits and exit paths." },
    foto:  ["betf-1.jpg", "betf-2.jpg", "betf-3.jpg", "betf-4.jpg"]
  },


  /* OSIS dinonaktifkan dulu. Untuk menampilkan: hapus baris pembuka dan penutup komentar di bawah.
  {
    kelompok: "organisasi",
    judul: { id: "OSIS SMK Darus Syifa Cilegon",
             en: "Student Council, SMK Darus Syifa Cilegon" },
    peran: { id: "Ketua OSIS",
             en: "Student Council President" },
    waktu: { id: "November 2023 - Desember 2024",
             en: "November 2023 - December 2024" },
    ket:   { id: "Meluncurkan program “Jumat Religius” yang dirotasi untuk kelas 10-12, memimpin acara sekolah seperti lomba antar kelas dan perayaan Kemerdekaan, mengadakan senam bersama, serta membimbing dan mengevaluasi seluruh departemen OSIS.",
             en: "Launched the “Religious Friday” program rotating across grades 10-12, led school events such as inter-class competitions and Independence Day celebrations, held group exercise sessions, and guided and evaluated all council departments." },
    foto:  ["osis-1.jpg", "osis-2.jpg", "osis-3.jpg", "osis-4.jpg"]
  }
  */
];

/* 6. Proyek. Satu blok { ... } = satu kartu. Urutannya = urutan di website.
      Foto: simpan di dokumentasi/<nama>/<nama>-1.jpg, -2, -3, dan seterusnya
      (boleh .jpg, .jpeg, atau .png). Foto nomor 1 jadi gambar kartu.
      peran, waktu, alat, hasil: boleh dihapus kalau tidak ada. */
const PROYEK = [
  {
    judul: { id: "Urban Mycelium: Sistem Logistik Bawah Tanah Otonom dan Grid Energi Biomimikri untuk Revolusi Ibu Kota Nusantara Negatif Karbon",
             en: "Urban Mycelium: An Autonomous Underground Logistics System and Biomimetic Energy Grid for a Carbon-Negative Nusantara Capital" },
    peran: { id: "Ketua tim PKM-GFT (5 mahasiswa, 1 dosen pendamping)",
             en: "PKM-GFT team leader (5 students, 1 faculty advisor)" },
    waktu: { id: "2026", en: "2026" },
    hasil: { id: "Lolos seleksi universitas, tidak lolos seleksi nasional",
             en: "Passed the university selection, did not pass the national selection" },
    ket:   { id: "Gagasan sistem logistik bawah tanah otonom untuk Ibu Kota Nusantara yang terinspirasi jaringan miselium jamur, untuk mengurangi kemacetan logistik, emisi, dan beban jalan permukaan sambil menjaga area hijau IKN. Gagasan awalnya berasal dari seorang anggota tim angkatan 2023, lalu kami kembangkan bersama. Sebagai ketua tim PKM-GFT 2026 (5 mahasiswa dan 1 dosen pendamping), saya mengoordinasikan pembagian tugas, mengurus administrasi dan berkas, ikut menulis bagian pendahuluan, serta memeriksa isi, ketikan, tabel, dan format naskah. Proposal lolos seleksi tingkat jurusan, fakultas, dan universitas, lalu diunggah ke Simbelmawa, tetapi tidak lolos seleksi nasional.",
             en: "A concept for an autonomous underground logistics system for Indonesia's new capital (IKN), inspired by fungal mycelium networks, to reduce logistics congestion, emissions, and the load on surface roads while preserving IKN's green areas. The initial idea came from a team member from the 2023 cohort, and we developed it together. As leader of the 2026 PKM-GFT team (5 students and 1 faculty advisor), I coordinated task division, handled administration and documents, helped write the introduction, and checked the manuscript's content, typos, tables, and formatting. The proposal passed the department, faculty, and university selections and was submitted through Simbelmawa, but did not pass the national selection." },
    foto:  ["pkm-1.jpg"]
  },
  {
    judul: { id: "Gambar Teknik dan Tata Letak Ruang Kerja UD. Muncul Indah",
             en: "Technical Drawings and Workspace Layout of UD. Muncul Indah" },
    peran: { id: "Modul 1-5 individu, tugas besar berkelompok",
             en: "Modules 1-5 individually, final project in a group" },
    waktu: { id: "Oktober - November 2025", en: "October - November 2025" },
    alat:  { id: "AutoCAD", en: "AutoCAD" },
    ket:   { id: "Rangkaian gambar teknik 2D hingga model 3D di AutoCAD untuk melatih keterampilan menggambar, dengan studi kasus perusahaan pengolahan kayu UD. Muncul Indah di Cilegon. Modul 1-5 saya kerjakan secara individu, lalu tugas besar dikerjakan berkelompok. Di tugas besar, saya menggambar mesin kecil dan mesin besar serta tata letak ruang kerja, dan ikut survei lokasi untuk mengukur langsung. Praktikum berlangsung Oktober - November 2025.",
             en: "A series of 2D technical drawings and 3D models in AutoCAD built to develop drafting skills, with a case study on the wood-processing company UD. Muncul Indah in Cilegon. I completed modules 1-5 individually, then worked on a group final project. In it, I drew small and large machines and the workspace layout, and joined the site survey to take measurements on location. The practicum ran from October to November 2025." },
    foto:  ["gambarteknik-1.jpg"]
  },
  {
    judul: { id: "BoldeskHolder", en: "BoldeskHolder" },
    peran: { id: "Desain produk, pengukuran dimensi, dan pengoperasian alat",
             en: "Product design, dimensional measurement, and equipment operation" },
    waktu: { id: "Mei 2026", en: "May 2026" },
    alat:  { id: "AutoCAD, Microsoft Visio, bor tangan, CNC router, 3D printer",
             en: "AutoCAD, Microsoft Visio, handheld drill, CNC router, 3D printer" },
    hasil: { id: "Produk jadi, dipamerkan di pameran", en: "Finished product, shown at an expo" },
    ket:   { id: "Dudukan HP multifungsi untuk meja, yang menahan HP dalam posisi landscape maupun portrait sehingga tidak perlu dipegang saat dipakai lama, dilengkapi lubang penyimpan pensil dan pulpen serta cermin bulat. Produk ini dibuat pada Mei 2026 sebagai proyek akhir praktikum proses manufaktur, setelah modul 1-5 yang melatih pembuatan peta kerja dan laporan. Dalam kelompok, saya bertanggung jawab pada desain produk, pengukuran dimensi, dan pengoperasian alat, memakai AutoCAD, Microsoft Visio, bor tangan, CNC router, dan 3D printer. Hasilnya produk jadi yang dipamerkan di pameran pada bulan yang sama, tempat kami menjelaskan proses dan bahan kepada pengunjung.",
             en: "A multifunctional desk phone stand that holds a phone in landscape or portrait so users don't have to hold it during long use, with holes for pencils and pens and a round mirror. It was made in May 2026 as the final project of the manufacturing processes practicum, after modules 1-5, which trained me to make process charts and reports. In a group, I was responsible for product design, dimensional measurements, and operating the equipment, using AutoCAD, Microsoft Visio, a handheld drill, a CNC router, and a 3D printer. The result was a finished product shown at an expo the same month, where we explained the process and materials to visitors." },
    foto:  ["boldesk-1.jpg"]
  }
];

/* 7. Teks tetap dalam dua bahasa */
const TEKS = {
  id: {
    judulBesar: "portofolio", jurusan: "Teknik Industri",
    menuBeranda: "Beranda", menuTentang: "Tentang", menuPengalaman: "Pengalaman",
    menuProyek: "Proyek", menuCv: "CV", menuKontak: "Kontak",
    pengantar: "Mahasiswa Teknik Industri Universitas Sultan Ageng Tirtayasa, mencari kesempatan magang di bidang PPIC.",
    unduhCv: "Unduh CV", hubungi: "Hubungi saya",
    judulTentang: "Tentang saya", judulSkill: "Software",
    bio: "Saya Muhamad Rizky Apriyanto, mahasiswa Teknik Industri Universitas Sultan Ageng Tirtayasa yang tertarik pada perencanaan produksi, pengendalian persediaan, pengendalian kualitas, dan keselamatan kerja. Saya senang belajar lewat praktik: mulai dari membuat produk dari desain sampai jadi pada praktikum manufaktur, menyelesaikan studi kasus keselamatan kerja dengan metode HAZOP, hingga mengembangkan ide bisnis berbasis lingkungan yang menembus semifinal DEFINE Business Plan Competition. Di luar kuliah, saya aktif dalam kajian akademik di IDS, mengikuti pelatihan kepemimpinan LKMM hingga tingkat pemandu, dan terlibat dalam kepanitiaan kampus. Saya terbuka untuk kesempatan belajar dan berkolaborasi di bidang industri.",
    judulPengalaman: "Pengalaman", semua: "Semua", organisasi: "Organisasi", kegiatan: "Kegiatan", lomba: "Lomba", kerja: "Pengalaman kerja", praktikum: "Praktikum",
    peran: "Peran", waktu: "Waktu", hasil: "Hasil", alat: "Alat", tantangan: "Tantangan", solusi: "Solusi",
    fotoKe: "Foto", dari: "dari", sebelum: "Foto sebelumnya", sesudah: "Foto berikutnya", tutup: "Tutup", judulProyek: "Proyek", judulCv: "Curriculum vitae",
    cvKosong: "CV belum diunggah.", emailKosong: "[ISI di data.js]", gambarKosong: "Gambar proyek",
    fotoKosong: "Foto kamu",
    ajakan: "Tertarik bekerja sama? Hubungi saya", ajakanIsi: "Saya terbuka untuk magang, kolaborasi, dan belajar hal baru.",
    kalimatId: "Peluang baru menuju pengalaman yang lebih baik"
  },
  en: {
    judulBesar: "portfolio", jurusan: "Industrial Engineering",
    menuBeranda: "Home", menuTentang: "About", menuPengalaman: "Experience",
    menuProyek: "Projects", menuCv: "CV", menuKontak: "Contact",
    pengantar: "Industrial Engineering student at Universitas Sultan Ageng Tirtayasa, looking for a PPIC internship.",
    unduhCv: "Download CV", hubungi: "Contact me",
    judulTentang: "About me", judulSkill: "Software",
    bio: "I am Muhamad Rizky Apriyanto, an Industrial Engineering student at Universitas Sultan Ageng Tirtayasa interested in production planning, inventory control, quality control, and occupational safety. I enjoy learning by doing: making a product from design to finished item in a manufacturing practicum, solving a work safety case study with the HAZOP method, and developing an environmental business idea that reached the semifinal of the DEFINE Business Plan Competition. Outside class, I take part in academic study at IDS, completed LKMM leadership training up to facilitator level, and serve on campus committees. I am open to opportunities to learn and collaborate in industry.",
    judulPengalaman: "Experience", semua: "All", organisasi: "Organizations", kegiatan: "Activities", lomba: "Competitions", kerja: "Work experience", praktikum: "Practicums",
    peran: "Role", waktu: "Period", hasil: "Result", alat: "Tools", tantangan: "Challenge", solusi: "Solution",
    fotoKe: "Photo", dari: "of", sebelum: "Previous photo", sesudah: "Next photo", tutup: "Close", judulProyek: "Projects", judulCv: "Curriculum vitae",
    cvKosong: "The CV has not been uploaded yet.", emailKosong: "[FILL IN in data.js]", gambarKosong: "Project image",
    fotoKosong: "Your photo",
    ajakan: "Interested in working together? Contact me", ajakanIsi: "I am open to internships, collaboration, and learning new things.",
    kalimatId: "New opportunities toward better experiences"
  }
};
const SERTIFIKAT = [
  { id: "Semifinalis, DEFINE Business Plan Competition (EFFECT ke-13)", en: "Semifinalist, DEFINE Business Plan Competition (13th EFFECT)" },
  { id: "Pelatihan Karya Tulis Ilmiah", en: "Scientific Writing Training" },
  { id: "Panitia (Divisi Hubungan Masyarakat), Ramadan di Kampus (RDK) Untirta 1447 H", en: "Committee Member (Public Relations Division), Ramadan di Kampus (RDK) Untirta 1447 H" },
  { id: "Panitia (Divisi Hubungan Masyarakat), Untirta Islamic Fair 2026", en: "Committee Member (Public Relations Division), Untirta Islamic Fair 2026" },
  { id: "Peserta Trainee (Departemen Kaderisasi), HMTI Trainee Program 2025", en: "Trainee Participant (Cadreship Department), HMTI Trainee Program 2025" },
  { id: "Peserta, Gathering HMTI 2025", en: "Participant, HMTI Gathering 2025" },
  { id: "Lulus, Pelatihan Pemandu LKMM (PPLKMM) 2026", en: "Graduate, LKMM Facilitator Training (PPLKMM) 2026" },
  { id: "Peserta, Latihan Keterampilan Manajemen Mahasiswa (LKMM) Tingkat Dasar 2026", en: "Participant, Student Management Skills Training (LKMM) Basic Level 2026" },
  { id: "Peserta, Latihan Keterampilan Manajemen Mahasiswa (LKMM) Pra-Dasar 2025", en: "Participant, Student Management Skills Training (LKMM) Pre-Basic Level 2025" },
  { id: "Peserta, Banten Energy Transition Festival (BETF) 2026", en: "Participant, Banten Energy Transition Festival (BETF) 2026" }
];

/* 8. Highlight (ID card gantung). Satu blok { ... } = satu kartu, urutannya sesuai di sini.
   Foto: buat folder "highlight", isi highlight-1.jpg, highlight-2.jpg, dan seterusnya (posisi tegak).
   Kalau peran / waktu / ket masih "" (kosong), bagian itu tidak ditampilkan. */
const HIGHLIGHT = [
 {
    judul: { id: "Jalur kepemimpinan", en: "Leadership path" },
    peran: { id: "Ketua OSIS, lalu peserta pembinaan kader", en: "Student council president, then cadre training participant" },
    waktu: { id: "2023 - 2026", en: "2023 - 2026" },
    ket:   {
      id: "Menjabat Ketua OSIS SMK Darus Syifa Cilegon (November 2023 - Desember 2024), lalu belajar lagi dari dasar lewat pembinaan kader HMTI (Gathering dan Trainee Program) serta rangkaian LKMM hingga pelatihan pemandu (PPLKMM). Dari memimpin, saya belajar memandu.",
      en: "Served as student council (OSIS) president at SMK Darus Syifa Cilegon (November 2023 - December 2024), then started again from the basics through HMTI cadre development (Gathering and Trainee Program) and the LKMM series up to facilitator training (PPLKMM). From leading, I learned to guide others."
    },
    foto: "highlight/highlight-1.jpg",
    posisi: "20%"
  },
  {
    judul: { id: "Gagasan untuk lingkungan dan energi", en: "Ideas for environment and energy" },
    peran: { id: "CTO tim lomba, ketua tim PKM-GFT, dan penulis esai", en: "Competition team CTO, PKM-GFT team leader, and essay writer" },
    waktu: { id: "2026", en: "2026" },
    ket:   {
      id: "Tiga karya bertema lingkungan dan energi: AERIS (semifinalis DEFINE, sebagai CTO), Urban Mycelium (PKM-GFT, sebagai ketua tim, lolos seleksi tingkat universitas), dan esai biomassa untuk BETF 2026. Ketiganya berangkat dari minat yang sama pada solusi ramah lingkungan.",
      en: "Three works on environment and energy: AERIS (DEFINE semifinalist, as CTO), Urban Mycelium (PKM-GFT, as team leader, passed the university-level selection), and a biomass essay for BETF 2026. All three come from the same interest in environmentally friendly solutions."
    },
    foto: "highlight/highlight-2.jpg"
  },
  {
    judul: { id: "Dari ide ke benda nyata", en: "From idea to real object" },
    peran: { id: "Praktikan Proses Manufaktur dan perancang produk dalam kelompok", en: "Manufacturing Process lab student and product designer in a group" },
    waktu: { id: "Feb - Mei 2026", en: "Feb - May 2026" },
    ket:   {
      id: "BoldeskHolder, dudukan HP multifungsi, dirancang di AutoCAD lalu dibuat dengan CNC router dan 3D printer. Saya belajar bahwa mewujudkan desain menjadi produk butuh kerja sama tim, komunikasi yang jelas, dan ketelitian mengukur sebelum membuat. Di expo, kami juga belajar menjelaskan alur pembuatan dan bahannya secara sederhana kepada pengunjung dari berbagai latar belakang.",
      en: "BoldeskHolder, a multifunction phone stand, was designed in AutoCAD and made with a CNC router and a 3D printer. I learned that turning a design into a product takes teamwork, clear communication, and careful measurement before making anything. At the expo, we also learned to explain the process and materials simply to visitors from different backgrounds."
    },
    foto: "highlight/highlight-3.jpg"
  },
  {
    judul: { id: "Keselamatan kerja dan ergonomi", en: "Work safety and ergonomics" },
    peran: { id: "Praktikan Ergonomi dan peserta Ergoclub", en: "Ergonomics lab student and Ergoclub participant" },
    waktu: { id: "2026", en: "2026" },
    ket:   {
      id: "Belajar mengukur beban kerja dan lingkungan kerja fisik, lalu bersama kelompok merancang ulang stasiun kerja perakitan di CATIA, dengan skor RULA pada simulasi turun dari 6 ke 3. Bagian saya mencakup tata letak, meja, kursi, dan manekin kondisi eksisting, serta bab pendahuluan dan perapian laporan. Di Ergoclub, saya menyelesaikan studi kasus K3 dengan metode HAZOP dan meraih juara 1 di Shift 3.",
      en: "Learned to measure workload and the physical work environment, then redesigned an assembly workstation in CATIA with my group, lowering the simulated RULA score from 6 to 3. My part covered the layout, table, chair, and manikin for the existing condition, plus the introduction chapter and report editing. At Ergoclub, I solved a safety case study using HAZOP and won first place in Shift 3."
    },
    foto: "highlight/highlight-4.jpg"
  }
];