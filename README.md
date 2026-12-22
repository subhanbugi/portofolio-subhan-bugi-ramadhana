# Portofolio — Subhan Bugi Ramadhana

Proyek website portofolio sederhana yang dirancang modular untuk belajar **software engineering** dengan **HTML5, CSS3, JavaScript ES Modules, dan data JSON terpisah** (tanpa perlu install framework berat).

## Struktur Folder

```text
portofolio-subhan-bugi-ramadhana/
├── index.html              # Kerangka halaman utama (HTML5 semantik)
├── package.json            # Metadata proyek & script server lokal
├── .gitignore              # Daftar file yang tidak ikut ke Git
├── README.md               # Panduan proyek ini
├── assets/
│   ├── icons/
│   │   └── favicon.svg     # Ikon tab browser
│   ├── images/
│   │   ├── avatar-subhan.svg
│   │   ├── project-taskflow.svg
│   │   ├── project-weather.svg
│   │   ├── project-finance.svg
│   │   └── project-api.svg
│   └── docs/
│       └── cv-template.txt # Template CV (ganti dengan PDF aslimu nanti)
├── css/
│   ├── variables.css       # Token warna, font, radius (dark & light theme)
│   └── style.css           # Tata letak responsif & komponen UI
├── data/
│   ├── profile.json        # Identitas, bio, lokasi, link kontak
│   ├── projects.json       # Daftar proyek & teknologi
│   ├── skills.json         # Kategori & daftar keahlian
│   └── experience.json     # Timeline belajar, proyek, & pendidikan
└── js/
    ├── data-loader.js      # Mengambil seluruh file JSON dengan fetch()
    ├── renderers.js        # Membuat elemen DOM aman (tanpa innerHTML)
    └── main.js             # Pengatur event, tema, filter, modal, & validasi
```

## Cara Membuka di Google Antigravity IDE

1. **Ekstrak file ZIP** ini ke folder kerja kamu (misalnya `Documents/portofolio-subhan-bugi-ramadhana`).
2. Buka **Google Antigravity App / Antigravity IDE**.
3. Buat proyek baru (**New Project** → **Add Folder**) atau gunakan **File → Open Folder**, lalu pilih folder `portofolio-subhan-bugi-ramadhana`.
4. **Jalankan server lokal** (wajib agar browser tidak memblokir `fetch()` JSON karena aturan CORS):
   Buka terminal di Antigravity lalu jalankan salah satu perintah berikut:
   ```bash
   python3 -m http.server 5500
   ```
   *(Di Windows, jika `python3` tidak dikenal, coba `python -m http.server 5500` atau `npm run dev:win`.)*
5. Buka browser (atau preview browser bawaan Antigravity) ke alamat:
   ```text
   http://localhost:5500
   ```

## Cara Mengubah Konten

- **Profil & Kontak:** Edit `data/profile.json`.
- **Proyek:** Tambah/ubah objek di dalam array `projects` pada `data/projects.json`.
- **Foto Avatar / Gambar Proyek:** Simpan file `.jpg`/`.png`/`.webp`/`.svg` di `assets/images/`, lalu ubah path `"avatar"` atau `"image"` di JSON.
- **CV:** Taruh file PDF asli di `assets/docs/cv-subhan-bugi-ramadhana.pdf`, lalu ubah `"cvPath"` di `data/profile.json`.
- **Warna Tema:** Ubah nilai variabel CSS di `css/variables.css`.

## Ide Latihan Lanjutan (Software Engineering)

1. Tambahkan kolom **pencarian proyek** (search input) di samping tombol filter kategori.
2. Tambah tombol **"Kembali ke Atas"** yang muncul hanya saat halaman sudah di-scroll lebih dari `400px`.
3. Inisialisasi Git di folder ini (`git init`), buat commit pertama, lalu coba unggah ke repositori GitHub kamu.
4. *(Opsional di Antigravity)* Coba minta agent di Antigravity untuk membuatkan unit test sederhana bagi fungsi validasi form kontak.
