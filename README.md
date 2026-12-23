# Coding Mikasa

Halaman sambutan Mikasa Wireless, dibuka setelah pelanggan berhasil login Wi-Fi.

- Langit dan sapaan mengikuti jam di HP.
- Mikasa bisa diketuk, syalnya bisa diusap.
- Level XP dibaca dari `https://mikasa-xp.mauliyadi-hamsa.workers.dev/xp`. Bila server tidak terjangkau, bagian XP disembunyikan.

Versi lama (film coding 20 detik) masih ada di riwayat git, commit `76671b4`.

## Project structure

```
.
├── .github/workflows/
├── fonts/        (Knewave dan Fredoka, lisensi SIL OFL)
├── img/
├── index.html
└── README.md
```

## Run locally

No build step or package manager is required.

1. Clone this repository.
2. Open `index.html` in a modern browser.
3. Tap Mikasa to hear sound. Browsers require a user gesture before audio playback.

For a local HTTP server, run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy with GitHub Pages

The included workflow publishes the repository root when changes are pushed to `main`.

In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Subsequent pushes to `main` will deploy automatically.

## Tech stack

- HTML5
- Canvas 2D API
- CSS
- Web Audio API
- Local fonts, no CDN

There is no framework, dependency installation, or compilation step.
