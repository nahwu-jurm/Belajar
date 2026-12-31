const DAFTAR_BAB = [
  {file:'kalam.html', bab:'Awal Kitab', judul:'Jenis-Jenis Kalam', arab:'أَنْوَاعُ الْكَلَامِ', ket:'Isim, fi\'il, harf', warna:'#0e7a63'},
  {file:'bab1.html', bab:'Bab 1', judul:'I\'rab', arab:'بَابُ الْإِعْرَابِ', ket:'Rofa\', nashob, khofadh, jazm', warna:'#d97706'},
  {file:'bab2.html', bab:'Bab 2', judul:'Tanda-Tanda I\'rab', arab:'بَابُ مَعْرِفَةِ عَلَامَاتِ الْإِعْرَابِ', ket:'Rofa\' 4, nashob 5, khofadh 3, jazm 2', warna:'#ca8a04'},
  {file:'bab3.html', bab:'Bab 3', judul:'Fi\'il', arab:'بَابُ الْأَفْعَالِ', ket:'Madhi, mudhori\', amr', warna:'#ea580c'},
  {file:'bab4.html', bab:'Bab 4', judul:'Marfu\'atul Asma\'', arab:'بَابُ مَرْفُوعَاتِ الْأَسْمَاءِ', ket:'Isim yang rofa\' ada tujuh', warna:'#e11d48'},
  {file:'bab5.html', bab:'Bab 5', judul:'Fa\'il', arab:'بَابُ الْفَاعِلِ', ket:'Dzohir dan mudhomar', warna:'#059669'},
  {file:'bab6.html', bab:'Bab 6', judul:'Na\'ibul Fa\'il', arab:'بَابُ الْمَفْعُولِ الَّذِي لَمْ يُسَمَّ فَاعِلُهُ', ket:'Maf\'ul yang tidak disebut fa\'ilnya', warna:'#a21caf'},
  {file:'bab7.html', bab:'Bab 7', judul:'Mubtada\' dan Khobar', arab:'بَابُ الْمُبْتَدَأِ وَالْخَبَرِ', ket:'Yang dibicarakan dan khabarnya', warna:'#2563eb'},
  {file:'bab8.html', bab:'Bab 8', judul:'Amil Mubtada\' Khobar', arab:'بَابُ الْعَوَامِلِ الدَّاخِلَةِ عَلَى الْمُبْتَدَأِ وَالْخَبَرِ', ket:'Kana, inna, dhonantu', warna:'#b45309'},
  {file:'bab9.html', bab:'Bab 9', judul:'Na\'at', arab:'بَابُ النَّعْتِ', ket:'Sifat, ma\'rifat dan nakiroh', warna:'#0f766e'},
  {file:'bab10.html', bab:'Bab 10', judul:'\'Athof', arab:'بَابُ الْعَطْفِ', ket:'Huruf penghubung ada sepuluh', warna:'#65a30d'},
  {file:'bab11.html', bab:'Bab 11', judul:'Taukid', arab:'بَابُ التَّوْكِيدِ', ket:'Penegasan', warna:'#be123c'},
  {file:'bab12.html', bab:'Bab 12', judul:'Badal', arab:'بَابُ الْبَدَلِ', ket:'Pengganti, ada empat macam', warna:'#7c3aed'},
  {file:'bab13.html', bab:'Bab 13', judul:'Manshubatul Asma\'', arab:'بَابُ مَنْصُوبَاتِ الْأَسْمَاءِ', ket:'Isim yang nashob ada lima belas', warna:'#d97706'},
  {file:'bab14.html', bab:'Bab 14', judul:'Maf\'ul Bih', arab:'بَابُ الْمَفْعُولِ بِهِ', ket:'Yang dikenai pekerjaan', warna:'#ea580c'},
  {file:'bab15.html', bab:'Bab 15', judul:'Mashdar', arab:'بَابُ الْمَصْدَرِ', ket:'Maf\'ul muthlaq', warna:'#db2777'},
  {file:'bab16.html', bab:'Bab 16', judul:'Dzhorof', arab:'بَابُ ظَرْفِ الزَّمَانِ وَظَرْفِ الْمَكَانِ', ket:'Keterangan waktu dan tempat', warna:'#0891b2'},
  {file:'bab17.html', bab:'Bab 17', judul:'Hal', arab:'بَابُ الْحَالِ', ket:'Keadaan, bagaimana', warna:'#16a34a'},
  {file:'bab18.html', bab:'Bab 18', judul:'Tamyiz', arab:'بَابُ التَّمْيِيزِ', ket:'Penjelas yang masih samar', warna:'#eab308'},
  {file:'bab19.html', bab:'Bab 19', judul:'Istitsna\'', arab:'بَابُ الِاسْتِثْنَاءِ', ket:'Pengecualian, kecuali', warna:'#0284c7'},
  {file:'bab20.html', bab:'Bab 20', judul:'Laa', arab:'بَابُ لَا', ket:'Tidak ada sama sekali', warna:'#b91c1c'},
  {file:'bab21.html', bab:'Bab 21', judul:'Munada', arab:'بَابُ الْمُنَادَى', ket:'Yang dipanggil', warna:'#9333ea'},
  {file:'bab22.html', bab:'Bab 22', judul:'Maf\'ul Min Ajlih', arab:'بَابُ الْمَفْعُولِ مِنْ أَجْلِهِ', ket:'Karena apa, sebabnya', warna:'#6d28d9'},
  {file:'bab23.html', bab:'Bab 23', judul:'Maf\'ul Ma\'ah', arab:'بَابُ الْمَفْعُولِ مَعَهُ', ket:'Bersama siapa', warna:'#0d9488'},
  {file:'bab24.html', bab:'Bab 24', judul:'Makhfudhatul Asma\'', arab:'بَابُ مَخْفُوضَاتِ الْأَسْمَاءِ', ket:'Isim yang khofadh ada tiga', warna:'#0369a1'}
];

function buka(id, el) {
  const detail = document.getElementById('detail-' + id);
  if (!detail) return;
  const sudah = detail.classList.contains('muncul');
  detail.classList.toggle('muncul', !sudah);
  if (el) el.classList.toggle('terbuka', !sudah);
}

function kata(kunci, el) {
  const kotak = document.getElementById('penjelasan-kata');
  if (!kotak || typeof isiKata === 'undefined' || !isiKata[kunci]) return;
  const d = isiKata[kunci];
  document.querySelectorAll('.kata-btn').forEach(function(b) {
    b.classList.remove('bg-white/20', 'ring-2', 'ring-amber-300');
  });
  if (el) el.classList.add('bg-white/20', 'ring-2', 'ring-amber-300');
  kotak.className = 'text-left bg-white text-slate-800 rounded-3xl p-5 mt-5 shadow-xl';
  kotak.innerHTML =
    '<p class="arab text-2xl font-bold ' + d.warna + '">' + d.judul + '</p>' +
    '<div class="' + d.latar + ' rounded-2xl p-4 mt-3 text-sm">' + d.isi + '</div>';
  kotak.scrollIntoView({behavior: 'smooth', block: 'nearest'});
}

document.addEventListener('DOMContentLoaded', function() {
  const sekarang = location.pathname.split('/').pop() || 'index.html';

  const kepala = document.getElementById('kepala-web');
  if (kepala) {
    let pilihan = '<option value="index.html"' +
      (sekarang === 'index.html' ? ' selected' : '') + '>Menu Utama</option>';
    DAFTAR_BAB.forEach(function(b) {
      pilihan += '<option value="' + b.file + '"' +
        (sekarang === b.file ? ' selected' : '') + '>' +
        b.bab + ': ' + b.judul + '</option>';
    });

    kepala.innerHTML =
      '<header class="sticky top-0 z-50 bg-emerald-900/95 backdrop-blur text-white shadow-lg">' +
        '<div class="max-w-5xl mx-auto px-3 py-3 flex items-center gap-3">' +
          '<a href="index.html" class="flex items-center gap-2 font-extrabold shrink-0">' +
            '<span class="bg-amber-300 text-emerald-950 w-9 h-9 rounded-full flex items-center justify-center">' +
              '<i class="fa-solid fa-book-open"></i></span>' +
            '<span class="leading-tight">Ajurrumiyyah<br>' +
              '<small class="font-semibold text-emerald-200">Ilmu Nahwu</small></span>' +
          '</a>' +
          '<select onchange="if(this.value)location.href=this.value" ' +
            'class="ml-auto min-w-0 max-w-[55%] bg-white text-slate-800 font-semibold text-sm rounded-full px-3 py-2">' +
            pilihan +
          '</select>' +
        '</div>' +
      '</header>';
  }

  const kaki = document.getElementById('kaki-web');
  if (kaki) {
    kaki.innerHTML =
      '<footer class="max-w-5xl mx-auto px-4 pb-10 text-center text-sm text-slate-500">' +
        '<p class="arab text-2xl text-emerald-800">الْآجُرُّومِيَّةُ</p>' +
        '<p class="mt-1">Belajar ilmu nahwu dari awal kitab sampai Bab 24.</p>' +
        '<a href="index.html" class="inline-block mt-3 bg-emerald-700 text-white font-bold px-5 py-2 rounded-full">Menu Utama</a>' +
      '</footer>';
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('sw.js').catch(function() {});
  });
}
