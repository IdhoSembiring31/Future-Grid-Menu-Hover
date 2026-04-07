🌌 Future Grid Menu Hover


https://github.com/user-attachments/assets/97160ec1-3b8e-46c5-a32f-c7db541b4d2d


Proyek React + Vite yang menampilkan eksperimen desain antarmuka (UI) futuristik. Menggabungkan tipografi modern, arsitektur klasik, dan efek interaktif Dynamic Grid Overlays menggunakan manipulasi DOM di dalam React.

✨ Fitur Utama
Dynamic Grid Generation: Kotak-kotak (blocks) dibuat secara otomatis menyesuaikan ukuran kontainer gambar menggunakan JavaScript.

Interactive Hover Effect: Efek jejak cahaya (trailing light) saat kursor melewati grid dengan durasi reset otomatis.

Glassmorphism Design: Menggunakan teknik transparansi dan blur untuk memberikan kesan futuristik.

Responsive Typography: Implementasi teks "Menu Hover" dengan aksen span yang estetik.

🛠️ **Teknologi yang Digunakan**
React.js (Functional Components & Hooks)

Vite (Build Tool & Dev Server)

CSS3 (Flexbox, Grid, Mix-blend-mode, Transitions)

JavaScript (ES6+) (DOM Manipulation, SetTimeout, Event Listeners)

📁** Struktur Proyek**
Plaintext
src/
├── assets/          # Folder untuk gambar (background/model)
├── App.jsx          # Komponen utama & logika useEffect
├── App.css          # Styling utama (Layout, Grid, Animations)
└── main.jsx         # Entry point aplikasi
🚀 Cara Menjalankan Proyek
**Clone repositori ini:**

Bash
git clone https://github.com/username/project-name.git
Masuk ke folder proyek:

Bash
cd project-name
Instal dependensi:

Bash
npm install
Jalankan server lokal:

Bash
npm run dev
Buka browser dan akses http://localhost:5173.

🎨 **Detail Teknis: Grid Logic**
Sistem grid dihitung secara dinamis berdasarkan offsetWidth dan offsetHeight dari kontainer gambar.

Ukuran Blok Default: 56px

Durasi Reset: 300ms (menggunakan setTimeout untuk menghapus class .active)

**JavaScript**
const numCols = Math.floor(imgContainerWidth / blockSize);
const numRows = Math.floor(imgContainerHeight / blockSize);
📸 Kredit Gambar
Inspirasi visual berasal dari estetika Avant-Garde dan Cyberpunk. Gambar pilar arsitektur klasik memberikan kontras dramatis terhadap elemen teknologi modern.

Tips Tambahan:
Jika kamu ingin menambahkan screenshot atau GIF demo aplikasi kamu di README, kamu bisa menambahkan baris ini di bawah judul:

Markdown
![Demo Project](./public/demo-gif.gif)
