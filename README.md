# Coding Mikasa

Halaman sambutan Mikasa Wireless, dibuka setelah pelanggan berhasil login Wi-Fi.

**Selancar Galaksi**: film 3D 15 detik, sambungan dari portal login Galaksi, lalu tombol menuju internet.

- Film berputar otomatis tanpa suara. Tombol "Putar dengan suara" mengulang dengan musik.
- Semua gambar dan suara dibuat dari kode (WebGL2 dan Web Audio). Tidak ada CDN.
- Mutu gambar turun sendiri di HP yang lambat.
- HP tanpa WebGL2 menampilkan `akhir.jpg` dan tombol.

Versi lama ada di riwayat git: halaman maskot Mikasa (`9256d44`) dan film coding 20 detik (`76671b4`).

## Berkas

```
index.html          halaman dan tombol
film.js             mesin gambar, adegan, musik, pemutar
urbanist.woff2      huruf Urbanist (lisensi di LISENSI-huruf.txt)
akhir.jpg           gambar cadangan
```

## Menjalankan di komputer

```bash
python -m http.server 8000
```

Buka http://localhost:8000.

## Deploy

Setiap push ke `main` diterbitkan ke GitHub Pages oleh `.github/workflows/pages.yml`.
