const pageNames = {
  dashboard: ['Dashboard', 'Dashboard Rantai Pasok Garam', 'Pantau kondisi produksi dan alur persediaan garam di wilayah Pamekasan, Madura.'],
  dinamik: ['Sistem Dinamik', 'Sistem Dinamik', 'Input variabel dan simulasi model rantai pasok garam.'],
  produksi: ['Data Produksi', 'Data Produksi Garam', 'Pengelolaan data produksi dan hasil panen garam.'],
  spk: ['Perhitungan SPK', 'Perhitungan Sistem Pendukung Keputusan', 'Analisis alternatif menggunakan metode PROMETHEE.'],
  laporan: ['Laporan', 'Laporan Sistem', 'Ringkasan hasil pengolahan data dan simulasi.']
};
function bukaHalaman(page) {
  const key = pageNames[page] ? page : 'dashboard';
  document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.page === key));
  document.getElementById('crumb').textContent = pageNames[key][0];
  document.getElementById('dashboardPage').hidden = key !== 'dashboard';
  document.getElementById('otherPage').hidden = key === 'dashboard';
  document.getElementById('otherTitle').textContent = pageNames[key][1];
  document.getElementById('otherDesc').textContent = pageNames[key][2];
  document.getElementById('sidebar').classList.remove('open');
  if (location.hash !== '#' + key) history.replaceState(null, '', '#' + key);
}
document.querySelectorAll('[data-page]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); bukaHalaman(link.dataset.page); }));
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => bukaHalaman(button.dataset.go)));
document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('startBtn').addEventListener('click', () => bukaHalaman('dinamik'));
const initialPage = location.hash.replace('#', '');
if (pageNames[initialPage]) bukaHalaman(initialPage);
