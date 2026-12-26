/* =========================================================
   SCRIPT.JS: perilaku (apa yang terjadi saat diklik)
   ========================================================= */

const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (pilih) => document.querySelector(pilih);
const semua = (pilih) => document.querySelectorAll(pilih);
let bahasa = "id";
try { bahasa = localStorage.getItem("bahasa") === "en" ? "en" : "id"; } catch (e) {}

/* Membuat elemen HTML baru: buat("p", "kelas", "teks") */
function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}
function gambar(sumber, alt) {
  const img = buat("img");
  img.src = sumber;
  img.alt = alt;
  return img;
}
function kartu(judul, ket) {
  const li = buat("li", "kartu");
  li.append(buat("h4", "", judul), buat("p", "", ket));
  return li;
}

/* ---------- Kartu foto Beranda dan ID card ---------- */
const PETUNJUK = {
  id: { foto: "Tap foto untuk membalik", id: "Tarik kartunya, atau tap untuk membalik", balik: "Balik kartu" },
  en: { foto: "Tap the photo to flip", id: "Drag the card, or tap to flip it", balik: "Flip card" }
};

function tulisFoto(t) {
  const nama = "Muhamad Rizky Apriyanto";
  const isi = (el, sumber) => el.replaceChildren(sumber ? gambar(sumber, nama) : t.fotoKosong);
  isi($("#foto"), PROFIL.foto);
  isi($("#foto-tentang"), PROFIL.fotoTentang);

  /* Sisi belakang: foto-2.jpg. Kalau belum ada, foto pertama versi hitam-putih. */
  if (PROFIL.foto) {
    const dua = gambar(PROFIL.foto2 || "foto-2.jpg", "");
    dua.onerror = () => { dua.onerror = null; dua.src = PROFIL.foto; dua.classList.add("abu"); };
    $("#foto-balik").replaceChildren(dua);
  } else {
    $("#foto-balik").replaceChildren("foto-2.jpg");
  }
  $("#kalimat-id").textContent = t.kalimatId;
  $("#email-id").textContent = PROFIL.email;
  $("#balik-foto").setAttribute("aria-label", PETUNJUK[bahasa].balik);
  $("#kartu-id").setAttribute("aria-label", PETUNJUK[bahasa].balik + ": ID card " + nama);
}

function balikkan(tombol) {
  tombol.setAttribute("aria-pressed", tombol.getAttribute("aria-pressed") !== "true");
}


/* Angka di Beranda dihitung dari data.js, jadi selalu sesuai dengan daftarnya */
function hitungRingkasan() {
  return [
    { nilai: PENGALAMAN.length, akhiran: "", label: { id: "Pengalaman", en: "Experiences" } },
    { nilai: PENGALAMAN.filter((p) => p.kelompok === "lomba").length, akhiran: "", label: { id: "Lomba", en: "Competitions" } },
    { nilai: SKILL.length, akhiran: "", label: { id: "Software", en: "Software" } }
  ];
}

/* Ikon di kartu kontak, diambil dari filemu: email, linkedin, instagram, youtube.
   Dicari yang .svg dulu, kalau tidak ada baru .png. Warnanya asli dari file. */
function pasangIkonKontak() {
  semua("#daftar-kontak li").forEach((li) => {
    const nama = li.querySelector("h4").textContent.toLowerCase();
    const kotak = buat("span", "ikon-kontak");
    li.prepend(kotak);
    const img = gambar(`${nama}.svg`, "");
    img.onload = () => kotak.append(img);
    img.onerror = () => { img.onerror = null; img.src = `${nama}.png`; };
  });
}

/* Teks pendek untuk link: "https://youtube.com/@nama?si=..." jadi "@nama" */
function namaAkun(link) {
  const bagian = link.split("?")[0].replace(/\/+$/, "").split("/").pop();
  return /instagram/.test(link) ? "@" + bagian : bagian;
}

/* Putaran ID card. "derajat" 0 = depan, 180 = belakang. Kartu, pengait, dan tali digerakkan bersama. */
let derajat = 0, animasiPutar = 0;

function gambarPutar(d) {
  derajat = d;
  $("#kartu-id .putar").style.transform = `rotateY(${d}deg)`;
  $("#pengait").style.transform = `perspective(600px) rotateY(${d}deg)`;
  if (typeof gambarTali === "function") gambarTali();
}

function putarKartu() {
  const kartuId = $("#kartu-id");
  balikkan(kartuId);
  const tujuan = kartuId.getAttribute("aria-pressed") === "true" ? 180 : 0;
  const asal = derajat, mulai = performance.now();
  cancelAnimationFrame(animasiPutar);
  if (kurangiGerak) return gambarPutar(tujuan);
  const langkah = (waktu) => {
    const x = Math.min(1, Math.max(0, (waktu - mulai) / 750));
    const pegas = 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);   // sedikit kebablasan lalu kembali
    gambarPutar(asal + (tujuan - asal) * pegas);
    if (x < 1) animasiPutar = requestAnimationFrame(langkah);
  };
  animasiPutar = requestAnimationFrame(langkah);
}

/* ---------- 1. Menulis semua isi sesuai bahasa ---------- */
function tulisIsi() {
  const t = TEKS[bahasa];
  document.documentElement.lang = bahasa;
  semua("[data-teks]").forEach((el) => (el.textContent = t[el.dataset.teks]));
  $("#bahasa").textContent = bahasa === "id" ? "EN" : "ID";

  tulisFoto(t);

  $("#angka").replaceChildren(...hitungRingkasan().map((a) => {
    const li = buat("li");
    li.append(buat("strong", "", a.nilai + a.akhiran), a.label[bahasa]);
    return li;
  }));

  $("#daftar-skill").replaceChildren(...SKILL.map((s) => {
    const li = buat("li", "kartu alat");
    const kotak = buat("span", "logo", s.singkat);    // cadangan kalau logo belum ada
    const img = gambar(s.logo, "");
    img.onload = () => kotak.replaceChildren(img);
    li.append(kotak, buat("span", "", s.judul));
    return li;
  }));
  /* Deretan ikon berjalan (tanpa tulisan). Diulang 4 kali supaya sambungannya mulus. */
  $("#jalan").replaceChildren(...[0, 1, 2, 3].flatMap((putaran) => SKILL.map((s) => {
    const li = buat("li");
    const kotak = buat("span", "logo", s.singkat);
    const img = gambar(s.logo, putaran === 0 ? s.judul : "");
    img.title = s.judul;
    img.onload = () => kotak.replaceChildren(img);
    li.append(kotak);
    if (putaran > 0) li.setAttribute("aria-hidden", "true");
    return li;
  })));

  $("#daftar-soft").replaceChildren(...SOFT_SKILL.map((nama) => buat("li", "kartu", nama)));
  tulisPengalaman();

  $("#daftar-proyek").replaceChildren(...PROYEK.map((p, i) => {
    const li = kartu(p.judul[bahasa], p.ket[bahasa]);
    const kotak = buat("div", "gambar");
    kotak.append(t.gambarKosong);
    li.prepend(kotak);
    li.append(tombolLihat());
    li.dataset.nomor = i;
    li.style.setProperty("--jeda", -i * 1.3 + "s");               // irama melayang tiap kartu beda
    fotoYangAda(p.foto || []).then((ada) => {                     // foto pertama jadi gambar kartu
      if (!ada.length) return;
      li.dataset.foto = JSON.stringify(ada);
      kotak.replaceChildren(gambar(ada[0], p.judul[bahasa]));
    });
    return li;
  }));

  const kontak = [["Email", PROFIL.email, "mailto:"], ["LinkedIn", PROFIL.linkedin, ""],
                  ["Instagram", PROFIL.instagram, ""], ["YouTube", PROFIL.youtube, ""]];
  $("#daftar-kontak").replaceChildren(...kontak.map(([nama, isi, awalan]) => {
    const li = kartu(nama, "");
    const p = li.querySelector("p");
    if (isi) {
      const a = buat("a", "", awalan ? isi : namaAkun(isi));
      a.href = awalan + isi;
      if (!awalan) { a.target = "_blank"; a.rel = "noopener"; }   // buka di tab baru
      p.append(a);
    } else p.textContent = t.emailKosong;
    return li;
  }));
  pasangIkonKontak();

  /* CV dibuka di tab baru, pengunjung bisa mengunduh dari sana */
  if (PROFIL.cv) $(".unduh").href = PROFIL.cv;
}

/* ---------- Pengalaman: filter, susunan balok, dan galeri foto ---------- */
const KELOMPOK = ["organisasi", "kerja", "kegiatan", "lomba", "praktikum"];
let pilihan = "semua";

function saring(nama) {
  pilihan = nama;
  semua("#saring button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.nama === nama));
  semua(".blok").forEach((k) => (k.hidden = nama !== "semua" && k.dataset.nama !== nama));
  susunBalok();
}

/* Pola selang-seling: baris 1 besar-kecil, baris 2 kecil-besar, lalu berulang.
   Dihitung dari balok yang sedang tampil, jadi tetap rapi setelah difilter. */
function susunBalok() {
  const tampil = [...semua(".blok")].filter((k) => !k.hidden);
  tampil.forEach((k, i) => {
    k.classList.toggle("besar", i % 4 === 0 || i % 4 === 3);
    k.classList.toggle("penuh", i === tampil.length - 1 && i % 2 === 0);   // sisa satu: selebar halaman
  });
}

/* Urutan balok = urutan di data.js. Mau pindah posisi? Pindahkan bloknya di sana. */
function tulisPengalaman() {
  const t = TEKS[bahasa];
  $("#saring").replaceChildren(...["semua", ...KELOMPOK.filter((k) => PENGALAMAN.some((p) => p.kelompok === k))].map((nama) => {
    const b = buat("button", "", t[nama]);
    b.type = "button";
    b.dataset.nama = nama;
    b.addEventListener("click", () => { saring(nama); pasangStagger(); });
    return b;
  }));

  $("#daftar-pengalaman").className = "bento";
  $("#daftar-pengalaman").replaceChildren(...PENGALAMAN.map((p, i) => {
    const balok = buat("article", "kartu blok");
    balok.dataset.nomor = i;
    balok.dataset.nama = p.kelompok;
    balok.dataset.judul = p.judul[bahasa];
    balok.tabIndex = 0;
    balok.setAttribute("role", "button");
    balok.style.setProperty("--dx", (i % 2 ? 1 : -1) * 34 + "px");   // arah datang saat "dirakit"

    const bingkai = buat("div", "bingkai");
    const teks = buat("div", "teks");
    teks.append(buat("h4", "", p.judul[bahasa]));
    ["peran", "waktu", "hasil"].forEach((f) => {
      if (p[f]) teks.append(buat("p", "info " + f, p[f][bahasa]));
    });
    balok.append(bingkai, teks);

    fotoYangAda(p.foto || []).then((ada) => {       // foto pertama tampil di atas teks
      if (!ada.length) return;
      balok.dataset.foto = JSON.stringify(ada);
      const latar = gambar(ada[0], "");
      latar.className = "latar";
      bingkai.append(latar);
    });
    return balok;
  }));
  saring(pilihan);
}

/* ---------- Mencari foto dokumentasi ----------
   Tempat foto:  dokumentasi/pkl/pkl-1.jpg, pkl-2.jpg, dan seterusnya.
   Nama folder diambil dari nama foto di data.js ("pkl-1.jpg" -> "pkl").
   Nomor dicari otomatis sampai 30, jadi data.js tidak perlu ditambah. */
const ingatan = new Map();   // supaya tidak mencari ulang saat ganti bahasa

function adaFoto(sumber) {
  return new Promise((selesai) => {
    const img = new Image();
    img.onload = () => selesai(true);
    img.onerror = () => selesai(false);
    img.src = sumber;
  });
}
async function cariBernomor(awalan) {
  const ketemu = [];
  let kosong = 0;
  for (let i = 1; i <= 30 && kosong < 3; i++) {     // berhenti setelah 3 nomor kosong berturut-turut
    let temu = "";
    for (const ujung of ["jpg", "jpeg", "png"]) {
      if (await adaFoto(`${awalan}-${i}.${ujung}`)) { temu = `${awalan}-${i}.${ujung}`; break; }
    }
    if (temu) { ketemu.push(temu); kosong = 0; }
    else kosong++;
  }
  return ketemu;
}
function fotoYangAda(daftar) {
  if (!daftar.length) return Promise.resolve([]);
  const nama = daftar[0].replace(/-\d+\.\w+$/, "");
  if (!ingatan.has(nama)) {
    ingatan.set(nama, (async () => {
      const diFolder = await cariBernomor(`dokumentasi/${nama}/${nama}`);
      return diFolder.length ? diFolder : cariBernomor(nama);   // cadangan: foto di luar folder
    })());
  }
  return ingatan.get(nama);
}

/* Kotak foto. Kalau file belum ada, yang tampil nama filenya (memudahkan cek). */
function isiFoto(sumber, alt) {
  const img = gambar(sumber, alt);
  img.draggable = false;
  img.onerror = () => img.replaceWith(buat("span", "nama-file", sumber));
  return img;
}

/* Galeri di jendela detail: satu foto besar (bisa digeser) + deretan foto kecil di bawahnya.
   Menggeser salah satunya ikut menggerakkan yang lain. */
function buatGaleri(daftar, judul) {
  const t = TEKS[bahasa];
  const n = daftar.length;
  const halus = () => (kurangiGerak ? "auto" : "smooth");
  let aktif = 0;
  let pemimpin = "";   // bagian mana yang sedang digeser pengunjung: "besar" atau "kecil"

  const wadah = buat("div", "galeri");
  const layar = buat("div", "geser");
  const jejak = buat("div", "jejak");
  const nomor = buat("span", "nomor");
  nomor.setAttribute("aria-live", "polite");

  const besar = daftar.map((sumber, i) => {
    const b = buat("button", "slide");
    b.type = "button";
    const img = isiFoto(sumber, `${judul}, ${t.fotoKe} ${i + 1}`);
    img.loading = "lazy";
    b.append(img);
    b.addEventListener("click", () => perbesar(sumber, judul, `${judul}. ${t.fotoKe} ${i + 1} ${t.dari} ${n}`));
    return b;
  });
  const kecil = daftar.map((sumber, i) => {
    const b = buat("button", "mini");
    b.type = "button";
    b.setAttribute("aria-label", `${t.fotoKe} ${i + 1}`);
    b.append(isiFoto(sumber, ""));
    b.addEventListener("click", () => { pemimpin = ""; tandai(i); keBesar(halus()); });
    return b;
  });

  function tandai(i) {
    aktif = Math.min(Math.max(i, 0), n - 1);
    kecil.forEach((b, j) => b.setAttribute("aria-current", j === aktif));
    besar.forEach((b, j) => (b.tabIndex = j === aktif ? 0 : -1));
    nomor.textContent = `${aktif + 1} / ${n}`;
  }
  const keBesar = (gaya) => layar.scrollTo({ left: aktif * layar.clientWidth, behavior: gaya });
  const keKecil = (gaya) => {
    const b = kecil[aktif];
    jejak.scrollTo({ left: b.offsetLeft - (jejak.clientWidth - b.offsetWidth) / 2, behavior: gaya });
  };

  ["pointerdown", "touchstart", "wheel"].forEach((jenis) => {
    layar.addEventListener(jenis, () => (pemimpin = "besar"), { passive: true });
    jejak.addEventListener(jenis, () => (pemimpin = "kecil"), { passive: true });
  });
  layar.addEventListener("scroll", () => {
    if (pemimpin !== "besar") return;
    const i = Math.round(layar.scrollLeft / layar.clientWidth);
    if (i !== aktif) { tandai(i); keKecil(halus()); }
  }, { passive: true });
  jejak.addEventListener("scroll", () => {
    const sisa = jejak.scrollWidth - jejak.clientWidth;
    if (pemimpin !== "kecil" || sisa <= 0) return;
    const i = Math.round((jejak.scrollLeft / sisa) * (n - 1));   // posisi geser = nomor foto
    if (i !== aktif) { tandai(i); keBesar("auto"); }
  }, { passive: true });
  /* Mouse biasa hanya punya roda atas-bawah, jadi diubah jadi geser kiri-kanan */
  jejak.addEventListener("wheel", (e) => {
    if (jejak.scrollWidth <= jejak.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    jejak.scrollLeft += e.deltaY;
  }, { passive: false });

  function langkah(arah) {
    pemimpin = "";
    tandai(aktif + arah);
    keBesar(halus());
    keKecil(halus());
  }
  const panah = (simbol, kelas, label, arah) => {
    const b = buat("button", "panah " + kelas, simbol);
    b.type = "button";
    b.setAttribute("aria-label", label);
    b.addEventListener("click", () => langkah(arah));
    return b;
  };
  wadah.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); langkah(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); langkah(-1); }
  });

  layar.append(...besar);
  const panggung = buat("div", "panggung-galeri");
  panggung.append(layar);
  wadah.append(panggung);
  if (n > 1) {
    jejak.append(...kecil);
    panggung.append(panah("‹", "kiri", t.sebelum, -1), panah("›", "kanan", t.sesudah, 1), nomor);
    wadah.append(jejak);
  }
  tandai(0);
  return wadah;
}

/* Foto diperbesar */
function perbesar(sumber, judul, keterangan) {
  $("#besar-isi").replaceChildren(isiFoto(sumber, judul));
  $("#besar-ket").textContent = keterangan;
  $("#besar").showModal();
}
function tutupBesar() {
  const d = $("#besar");
  d.classList.add("menutup");                                    // keluar 150ms
  setTimeout(() => { d.close(); d.classList.remove("menutup"); }, 150);
}
$("#besar").addEventListener("click", tutupBesar);
$("#besar").addEventListener("cancel", (e) => { e.preventDefault(); tutupBesar(); });

/* ---------- 2. Stagger: kartu muncul bergantian saat terlihat ---------- */
const pengamat = new IntersectionObserver((daftar) => {
  daftar.filter((d) => d.isIntersecting).forEach((d, urutan) => {
    d.target.style.animationDelay = urutan * 40 + "ms";
    d.target.classList.replace("tunggu", "masuk");
    pengamat.unobserve(d.target);
  });
});
function pasangStagger() {
  pengamat.disconnect();
  semua(".halaman:not([hidden]) .kartu").forEach((k) => {
    k.classList.remove("masuk");
    k.classList.add("tunggu");
    pengamat.observe(k);
  });
}

/* ---------- 3. Rolling numbers: angka bergulir naik ---------- */
let giliran = 0;
function gulirkanAngka() {
  if (kurangiGerak) return;
  const nomor = ++giliran;
  const mulai = performance.now();
  semua("#angka strong").forEach((el, i) => {
    const { nilai, akhiran } = hitungRingkasan()[i];
    el.textContent = "0" + akhiran;
    (function langkah(waktu) {
      if (nomor !== giliran || !el.isConnected) return;
      const p = Math.min(Math.max((waktu - mulai) / 900, 0), 1);   // 0 sampai 1
      el.textContent = Math.round(nilai * (1 - Math.pow(1 - p, 3))) + akhiran;
      if (p < 1) requestAnimationFrame(langkah);
    })(mulai);
  });
}

/* ---------- 4. Satu halaman panjang: menu mengikuti posisi gulir ---------- */
function tandaiMenu() {
  let aktif = "beranda";
  semua(".halaman").forEach((bagian) => {
    if (bagian.getBoundingClientRect().top < innerHeight * 0.4) aktif = bagian.id;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) aktif = "kontak";
  semua(".menu a").forEach((a) => {
    if (a.hash === "#" + aktif) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", tandaiMenu, { passive: true });
addEventListener("resize", tandaiMenu);
/* Exit animation: pudarkan 150ms, ganti isi, lalu munculkan lagi */
let jeda;
function denganTransisi(ganti) {
  clearTimeout(jeda);
  document.body.classList.add("keluar");
  jeda = setTimeout(() => {
    ganti();
    document.body.classList.remove("keluar");
  }, 150);
}

/* ---------- 5. Tombol-tombol ---------- */
function aturMenu(buka) {
  $("#menu").classList.toggle("buka", buka);
  $("#hamburger").setAttribute("aria-expanded", buka);
}
$("#hamburger").addEventListener("click", () => aturMenu(!$("#menu").classList.contains("buka")));
$("#menu").addEventListener("click", () => aturMenu(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") aturMenu(false); });

$("#bahasa").addEventListener("click", () => {
  bahasa = bahasa === "id" ? "en" : "id";
  try { localStorage.setItem("bahasa", bahasa); } catch (e) {}
  denganTransisi(() => { tulisIsi(); pasangStagger(); });
});


/* ---------- Langit berbintang ---------- */
const BENTUK = "M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z";
function buatLangit() {
  const langit = $("#langit");
  for (let i = 0; i < 70; i++) {
    const besar = i < 10;                                  // 10 bintang empat sudut, sisanya titik
    const el = buat("i", besar ? "bintang empat" : "bintang");
    const ukuran = besar ? 8 + Math.random() * 12 : 1 + Math.random() * 1.6;
    el.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${ukuran}px;height:${ukuran}px;animation-delay:${Math.random() * 4}s`;
    if (besar) el.innerHTML = `<svg viewBox="0 0 100 100"><path d="${BENTUK}"/></svg>`;
    langit.append(el);
  }
  langit.append(buat("b", "jatuh"));                       // bintang jatuh sesekali
}

/* ---------- Kartu maju ke depan saat diklik ---------- */
let kartuAsal = null;
function zoomDari(kartuEl) {   // selisih posisi dan ukuran antara kartu asal dan jendela detail
  const a = kartuEl.getBoundingClientRect();
  const b = $("#detail").getBoundingClientRect();
  const x = a.left + a.width / 2 - (b.left + b.width / 2);
  const y = a.top + a.height / 2 - (b.top + b.height / 2);
  return `translate(${x}px, ${y}px) scale(${a.width / b.width}, ${Math.min(a.height / b.height, 1)})`;
}
/* Isi detail pengalaman dan proyek: foto, judul, info, Tantangan | Solusi (kalau ada), lalu uraian */
function isiPengalaman(p, foto) {
  const t = TEKS[bahasa];
  const isi = buat("div");
  if (foto.length) isi.append(buatGaleri(foto, p.judul[bahasa]));
  isi.append(buat("h4", "", p.judul[bahasa]));
  const info = buat("dl", "rincian");
  ["peran", "waktu", "alat", "hasil"].forEach((f) => {
    if (!p[f]) return;
    const kotak = buat("div");
    kotak.append(buat("dt", "", t[f]), buat("dd", "", p[f][bahasa]));
    info.append(kotak);
  });
  isi.append(info);
  if (p.tantangan && p.solusi) {
    const dua = buat("div", "dua-sisi");
    ["tantangan", "solusi"].forEach((f) => {
      const kotak = buat("section");
      kotak.append(buat("h5", "", t[f]), buat("p", "", p[f][bahasa]));
      dua.append(kotak);
    });
    isi.append(dua);
  }
  isi.append(buat("p", "uraian", p.ket[bahasa]));
  return isi;
}

function bukaDetail(kartuEl) {
  const daftar = kartuEl.matches(".blok") ? PENGALAMAN : PROYEK;
  const isi = isiPengalaman(daftar[kartuEl.dataset.nomor], JSON.parse(kartuEl.dataset.foto || "[]"));
  $("#detail-isi").replaceChildren(isi);
  kartuAsal = kartuEl;
  const d = $("#detail");
  d.showModal();
  d.scrollTop = 0;
  d.animate(kurangiGerak ? [{ opacity: 0 }, { opacity: 1 }]
    : [{ transform: zoomDari(kartuEl), opacity: .3 }, { transform: "none", opacity: 1 }],
    { duration: 250, easing: "cubic-bezier(.2,.8,.2,1)" });
}
function tutupDetail() {
  const d = $("#detail");
  const gerak = d.animate(kurangiGerak ? [{ opacity: 0 }]
    : [{ transform: zoomDari(kartuAsal), opacity: 0 }], { duration: 150, easing: "ease-in", fill: "forwards" });
  gerak.onfinish = () => { d.close(); gerak.cancel(); };
}
["#daftar-pengalaman", "#daftar-proyek"].forEach((id) => $(id).addEventListener("click", (e) => {
  const k = e.target.closest(".kartu");
  if (k) bukaDetail(k);
}));
$("#daftar-pengalaman").addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches(".blok")) { e.preventDefault(); bukaDetail(e.target); }
});

/* Kartu proyek miring 3D mengikuti kursor */
$("#daftar-proyek").addEventListener("pointermove", (e) => {
  const k = e.target.closest(".kartu");
  if (!k || kurangiGerak || e.pointerType !== "mouse") return;
  const r = k.getBoundingClientRect();
  k.style.setProperty("--y", ((e.clientX - r.left) / r.width - .5) * 22 + "deg");
  k.style.setProperty("--x", ((e.clientY - r.top) / r.height - .5) * -22 + "deg");
});
$("#daftar-proyek").addEventListener("pointerout", (e) => {
  const k = e.target.closest(".kartu");
  if (k && !k.contains(e.relatedTarget)) { k.style.removeProperty("--x"); k.style.removeProperty("--y"); }
});
$("#detail > .tombol").addEventListener("click", tutupDetail);
$("#detail").addEventListener("click", (e) => { if (e.target === e.currentTarget) tutupDetail(); });   // klik di luar
$("#detail").addEventListener("cancel", (e) => { e.preventDefault(); tutupDetail(); });
function tombolLihat() {
  return buat("button", "lihat", bahasa === "id" ? "Lihat detail" : "View details");
}

/* ---------- Gelap / terang dengan lingkaran melebar ---------- */
function pakaiTema(tema) {
  document.documentElement.dataset.tema = tema;
  $("#tema").textContent = tema === "gelap" ? "☀" : "☾";
  $("#tema").setAttribute("aria-label", tema === "gelap" ? "Mode terang" : "Mode gelap");
  try { localStorage.setItem("tema", tema); } catch (e) {}
}
let temaAwal = "gelap";
try { temaAwal = localStorage.getItem("tema") === "terang" ? "terang" : "gelap"; } catch (e) {}
pakaiTema(temaAwal);
$("#tema").addEventListener("click", () => {
  const baru = document.documentElement.dataset.tema === "gelap" ? "terang" : "gelap";
  if (!document.startViewTransition || kurangiGerak) return pakaiTema(baru);
  const r = $("#tema").getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const jari = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(() => pakaiTema(baru)).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${jari}px at ${x}px ${y}px)`] },
      { duration: 550, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" });
  });
});

/* ---------- Layar pembuka 0 sampai 100 ---------- */
function layarPembuka() {
  let pernah = false;
  try { pernah = sessionStorage.getItem("pembuka") === "1"; } catch (e) {}
  if (pernah || kurangiGerak) return;          // cukup sekali per kunjungan
  try { sessionStorage.setItem("pembuka", "1"); } catch (e) {}

  const kata = bahasa === "id" ? ["Rencanakan", "Kendalikan", "Wujudkan"] : ["Plan", "Control", "Deliver"];
  const layar = buat("div");
  layar.id = "pembuka";
  const tengah = buat("p", "kata"), angka = buat("p", "hitung"), garis = buat("i");
  layar.append(tengah, angka, garis);
  document.body.append(layar);

  const mulai = performance.now();
  let selesai = false;
  function tutup() {
    if (selesai) return;
    selesai = true;
    layar.classList.add("hilang");
    setTimeout(() => layar.remove(), 300);
    if (scrollY < 300) gulirkanAngka();
  }
  layar.addEventListener("click", tutup);      // klik atau tekan tombol untuk melewati
  document.addEventListener("keydown", tutup, { once: true });
  (function langkah(waktu) {
    const p = Math.min(Math.max((waktu - mulai) / 1600, 0), 1);
    angka.textContent = String(Math.round(p * 100)).padStart(3, "0");
    garis.style.transform = `scaleX(${p})`;
    tengah.textContent = kata[Math.min(Math.floor(p * 3), 2)];
    if (p < 1 && !selesai) requestAnimationFrame(langkah);
    else setTimeout(tutup, 200);
  })(mulai);
}

/* ---------- Mulai ---------- */
buatLangit();
$("#tahun").textContent = new Date().getFullYear();
tulisIsi();
pasangStagger();
gulirkanAngka();
/* Kalau alamatnya diakhiri #proyek dan sejenisnya, langsung ke bagian itu */
const tujuan = location.hash && document.getElementById(location.hash.slice(1));
if (tujuan) tujuan.scrollIntoView({ behavior: "instant" });
tandaiMenu();
layarPembuka();
