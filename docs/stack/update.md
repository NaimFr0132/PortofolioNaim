# Update daftar teknologi

[Kembali ke panduan utama](../../update.md)

1. Buka [src/main.jsx](../../src/main.jsx) dan cari `const technologies`. Dua array di dalamnya adalah dua baris marquee.
2. Tambah, ubah, atau hilangkan nama teknologi di baris yang sesuai. Pertahankan dua baris dan jangan duplikat entri di dalam satu baris. Komponen `Marquee()` sudah menggandakan daftar untuk animasi berulang.
3. Kalau yang berubah hanya stack sebuah proyek, edit properti `stack` pada proyek itu di [profile.js](../../src/profile.js), bukan marquee global.

**Cek:** buka `/#stack` dan lihat kedua baris di desktop dan HP. Pengguna yang memilih reduced motion harus tetap dapat membaca daftar.
