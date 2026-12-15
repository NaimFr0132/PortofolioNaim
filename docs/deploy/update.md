# Build, QA, dan Vercel

[Kembali ke panduan utama](../../update.md)

## Sebelum publish

1. Jalankan dari folder proyek: `npm.cmd test`, `npm.cmd run build`, lalu `node tests/browser.mjs`. Instruksi Node dan Edge ada di [README](../../README.md).
2. Cek hero dan efek, menu HP, kartu proyek, About, Credentials, serta keempat tombol kontak. Tes browser menyiapkan preview uji sendiri; jangan membuka atau menghentikan port aplikasi lain untuk menjalankannya.
3. Pastikan kontak yang akan dipublikasikan sudah sesuai. Jangan ikut memasukkan CV pribadi, token, `.env`, `.reference/`, `node_modules/`, `.qa/`, proyek Odoo, atau RuangKarya.

## Vercel

1. Gunakan repo yang berisi **folder portofolio ini saja**. Kalau folder ada di monorepo yang sah, pilih folder dengan [vercel.json](../../vercel.json) sebagai Root Directory.
2. Import project ke Vercel. Konfigurasi proyek: preset **Vite**, build **npm run build**, output **dist**, tanpa environment variable. Lihat [panduan resmi Vite di Vercel](https://vercel.com/docs/frameworks/frontend/vite).
3. Cek Deployment Preview, terutama halaman HP, theme toggle, dan link kontak. Publikasikan ke Production setelah hasil review sesuai.
4. Setelah publikasi, buka URL Production dan pastikan proyek serta kontak terbaru tampil. Setelah update berikutnya, ulangi verifikasi di Preview sebelum promosi.
