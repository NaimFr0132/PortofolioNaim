# DESIGN.md · Na’im Fakhrudin

## Referensi
- Homepage: https://reactbits.dev/
- Source resmi: https://github.com/DavidHDev/react-bits/tree/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3
- Target: pertahankan struktur, palet, tipografi, proporsi, dan gerak homepage. Ganti identitas, teks, dan konten dengan bukti dari CV Na’im. Ini portofolio pribadi, bukan klon katalog komponen atau produk React Bits Pro.

## Pemetaan layout
| Referensi | Versi portofolio |
| --- | --- |
| Navbar transparan lalu mengecil menjadi kaca saat scroll | Wordmark nama, tautan Selected work / Stack / About, ikon mode terang, GitHub, tombol Contact. Pada ponsel, menu ringkas. |
| Hero terpusat: pill bergilir, judul dua baris, deskripsi, dua CTA | Pill bergilir menunjuk studi kasus, judul nama dan bidang, tombol proyek dan GitHub. |
| Panggung gelombang dengan jendela terminal, kode dan preset mengambang | GradientWaves, DotGrid, posisi dan gaya jendela dari source resmi. Terminal bertema portofolio; jendela kode dan preset mengatur gelombang secara nyata. |
| Bento setelah hero: kartu besar/kecil, marquee, bayangan lembut | Lima proyek dari CV. Isi kartu menggunakan diagram teknis, bukan screenshot atau demo palsu. |
| Blok lanjutan dan penutup | Stack, riwayat mengajar, pendidikan, lalu CTA dengan tautan profil publik. |
 
## Token & motion
- Dark canvas #120f17, kartu #1b1722, batas #2f293a, aksen #a855f7. Tema terang mengikuti variabel CSS React Bits.
- Geist untuk UI dan Geist Mono untuk terminal, kode, dan label kecil. Navbar fixed 56 px dengan batas desktop 1680 px; heading dan breakpoints mengikuti stylesheet referensi.
- Motion utama: perubahan preset gelombang dengan interpolasi, jendela drag di desktop, pointer parallax, pill rotasi, terminal type-in, marquee. Jangan menambah jenis motion lain yang berebut perhatian.
- Preferensi reduced motion: gelombang statis, terminal langsung tampil, animasi CSS tidak berjalan. Kontrol interaktif tetap bisa digunakan dengan keyboard. Preferensi warna tersimpan secara lokal.

## Konten dan bukti
School Information System: React, Express, PostgreSQL, tiga dashboard, audit log. AMIRA: kontribusi pada lapisan NLP, tidak mengklaim seluruh sistem UMS. ISYARA: text-to-BISINDO fingerspelling (bukan penerjemah semua bahasa isyarat), validasi sebelum render. Steam: preprocessing dan evaluasi Random Forest tanpa klaim skor. SpaceRun: puzzle biner dan pengujian gameplay. Tidak ada foto pribadi, nomor telepon, metrik rekaan, atau data siswa.
 
## Batas paritas dan atribusi
Hero memakai komponen dan CSS upstream untuk mempertahankan geometri serta perilaku aslinya. Kartu, navigasi, dan penutup mengikuti bahasa visual yang sama dengan markup khusus portofolio. Navigation destinations, homepage counts, logo, testimonials, pricing dan bagian penjualan tidak disalin. Konten dan jumlah bagian berbeda, sehingga halaman bukan salinan pixel-for-pixel pada seluruh panjang scroll. Simpan LICENSE-REACT-BITS.md bersama source yang dipakai.

## Revisi profil
Bagian About menampilkan bio, pengalaman dan pendidikan. Credentials berisi pilihan kursus dan badge teknis dari CV dan profil LinkedIn publik. Kontak menyediakan WhatsApp (tanpa angka sebagai label), Instagram, LinkedIn, dan GitHub.
