/* =========================================================
   HIGHLIGHT.JS  (halaman "Highlight": ID card gantung)
   Isinya diambil dari HIGHLIGHT di data.js. Mau menambah kartu?
   Cukup tambah satu blok { ... } di sana, susunannya menyesuaikan sendiri.
   Menu "Highlight" dan halamannya dibuat otomatis oleh file ini.
   ========================================================= */
(function () {
  if (typeof HIGHLIGHT === "undefined" || !HIGHLIGHT.length) return;

  const BINTANG = "M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z";
  const bintang = (kelas) => `<svg class="${kelas}" viewBox="0 0 100 100" aria-hidden="true"><path d="${BINTANG}"/></svg>`;
  const isi = (kotak) => (kotak && kotak[bahasa]) || "";          // teks sesuai bahasa; kosong = tidak ditampilkan

  /* ---------- 1. Buat menu dan halamannya, ditaruh sebelum Kontak ---------- */
  const menu = buat("a", "", "Highlight");
  menu.href = "#highlight";
  $('.menu a[href="#kontak"]').before(menu);

  const bagian = buat("section", "halaman");
  bagian.id = "highlight";
  bagian.innerHTML = `
    <div class="wadah">
      <div class="hl-kepala">
        <h2>Highlight</h2>
        <button type="button" class="hl-ulang sembunyi">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/></svg><span></span>
        </button>
      </div>
      <div class="hl-papan"><svg class="hl-garis" aria-hidden="true"></svg></div>
    </div>`;
  const kontak = $("#kontak");
  const pembatas = kontak.previousElementSibling.cloneNode(true);   // garis pemisah, sama seperti halaman lain
  kontak.before(bagian, pembatas);

  for (let i = 0; i < 60; i++) {                                    // titik-titik bintang di latar
    const titik = buat("i", "hl-debu");
    const u = 1 + Math.random() * 1.6;
    titik.style.cssText = `left:${Math.random() * 100}%;top:${6 + Math.random() * 88}%;width:${u}px;height:${u}px;animation-delay:${-Math.random() * 4}s`;
    bagian.prepend(titik);
  }

  const papan = bagian.querySelector(".hl-papan");
  const svgGaris = bagian.querySelector(".hl-garis");
  const ulang = bagian.querySelector(".hl-ulang");

  /* ---------- 2. Kartu. Lebih dari 5: dibagi dua baris yang seimbang ---------- */
  const jumlah = HIGHLIGHT.length;
  const TURUN = [6, 30, 0, 24, 12, 34, 4, 20];                      // tinggi gantungan dibuat tidak rata, seperti rasi
  function muka(item) {
    const kotak = buat("span", "hl-muka");
    const foto = buat("span", "hl-foto");
    foto.innerHTML = bintang("");
    if (item.foto) {
      const img = buat("img");
      img.alt = "";
      img.onload = () => foto.replaceChildren(img);                 // foto belum ada: tetap tampil bintang
      img.src = item.foto;
    }
    kotak.append(foto, buat("span", "hl-judul", isi(item.judul)));
    if (isi(item.waktu)) kotak.append(buat("span", "hl-waktu", isi(item.waktu)));
    return kotak;
  }
  const kartu = HIGHLIGHT.map((item, i) => {
    const tombol = buat("button", "hl-kartu");
    tombol.type = "button";
    tombol.innerHTML = `<span class="hl-gantung">${bintang("hl-bintang")}<span class="hl-tali"></span><span class="hl-angkat"><span class="hl-jepit"></span></span></span>`;
    tombol.style.setProperty("--fase", -(i * 0.9) + "s");
    tombol.querySelector(".hl-angkat").append(muka(item));
    tombol.addEventListener("click", () => bukaCerita(item, tombol));
    tombol.addEventListener("focus", () => { if (tombol.matches(":focus-visible")) nyalakan(i); });
    return tombol;
  });
  const barisAtas = jumlah <= 5 ? jumlah : Math.ceil(jumlah / 2);
  const perBaris = jumlah <= 5 ? jumlah : barisAtas;
  for (let awal = 0; awal < jumlah; awal += perBaris) {
    const baris = buat("div", "hl-baris");
    kartu.slice(awal, awal + perBaris).forEach((k, j) => {
      const butir = buat("div", "hl-butir");
      butir.style.setProperty("--turun", TURUN[(awal + j) % TURUN.length] + "px");
      if (awal + j === jumlah - 1 && jumlah % 2) butir.classList.add("sendiri");
      butir.append(k);
      baris.append(butir);
    });
    papan.append(baris);
  }

  /* ---------- 3. Garis rasi bintang ---------- */
  let urutan = [], garis = [];
  /* Posisi bintang tanpa terpengaruh ayunan */
  function titikBintang(i) {
    const butir = kartu[i].parentElement;
    const p = papan.getBoundingClientRect(), b = butir.getBoundingClientRect();
    return { x: b.left - p.left + b.width / 2, y: b.top - p.top + parseFloat(getComputedStyle(butir).paddingTop) + 12 };
  }
  function gambarGaris() {
    /* Urutan sambungan: zig-zag (baris 1 ke kanan, baris 2 ke kiri) */
    const baris = [];
    kartu.forEach((k, i) => {
      const atas = k.parentElement.offsetTop;
      let b = baris.find((x) => Math.abs(x.atas - atas) < 40);
      if (!b) baris.push((b = { atas, isi: [] }));
      b.isi.push(i);
    });
    urutan = baris.flatMap((b, n) => (n % 2 ? [...b.isi].reverse() : b.isi));
    garis = urutan.slice(1).map((ke, n) => {
      const a = titikBintang(urutan[n]), b = titikBintang(ke);
      const g = document.createElementNS("http://www.w3.org/2000/svg", "line");
      g.setAttribute("x1", a.x); g.setAttribute("y1", a.y);
      g.setAttribute("x2", b.x); g.setAttribute("y2", b.y);
      g.setAttribute("pathLength", "1");
      return g;
    });
    svgGaris.replaceChildren(...garis);
    tandaiGaris();
  }
  function tandaiGaris() {          // garis tergambar kalau kedua ujungnya sudah menyala
    garis.forEach((g, n) => g.classList.toggle("tergambar",
      kartu[urutan[n]].classList.contains("menyala") && kartu[urutan[n + 1]].classList.contains("menyala")));
  }
  new ResizeObserver(gambarGaris).observe(papan);

  /* ---------- 4. Bintang jatuh ---------- */
  let antrean = [], sibuk = null, babak = 0, terbang = 0;     // terbang = bintang yang belum sampai
  function nyalakan(i) {
    const k = kartu[i];
    if (k.classList.contains("menyala")) return;
    k.classList.add("menyala");
    tandaiGaris();
    cekUlang();
  }
  function cekUlang() {      // tombol "Ulangi" muncul setelah semua bintang yang sedang antre sudah sampai
    if (!kurangiGerak && !terbang && !antrean.length && kartu.some((k) => k.classList.contains("menyala"))) ulang.classList.remove("sembunyi");
  }
  function percikan(x, y) {
    for (let n = 0; n < 8; n++) {
      const p = buat("i", "hl-percik");
      p.style.left = x + "px"; p.style.top = y + "px";
      document.body.append(p);
      const sudut = n * 45 + 12;
      p.animate([
        { transform: `rotate(${sudut}deg) translateX(6px) scaleX(1)`, opacity: 1 },
        { transform: `rotate(${sudut}deg) translateX(46px) scaleX(.2)`, opacity: 0 }
      ], { duration: 420, easing: "ease-out" }).onfinish = () => p.remove();
    }
  }
  function tembak(i) {
    const nomorBabak = babak;
    const sasaran = () => {                                   // bagian atas kartu yang dituju
      const r = kartu[i].querySelector(".hl-foto").getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height * 0.4 };
    };
    const tuju = sasaran();
    const dariKanan = tuju.x > innerWidth / 2 ? 1 : -1;       // datang dari sisi luar
    const dx = 260 * dariKanan, dy = -240;
    const sudut = Math.atan2(-dy, -dx) * 180 / Math.PI;       // arah ekor mengikuti arah terbang
    const meteor = buat("i", "hl-meteor");
    terbang++;
    document.body.append(meteor);
    const posisi = (x, y) => `translate(${x - 110}px, ${y}px) rotate(${sudut}deg)`;
    meteor.animate([
      { transform: posisi(tuju.x + dx, tuju.y + dy), opacity: 0 },
      { opacity: 1, offset: 0.2 },
      { transform: posisi(tuju.x, tuju.y), opacity: 1 }
    ], { duration: 460, easing: "cubic-bezier(.45,0,.85,.6)" }).onfinish = () => {
      meteor.remove();
      if (nomorBabak !== babak) return;                       // sudah ditekan "Ulangi"
      terbang--;
      const s = sasaran();
      percikan(s.x, s.y);
      kartu[i].classList.add("kena");
      setTimeout(() => kartu[i].classList.remove("kena"), 650);
      nyalakan(i);
    };
  }
  function jalankanAntrean() {
    if (sibuk) return;
    sibuk = setInterval(() => {
      const i = antrean.shift();
      if (i === undefined) { clearInterval(sibuk); sibuk = null; return; }
      if (!kartu[i].classList.contains("menyala")) tembak(i);
    }, 300);                                                  // jeda antar bintang jatuh
  }
  /* Kartu ditembak begitu terlihat di layar */
  const pengintai = new IntersectionObserver((daftar) => {
    daftar.filter((d) => d.isIntersecting).forEach((d) => {
      pengintai.unobserve(d.target);
      antrean.push(kartu.indexOf(d.target));
    });
    antrean.sort((a, b) => a - b);
    jalankanAntrean();
  }, { threshold: 0.65 });

  function mulai() {
    babak++;
    terbang = 0;
    antrean = [];
    ulang.classList.add("sembunyi");
    kartu.forEach((k) => k.classList.remove("menyala", "kena"));
    tandaiGaris();
    if (kurangiGerak) return kartu.forEach((k, i) => nyalakan(i));
    kartu.forEach((k) => { pengintai.unobserve(k); pengintai.observe(k); });
  }
  ulang.addEventListener("click", mulai);

  /* ---------- 5. Klik kartu: foto di kiri, cerita di kanan ---------- */
  function bukaCerita(item, asal) {
    nyalakan(kartu.indexOf(asal));
    const kotak = buat("div", "hl-detail");
    const kanan = buat("div");
    kanan.append(buat("h4", "", isi(item.judul)));
    const info = [isi(item.peran), isi(item.waktu)].filter(Boolean).join(" · ");
    if (info) kanan.append(buat("p", "info", info));
    kanan.append(buat("p", "uraian", isi(item.ket) ||
      (bahasa === "id" ? "Cerita lengkapnya segera ditambahkan." : "The full story is coming soon.")));
    kotak.append(muka(item), kanan);
    $("#detail-isi").replaceChildren(kotak);
    kartuAsal = asal;                                          // supaya tombol Tutup "mengecil" ke kartu ini
    const d = $("#detail");
    d.showModal();
    d.scrollTop = 0;
    d.animate(kurangiGerak ? [{ opacity: 0 }, { opacity: 1 }]
      : [{ transform: zoomDari(asal), opacity: .3 }, { transform: "none", opacity: 1 }],
      { duration: 250, easing: "cubic-bezier(.2,.8,.2,1)" });
  }

  /* ---------- 6. Ganti bahasa ---------- */
  function tulis() {
    ulang.querySelector("span").textContent = bahasa === "id" ? "Ulangi" : "Replay";
    kartu.forEach((k, i) => k.querySelector(".hl-muka").replaceWith(muka(HIGHLIGHT[i])));
  }
  new MutationObserver(tulis).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  tulis();
  mulai();
  if (location.hash === "#highlight") bagian.scrollIntoView({ behavior: "instant" });
})();
