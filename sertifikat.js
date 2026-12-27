/* =========================================================
   SERTIFIKAT.JS
   Cara menambah sertifikat: simpan gambarnya di folder "sertifikat"
   dengan nama sertifikat-1.jpg, sertifikat-2.jpg, dan seterusnya (urut).
   Kode ini mencarinya sendiri, jadi tidak perlu diubah.

   Judul (boleh tidak diisi): tambahkan di data.js
     const SERTIFIKAT = [
       { id: "Judul sertifikat 1", en: "Certificate title 1" },
       { id: "Judul sertifikat 2", en: "Certificate title 2" }
     ];
   ========================================================= */
(function () {
  const bagian = $("#sertifikat"), layar = $("#layar-sertifikat"), wadah = $("#kartu-sertifikat");
  const langit = $("#bintang-sertifikat");
  const TULISAN = {
    id: { menu: "Sertifikat", judul: "Sertifikat", nama: "Sertifikat", tempat: "Tempat sertifikat" },
    en: { menu: "Certificates", judul: "Certificates", nama: "Certificate", tempat: "Certificate slot" }
  };
  let daftar = [], kartu = [], jalur = null, menunggu = false;
  let halus = scrollY, waktuLalu = 0;      // "halus" = posisi scroll yang mengejar pelan-pelan
  const sempit = () => innerWidth < 760;
  const bahasaKini = () => (document.documentElement.lang === "en" ? "en" : "id");

  /* Cek apakah sebuah file gambar ada */
  const adakah = (sumber) => new Promise((hasil) => {
    const img = new Image();
    img.onload = () => hasil(sumber);
    img.onerror = () => hasil(null);
    img.src = sumber;
  });
  async function cari() {
    const ada = [];
    let kosong = 0;
    for (let n = 1; n <= 100 && kosong < 3; n++) {        // berhenti setelah 3 nomor berturut-turut kosong
      let temu = null;
      for (const ujung of ["jpg", "jpeg", "png"]) {
        temu = await adakah(`sertifikat/sertifikat-${n}.${ujung}`);
        if (temu) break;
      }
      if (temu) { ada.push({ sumber: temu, nomor: n }); kosong = 0; } else kosong++;
    }
    return ada;
  }

  const judulKartu = (item) => {
    const isi = typeof SERTIFIKAT !== "undefined" && SERTIFIKAT[item.nomor - 1];
    return (isi && isi[bahasaKini()]) || `${TULISAN[bahasaKini()].nama} ${item.nomor}`;
  };

  function tulis() {
    const t = TULISAN[bahasaKini()];
    $('.menu a[href="#sertifikat"]').textContent = t.menu;
    $("#judul-sertifikat").textContent = t.judul;
    /* Belum ada file sama sekali: tampilkan 5 tempat kosong */
    const isi = daftar.length ? daftar : [1, 2, 3, 4, 5].map((n) => ({ nomor: n }));
    kartu = isi.map((item) => {
      const judul = judulKartu(item);
      const tombol = buat("button", "lembar-sertifikat");
      tombol.type = "button";
      const bingkai = buat("span", "bingkai");
      if (item.sumber) {
        const img = gambar(item.sumber, judul);
        img.loading = "lazy";
        bingkai.append(img);
        tombol.addEventListener("click", () => perbesar(item.sumber, judul, judul));
      } else bingkai.textContent = `${t.tempat}: sertifikat-${item.nomor}.jpg`;
      tombol.append(bingkai, buat("span", "nama-sertifikat", judul));
      /* Saat dipilih dengan tombol Tab, gulir sampai kartunya terlihat */
      tombol.addEventListener("focus", () => {
        if (!jalur || !tombol.matches(":focus-visible")) return;
        const i = kartu.indexOf(tombol);
        const tujuan = jalur.awal + i * jalur.jarak - innerHeight * (sempit() ? 0.15 : 0.3);
        scrollTo({ top: bagian.offsetTop + Math.max(0, Math.min(jalur.panjang, tujuan)) });
      });
      return tombol;
    });
    wadah.replaceChildren(...kartu);
    ukur();
  }

  /* Panjang jalur scroll mengikuti jumlah kartu */
  function ukur() {
    if (kurangiGerak) { bagian.classList.add("diam"); return; }
    const tinggi = layar.clientHeight, tinggiKartu = kartu[0].offsetHeight;
    const awal = tinggi * (sempit() ? 0.1 : 0.55);      // posisi kartu pertama
    const jarak = sempit() ? tinggiKartu + 28 : Math.max(tinggiKartu * 0.72, tinggi * 0.34);
    const akhir = tinggi * (sempit() ? 0.15 : 0.3);      // posisi kartu terakhir
    const panjang = Math.max(0, awal + (kartu.length - 1) * jarak - akhir);
    jalur = { awal, jarak, panjang };
    bagian.style.height = tinggi + panjang + "px";
    gerakkan();
  }

  function gerakkan(waktu) {
    if (waktu) menunggu = false;                               // "waktu" hanya ada kalau dipanggil per frame
    if (!jalur) return;
    /* Kartu dan bintang tidak loncat mengikuti scroll, tapi menyusul dengan lembut */
    const lewat = waktu && waktuLalu ? Math.min(waktu - waktuLalu, 50) : 16;
    waktuLalu = waktu || 0;
    halus += (scrollY - halus) * (1 - Math.exp(-lewat / 120));       // angka 120: makin besar, makin lembut
    if (kurangiGerak || Math.abs(scrollY - halus) < 0.4 || Math.abs(scrollY - halus) > innerHeight * 1.5) halus = scrollY;
    const atasBagian = bagian.getBoundingClientRect().top + scrollY;
    const maju = Math.max(0, Math.min(jalur.panjang, halus - atasBagian));
    kartu.forEach((k, i) => {
      const kiri = i % 2 === 0;
      const y = jalur.awal + i * jalur.jarak - maju;
      const sudut = sempit() ? 5 : innerWidth < 940 ? 8 : 11;    // besar kemiringan (derajat)
      const miring = (kiri ? 1 : -1) * sudut;                  // kiri miring ke kanan, kanan miring ke kiri
      k.style.transform = `translateY(${y}px) rotate(${miring}deg)`;
    });
    gambarBintang();
    if (halus !== scrollY) minta();                            // belum sampai: lanjut di frame berikutnya
    else waktuLalu = 0;
  }
  function minta() {
    if (menunggu) return;
    menunggu = true;
    requestAnimationFrame(gerakkan);
  }

  /* Bintang berekor. Posisinya dihitung dari posisi scroll, jadi diam kalau scroll berhenti */
  const bintang = Array.from({ length: 180 }, () => ({
    x: Math.random(), y: Math.random(), laju: 0.25 + Math.random() * 1.1,
    ekor: Math.random() < 0.6 ? 20 + Math.random() * 110 : 1.5, terang: 0.12 + Math.random() * 0.55
  }));
  function gambarBintang() {
    const w = langit.clientWidth, h = langit.clientHeight;
    if (langit.width !== w || langit.height !== h) { langit.width = w; langit.height = h; }
    const g = langit.getContext("2d");
    g.clearRect(0, 0, w, h);
    const warna = getComputedStyle(document.documentElement).getPropertyValue("--teks").trim();
    const putaran = h + 140;
    bintang.forEach((b) => {
      const y = (((b.y * putaran - halus * b.laju) % putaran) + putaran) % putaran - 70;
      const x = b.x * w;
      const ekor = g.createLinearGradient(0, y, 0, y + b.ekor);
      ekor.addColorStop(0, warna);
      ekor.addColorStop(1, "transparent");
      g.globalAlpha = b.terang;
      g.fillStyle = ekor;
      g.fillRect(x, y, 1.4, b.ekor);
      g.fillRect(x - 0.4, y, 2.2, 2.2);                        // kepala bintang
    });
    g.globalAlpha = 1;
  }

  addEventListener("scroll", () => {
    const k = bagian.getBoundingClientRect();
    if (k.bottom < 0 || k.top > innerHeight) { halus = scrollY; return; }
    minta();
  }, { passive: true });
  addEventListener("resize", ukur);
  /* Ganti bahasa atau tema: tulis ulang */
  new MutationObserver(tulis).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  new MutationObserver(gambarBintang).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });

  tulis();
  cari().then((ada) => {
    daftar = ada;
    tulis();
    if (location.hash === "#sertifikat") bagian.scrollIntoView({ behavior: "instant" });
  });
})();
