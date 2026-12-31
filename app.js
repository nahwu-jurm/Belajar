// Daftar semua bab. Nambah bab baru cukup tambah satu baris di sini.
const BAB = [
{id:'bab1',file:'bab1.html',no:1,ikon:'fa-shapes',arab:'أَنْوَاعُ الْكَلَامِ',judul:'Macam-Macam Kata',isi:'Kata bahasa Arab cuma ada 3: kata benda, kata kerja, huruf pembantu',grad:'from-emerald-500 to-teal-600',lembut:'bg-emerald-100',teks:'text-emerald-700',garis:'border-emerald-400'},
{id:'bab2',file:'bab2.html',no:2,ikon:'fa-arrows-rotate',arab:'بَابُ الْإِعْرَابِ',judul:'Akhir Kata Bisa Berubah',isi:'Kenapa akhir kata kadang u, kadang a, kadang i',grad:'from-amber-400 to-orange-500',lembut:'bg-amber-100',teks:'text-amber-700',garis:'border-amber-400'},
{id:'bab3',file:'bab3.html',no:3,ikon:'fa-font',arab:'الْمُعْرَبَاتُ',judul:'Cara Berubahnya',isi:'Ada yang berubah harakatnya, ada yang berubah hurufnya',grad:'from-violet-500 to-purple-600',lembut:'bg-violet-100',teks:'text-violet-700',garis:'border-violet-400'},
{id:'bab4',file:'bab4.html',no:4,ikon:'fa-person-running',arab:'بَابُ الْأَفْعَالِ',judul:'Kata Kerja',isi:'Sudah lewat, sekarang, dan perintah',grad:'from-orange-400 to-red-500',lembut:'bg-orange-100',teks:'text-orange-700',garis:'border-orange-400'},
{id:'bab5',file:'bab5.html',no:5,ikon:'fa-arrow-up',arab:'بَابُ مَرْفُوعَاتِ الْأَسْمَاءِ',judul:'Yang Akhirnya Bunyi U',isi:'Tujuh macam kata benda yang akhirannya bunyi u',grad:'from-rose-400 to-pink-600',lembut:'bg-rose-100',teks:'text-rose-700',garis:'border-rose-400'},
{id:'bab6',file:'bab6.html',no:6,ikon:'fa-user-check',arab:'بَابُ الْفَاعِلِ',judul:'Pelaku',isi:'Siapa yang melakukan pekerjaan',grad:'from-cyan-500 to-sky-600',lembut:'bg-cyan-100',teks:'text-cyan-700',garis:'border-cyan-400'}
];
const B = {}; BAB.forEach(b => B[b.id] = b);

// Menu atas dan kaki halaman, dibuat otomatis di semua file
document.addEventListener('DOMContentLoaded', () => {
  const aktif = document.body.dataset.halaman || 'menu';
  const tombol = (id, file, teks) =>
    `<a href="${file}" class="px-4 py-2 rounded-full whitespace-nowrap ${aktif===id?'bg-amber-400 text-emerald-900':'bg-white/15 text-white'}">${teks}</a>`;

  document.getElementById('kepala-web').innerHTML = `
  <header class="bg-gradient-to-r from-emerald-900 to-teal-700 text-white sticky top-0 z-40 shadow-xl">
    <div class="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
      <a href="index.html" class="flex items-center gap-3">
        <span class="w-11 h-11 rounded-2xl bg-amber-400 text-emerald-900 flex items-center justify-center text-xl shadow"><i class="fa-solid fa-book-open"></i></span>
        <span><span class="block font-bold leading-none">BELAJAR BAHASA ARAB</span>
        <span class="block text-xs text-yellow-300 mt-1">Kitab Ajurrumiyyah, dijelaskan pelan-pelan</span></span>
      </a>
    </div>
    <nav class="max-w-5xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto text-sm font-semibold">
      ${tombol('menu','index.html','Menu')}
      ${BAB.map(b => tombol(b.id, b.file, 'Bab '+b.no+': '+b.judul)).join('')}
      ${tombol('kuis','kuis.html','Latihan Soal')}
    </nav>
  </header>`;

  document.getElementById('kaki-web').innerHTML = `
  <footer class="bg-emerald-900 text-emerald-200 text-sm text-center py-8 mt-8">
    <p class="font-bold text-white">Belajar Bahasa Arab, Kitab Ajurrumiyyah</p>
    <p class="mt-1">${BAB.map(b=>'Bab '+b.no+' '+b.judul).join(' &middot; ')}</p>
  </footer>`;
});

// Potongan tampilan yang dipakai berulang di tiap bab
function kepala(b, sub){return `
<div class="relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${b.grad} text-white shadow-xl text-center p-8">
<div class="absolute inset-0 pola"></div><div class="relative">
<span class="bg-white/25 text-xs font-bold px-3 py-1 rounded-full">BAB ${b.no}</span>
<p class="mt-3"><i class="fa-solid ${b.ikon} text-5xl"></i></p>
<p class="arab text-5xl font-bold mt-2">${b.arab}</p>
<p class="font-bold text-2xl mt-1">${b.judul}</p>
<p class="text-white/85 text-sm">${sub}</p></div></div>`}

function kotak(judul, isi, b){return `
<div class="bg-white rounded-[2rem] shadow-lg border-b-8 ${b.garis} p-6 naik">
<h2 class="font-bold text-xl mb-3">${judul}</h2>${isi}</div>`}

function matn(t, b){return `
<p class="arab text-2xl sm:text-[1.7rem] text-center ${b.lembut} rounded-3xl p-5">${t}</p>
<p class="text-xs text-center text-slate-400 mt-2">Ini tulisan asli dari kitabnya</p>`}

function daftar(data, b){return '<div class="space-y-3">'+data.map((i,n)=>`
<div class="grid md:grid-cols-4 gap-3 items-center bg-slate-50 rounded-3xl p-4">
<div class="flex items-center gap-3">
<span class="w-10 h-10 shrink-0 rounded-2xl bg-gradient-to-br ${b.grad} text-white font-bold flex items-center justify-center shadow">${n+1}</span>
<div><p class="arab text-2xl leading-tight">${i[0]}</p><p class="text-sm font-bold">${i[1]}</p></div></div>
<p class="text-sm text-slate-600 md:col-span-2">${i[2]}</p>
<p class="arab text-xl bg-white rounded-2xl px-3 py-2 text-center shadow-sm">${i[3]}</p></div>`).join('')+'</div>'}

function lanjut(file, teks){return `
<a href="${file}" class="block text-center w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold py-4 rounded-full text-lg shadow-xl kartu">${teks}</a>`}