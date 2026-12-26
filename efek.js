/* =========================================================
   EFEK.JS: gerakan yang bereaksi pada sentuhan
   (tali ID card, gelembung di Beranda, kartu miring, tombol ke atas)
   ========================================================= */

/* ---------- 1. ID card dan talinya ----------
   "pegas" = sesuatu yang selalu ingin kembali ke posisi semula. */
const PANJANG_TALI = 130;
const kartuTarik = { x: 0, y: 0, vx: 0, vy: 0, sudut: 0, laju: 0 };
const tengahTali = { x: 0, y: PANJANG_TALI / 2, vx: 0, vy: 0 };
let kursorKartu = 0;

function gambarTali() {
  const k = kartuTarik, cx = $(".gantung").clientWidth / 2;
  const p0 = [cx, -40], p1 = [cx + tengahTali.x, tengahTali.y], p2 = [cx + k.x, PANJANG_TALI + k.y + 3];
  const tepi = [[], []], jahit = [[], []];
  for (let i = 0; i <= 36; i++) {
    const u = i / 36, v = 1 - u;
    const x = v * v * p0[0] + 2 * v * u * p1[0] + u * u * p2[0];        // lengkung Bezier
    const y = v * v * p0[1] + 2 * v * u * p1[1] + u * u * p2[1];
    const dx = v * (p1[0] - p0[0]) + u * (p2[0] - p1[0]);
    const dy = v * (p1[1] - p0[1]) + u * (p2[1] - p1[1]);
    const d = Math.hypot(dx, dy) || 1, nx = dy / d, ny = -dx / d;       // arah tegak lurus tali
    const porsi = Math.min(1, Math.max(0, (u - 0.4) / 0.6));            // melintir di bagian bawah
    const putar = (porsi * porsi * (3 - 2 * porsi) * derajat * Math.PI) / 180;
    const lebar = 14 * Math.max(0.14, Math.abs(Math.cos(putar)));
    [1, -1].forEach((sisi, n) => {
      tepi[n].push(`${(x + nx * lebar * sisi).toFixed(1)} ${(y + ny * lebar * sisi).toFixed(1)}`);
      const dalam = Math.max(0, lebar - 3) * sisi;
      jahit[n].push(`${(x + nx * dalam).toFixed(1)} ${(y + ny * dalam).toFixed(1)}`);
    });
  }
  $("#tali-bentuk").setAttribute("d", `M${tepi[0].join("L")}L${tepi[1].reverse().join("L")}Z`);
  $("#tali-jahit").setAttribute("d", `M${jahit[0].join("L")}M${jahit[1].join("L")}`);
  $("#ayun").style.transform = `translate(${k.x}px, ${k.y}px) rotate(${k.sudut}deg)`;
  $("#kartu-id").style.setProperty("--g", 55 - k.sudut * 5 - kursorKartu * 45 + "%");
}

(function pasangGantung() {
  const tombol = $("#kartu-id");
  let pegang = null, digeser = false, terlihat = false, berjalan = false, lalu = 0;
  const batas = (n, a, b) => Math.max(a, Math.min(b, n));

  function langkah(waktu) {
    const dt = Math.min((waktu - lalu) / 1000, 0.033);
    lalu = waktu;
    const k = kartuTarik, t = tengahTali;
    if (!pegang) {
      const santai = Math.sin(waktu / 1100) * 6;                         // goyang halus saat diam
      k.vx += ((santai - k.x) * 34 - k.vx * 2.6) * dt;
      k.vy += (-k.y * 90 - k.vy * 6) * dt;
      k.x += k.vx * dt;
      k.y += k.vy * dt;
    }
    const arah = (-Math.atan2(k.x, PANJANG_TALI + k.y) * 180) / Math.PI * 0.9 - k.vx * 0.025;
    k.laju += ((arah - k.sudut) * 70 - k.laju * 6) * dt;
    k.sudut += k.laju * dt;
    const kendur = Math.max(0, -k.y);                                     // diangkat: tali menggelembung
    const tx = k.x * 0.5 - k.vx * 0.07 + kendur * 0.9, ty = (PANJANG_TALI + k.y) / 2 + kendur * 0.4;
    t.vx += ((tx - t.x) * 160 - t.vx * 9) * dt;
    t.vy += ((ty - t.y) * 160 - t.vy * 9) * dt;
    t.x += t.vx * dt;
    t.y += t.vy * dt;
    gambarTali();
    berjalan = terlihat;
    if (berjalan) requestAnimationFrame(langkah);
  }

  gambarTali();
  addEventListener("resize", gambarTali);
  new IntersectionObserver(([d]) => {
    terlihat = d.isIntersecting;
    if (!terlihat) return;
    gambarTali();
    if (!berjalan && !kurangiGerak) {
      berjalan = true; lalu = performance.now(); kartuTarik.vx += 90;
      requestAnimationFrame(langkah);
    }
  }).observe($(".gantung"));

  tombol.addEventListener("pointerdown", (e) => {
    digeser = false;
    if (kurangiGerak || e.button !== 0) return;
    pegang = { x: e.clientX, y: e.clientY, kx: kartuTarik.x, ky: kartuTarik.y, t: performance.now() };
    tombol.setPointerCapture(e.pointerId);
  });
  tombol.addEventListener("pointermove", (e) => {
    const r = tombol.getBoundingClientRect();
    kursorKartu = batas(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    if (!pegang) return;
    if (Math.hypot(e.clientX - pegang.x, e.clientY - pegang.y) > 6) digeser = true;
    if (!digeser) return;
    const jauh = Math.min(120, innerWidth * 0.2);                       // di HP jangan sampai keluar layar
    const x = batas(pegang.kx + e.clientX - pegang.x, -jauh, jauh);
    const y = batas(pegang.ky + e.clientY - pegang.y, -70, 55);
    const t = performance.now(), dt = Math.max((t - pegang.t) / 1000, 0.016);
    kartuTarik.vx = batas((x - kartuTarik.x) / dt, -500, 500);
    kartuTarik.vy = batas((y - kartuTarik.y) / dt, -500, 500);
    kartuTarik.x = x; kartuTarik.y = y; pegang.t = t;
  });
  const lepas = () => (pegang = null);
  tombol.addEventListener("pointerup", lepas);
  tombol.addEventListener("pointercancel", lepas);
  tombol.addEventListener("pointerleave", () => (kursorKartu = 0));
  tombol.addEventListener("click", () => { if (!digeser) putarKartu(); digeser = false; });
})();

/* ---------- 2. Gelembung warna di Beranda ----------
   Satu lingkaran bertepi lembut dan bergelombang yang mengikuti kursor atau jari.
   Di dalam gelembung: foto jadi hitam-putih, logo software jadi berwarna. */
(function pasangGelembung() {
  const beranda = $("#beranda"), foto = $("#balik-foto");
  const latar = buat("canvas", "gelembung-latar");
  latar.setAttribute("aria-hidden", "true");
  beranda.prepend(latar);
  let x = 0, y = 0, tx = 0, ty = 0;          // posisi sekarang dan posisi yang dituju
  let r = 0, aktif = false, berjalan = false, mulaiSentuh = null, geser = false;

  const jariPenuh = () => foto.offsetWidth * 0.2;

  /* Bentuk gelembung: lingkaran yang tepinya beriak pelan seperti cairan */
  function bentuk(g, cx, cy, jari, waktu) {
    g.beginPath();
    for (let i = 0; i <= 48; i++) {
      const s = (i / 48) * Math.PI * 2;
      const riak = kurangiGerak ? 0 : Math.sin(s * 3 + waktu / 260) * 0.06 + Math.sin(s * 5 - waktu / 340) * 0.04;
      const jr = jari * (1 + riak);
      g.lineTo(cx + Math.cos(s) * jr, cy + Math.sin(s) * jr);
    }
    g.closePath();
  }
  /* Warna pekat di tengah, memudar di tepi */
  function lembut(g, cx, cy, jari, warna) {
    const isi = g.createRadialGradient(cx, cy, jari * 0.7, cx, cy, jari * 1.08);
    isi.addColorStop(0, warna);
    isi.addColorStop(1, "rgba(0,0,0,0)");
    return isi;
  }
  function ukur(kanvas) {
    const w = kanvas.clientWidth, h = kanvas.clientHeight;
    if (kanvas.width !== w || kanvas.height !== h) { kanvas.width = w; kanvas.height = h; }
    const g = kanvas.getContext("2d");
    g.clearRect(0, 0, w, h);
    return g;
  }

  function langkah(waktu) {
    const ikut = kurangiGerak ? 1 : 0.22;
    x += (tx - x) * ikut;
    y += (ty - y) * ikut;
    r += ((aktif ? jariPenuh() : 0) - r) * (kurangiGerak ? 1 : 0.16);    // membesar dan mengecil halus
    const ada = r > 1;

    const l = latar.getBoundingClientRect(), gl = ukur(latar);
    if (ada) {
      const tipis = document.documentElement.dataset.tema === "terang" ? "rgba(16,18,22,.08)" : "rgba(255,255,255,.09)";
      bentuk(gl, x - l.left, y - l.top, r, waktu);
      gl.fillStyle = lembut(gl, x - l.left, y - l.top, r, tipis);
      gl.fill();
    }

    const k = foto.getBoundingClientRect();
    semua(".panggung-foto .foto").forEach((bingkai) => {
      const img = bingkai.querySelector("img");
      let kanvas = bingkai.querySelector("canvas");
      if (!kanvas) bingkai.append((kanvas = buat("canvas")));
      const g = ukur(kanvas);
      if (!ada || !img || !img.naturalWidth) return;
      bentuk(g, x - k.left, y - k.top, r, waktu);
      g.fillStyle = lembut(g, x - k.left, y - k.top, r, "#000");       // bentuk gelembung ...
      g.fill();
      g.globalCompositeOperation = "source-in";                        // ... diisi foto (dibuat abu oleh CSS)
      const skala = Math.max(kanvas.width / img.naturalWidth, kanvas.height / img.naturalHeight);
      const w = img.naturalWidth * skala, h = img.naturalHeight * skala;
      g.drawImage(img, (kanvas.width - w) / 2, (kanvas.height - h) / 2, w, h);
      g.globalCompositeOperation = "source-over";
    });

    semua("#jalan li").forEach((li) => {                               // logo di dalam gelembung berwarna
      const b = li.firstElementChild.getBoundingClientRect();
      li.classList.toggle("warna", ada && Math.hypot(b.left + b.width / 2 - x, b.top + b.height / 2 - y) < r + 14);
    });

    berjalan = aktif || ada;
    if (berjalan) requestAnimationFrame(langkah);
  }

  function arahkan(e) {
    tx = e.clientX;
    ty = e.clientY;
    if (r <= 1) { x = tx; y = ty; }           // muncul tepat di kursor, tidak melayang dari tempat lama
    aktif = true;
    if (!berjalan) { berjalan = true; requestAnimationFrame(langkah); }
  }
  const padam = () => (aktif = false);

  beranda.addEventListener("pointermove", (e) => {
    if (mulaiSentuh && Math.hypot(e.clientX - mulaiSentuh.x, e.clientY - mulaiSentuh.y) > 10) geser = true;
    if (e.pointerType === "mouse" || mulaiSentuh) arahkan(e);
  });
  beranda.addEventListener("pointerdown", (e) => {
    mulaiSentuh = { x: e.clientX, y: e.clientY };
    geser = false;
    arahkan(e);
    if (e.target.closest(".jalan")) $(".jalan").classList.add("tahan");   // deretan logo berhenti selama ditahan
  });
  beranda.addEventListener("pointerleave", padam);
  ["pointerup", "pointercancel"].forEach((jenis) =>
    addEventListener(jenis, (e) => {
      mulaiSentuh = null;
      if (e.pointerType !== "mouse") padam();   // di HP gelembung hilang saat jari diangkat
      $(".jalan").classList.remove("tahan");
    }));

  /* Tap membalik foto, tapi menggeser (melukis) tidak */
  foto.addEventListener("click", () => { if (!geser) balikkan(foto); geser = false; });

  /* ---------- 3. Kartu foto miring mengikuti sentuhan ---------- */
  if (kurangiGerak) return;
  foto.addEventListener("pointermove", (e) => {
    const r = foto.parentElement.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / (foto.offsetHeight || 1) - 0.5;
    foto.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
  });
  foto.addEventListener("pointerleave", () => (foto.style.transform = ""));
  /* Foto berputar sekali di awal, sebagai tanda bisa dibalik */
  (function tunggu() {
    if ($("#pembuka")) return setTimeout(tunggu, 200);
    $("#balik-foto .putar").animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(360deg)" }],
      { duration: 1200, delay: 400, easing: "cubic-bezier(.4, 0, .2, 1)" });
  })();
})();

/* ---------- 4. Tombol kembali ke atas ---------- */
(function pasangKeAtas() {
  const tombol = $("#ke-atas");
  const cek = () => (tombol.hidden = scrollY < 500);
  addEventListener("scroll", cek, { passive: true });
  tombol.addEventListener("click", () => scrollTo({ top: 0, behavior: kurangiGerak ? "auto" : "smooth" }));
  cek();
})();
