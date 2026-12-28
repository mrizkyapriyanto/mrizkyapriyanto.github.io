/* =========================================================
   HIGHLIGHT.JS  (halaman "Highlight": deretan folder)
   Isinya diambil dari HIGHLIGHT di data.js. Mau menambah folder?
   Cukup tambah satu blok { ... } di sana. Folder baru otomatis
   masuk ke baris berikutnya (4 per baris di laptop, 2 di HP).
   Menu "Highlight" dan halamannya dibuat otomatis oleh file ini.
   ========================================================= */
(function () {
  if (typeof HIGHLIGHT === "undefined" || !HIGHLIGHT.length) return;

  const BINTANG = "M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z";
  const isi = (kotak) => (kotak && kotak[bahasa]) || "";          // teks sesuai bahasa; kosong = tidak ditampilkan

  /* ---------- 1. Buat menu dan halamannya, ditaruh sebelum Kontak ---------- */
  const menu = buat("a", "", "Highlight");
  menu.href = "#highlight";
  $('.menu a[href="#kontak"]').before(menu);

  const bagian = buat("section", "halaman");
  bagian.id = "highlight";
  bagian.innerHTML = `<div class="wadah"><h2>Highlight</h2><ul class="fd-deret"></ul></div>`;
  const kontak = $("#kontak");
  const pembatas = kontak.previousElementSibling.cloneNode(true);   // garis pemisah, sama seperti halaman lain
  kontak.before(bagian, pembatas);
  const deret = bagian.querySelector(".fd-deret");

  /* ---------- 2. Foto. Kalau filenya belum ada, yang tampil gambar bintang ---------- */
  function foto(item, kelas) {
    const kotak = buat("span", kelas);
    kotak.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${BINTANG}"/></svg>`;
    if (item.foto) {
      const img = buat("img");
      img.alt = "";
      if (item.posisi && kelas === "fd-foto") img.style.objectPosition = item.posisi;   // bagian foto yang terlihat di folder
      img.onload = () => kotak.replaceChildren(img);
      img.src = item.foto;
    }
    return kotak;
  }

  /* ---------- 3. Folder: sampul belakang, foto di tengah, sampul depan ---------- */
  function folder(item) {
    const tombol = buat("button", "fd-folder");
    tombol.type = "button";
    const depan = buat("span", "fd-depan");
    depan.append(buat("span", "fd-judul", isi(item.judul)));
    if (isi(item.waktu)) depan.append(buat("span", "fd-waktu", isi(item.waktu)));
    tombol.append(buat("span", "fd-belakang"), foto(item, "fd-foto"), depan);
    tombol.addEventListener("click", () => bukaCerita(item, tombol));
    return tombol;
  }

  /* Folder muncul bergantian saat terlihat (jeda 60ms) */
  const pengintai = new IntersectionObserver((daftar) => {
    daftar.filter((d) => d.isIntersecting).forEach((d, urutan) => {
      d.target.style.animationDelay = urutan * 60 + "ms";
      d.target.classList.replace("fd-tunggu", "fd-masuk");
      pengintai.unobserve(d.target);
    });
  }, { threshold: 0.2 });

  function tulis(beranimasi) {
    pengintai.disconnect();
    deret.replaceChildren(...HIGHLIGHT.map((item) => {
      const butir = buat("li");
      butir.append(folder(item));
      if (beranimasi && !kurangiGerak) {
        butir.className = "fd-tunggu";
        pengintai.observe(butir);
      }
      return butir;
    }));
  }

  /* ---------- 4. Folder dibuka: foto di kiri, cerita di kanan ---------- */
  function bukaCerita(item, asal) {
    const kotak = buat("div", "fd-detail");
    const gambarnya = foto(item, "fd-besar");
    gambarnya.addEventListener("click", (e) => {                   // klik foto untuk memperbesar
      if (e.target.tagName === "IMG") perbesar(item.foto, isi(item.judul), isi(item.judul));
    });
    const kanan = buat("div");
    kanan.append(buat("h4", "", isi(item.judul)));
    const info = [isi(item.peran), isi(item.waktu)].filter(Boolean).join(" · ");
    if (info) kanan.append(buat("p", "info", info));
    kanan.append(buat("p", "uraian", isi(item.ket) ||
      (bahasa === "id" ? "Cerita lengkapnya segera ditambahkan." : "The full story is coming soon.")));
    kotak.append(gambarnya, kanan);
    $("#detail-isi").replaceChildren(kotak);
    kartuAsal = asal;                                              // supaya tombol Tutup "mengecil" ke folder ini
    const d = $("#detail");
    d.showModal();
    d.scrollTop = 0;
    d.animate(kurangiGerak ? [{ opacity: 0 }, { opacity: 1 }]
      : [{ transform: zoomDari(asal), opacity: .3 }, { transform: "none", opacity: 1 }],
      { duration: 250, easing: "cubic-bezier(.2,.8,.2,1)" });
  }

  /* ---------- 5. Ganti bahasa: tulis ulang ---------- */
  new MutationObserver(() => tulis(false)).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  tulis(true);
  if (location.hash === "#highlight") bagian.scrollIntoView({ behavior: "instant" });
})();
