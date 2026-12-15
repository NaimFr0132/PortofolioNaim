# Portofolio Naim Fakhrudin

Website portofolio satu halaman berbasis React dan Vite. Isinya lima studi kasus, profil, pengalaman, sertifikat, dan kontak. Portofolio ini berdiri sendiri: tidak perlu menjalankan Odoo atau RuangKarya.

- [Panduan pemeliharaan per bagian](update.md)
- [Breakdown layout, warna, tipografi, dan animasi](DESIGN.md)

## Jalankan di Windows

Gunakan Node.js 22.12 atau lebih baru, atau Node.js 20.19+ di seri 20. Buka terminal PowerShell dari VS Code:

```powershell
Set-Location 'D:\portofolio\naim-portfolio-reactbits'
node --version
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1 --port 4180 --strictPort
```

Buka [localhost:4180](http://127.0.0.1:4180/). Port ini dipilih supaya tidak memakai port preview build (4178). Kalau port sedang dipakai, pilih port lain dan buka URL yang ditampilkan Vite. Setelah pemasangan pertama, ulangi `npm.cmd ci` hanya bila dependensi atau lockfile berubah. Tekan Ctrl+C untuk berhenti.

## Struktur folder

| Lokasi | Edit untuk |
| --- | --- |
| [src/main.jsx](src/main.jsx) | Navigasi, susunan section, daftar teknologi, tampilan kartu, kontak, footer |
| [src/profile.js](src/profile.js) | Data proyek dan URL media sosial |
| [src/About.jsx](src/About.jsx) | Bio, pengalaman, pendidikan, beasiswa, sertifikat |
| [src/portfolio.css](src/portfolio.css) | Style khusus portofolio, termasuk responsive layout |
| [Hero.jsx](src/components/landingnew/Hero/Hero.jsx) dan [HeroChip.jsx](src/components/landingnew/Hero/HeroChip.jsx) | Judul hero, gerak dan preset, pill proyek bergilir |
| [index.html](index.html) | Judul tab dan deskripsi untuk pencarian |
| [tests/](tests) | Tes data dan UI |
| [vercel.json](vercel.json) | Konfigurasi build Vercel |

Jangan edit `dist/`, `node_modules/`, atau `.reference/`. Output `dist/` dibuat ulang oleh build; source inilah yang diedit dan disimpan.

## Tes dan preview produksi

```powershell
npm.cmd test
npm.cmd run build
node tests/browser.mjs
```

Jalankan dari root proyek. Tes browser memakai Edge headless, memulai preview uji sendiri, dan menyimpan screenshot di `.qa/`. Jika Edge tidak ada di lokasi bawaan, atur `$env:EDGE_PATH` ke path lengkap `msedge.exe` atau `chrome.exe` yang terpasang. Kalau hanya ingin melihat build:

```powershell
npm.cmd run preview -- --host 127.0.0.1 --port 4178 --strictPort
```

Jika preview proyek ini sudah berjalan di 4178, cukup muat ulang alamatnya. Jika belum, jalankan perintah di atas dan buka URL yang ditampilkan. Jangan hentikan proses lain hanya untuk memperoleh port itu.

## Deployment

Lihat [panduan Vercel](docs/deploy/update.md). Preset **Vite**, build `npm run build`, output `dist`, tanpa environment variable. Sampai publikasi dilakukan, alamat lokal hanya dapat dibuka dari laptop ini.

## Atribusi

Hero, GradientWaves, DotGrid, beberapa stylesheet dan token diadaptasi dari React Bits karya David Haz. Lihat [lisensi React Bits](LICENSE-REACT-BITS.md) dan [notis pada build](public/licenses). Konten proyek berasal dari CV dan profil publik Naim.
