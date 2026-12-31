const MENU = [
  { id: "beranda", judul: "Beranda", href: "index.html" },
  { id: "awal", judul: "Awal Kitab", href: "awal.html" }
];
for (let i = 1; i <= 24; i++) {
  MENU.push({ id: "bab" + i, judul: "Bab " + i, href: "bab" + i + ".html" });
}
MENU.push({ id: "latihan", judul: "Latihan Soal", href: "latihan.html" });

const halaman = document.body.dataset.halaman || "";

document.getElementById("kepala-web").innerHTML = `
<header class="sticky top-0 z-50 bg-white/95 backdrop-blur shadow">
  <div class="max-w-5xl mx-auto px-3 sm:px-4 py-3 flex items-center gap-3">
    <a href="index.html" class="flex items-center gap-3 shrink-0">
      <span class="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center text-xl shadow">
        <i class="fa-solid fa-book-open"></i>
      </span>
      <span>
        <span class="block font-extrabold text-slate-800 leading-tight">Ajurrumiyyah</span>
        <span class="block text-xs text-slate-500">Belajar Ilmu Nahwu</span>
      </span>
    </a>
    <a href="latihan.html" class="ml-auto shrink-0 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow">
      <i class="fa-solid fa-pen-to-square"></i> Latihan Soal
    </a>
  </div>
  <nav class="border-t border-orange-100">
    <div class="max-w-5xl mx-auto px-3 sm:px-4 py-2 flex gap-2 overflow-x-auto">
      ${MENU.map(function (m) {
        const aktif = m.id === halaman;
        return `<a href="${m.href}" class="shrink-0 text-sm font-bold px-4 py-1.5 rounded-full ${aktif ? "bg-orange-600 text-white shadow" : "bg-orange-50 text-orange-700 hover:bg-orange-100"}">${m.judul}</a>`;
      }).join("")}
    </div>
  </nav>
</header>`;

document.getElementById("kaki-web").innerHTML = `
<footer class="max-w-5xl mx-auto px-4 py-8 text-center">
  <p class="arab text-2xl text-orange-700">بَارَكَ اللهُ فِيكَ</p>
  <p class="text-sm text-slate-500 mt-1">Ajurrumiyyah, belajar ilmu nahwu dari awal kitab sampai Bab 24.</p>
  <p class="text-sm mt-3">
    <a href="index.html" class="font-bold text-orange-600">Beranda</a> ·
    <a href="awal.html" class="font-bold text-orange-600">Awal Kitab</a> ·
    <a href="latihan.html" class="font-bold text-orange-600">Latihan Soal</a>
  </p>
</footer>`;

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
