# Update tombol kontak

[Kembali ke panduan utama](../../update.md)

Alamat disimpan di [src/profile.js](../../src/profile.js): `whatsapp`, `instagram`, `linkedIn`, dan `github`. Ubah konstanta yang perlu saja supaya tombol lain tetap ada.

- **WhatsApp:** pakai `https://wa.me/` diikuti nomor internasional, hanya digit. Untuk Indonesia, ganti awalan domestik `0` dengan `62`. Label tombol tetap **WhatsApp**, bukan angka. Nomor tidak tampil sebagai teks, tetapi akan ikut berada di alamat tautan pada build publik.
- **Instagram / LinkedIn:** gunakan alamat profil yang benar. Link LinkedIn juga digunakan di bagian sertifikat.
- **GitHub:** link profil dipakai di header, hero, dan kontak. Jika handle berubah, cari juga alamat yang ditulis langsung di [Hero.jsx](../../src/components/landingnew/Hero/Hero.jsx) serta rujukan di [profile.js](../../src/profile.js). Jangan mengubah pemilik repo proyek lain tanpa mengecek URL sebenarnya.
- Markup tombol ada di section `id="contact"` di [main.jsx](../../src/main.jsx). Pertahankan label yang jelas dan `rel="noopener noreferrer"` untuk tautan yang membuka tab baru.

**Cek:** empat tombol masih ada di `/#contact`. Arahkan kursor atau salin tautannya untuk memeriksa tujuan tanpa mengirim pesan. Kalau URL kontak memang diganti, sesuaikan nilai yang diuji di [browser.mjs](../../tests/browser.mjs).
