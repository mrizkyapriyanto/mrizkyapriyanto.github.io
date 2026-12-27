/* =========================================================
   SELENGKAPNYA.JS  (tombol "Lihat semua" di halaman Pengalaman)
   Yang tampil dulu hanya BATAS_AWAL kartu. Tombolnya muncul sendiri
   kalau isinya lebih banyak dari itu.
   ========================================================= */
(function () {
  const BATAS_AWAL = 10;                 // ganti angka ini kalau mau lebih banyak / sedikit
  let terbuka = false;

  const tombol = buat("button", "tombol lihat-semua");
  tombol.type = "button";
  $("#daftar-pengalaman").after(tombol);

  /* susunBalok() milik script.js dijalankan setiap kali daftar berubah (filter, ganti bahasa).
     Kita "titipkan" tugas tambahan di depannya: sembunyikan kartu ke-11 dan seterusnya. */
  const susunAsli = susunBalok;
  susunBalok = function () {
    const lolos = [...semua(".blok")].filter((k) => pilihan === "semua" || k.dataset.nama === pilihan);
    lolos.forEach((k, i) => (k.hidden = !terbuka && i >= BATAS_AWAL));
    susunAsli();
    tombol.hidden = lolos.length <= BATAS_AWAL;
    tombol.setAttribute("aria-expanded", terbuka);
    tombol.textContent = terbuka
      ? (bahasa === "id" ? "Tampilkan lebih sedikit" : "Show less")
      : (bahasa === "id" ? "Lihat semua" : "View all") + ` (${lolos.length})`;
  };

  tombol.addEventListener("click", () => {
    terbuka = !terbuka;
    susunBalok();
    if (!terbuka) tombol.scrollIntoView({ block: "center" });   // jangan sampai pembaca "tersesat" di bawah
  });

  susunBalok();
})();
