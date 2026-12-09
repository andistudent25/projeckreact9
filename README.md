&lt;div align=&quot;center&quot;&gt;

# 🛒 Katalog Toko M9

**Aplikasi katalog produk modern yang responsif dan dinamis dengan pencarian instan serta filter kategori.**





&lt;br /&gt;



&lt;/div&gt;

## ✨ Sorotan Fitur

- **Pencarian Instan Berbasis State** — Menyaring produk secara *real-time* berdasarkan kata kunci nama produk, dioptimalkan dengan `useMemo` agar render tetap ringan.
- **Panel Filter Kategori Collapsible** — Navigasi kategori (`Semua`, `Minuman`, `Makanan`, `Camilan`) dalam panel buka-tutup yang ringkas dan aksesibel (`aria-expanded`, `role="tablist"`).
- **Kartu Produk Dinamis** — Menampilkan avatar inisial otomatis, label **Unggulan**, badge kategori, harga berformat Rupiah (`Intl.NumberFormat`), serta status ketersediaan stok (`Stok N` atau `Habis`).
- **Empty State Interaktif** — Memberikan umpan balik visual yang jelas saat kombinasi pencarian dan kategori tidak menghasilkan produk, lengkap dengan tombol reset satu klik.
- **Desain Responsif & Modular** — Mengusung CSS modular per komponen dan *design tokens* terpusat di `variables.css` agar tampilan konsisten di desktop maupun mobile.

## 🧩 Arsitektur Komponen

| Komponen / Modul | Peran Utama |
| :--- | :--- |
| `Header` | Menampilkan identitas **Katalog Toko M9** beserta badge jumlah produk yang sedang tampil. |
| `FilterKategori` | Mengelola input pencarian dan panel pilihan kategori aktif. |
| `DaftarProduk` | Mengatur tata letak grid kartu produk dengan animasi bertahap serta fallback ke `EmptyState`. |
| `KartuProduk` | Merender detail tiap item (inisial, status unggulan, kategori, harga Rupiah, dan indikator stok). |
| `EmptyState` | Tampilan kosong beserta aksi reset filter ke kondisi awal. |
| `data/produk.js` | Sumber data katalog (`dataProduk`) dan daftar kategori (`daftarKategori`). |
| `utils/format.js` | Utilitas pemformatan mata uang Rupiah (`formatRupiah`) dan generator inisial (`getInisial`). |

## 📁 Struktur Direktori

```text
projeckreact9/
├── docs/
│   └── preview.png
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── DaftarProduk/
│   │   ├── EmptyState/
│   │   ├── FilterKategori/
│   │   ├── Header/
│   │   └── KartuProduk/
│   ├── data/
│   │   └── produk.js
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   ├── utils/
│   │   └── format.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🛠️ Teknologi

- **UI Library:** React `^19.3.1`
- **Build Tool:** Vite `^8.4.0`
- **Code Quality:** ESLint `^10.15.0`
- **Styling:** Vanilla CSS modular dengan CSS Custom Properties

## 📄 Lisensi

Didistribusikan di bawah lisensi **MIT**. Lihat file [LICENSE](https://www.google.com/search?q=LICENSE) untuk informasi selengkapnya.
