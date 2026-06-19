# 🗂️ Life Dashboard

Dashboard produktivitas modern yang dibangun dengan HTML, CSS, dan Vanilla JavaScript murni — tanpa framework, tanpa build tools, tanpa backend.

![Life Dashboard Preview](https://via.placeholder.com/1200x630/6366f1/ffffff?text=Life+Dashboard+Preview)

---

## ✨ Fitur

| Fitur | Deskripsi |
|---|---|
| 🕐 **Jam Real-time** | Jam, tanggal, dan sapaan berdasarkan waktu |
| 👤 **Nama Kustom** | Personalisasi sapaan — tersimpan di LocalStorage |
| 🍅 **Focus Timer** | Timer dengan progress ring SVG dan durasi kustom |
| ✅ **To-Do List** | Tambah, edit, hapus, dan urutkan task |
| ⚡ **Quick Add Templates** | Template task siap pakai dalam 4 kategori aktivitas |
| 🔗 **Quick Links** | Simpan dan akses website favorit dengan cepat |
| 🌙 **Dark Mode** | Deteksi preferensi OS otomatis, bisa toggle di header |
| 💾 **LocalStorage** | Semua data tersimpan di browser — tanpa login |

---

## 🖥️ Screenshots

> *Ganti placeholder ini dengan screenshot nyata setelah menjalankan aplikasi.*

**Light Mode**
![Light Mode](https://via.placeholder.com/900x500/f0f4f8/6366f1?text=Light+Mode)

**Dark Mode**
![Dark Mode](https://via.placeholder.com/900x500/0f172a/818cf8?text=Dark+Mode)

---

## 🛠️ Tech Stack

```
HTML5        — Markup semantik, atribut aksesibilitas ARIA
CSS3         — Custom properties, Grid, Flexbox, animasi
JavaScript   — Vanilla ES6, pola modular IIFE
LocalStorage — Penyimpanan data di sisi klien
Lucide Icons — Set ikon SVG ringan (CDN)
```

Tidak ada npm. Tidak ada webpack. Tidak ada React. Hanya platform web standar.

---

## 🚀 Cara Menjalankan

**Opsi 1 — Buka langsung di browser**
```bash
# Clone repositori
git clone https://github.com/username-kamu/life-dashboard.git

# Buka index.html di browser
open index.html
```

**Opsi 2 — Jalankan dengan local server** *(direkomendasikan)*
```bash
# Menggunakan ekstensi VS Code Live Server
# Klik kanan index.html → Open with Live Server

# Atau menggunakan Python
python -m http.server 3000

# Atau menggunakan Node.js
npx serve .
```

Lalu buka `http://localhost:3000` di browser.

---

## 📁 Struktur Proyek

```
life-dashboard/
├── index.html              # Entry point aplikasi
├── css/
│   └── style.css           # Semua style — variabel, komponen, responsif
├── js/
│   ├── toast.js            # Notifikasi toast global
│   ├── storage.js          # Abstraksi layer LocalStorage
│   ├── greeting.js         # Jam, tanggal, sapaan, nama kustom
│   ├── timer.js            # Focus timer dengan progress ring SVG
│   ├── todo.js             # CRUD To-Do List + sort + validasi
│   ├── links.js            # CRUD Quick Links
│   ├── templates.js        # Quick Add Templates (data statis)
│   └── app.js              # Dark mode + bootstrap semua modul
└── README.md
```

---

## 🎨 Highlights Desain

- **Design system** — skala spacing konsisten, color tokens, skala border-radius
- **Micro-interactions** — hover lift, press scale, animasi fade-in
- **SVG circular timer** — countdown ring dengan transisi `stroke-dashoffset` yang mulus
- **Dark mode** — pergantian tema penuh via atribut CSS `[data-theme]`
- **Aksesibel** — label ARIA, live regions, focus-visible outline

---

## 🧠 Keputusan Teknis

**Kenapa tidak pakai framework?**
Spesifikasi proyek mengharuskan Vanilla JS. Membangun tanpa React atau Vue menunjukkan pemahaman lebih dalam tentang manipulasi DOM, event handling, dan manajemen state secara fundamental.

**Kenapa pola IIFE?**
Setiap fitur dibungkus dalam IIFE (`const Module = (() => { ... })()`) untuk menghindari polusi namespace global dan memisahkan concerns — tanpa perlu ES6 `import/export` atau bundler.

**Kenapa inline SVG untuk ikon task?**
Lucide Icons diinisialisasi sekali lewat `lucide.createIcons()`. Item task dirender secara dinamis via `innerHTML`, sehingga tidak bisa menggunakan atribut `data-lucide` setelah load awal. Inline SVG memastikan ikon tampil dengan benar tanpa bergantung pada timing.

---

## 🎯 Challenges Implemented

- ✅ Light / Dark Mode
- ✅ Custom Name pada Greeting
- ✅ Ubah Durasi Pomodoro
- ✅ Sort Tasks
- ✅ Prevent Duplicate Tasks

---

## 🔮 Pengembangan Selanjutnya

- [ ] Drag & drop untuk mengatur ulang urutan task
- [ ] Due date task dengan indikator keterlambatan
- [ ] Penghitung sesi Pomodoro (lacak sesi yang selesai)
- [ ] Export task sebagai CSV / JSON
- [ ] Dukungan PWA (bisa digunakan offline, bisa diinstall)
- [ ] Keyboard shortcuts (N untuk task baru, Esc untuk tutup modal)

---

## 📄 Lisensi

MIT — bebas digunakan, dimodifikasi, dan didistribusikan.

---

*Dibangun sebagai proyek portofolio untuk mendemonstrasikan fundamental frontend modern tanpa dependensi.*
