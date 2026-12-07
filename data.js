// data.js - Dataset Awal & Konfigurasi Penyimpanan Cloud Diler Motor
const APP_CONFIG = {
  appName: 'DILER MOTOR NUSANTARA',
  defaultUser: 'admin',
  defaultPass: 'admin123',
  branches: [
    'Cabang Pusat Kupang',
    'Cabang Soe',
    'Cabang Kefamenanu',
    'Cabang Atambua'
  ],
  categories: [
    'Matic',
    'Sport',
    'Cub / Bebek',
    'EV / Listrik'
  ]
};

const defaultMotors = [
  { id: 'M1', kode: 'MTR-HND-01', nama: 'Honda Vario 160 ABS', kategori: 'Matic', tahun: 2026, warna: 'Matte Black', cabang: 'Cabang Pusat Kupang', harga: 29800000, stok: 14 },
  { id: 'M2', kode: 'MTR-YMH-02', nama: 'Yamaha NMAX Turbo 155', kategori: 'Matic', tahun: 2026, warna: 'Magma Black', cabang: 'Cabang Pusat Kupang', harga: 37500000, stok: 9 },
  { id: 'M3', kode: 'MTR-HND-03', nama: 'Honda CRF150L', kategori: 'Sport', tahun: 2026, warna: 'Extreme Red', cabang: 'Cabang Soe', harga: 36900000, stok: 8 },
  { id: 'M4', kode: 'MTR-HND-04', nama: 'Honda BeAT Deluxe SmartKey', kategori: 'Matic', tahun: 2026, warna: 'Matte Silver', cabang: 'Cabang Kefamenanu', harga: 20450000, stok: 18 },
  { id: 'M5', kode: 'MTR-YMH-05', nama: 'Yamaha WR155R', kategori: 'Sport', tahun: 2026, warna: 'Yamaha Blue', cabang: 'Cabang Atambua', harga: 39200000, stok: 6 },
  { id: 'M6', kode: 'MTR-HND-06', nama: 'Honda Supra GTR 150', kategori: 'Cub / Bebek', tahun: 2026, warna: 'Sporty Red', cabang: 'Cabang Soe', harga: 25900000, stok: 7 },
  { id: 'M7', kode: 'MTR-HND-07', nama: 'Honda EM1 e: Electric', kategori: 'EV / Listrik', tahun: 2026, warna: 'Innovative White', cabang: 'Cabang Pusat Kupang', harga: 33000000, stok: 5 }
];

const defaultTrx = [
  { id: 'T1', faktur: 'INV-20261201-01', tanggal: '2026-12-01', nik: '5371041205950002', pelanggan: 'Budi Santoso', hp: '081238901122', motorNama: 'Honda Vario 160 ABS', metode: 'Cash', total: 29800000 },
  { id: 'T2', faktur: 'INV-20261203-02', tanggal: '2026-12-03', nik: '5302014508990004', pelanggan: 'Siti Rahmawati', hp: '085239887711', motorNama: 'Yamaha NMAX Turbo 155', metode: 'Kredit', total: 37500000 },
  { id: 'T3', faktur: 'INV-20261205-03', tanggal: '2026-12-05', nik: '5303051107920001', pelanggan: 'Ahmad Pratama', hp: '081339445566', motorNama: 'Honda CRF150L', metode: 'Kredit', total: 36900000 },
  { id: 'T4', faktur: 'INV-20261207-04', tanggal: '2026-12-07', nik: '5371026503970003', pelanggan: 'Dewi Kusuma', hp: '082144556677', motorNama: 'Honda BeAT Deluxe SmartKey', metode: 'Cash', total: 20450000 }
];
