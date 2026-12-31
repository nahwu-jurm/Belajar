// Daftar bab kitab Ajurrumiyyah.
// Awal kitab: anwa'ul kalam. Sesudah itu 24 bab.
const BAB = [
{id:'kalam',file:'kalam.html',no:'Awal',ikon:'fa-shapes',arab:'أَنْوَاعُ الْكَلَامِ',judul:'Jenis-Jenis Kalam',isi:'Isim, fi\'il, dan harf',grad:'from-emerald-500 to-teal-600',lembut:'bg-emerald-100',teks:'text-emerald-700',garis:'border-emerald-400'},
{id:'bab1',file:'bab1.html',no:1,ikon:'fa-arrows-rotate',arab:'بَابُ الْإِعْرَابِ',judul:'I\'rab',isi:'Rofa\', nashob, khofadh, jazm',grad:'from-amber-400 to-orange-500',lembut:'bg-amber-100',teks:'text-amber-700',garis:'border-amber-400'},
{id:'bab2',file:'bab2.html',no:2,ikon:'fa-signs-post',arab:'بَابُ مَعْرِفَةِ عَلَامَاتِ الْإِعْرَابِ',judul:'Tanda-Tanda I\'rab',isi:'Rofa\' 4, nashob 5, khofadh 3, jazm 2, dan fashl mu\'rabat',grad:'from-yellow-500 to-amber-600',lembut:'bg-yellow-100',teks:'text-yellow-700',garis:'border-yellow-400'},
{id:'bab3',file:'bab3.html',no:3,ikon:'fa-person-running',arab:'بَابُ الْأَفْعَالِ',judul:'Fi\'il',isi:'Madhi, mudhori\', dan amr',grad:'from-orange-400 to-red-500',lembut:'bg-orange-100',teks:'text-orange-700',garis:'border-orange-400'},
{id:'bab4',file:'bab4.html',no:4,ikon:'fa-arrow-up',arab:'بَابُ مَرْفُوعَاتِ الْأَسْمَاءِ',judul:'Marfu\'atul Asma\'',isi:'Isim yang rofa\' ada tujuh',grad:'from-rose-400 to-pink-600',lembut:'bg-rose-100',teks:'text-rose-700',garis:'border-rose-400'},
{id:'bab5',file:'bab5.html',no:5,ikon:'fa-user-check',arab:'بَابُ الْفَاعِلِ',judul:'Fa\'il',isi:'Dhohir dan mudhmar',grad:'from-cyan-500 to-sky-600',lembut:'bg-cyan-100',teks:'text-cyan-700',garis:'border-cyan-400'},
{id:'bab6',file:'bab6.html',no:6,ikon:'fa-user-slash',arab:'بَابُ الْمَفْعُولِ الَّذِي لَمْ يُسَمَّ فَاعِلُهُ',judul:'Na\'ibul Fa\'il',isi:'Maf\'ul yang tidak disebut fa\'ilnya',grad:'from-indigo-400 to-blue-600',lembut:'bg-indigo-100',teks:'text-indigo-700',garis:'border-indigo-400'},
{id:'bab7',file:'bab7.html',no:7,ikon:'fa-align-right',arab:'بَابُ الْمُبْتَدَأِ وَالْخَبَرِ',judul:'Mubtada\' dan Khobar',isi:'Isim di awal kalimat dan khobarnya',grad:'from-teal-400 to-emerald-600',lembut:'bg-teal-100',teks:'text-teal-700',garis:'border-teal-400'},
{id:'bab8',file:'bab8.html',no:8,ikon:'fa-wand-magic-sparkles',arab:'بَابُ الْعَوَامِلِ الدَّاخِلَةِ عَلَى الْمُبْتَدَأِ وَالْخَبَرِ',judul:'Amil yang Masuk Mubtada\' Khobar',isi:'Kana, inna, dhonna dan saudaranya',grad:'from-fuchsia-400 to-purple-600',lembut:'bg-fuchsia-100',teks:'text-fuchsia-700',garis:'border-fuchsia-400'},
{id:'bab9',file:'bab9.html',no:9,ikon:'fa-tag',arab:'بَابُ النَّعْتِ',judul:'Na\'at',isi:'Sifat yang mengikuti man\'utnya',grad:'from-lime-500 to-green-600',lembut:'bg-lime-100',teks:'text-lime-700',garis:'border-lime-400'},
{id:'bab10',file:'bab10.html',no:10,ikon:'fa-link',arab:'بَابُ الْعَطْفِ',judul:'\'Athof',isi:'Sambungan dengan huruf \'athof',grad:'from-sky-400 to-cyan-600',lembut:'bg-sky-100',teks:'text-sky-700',garis:'border-sky-400'},
{id:'bab11',file:'bab11.html',no:11,ikon:'fa-bullhorn',arab:'بَابُ التَّوْكِيدِ',judul:'Taukid',isi:'Penegasan, nafsu dan \'ainu',grad:'from-red-400 to-rose-600',lembut:'bg-red-100',teks:'text-red-700',garis:'border-red-400'},
{id:'bab12',file:'bab12.html',no:12,ikon:'fa-repeat',arab:'بَابُ الْبَدَلِ',judul:'Badal',isi:'Pengganti, ada empat macam',grad:'from-violet-400 to-violet-600',lembut:'bg-violet-100',teks:'text-violet-700',garis:'border-violet-400'},
{id:'bab13',file:'bab13.html',no:13,ikon:'fa-arrow-down',arab:'بَابُ مَنْصُوبَاتِ الْأَسْمَاءِ',judul:'Manshubatul Asma\'',isi:'Isim yang nashob ada lima belas',grad:'from-amber-500 to-yellow-600',lembut:'bg-amber-100',teks:'text-amber-700',garis:'border-amber-400'},
{id:'bab14',file:'bab14.html',no:14,ikon:'fa-bullseye',arab:'بَابُ الْمَفْعُولِ بِهِ',judul:'Maf\'ul Bih',isi:'Yang dikenai pekerjaan fa\'il',grad:'from-orange-500 to-amber-600',lembut:'bg-orange-100',teks:'text-orange-700',garis:'border-orange-400'},
{id:'bab15',file:'bab15.html',no:15,ikon:'fa-seedling',arab:'بَابُ الْمَصْدَرِ',judul:'Mashdar',isi:'Nama pekerjaan, maf\'ul muthlaq',grad:'from-green-400 to-emerald-600',lembut:'bg-green-100',teks:'text-green-700',garis:'border-green-400'},
{id:'bab16',file:'bab16.html',no:16,ikon:'fa-clock',arab:'بَابُ ظَرْفِ الزَّمَانِ وَظَرْفِ الْمَكَانِ',judul:'Dzorof Zaman dan Makan',isi:'Keterangan waktu dan tempat',grad:'from-blue-400 to-indigo-600',lembut:'bg-blue-100',teks:'text-blue-700',garis:'border-blue-400'},
{id:'bab17',file:'bab17.html',no:17,ikon:'fa-person',arab:'بَابُ الْحَالِ',judul:'Hal',isi:'Keadaan fa\'il atau maf\'ul',grad:'from-pink-400 to-rose-500',lembut:'bg-pink-100',teks:'text-pink-700',garis:'border-pink-400'},
{id:'bab18',file:'bab18.html',no:18,ikon:'fa-scale-balanced',arab:'بَابُ التَّمْيِيزِ',judul:'Tamyiz',isi:'Penjelas yang menghilangkan samar',grad:'from-stone-400 to-stone-600',lembut:'bg-stone-100',teks:'text-stone-700',garis:'border-stone-400'},
{id:'bab19',file:'bab19.html',no:19,ikon:'fa-filter',arab:'بَابُ الِاسْتِثْنَاءِ',judul:'Istitsna\'',isi:'Pengecualian dengan illa',grad:'from-purple-400 to-indigo-600',lembut:'bg-purple-100',teks:'text-purple-700',garis:'border-purple-400'},
{id:'bab20',file:'bab20.html',no:20,ikon:'fa-ban',arab:'بَابُ لَا',judul:'La',isi:'La nafiyah lil jinsi',grad:'from-red-500 to-red-700',lembut:'bg-red-100',teks:'text-red-700',garis:'border-red-400'},
{id:'bab21',file:'bab21.html',no:21,ikon:'fa-hand',arab:'بَابُ الْمُنَادَى',judul:'Munada',isi:'Panggilan dengan ya',grad:'from-cyan-400 to-teal-600',lembut:'bg-cyan-100',teks:'text-cyan-700',garis:'border-cyan-400'},
{id:'bab22',file:'bab22.html',no:22,ikon:'fa-circle-question',arab:'بَابُ الْمَفْعُولِ مِنْ أَجْلِهِ',judul:'Maf\'ul Min Ajlih',isi:'Alasan pekerjaan dilakukan',grad:'from-yellow-400 to-orange-500',lembut:'bg-yellow-100',teks:'text-yellow-700',garis:'border-yellow-400'},
{id:'bab23',file:'bab23.html',no:23,ikon:'fa-user-group',arab:'بَابُ الْمَفْعُولِ مَعَهُ',judul:'Maf\'ul Ma\'ah',isi:'Bersama, sesudah wawu ma\'iyyah',grad:'from-emerald-400 to-green-600',lembut:'bg-emerald-100',teks:'text-emerald-700',garis:'border-emerald-400'},
{id:'bab24',file:'bab24.html',no:24,ikon:'fa-arrow-down-long',arab:'بَابُ مَخْفُوضَاتِ الْأَسْمَاءِ',judul:'Makhfudhatul Asma\'',isi:'Isim yang khofadh ada tiga',grad:'from-slate-500 to-slate-700',lembut:'bg-slate-100',teks:'text-slate-700',garis:'border-slate-400'}
];
const B = {}; BAB.forEach(b => B[b.id] = b);

// Tulisan nomor bab: yang awal kitab tidak pakai kata Bab
function labelBab(b){ return b.no === 'Awal' ? 'Awal Kitab' : 'Bab ' + b.no; }

document.addEventListener('DOMContentLoaded', () => {
  const aktif = document.body.dataset.halaman || 'menu';
  const tombol = (id, file, teks) =>
    `<a href="${file}" class="px-4 py-2 rounded-full whitespace-nowrap ${aktif===id?'bg-amber-400 text-emerald-900':'bg-white/15 text-white'}">${teks}</a>`;

  document.getElementById('kepala-web').innerHTML = `
  <header class="bg-gradient-to-r from-emerald-900 to-teal-700 text-white sticky top-0 z-40 shadow-xl">
    <div class="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
      <a href="index.html" class="flex items-center gap-3">
        <span class="w-11 h-11 rounded-2xl bg-amber-400 text-emerald-900 flex items-center justify-center text-xl shadow"><i class="fa-solid fa-book-open"></i></span>
        <span><span class="block font-bold leading-none">الْمُقَدِّمَةُ الْآجُرُّومِيَّةُ</span>
        <span class="block text-xs text-yellow-300 mt-1">Al-Muqaddimah Al-Ajurrumiyyah, 24 bab</span></span>
      </a>
    </div>
    <nav class="max-w-5xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto text-sm font-semibold">
      ${tombol('menu','index.html','Menu')}
      ${BAB.map(b => tombol(b.id, b.file, labelBab(b)+': '+b.judul)).join('')}
      ${tombol('kuis','kuis.html','Latihan Soal')}
    </nav>
  </header>`;

  document.getElementById('kaki-web').innerHTML = `
  <footer class="bg-emerald-900 text-emerald-200 text-sm text-center py-8 mt-8">
    <p class="arab text-2xl text-white">الْمُقَدِّمَةُ الْآجُرُّومِيَّةُ</p>
    <p class="mt-1">Ibnu Ajurrum, Muhammad bin Muhammad bin Dawud ash-Shinhaji</p>
    <p class="text-xs mt-2 opacity-80">Awal kitab أَنْوَاعُ الْكَلَامِ, lalu 24 bab sampai بَابُ مَخْفُوضَاتِ الْأَسْمَاءِ</p>
  </footer>`;
});

function kepala(b, sub){return `
<div class="relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${b.grad} text-white shadow-xl text-center p-8">
<div class="absolute inset-0 pola"></div><div class="relative">
<span class="bg-white/25 text-xs font-bold px-3 py-1 rounded-full">${labelBab(b).toUpperCase()}</span>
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

function buka(nama, kotak){
  const d = document.getElementById('detail-' + nama);
  const sudah = d.classList.contains('muncul');
  document.querySelectorAll('.detail').forEach(x => x.classList.remove('muncul'));
  document.querySelectorAll('.kotak-jenis').forEach(x => x.classList.remove('terbuka'));
  if(!sudah){ d.classList.add('muncul'); kotak.classList.add('terbuka'); }
}

function kata(nama, tombol){
  const kotak = document.getElementById('penjelasan-kata');
  const sudah = tombol.classList.contains('bg-white/20');
  document.querySelectorAll('.kata-btn').forEach(x => x.classList.remove('bg-white/20','ring-2','ring-amber-300'));
  if(sudah){ kotak.classList.add('hidden'); return; }
  tombol.classList.add('bg-white/20','ring-2','ring-amber-300');
  const k = isiKata[nama];
  kotak.innerHTML = `<p class="arab text-3xl font-bold ${k.warna}">${k.judul}</p>
  <div class="text-sm leading-relaxed mt-2 ${k.latar} rounded-2xl p-4">${k.isi}</div>`;
  kotak.classList.remove('hidden'); kotak.classList.add('naik');
}
