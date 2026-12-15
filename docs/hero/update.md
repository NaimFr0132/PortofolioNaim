# Update hero dan animasi

[Kembali ke panduan utama](../../update.md)

- **Judul dan CTA:** cari `lh-title`, `lh-lede`, dan `lh-actions` di [Hero.jsx](../../src/components/landingnew/Hero/Hero.jsx).
- **Pill proyek bergilir:** ubah `ITEMS` di [HeroChip.jsx](../../src/components/landingnew/Hero/HeroChip.jsx). Tujuan berupa anchor seperti `#school`; pastikan cocok dengan ID proyek di [profile.js](../../src/profile.js).
- **Preset:** `ORDER` di Hero menentukan urutan, `FIRST` menentukan pilihan awal, dan `FIELDS` menentukan kontrol yang terlihat di panel kode. Nilai preset ada di [GradientWaves.js](../../src/demo/Backgrounds/presets/GradientWaves.js). Misalnya, ganti `FIRST` dari `'dusk'` menjadi `'ocean'` tanpa mengubah shader.
- **Layout:** [HeroFrame.css](../../src/components/landingnew/Hero/HeroFrame.css) mengatur posisi jendela, gelombang, dan breakpoint. Catatan desain ada di [DESIGN.md](../../DESIGN.md). Ubah konten dan preset dulu sebelum mengubah file shader.

**Cek:** uji pergantian preset dan kontrol keyboard panel kode, tema terang/gelap, serta judul di layar sempit. Biarkan mode reduced motion tetap berfungsi.

## Foto profil di hero

- Ganti foto di src/components/Lanyard/naim-portrait.jpg. File foto aslinya tidak perlu dipindah.
- Ukuran dan warna kartu atau tali diatur di ProfilePortrait.jsx. Mode cover memenuhi kartu dan memangkas sedikit foto agar tidak menyisakan sisi gelap.
- Kartu berada di kanan judul pada desktop dan di bawah tombol pada HP. Area geraknya melebar di atas panel bawah; hanya permukaan kartu menangkap seretan. Jika Reduce Motion aktif atau WebGL tidak tersedia, foto statis tetap tampil.
