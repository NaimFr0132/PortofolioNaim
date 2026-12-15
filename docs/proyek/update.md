# Update kartu proyek

[Kembali ke panduan utama](../../update.md)

Data kartu ada di array `projects` di [src/profile.js](../../src/profile.js). Rendering kartu ada di fungsi `Projects()` di [src/main.jsx](../../src/main.jsx).

1. Duplikat satu objek yang sudah ada untuk proyek baru. Ganti `id` dengan huruf kecil dan unik (misalnya `inventory`). Nilai itu juga menjadi anchor `#inventory`.
2. Isi `title`, `label`, `summary`, `stack`, dan tiga `nodes` untuk diagram alur. Pilih `tone` yang sudah ada. Nilai `span` tersedia: 3, 4, 5, atau 7; usahakan total 12 per baris desktop, lalu cek hasil di HP.
3. Tambahkan `url` hanya jika kode boleh dilihat publik. Tanpa `url`, tombol Source tidak muncul. Saat ini tes mengharapkan URL proyek berada di GitHub; kalau ingin menambahkan demo dari domain lain, ubah label dan aturan tes secara sengaja.
4. Jika proyek ingin muncul di pill hero, tambahkan ke [HeroChip.jsx](../../src/components/landingnew/Hero/HeroChip.jsx).
5. Kalau jumlah kartu atau tautan source sengaja berubah, selaraskan ekspektasi di [profile.test.js](../../tests/profile.test.js) dan [browser.mjs](../../tests/browser.mjs). Ubah angka hanya jika hasil yang diharapkan memang berubah.

**Cek:** ringkasan tidak mengklaim fitur atau angka yang belum terbukti. Klik tautan Source dan cek kartu tanpa tautan tetap rapi.
