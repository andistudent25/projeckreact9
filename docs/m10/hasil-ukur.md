# Hasil Ukur — LAMA vs BARU

- LAMA = `/home/kandakarcax/Documents/projeckreact9` (port 5173) — `Header.jsx` tanpa `header__text`, `.filter__search` tanpa `min-width: 0`.
- BARU = `/home/kandakarcax/Documents/projeckreact9-main` (port 5174) — `Header.jsx` mengandung `className="header__text"`, `.filter__search` mengandung `min-width: 0`.
- Metode: Chromium headless (Playwright, Chrome Headless Shell 160.0.8195.19), DPR 1, tema terang untuk keduanya, cache dimatikan (CDP `Network.setCacheDisabled`) lalu halaman dimuat ulang, angka dari `getBoundingClientRect` / `scrollWidth` / `clientWidth` di browser nyata. Anotasi label disisipkan sesudah pengukuran, di tepi bawah viewport, tidak menutupi header/filter yang dibuktikan.
- Node v20.19.2 (memenuhi syarat ≥ 20.19), `node_modules` sudah ada di kedua folder, tidak ada `npm install`, tidak ada file proyek yang diubah.

## Temuan 1 — viewport 360×480, tanpa klik (`temuan1-sebelum.png` / `temuan1-sesudah.png`)

| Ukuran | LAMA | BARU |
|---|---|---|
| Lebar viewport (px) | 360 | 360 |
| Tinggi viewport (px) | 480 | 480 |
| `documentElement.scrollWidth` (px) | 371 | 360 |
| `documentElement.clientWidth` (px) | 360 | 360 |
| Tinggi `.chip` pertama (px) | 39 | 44 |
| Tinggi `.filter__toggle` (px) | 39,61 | 46 |
| Tinggi `.filter__search input` (px) | 33 | 44 |
| Lebar `.filter__search input` (px) | 203 | 175,89 |
| Posisi x–kanan input (px) | 155,11–358,11 | 155,11–331 |
| Lebar kotak `.filter__search` (px) | 252 | 224,89 |
| Posisi x–kanan kotak pencarian (px) | 119,11–371,11 | 119,11–344 |
| Tinggi `header` (px) | 65 | 65 |
| Posisi y–bawah judul `.header__title` (px) | 22,41–41,59 | 22,41–41,59 |
| Posisi x–kanan badge `.header__badge` (px) | 255,59–344 | 255,59–344 |
| Posisi y–bawah badge (px) | 18,41–45,59 | 18,41–45,59 |

## Temuan 2 — viewport 360×480, sesudah klik `.filter__toggle` (`temuan2-sebelum.png` / `temuan2-sesudah.png`)

| Ukuran | LAMA | BARU |
|---|---|---|
| Lebar viewport (px) | 360 | 360 |
| Tinggi viewport (px) | 480 | 480 |
| `documentElement.scrollWidth` (px) | 371 | 360 |
| `documentElement.clientWidth` (px) | 360 | 360 |
| Tinggi `.chip` pertama (px) | 39 | 44 |
| Tinggi `.filter__toggle` (px) | 39,61 | 46 |
| Tinggi `.filter__search input` (px) | 33 | 44 |
| Lebar `.filter__search input` (px) | 203 | 175,89 |
| Posisi x–kanan input (px) | 155,11–358,11 | 155,11–331 |
| Lebar kotak `.filter__search` (px) | 252 | 224,89 |
| Posisi x–kanan kotak pencarian (px) | 119,11–371,11 | 119,11–344 |
| Tinggi `header` (px) | 65 | 65 |
| Posisi y–bawah judul `.header__title` (px) | 22,41–41,59 | 22,41–41,59 |
| Posisi x–kanan badge `.header__badge` (px) | 255,59–344 | 255,59–344 |
| Posisi y–bawah badge (px) | 18,41–45,59 | 18,41–45,59 |

## Temuan 3 — viewport 180×640 (setara zoom 200%), sesudah klik `.filter__toggle` (`temuan3-sebelum.png` / `temuan3-sesudah.png`)

| Ukuran | LAMA | BARU |
|---|---|---|
| Lebar viewport (px) | 180 | 180 |
| Tinggi viewport (px) | 640 | 640 |
| `documentElement.scrollWidth` (px) | 371 | 192 |
| `documentElement.clientWidth` (px) | 180 | 180 |
| Tinggi `.chip` pertama (px) | 39 | 44 |
| Tinggi `.filter__toggle` (px) | 39,61 | 44 |
| Tinggi `.filter__search input` (px) | 33 | 44 |
| Lebar `.filter__search input` (px) | 203 | 99 |
| Posisi x–kanan input (px) | 155,11–358,11 | 52–151 |
| Lebar kotak `.filter__search` (px) | 252 | 148 |
| Posisi x–kanan kotak pencarian (px) | 119,11–371,11 | 16–164 |
| Tinggi `header` (px) | 65 | 92,19 |
| Posisi y–bawah judul `.header__title` (px) | 22,41–41,59 | 8,81–47,19 |
| Posisi x–kanan badge `.header__badge` (px) | 75,59–164 | 16–104,41 |
| Posisi y–bawah badge (px) | 18,41–45,59 | 56–83,19 |

## Catatan jujur — angka nyata vs angka perkiraan di instruksi

1. Temuan 1: `scrollWidth` LAMA terukur **371**, bukan ±367 seperti perkiraan; BARU **360** = `clientWidth` 360. Jadi perbedaannya nyata (kotak pencarian LAMA berakhir di x=371,11, terpotong di tepi kanan; BARU berakhir di x=344, utuh di dalam viewport). Selisih 4px dari perkiraan kemungkinan karena font sistem di mesin ini (sans = DejaVu Sans) membuat tombol toggle lebih lebar (95,11px); ini dugaan, bukan kepastian.
2. Temuan 2: tinggi LAMA chip 39px, toggle 39,61px, input 33px — sesuai perkiraan ±39/40/33. BARU chip 44px dan input 44px, tetapi toggle terukur **46px**, bukan 44px: di lebar 360 toggle ikut meregang (`align-items: stretch`) mengikuti kotak pencarian setinggi 46px (input 44px + border). Di lebar 180 (Temuan 3) toggle BARU terukur 44px karena pencarian turun ke baris sendiri.
3. Temuan 3: lebar input LAMA terukur **203px**, bukan ±4px seperti perkiraan. Input itu membentang x=155,11–358,11 pada viewport 180px, jadi yang terlihat hanya potongan kirinya (±24,89px) dan sisanya di luar tepi kanan (`scrollWidth` 371). BARU: input 99px di baris sendiri (x=52–151), layak pakai.
4. Temuan 3 BARU masih punya `scrollWidth` 192 > `clientWidth` 180 (overflow 12px). Elemen terkanan yang terdeteksi: `div.daftar__item` kanan=191,55, `article.kartu` kanan=191,55, `div.daftar__item` kanan=191,55, `article.kartu` kanan=191,55, `div.daftar__item` kanan=191,55. Ini di luar tiga temuan yang diminta, dicatat apa adanya, tidak diperbaiki (peran agen ini hanya mengukur).
5. Header di 180px: LAMA tinggi 65px, badge x=75,59–164 y=18,41–45,59 menimpa judul (judul x=68–216,75, melewati tepi kanan 180). BARU tinggi 92,19px, judul turun baris (y=8,81–47,19), badge di bawahnya y=56–83,19 x=16–104,41.
6. Yang tidak bisa diverifikasi di sini: angka perkiraan di instruksi (±367, toggle BARU 44px di 360px, input LAMA ±4px di 180px) tidak ter-reproduksi persis di mesin/font ini — angka di tabel adalah hasil ukur nyata di KarcaX, bukan disesuaikan ke perkiraan. Perilaku di perangkat/browser lain tidak diuji.

## Pengukuran ulang setelah tambalan

Sumber tambalan dipilih berdasarkan isi: `~/Downloads/files/DaftarProduk.css` mengandung `grid-template-columns: minmax(0, 1fr);` dan `~/Downloads/files/KartuProduk.css` mengandung `flex-wrap: wrap;` di dalam blok `.kartu__footer`. Cadangan file BARU sebelum ditimpa: `bukti/arsip/DaftarProduk.css.bak` dan `bukti/arsip/KartuProduk.css.bak`. File yang ditimpa tepat dua: `projeckreact9-main/src/components/DaftarProduk/DaftarProduk.css` dan `projeckreact9-main/src/components/KartuProduk/KartuProduk.css`. Folder LAMA `projeckreact9` tidak diubah.

Hasil `diff` cadangan vs file sesudah ditimpa: **kosong untuk keduanya (file identik)**. SHA-256 DaftarProduk.css sumber = cadangan = hasil timpa = `6e7b445b575d38a1e308c96f9ff04201a3a210a52a01b0298ea932cee0a64d19`; KartuProduk.css sumber = cadangan = hasil timpa = `c43e5044970918efa9bfab27a870ff15c5073effc1377bc321c95ffec03a9610`. Artinya tambalan ternyata **sudah terpasang di BARU sebelum langkah ini** (mtime kedua file target sebelum ditimpa: 2026-12-14 07:12, sesudah pengukuran sebelumnya pukul 07:08), sehingga penimpaan kali ini tidak mengubah isi apa pun. Siapa/kapan persisnya memasang sebelum itu tidak bisa diverifikasi dari sini.

Catatan jalan: `node_modules` BARU ternyata tidak ada, jadi dependensi dipasang ulang dengan `npm ci` (bukan `npm install`, supaya `package.json` dan `package-lock.json` tidak berubah — SHA-256 keduanya sama sebelum dan sesudah: package.json `1763b7f94635940589f3082b7acf7c09a8615b390b0300115f15cd76815f1b1f`, package-lock.json `86134e8d1c8026def3b3b70440d426018370096e121b3a1ac8927a64df59d461`). Node v20.19.2. Pengukuran: Chromium headless (Playwright, Chrome Headless Shell 160.0.8195.19), DPR 1, tema terang, cache dimatikan lalu halaman dimuat ulang; LAMA di port 5173, BARU di port 5174.

| Viewport | Keadaan filter | BARU scrollWidth/clientWidth | LAMA scrollWidth/clientWidth | BARU lulus |
|---|---|---|---|---|
| 180x640 | terbuka (klik `.filter__toggle`) | 180/180 | 371/180 | ya |
| 320x640 | tertutup | 320/320 | 371/320 | ya |
| 360x480 | terbuka (klik `.filter__toggle`) | 360/360 | 371/360 | ya |
| 640x640 | toggle tidak tampil | 640/640 | 640/640 | ya |
| 768x900 | toggle tidak tampil | 768/768 | 768/768 | ya |
| 1280x800 | toggle tidak tampil | 1280/1280 | 1280/1280 | ya |

Sebelum klik pun sama: BARU 180x640 180/180, 360x480 360/360; LAMA 180x640 371/180, 360x480 371/360. **BARU lulus di semua lebar** (`scrollWidth` = `clientWidth`, termasuk 180 dengan filter terbuka); tidak ada elemen BARU dengan `right > clientWidth` di lebar mana pun yang diukur.

Tinggi elemen sentuh BARU (filter terbuka):

| Viewport | `.chip` pertama (px) | `.filter__toggle` (px) | `.filter__search input` (px) | Semua ≥ 44 |
|---|---|---|---|---|
| 360x480 | 44 | 46 | 44 | ya |
| 180x640 | 44 | 44 | 44 | ya |

Lebar input pencarian pada 180x640 filter terbuka: BARU **99px** (x=52–151), LAMA 203px (x=155,11–358,11). Kartu produk pertama BARU di 180 berakhir di x=164 (lebar 148px), tidak terpotong tepi kanan; LAMA berakhir di x=256,27.

Screenshot diambil ulang hanya satu: `bukti/temuan3-sesudah.png` (180x640, BARU, filter terbuka, anotasi "BARU | scrollWidth 180 / clientWidth 180 | lebar input 99 px", 31425 byte, SHA-256 `ac1ef9051077540d46f0bd43864023c3f77b8daa44e0a09405228bea80b9c442`). Versi sebelumnya dipindahkan ke `bukti/arsip/temuan3-sesudah-lama.png` (31787 byte, SHA-256 `053b6615ad76e43e97843255fb489e20363a41b369d480187ec0ffcaabe6c3d7`). Gambar lain tidak diambil ulang.
