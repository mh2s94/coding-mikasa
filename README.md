# Coding Mikasa

Halaman sambutan Mikasa Wireless, dibuka setelah pelanggan berhasil login Wi-Fi.

**Kota Fajar**: kamera keluar dari awan dan menukik ke kota pantai saat matahari terbit. Menara memancarkan sinyal Wi-Fi, lampu kota menyala, lalu tombol internet muncul. Adegan ini menyambung dari animasi sukses di portal Cakrawala MAX: warna bingkai pertamanya sama dengan bingkai terakhir portal.

- Geser layar untuk melihat sekeliling, ketuk untuk mengirim gelombang sinyal.
- Suara mati di awal. Tombol "Suara" menyalakannya.
- Semua gambar dan suara dibuat dari kode (WebGL2 dan Web Audio). Tidak ada CDN.
- Mutu gambar turun sendiri di HP yang lambat.
- Halaman memeriksa layarnya sendiri. Kalau gambar tidak tampil benar, dipakai cara gambar yang lebih sederhana atau `akhir.jpg`.
- HP tanpa WebGL2 menampilkan `akhir.jpg` dan tombol.

Versi lama ada di riwayat git: Konek (`ef97f03`), Selancar Galaksi (`37087cb`), halaman maskot Mikasa (`9256d44`), dan film coding 20 detik (`76671b4`).

## Berkas

```
index.html          halaman dan tombol
kota.js             mesin gambar, kota, kamera, suara
cakra.woff2         huruf teks (lisensi di LISENSI-huruf.txt)
cakra-lebar.woff2   huruf judul
akhir.jpg           gambar cadangan
```

Mengganti tautan tombol: ubah alamat di bagian `<nav>` pada `index.html`.

## Menjalankan di komputer

```bash
python -m http.server 8000
```

Buka http://localhost:8000.

## Deploy

Setiap push ke `main` diterbitkan ke GitHub Pages oleh `.github/workflows/pages.yml`.
