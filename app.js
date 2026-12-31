const MENU = [
  { id: "beranda", judul: "Beranda", href: "index.html" },
  { id: "kalam", judul: "Awal Kitab", href: "kalam.html" }
];
for (let i = 1; i <= 24; i++) {
  MENU.push({ id: "bab" + i, judul: "Bab " + i, href: "bab" + i + ".html" });
}
MENU.push({ id: "latihan", judul: "Latihan Soal", href: "latihan.html" });

const halaman = document.body.dataset.halaman || "";

document.getElementById("kepala-web").innerHTML = `
<header class="sticky top-0 z-50 shadow-lg" style="background:linear-gradient(135deg,#064e3b,#065f46 55%,#047857)">
  <div class="max-w-5xl mx-auto px-3 sm:px-4 py-3 flex items-center gap-3">
    <a href="index.html" class="flex items-center gap-3">
      <span class="w-11 h-11 rounded-2xl bg-white/15 text-amber-300 flex items-center justify-center text-xl">
        <i class="fa-solid fa-book-open"></i>
      </span>
      <span>
        <span class="block font-extrabold text-white leading-tight">Ajurrumiyyah</span>
        <span class="block text-xs text-emerald-200">Belajar Ilmu Nahwu</span>
      </span>
    </a>
    <button onclick="document.getElementById('menu-utama').classList.toggle('hidden')"
      class="ml-auto bg-white/15 hover:bg-white/25 text-white text-sm font-bold px-4 py-2 rounded-full">
      <i class="fa-solid fa-bars"></i> Menu Utama <i class="fa-solid fa-chevron-down text-xs"></i>
    </button>
  </div>
  <nav id="menu-utama" class="hidden border-t border-white/10">
    <div class="max-w-5xl mx-auto px-3 sm:px-4 py-3 grid grid-cols-3 sm:grid-cols-5 gap-2">
      ${MENU.map(function (m) {
        const aktif = m.id === halaman;
        return `<a href="${m.href}" class="text-center text-sm font-bold px-2 py-2 rounded-xl ${aktif ? "bg-amber-400 text-emerald-950" : "bg-white/10 text-white hover:bg-white/20"}">${m.judul}</a>`;
      }).join("")}
    </div>
  </nav>
</header>`;

document.getElementById("kaki-web").innerHTML = `
<footer class="max-w-5xl mx-auto px-4 py-8 text-center">
  <p class="arab text-2xl text-emerald-800">بَارَكَ اللهُ فِيكَ</p>
  <p class="text-sm text-slate-500 mt-1">Ajurrumiyyah, belajar ilmu nahwu dari awal kitab sampai Bab 24.</p>
  <p class="text-sm mt-3">
    <a href="index.html" class="font-bold text-emerald-700">Beranda</a> ·
    <a href="kalam.html" class="font-bold text-emerald-700">Awal Kitab</a> ·
    <a href="latihan.html" class="font-bold text-emerald-700">Latihan Soal</a>
  </p>
</footer>`;

function buka(nama, el) {
  const detail = document.getElementById("detail-" + nama);
  if (detail) detail.classList.toggle("muncul");
  if (el) el.classList.toggle("terbuka");
}

function kata(nama, el) {
  const kotak = document.getElementById("penjelasan-kata");
  if (!kotak || typeof isiKata === "undefined" || !isiKata[nama]) return;

  document.querySelectorAll(".kata-btn").forEach(function (b) {
    b.classList.remove("bg-white/20", "ring-2", "ring-amber-300");
  });

  if (kotak.dataset.aktif === nama && !kotak.classList.contains("hidden")) {
    kotak.classList.add("hidden");
    kotak.dataset.aktif = "";
    return;
  }

  const d = isiKata[nama];
  kotak.dataset.aktif = nama;
  kotak.className = "text-left rounded-3xl p-5 mt-5 shadow-xl " + d.latar;
  kotak.innerHTML =
    '<p class="arab text-3xl font-bold ' + d.warna + '">' + d.judul + "</p>" +
    '<div class="text-slate-700 mt-2">' + d.isi + "</div>";

  if (el) el.classList.add("bg-white/20", "ring-2", "ring-amber-300");
  kotak.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
