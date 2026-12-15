# Update sertifikat dan pelatihan

[Kembali ke panduan utama](../../update.md)

Di [src/About.jsx](../../src/About.jsx), cari array `credentials`. Format tiap baris: `[judul, penerbit, bulan dan tahun]`. Contoh format baris baru:

```js
['Nama sertifikat atau kursus', 'Nama penerbit', 'Jan 2027'],
```

- Masukkan hanya kredensial yang sudah diperoleh. Bedakan sertifikasi profesi, training badge, dan bukti penyelesaian kursus. Nama dan tanggal sebaiknya sesuai bukti penerbit.
- Tautan umum ke LinkedIn berasal dari `linkedIn` di [profile.js](../../src/profile.js). Saat ini kartu tidak punya link verifikasi masing-masing; tambahkan hanya bila tautannya publik dan sudah diperiksa.
- Tes [browser.mjs](../../tests/browser.mjs) saat ini mengharapkan enam kartu dan judul AWS Academy. Jika daftar memang berubah, selaraskan ekspektasi tes.

**Cek:** buka `/#credentials`, bandingkan judul dan tanggal dengan sumber, lalu cek judul panjang tidak terpotong di HP.
