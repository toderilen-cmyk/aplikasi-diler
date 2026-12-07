// app.js - Logika Utama, CRUD, Grafik & Sinkronisasi Cloud Diler Motor
let motors = JSON.parse(localStorage.getItem('dmn_motors')) || [...defaultMotors];
let transactions = JSON.parse(localStorage.getItem('dmn_trx')) || [...defaultTrx];
let barChartInstance = null;
let doughnutChartInstance = null;

function saveCloud() {
  localStorage.setItem('dmn_motors', JSON.stringify(motors));
  localStorage.setItem('dmn_trx', JSON.stringify(transactions));
  refreshAll();
}

function resetDemoData() {
  if (confirm('Kembalikan data ke pengaturan awal default?')) {
    localStorage.removeItem('dmn_motors');
    localStorage.removeItem('dmn_trx');
    motors = [...defaultMotors];
    transactions = [...defaultTrx];
    saveCloud();
  }
}

const fmtRp = (n) => 'Rp ' + Number(n).toLocaleString('id-ID');

// Autentikasi Login
document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const u = document.getElementById('login-user').value;
  const p = document.getElementById('login-pass').value;
  if (u === APP_CONFIG.defaultUser && p === APP_CONFIG.defaultPass) {
    document.getElementById('login-screen').classList.add('hidden');
    refreshAll();
  } else {
    alert('Username atau Password salah!');
  }
});

function logout() {
  document.getElementById('login-screen').classList.remove('hidden');
}

// Navigasi Tab
function switchTab(tab) {
  ['dashboard', 'motor', 'transaksi', 'laporan'].forEach(t => {
    document.getElementById('view-' + t).classList.add('hidden');
    const btn = document.getElementById('nav-' + t);
    btn.classList.remove('bg-blue-700', 'text-white');
    btn.classList.add('text-blue-100');
  });
  document.getElementById('view-' + tab).classList.remove('hidden');
  const activeBtn = document.getElementById('nav-' + tab);
  activeBtn.classList.add('bg-blue-700', 'text-white');
  activeBtn.classList.remove('text-blue-100');
  if (tab === 'dashboard') renderCharts();
}

// CRUD Master Data Motor
function renderMotors() {
  const q = document.getElementById('search-motor').value.toLowerCase();
  const cab = document.getElementById('filter-cabang').value;
  const kat = document.getElementById('filter-kategori').value;

  const filtered = motors.filter(m =>
    (m.nama.toLowerCase().includes(q) || m.kode.toLowerCase().includes(q)) &&
    (!cab || m.cabang === cab) &&
    (!kat || m.kategori === kat)
  );

  const tbody = document.getElementById('motor-table-body');
  tbody.innerHTML = filtered.map((m, idx) => `
    <tr class="hover:bg-slate-50">
      <td class="py-3.5 px-4 font-semibold text-slate-500">${idx + 1}</td>
      <td class="py-3.5 px-4">
        <div class="font-bold text-slate-900">${m.nama}</div>
        <div class="text-xs text-slate-400">KODE: ${m.kode}</div>
      </td>
      <td class="py-3.5 px-4">
        <div class="font-bold text-blue-800">${m.kategori}</div>
        <div class="text-xs text-slate-500">Tahun ${m.tahun}</div>
      </td>
      <td class="py-3.5 px-4">
        <div class="font-semibold text-slate-800">${m.warna}</div>
        <div class="text-xs text-slate-500">${m.cabang}</div>
      </td>
      <td class="py-3.5 px-4">
        <span class="px-2.5 py-1 rounded-full text-xs font-bold ${m.stok > 5 ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'}">${m.stok} Unit</span>
      </td>
      <td class="py-3.5 px-4 font-extrabold text-emerald-700">${fmtRp(m.harga)}</td>
      <td class="py-3.5 px-4 text-center space-x-2">
        <button onclick="editMotor('${m.id}')" class="text-blue-600 hover:text-blue-800"><i class="fa-solid fa-pen-to-square"></i></button>
        <button onclick="deleteMotor('${m.id}')" class="text-rose-600 hover:text-rose-800"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

function openMotorModal() {
  document.getElementById('motor-modal-title').innerText = 'Tambah Unit Motor Baru';
  document.getElementById('motor-form').reset();
  document.getElementById('motor-id').value = '';
  document.getElementById('motor-modal').classList.remove('hidden');
  document.getElementById('motor-modal').classList.add('flex');
}

function closeMotorModal() {
  document.getElementById('motor-modal').classList.add('hidden');
  document.getElementById('motor-modal').classList.remove('flex');
}

function editMotor(id) {
  const m = motors.find(x => x.id === id);
  if (!m) return;
  document.getElementById('motor-modal-title').innerText = 'Ubah Data Unit Motor';
  document.getElementById('motor-id').value = m.id;
  document.getElementById('motor-kode').value = m.kode;
  document.getElementById('motor-nama').value = m.nama;
  document.getElementById('motor-kategori').value = m.kategori;
  document.getElementById('motor-tahun').value = m.tahun;
  document.getElementById('motor-warna').value = m.warna;
  document.getElementById('motor-cabang').value = m.cabang;
  document.getElementById('motor-harga').value = m.harga;
  document.getElementById('motor-stok').value = m.stok;
  document.getElementById('motor-modal').classList.remove('hidden');
  document.getElementById('motor-modal').classList.add('flex');
}

function deleteMotor(id) {
  if (confirm('Hapus data unit motor ini dari Cloud?')) {
    motors = motors.filter(x => x.id !== id);
    saveCloud();
  }
}

document.getElementById('motor-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('motor-id').value;
  const obj = {
    id: id || 'M' + Date.now(),
    kode: document.getElementById('motor-kode').value,
    nama: document.getElementById('motor-nama').value,
    kategori: document.getElementById('motor-kategori').value,
    tahun: Number(document.getElementById('motor-tahun').value),
    warna: document.getElementById('motor-warna').value,
    cabang: document.getElementById('motor-cabang').value,
    harga: Number(document.getElementById('motor-harga').value),
    stok: Number(document.getElementById('motor-stok').value)
  };
  if (id) {
    const idx = motors.findIndex(x => x.id === id);
    motors[idx] = obj;
  } else {
    motors.push(obj);
  }
  closeMotorModal();
  saveCloud();
});

// Transaksi & Pelanggan
function renderTransactions() {
  const tbody = document.getElementById('trx-table-body');
  tbody.innerHTML = transactions.map((t, idx) => `
    <tr class="hover:bg-slate-50">
      <td class="py-3.5 px-4 font-semibold text-slate-500">${idx + 1}</td>
      <td class="py-3.5 px-4">
        <div class="font-bold text-slate-900">${t.faktur}</div>
        <div class="text-xs text-slate-400">${t.tanggal}</div>
      </td>
      <td class="py-3.5 px-4">
        <div class="font-bold text-slate-800">${t.pelanggan}</div>
        <div class="text-xs text-slate-500">NIK: ${t.nik} | HP: ${t.hp}</div>
      </td>
      <td class="py-3.5 px-4 font-semibold text-blue-900">${t.motorNama}</td>
      <td class="py-3.5 px-4">
        <span class="px-2.5 py-1 rounded-full text-xs font-bold ${t.metode === 'Cash' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${t.metode}</span>
      </td>
      <td class="py-3.5 px-4 font-extrabold text-emerald-700">${fmtRp(t.total)}</td>
      <td class="py-3.5 px-4 text-center">
        <button onclick="deleteTrx('${t.id}')" class="text-rose-600 hover:text-rose-800"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

function openTrxModal() {
  const sel = document.getElementById('trx-motor-id');
  sel.innerHTML = motors.filter(m => m.stok > 0).map(m =>
    `<option value="${m.id}">${m.nama} (${m.cabang}) - ${fmtRp(m.harga)} [Stok: ${m.stok}]</option>`
  ).join('');
  document.getElementById('trx-modal').classList.remove('hidden');
  document.getElementById('trx-modal').classList.add('flex');
}

function closeTrxModal() {
  document.getElementById('trx-modal').classList.add('hidden');
  document.getElementById('trx-modal').classList.remove('flex');
}

function deleteTrx(id) {
  if (confirm('Hapus riwayat transaksi ini?')) {
    transactions = transactions.filter(x => x.id !== id);
    saveCloud();
  }
}

document.getElementById('trx-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const motorId = document.getElementById('trx-motor-id').value;
  const motor = motors.find(m => m.id === motorId);
  if (!motor || motor.stok <= 0) return alert('Stok unit habis!');

  motor.stok -= 1;
  const newTrx = {
    id: 'T' + Date.now(),
    faktur: 'INV-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + (transactions.length + 1).toString().padStart(2, '0'),
    tanggal: document.getElementById('trx-tanggal').value,
    nik: document.getElementById('trx-nik').value,
    pelanggan: document.getElementById('trx-pelanggan').value,
    hp: document.getElementById('trx-hp').value,
    motorNama: motor.nama,
    metode: document.getElementById('trx-metode').value,
    total: motor.harga
  };
  transactions.unshift(newTrx);
  closeTrxModal();
  saveCloud();
});

// Grafik Dashboard
function renderCharts() {
  const branchData = APP_CONFIG.branches.map(b =>
    motors.filter(m => m.cabang === b).reduce((s, x) => s + x.stok, 0)
  );

  const ctx1 = document.getElementById('barChart').getContext('2d');
  if (barChartInstance) barChartInstance.destroy();
  barChartInstance = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: ['Kupang', 'Soe', 'Kefamenanu', 'Atambua'],
      datasets: [{ label: 'Unit Stok', data: branchData, backgroundColor: '#1e3a8a', borderRadius: 6 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  });

  const catData = APP_CONFIG.categories.map(c =>
    motors.filter(m => m.kategori === c).reduce((s, x) => s + x.stok, 0)
  );

  const ctx2 = document.getElementById('doughnutChart').getContext('2d');
  if (doughnutChartInstance) doughnutChartInstance.destroy();
  doughnutChartInstance = new Chart(ctx2, {
    type: 'doughnut',
    data: {
      labels: APP_CONFIG.categories,
      datasets: [{ data: catData, backgroundColor: ['#1e3a8a', '#2563eb', '#059669', '#d97706'] }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
}

// Refresh Seluruh Tampilan
function refreshAll() {
  const totalStok = motors.reduce((s, m) => s + m.stok, 0);
  const cashCount = transactions.filter(t => t.metode === 'Cash').length;
  const kreditCount = transactions.filter(t => t.metode === 'Kredit').length;
  const totalOmzet = transactions.reduce((s, t) => s + t.total, 0);

  document.getElementById('badge-motor').innerText = totalStok;
  document.getElementById('badge-trx').innerText = transactions.length;
  document.getElementById('kpi-stok').innerText = totalStok;
  document.getElementById('kpi-terjual').innerText = `${cashCount} Cash / ${kreditCount} Kredit`;
  document.getElementById('kpi-omzet').innerText = fmtRp(totalOmzet);

  document.getElementById('rep-stok').innerText = totalStok + ' Unit';
  document.getElementById('rep-cash').innerText = cashCount + ' Unit';
  document.getElementById('rep-kredit').innerText = kreditCount + ' Unit';
  document.getElementById('rep-omzet').innerText = fmtRp(totalOmzet);

  document.getElementById('rep-motor-body').innerHTML = motors.map((m, i) => `
    <tr>
      <td class="border border-slate-300 p-2">${i + 1}</td>
      <td class="border border-slate-300 p-2">${m.kode}</td>
      <td class="border border-slate-300 p-2 font-bold">${m.nama}</td>
      <td class="border border-slate-300 p-2">${m.kategori}</td>
      <td class="border border-slate-300 p-2">${m.cabang}</td>
      <td class="border border-slate-300 p-2 text-center">${m.stok}</td>
      <td class="border border-slate-300 p-2 text-right">${fmtRp(m.harga)}</td>
    </tr>
  `).join('');

  document.getElementById('rep-trx-body').innerHTML = transactions.map((t, i) => `
    <tr>
      <td class="border border-slate-300 p-2">${i + 1}</td>
      <td class="border border-slate-300 p-2">${t.faktur}</td>
      <td class="border border-slate-300 p-2 font-bold">${t.pelanggan}</td>
      <td class="border border-slate-300 p-2">${t.motorNama}</td>
      <td class="border border-slate-300 p-2">${t.metode}</td>
      <td class="border border-slate-300 p-2 text-right font-bold">${fmtRp(t.total)}</td>
    </tr>
  `).join('');

  renderMotors();
  renderTransactions();
  renderCharts();
}

refreshAll();
