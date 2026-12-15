# Update navigasi, footer, dan identitas

[Kembali ke panduan utama](../../update.md)

1. Buka [src/main.jsx](../../src/main.jsx). Daftar `links` dipakai di navigasi desktop dan mobile. Ubah labelnya di sini, bukan di dua tempat.
2. Setiap tujuan harus punya ID yang sama dengan nilai link tanpa karakter `#`. Misalnya, `['Certificates', '#credentials']` mengarah ke section dengan `id="credentials"` di [src/About.jsx](../../src/About.jsx). Kalau mengganti ID, cek seluruh penggunaan, termasuk tautan dari hero atau tombol lain.
3. Ubah teks logo header di `Navbar()`. Teks **Naim** di bagian paling bawah diatur terpisah di `<footer className="portfolio-footer">`. Kalau hanya ingin mengganti footer, tidak perlu mengubah logo header.
4. Ubah judul tab dan meta description di [index.html](../../index.html). Style header asli ada di [Navbar.css](../../src/components/landingnew/Navbar/Navbar.css); simpan override khusus portofolio di [portfolio.css](../../src/portfolio.css).

**Cek:** buka semua menu di desktop; di HP menu harus menutup setelah tautan dipilih. Klik logo footer untuk kembali ke atas.
