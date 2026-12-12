# 🎓 JEGUK HIGH SCHOOL - SIAKAD (Sistem Informasi Akademik)

**Sistem Informasi Akademik berbasis web modern untuk mendukung Kurikulum Merdeka.**

SIAKAD-App merupakan aplikasi manajemen akademik sekolah yang mengintegrasikan berbagai aktivitas pendidikan dalam satu platform. Aplikasi ini menyediakan pengelolaan data akademik, pembelajaran, presensi, penilaian, rapor digital, keuangan sekolah, hingga monitoring perkembangan siswa oleh orang tua.

Dibangun menggunakan **Laravel 13, React 19, Inertia.js v3, TailwindCSS v4, dan SQLite** dengan sistem multi-role yang memiliki hak akses dan dashboard berbeda untuk setiap pengguna.

**Tema Aplikasi:** Jeguk Korean Vocational High School

---

## 📌 Daftar Isi

1. [Gambaran Umum](#-gambaran-umum)
2. [Fitur Utama](#-fitur-utama)
3. [Peran Pengguna (Multi-Role)](#-peran-pengguna-multi-role)
4. [Alur Utama Sistem](#-alur-utama-sistem-workflow)
5. [Tech Stack](#️-tech-stack)
6. [Design System](#-design-system)
7. [Interaktivitas dan Responsivitas](#-interaktivitas-dan-responsivitas)
8. [Akun Demo](#-akun-demo)
9. [Struktur Folder](#-struktur-folder)
10. [Persyaratan Sistem](#-persyaratan-sistem)
11. [Instalasi dan Menjalankan Aplikasi](#-instalasi-dan-menjalankan-aplikasi)
12. [Panduan Testing Manual](#-panduan-testing-manual)
13. [Dokumentasi Lengkap](#-dokumentasi-lengkap)

---

## 📖 Gambaran Umum

SIAKAD-App dirancang untuk membantu sekolah dalam mengelola seluruh kebutuhan administrasi dan kegiatan akademik secara digital.

Sistem ini memiliki lima peran pengguna utama dengan hak akses yang berbeda:

- **Administrator:** Mengelola seluruh data master dan administrasi sekolah.
- **Guru:** Mengelola kegiatan pembelajaran, materi, kuis, nilai, dan presensi.
- **Wali Kelas:** Memantau perkembangan siswa, memverifikasi izin, serta mengelola rapor.
- **Siswa:** Mengakses materi, mengerjakan kuis, melihat nilai, dan mengajukan izin.
- **Orang Tua:** Memantau perkembangan akademik dan administrasi anak.

Setiap pengguna akan diarahkan secara otomatis ke dashboard sesuai dengan role masing-masing setelah berhasil login.

---

## ✨ Fitur Utama

### 1. Manajemen Akademik
- Pengelolaan tahun ajaran dan semester.
- Manajemen kelas dan mata pelajaran.
- Manajemen data guru dan siswa.
- Penempatan siswa ke dalam rombongan belajar.
- Penugasan guru pengampu dan wali kelas.
- Penyusunan jadwal pelajaran.

### 2. Manajemen Pembelajaran
- Pengelolaan pertemuan pembelajaran online dan tatap muka.
- Upload materi pembelajaran berupa dokumen dan video.
- Pembuatan kuis dan ujian online.
- Penilaian pilihan ganda dan essay.
- Pengelolaan tugas dan asesmen.
- Rekapitulasi nilai siswa.

### 3. Manajemen Presensi
- Pencatatan presensi siswa berdasarkan pertemuan.
- Monitoring kehadiran siswa.
- Pengajuan izin dan sakit secara online.
- Verifikasi pengajuan izin oleh wali kelas.
- Rekapitulasi presensi guru.

### 4. Manajemen Penilaian dan Rapor
- Pengelolaan nilai akademik siswa.
- Rekapitulasi nilai per kelas.
- Publikasi rapor digital.
- Monitoring hasil belajar siswa.

### 5. Manajemen Keuangan
- Pengelolaan tagihan SPP.
- Pencatatan pembayaran sekolah.
- Monitoring status pembayaran.
- Informasi tagihan untuk siswa dan orang tua.

### 6. Fitur Pendukung
- Perpustakaan digital.
- Pengumuman sekolah.
- Bimbingan dan konseling.
- Import data melalui CSV/Excel.
- Pengaturan profil pengguna.
- Dashboard statistik sesuai role.

---

## 👥 Peran Pengguna (Multi-Role)

Sistem mendukung lima role utama yang menggunakan sistem hak akses berbasis Spatie Laravel Permission.

### 1. Administrator

**Dashboard:** `/admin`

Akun demo: `admin@siakad.test`

Hak akses:
- Mengelola pengguna (Admin, Guru, Wali Kelas, Siswa, Orang Tua).
- Mengelola tahun ajaran dan semester.
- Mengelola kelas dan mata pelajaran.
- Mengatur penempatan siswa ke kelas.
- Mengatur penugasan guru dan wali kelas.
- Mengelola jadwal pelajaran.
- Mengelola tagihan dan pembayaran SPP.
- Mengelola presensi guru.
- Melakukan import data akademik.
- Mengatur konfigurasi aplikasi.

### 2. Guru / Pengampu

**Dashboard:** `/guru`

Akun demo: `guru@siakad.test`

Hak akses:
- Melihat jadwal mengajar.
- Mengelola pertemuan pembelajaran.
- Mengunggah materi pembelajaran.
- Membuat kuis dan tugas online.
- Melakukan penilaian otomatis dan manual.
- Merekam presensi siswa.
- Mengelola nilai dan asesmen.
- Melihat pengumuman sekolah.

### 3. Wali Kelas

**Dashboard:** `/wali-kelas`

Akun demo: `walikelas@siakad.test`

Hak akses:
- Mendapatkan seluruh fitur guru pengampu.
- Melihat data lengkap siswa binaan.
- Memverifikasi pengajuan izin dan sakit siswa.
- Mengelola bimbingan dan konseling.
- Melakukan rekapitulasi nilai kelas.
- Mempublikasikan rapor siswa.
- Memantau perkembangan akademik siswa.

### 4. Siswa

**Dashboard:** `/siswa`

Akun demo: `siswa@siakad.test`

Hak akses:
- Melihat dashboard akademik pribadi.
- Melihat jadwal pelajaran.
- Mengakses materi pembelajaran.
- Mengakses perpustakaan digital.
- Mengerjakan kuis dan ujian online.
- Melihat nilai dan hasil asesmen.
- Melihat presensi pribadi.
- Melihat rapor digital.
- Mengajukan izin dan sakit.
- Melihat pengumuman sekolah.
- Mengelola profil pribadi.

### 5. Orang Tua

**Dashboard:** `/orang-tua`

Akun demo: `orangtua@siakad.test`

Hak akses:
- Memantau perkembangan akademik anak.
- Melihat nilai dan hasil belajar.
- Memantau presensi anak.
- Melihat rapor digital.
- Memantau tagihan dan pembayaran SPP.
- Mengajukan izin atas nama anak.
- Melihat pengumuman sekolah.

---

## 🔄 Alur Utama Sistem (Workflow)

SIAKAD-App memiliki alur kerja yang saling terintegrasi antara administrator, guru, wali kelas, siswa, dan orang tua.

### 1. Inisialisasi Akademik (Administrator)

1. Admin membuat dan mengaktifkan tahun ajaran.
2. Admin membuat semester Ganjil atau Genap.
3. Admin mengaktifkan semester.
4. Admin membuat kelas dan mata pelajaran.
5. Admin mendaftarkan akun guru dan siswa.
6. Admin menempatkan siswa ke dalam kelas.
7. Admin menentukan wali kelas.
8. Admin membuat penugasan mengajar.
9. Admin menyusun jadwal pelajaran.
10. Admin mengelola tagihan keuangan sekolah.

### 2. Aktivitas Pembelajaran (Guru)

1. Guru melihat jadwal mengajar.
2. Guru membuat pertemuan pembelajaran.
3. Guru mengunggah materi pembelajaran.
4. Guru membuat kuis atau tugas.
5. Guru melakukan penilaian siswa.
6. Guru merekam presensi siswa berdasarkan pertemuan.

### 3. Monitoring Akademik (Wali Kelas)

1. Wali kelas memantau perkembangan siswa.
2. Wali kelas memverifikasi pengajuan izin dan sakit.
3. Wali kelas mengelola bimbingan konseling.
4. Wali kelas melakukan rekapitulasi nilai.
5. Wali kelas mempublikasikan rapor siswa.

### 4. Aktivitas Siswa

1. Siswa mengakses materi pembelajaran.
2. Siswa mengikuti kuis dan ujian online.
3. Siswa melihat nilai dan presensi.
4. Siswa mengajukan izin atau sakit.
5. Siswa melihat rapor digital dan pengumuman.

### 5. Monitoring Orang Tua

1. Orang tua melihat perkembangan akademik anak.
2. Orang tua memantau nilai dan presensi.
3. Orang tua memantau tagihan SPP.
4. Orang tua dapat mengajukan izin atas nama anak.
5. Orang tua melihat pengumuman sekolah.

---

## 🛠️ Tech Stack

Teknologi yang digunakan dalam pengembangan aplikasi:

| Kategori | Teknologi |
|---|---|
| Backend | PHP 8.3+, Laravel 13 |
| Frontend | React 19 |
| Language | TypeScript |
| Frontend Integration | Inertia.js v3 |
| CSS Framework | TailwindCSS v4 |
| UI Components | Radix UI |
| Icons | Lucide React |
| Authentication | Laravel Fortify |
| Role Management | Spatie Laravel Permission |
| Database | SQLite |
| Build Tool | Vite |
| Notification | Sonner |
| Testing | Pest PHP |
| Code Style | Laravel Pint |

### Arsitektur Aplikasi

- **Laravel:** Menangani backend, routing, autentikasi, validasi, dan pengelolaan database.
- **Inertia.js:** Menghubungkan backend Laravel dengan frontend React tanpa memerlukan REST API terpisah untuk halaman aplikasi.
- **React:** Mengelola tampilan dan interaksi antarmuka pengguna.
- **TailwindCSS:** Mengatur styling dan responsivitas aplikasi.
- **SQLite:** Menyimpan data pengguna, akademik, pembelajaran, presensi, dan keuangan.

---

## 🎨 Design System

SIAKAD-App menggunakan konsep desain **Neumorphism (Soft UI)** dengan tampilan modern, bersih, dan konsisten.

### Palet Warna

| Token | Hex | Penggunaan |
|---|---|---|
| Primary | `#2563eb` | Tombol utama dan aksen |
| Primary Dark | `#1d4ed8` | Hover tombol |
| Primary Soft | `#3b82f6` | Aksen sekunder |
| Background | `#e8ecf2` | Latar aplikasi |
| Text | `#0f172a` | Teks utama |
| Secondary Text | `#475569` | Teks sekunder |
| Border | `#d5dce6` | Garis pemisah |
| Shadow | `#c8cfd8` | Bayangan elemen |
| Highlight | `#ffffff` | Sorotan elemen |

### Tipografi

- **Figtree:** Digunakan untuk heading dan judul halaman.
- **Lato:** Digunakan untuk teks utama, deskripsi, dan konten.

### Komponen UI

Menggunakan komponen UI reusable yang tersedia di `resources/js/components/ui/`, meliputi:

- Button
- Input
- Select
- Dialog / Modal
- Card
- Badge
- Sidebar
- Header
- Avatar
- Checkbox
- Toggle
- Tooltip
- Toast Notification

---

## ⚡ Interaktivitas dan Responsivitas

### Interaktivitas JavaScript

Aplikasi menggunakan React dan Inertia.js untuk mendukung interaksi pengguna, antara lain:

- Modal Create, Edit, dan Delete.
- Form validation menggunakan Laravel.
- Sidebar toggle dengan penyimpanan status cookie.
- Search dan filter data secara real-time.
- Kuis online dengan penilaian otomatis dan manual.
- Tab dan segmented control.
- Toast notification menggunakan Sonner.
- Notifikasi dan badge indikator.
- Statistik dan progress bar berbasis CSS.

### Responsivitas

Aplikasi dirancang menggunakan pendekatan **Mobile-First** dengan breakpoint TailwindCSS.

Dukungan tampilan:
- **Mobile:** Sidebar menggunakan drawer/sheet dan konten menyesuaikan layar.
- **Tablet:** Layout dan grid menyesuaikan ukuran perangkat.
- **Desktop:** Sidebar dan dashboard ditampilkan dalam layout yang lebih luas.

Tabel dengan banyak kolom menggunakan horizontal scrolling agar data tetap dapat diakses pada layar kecil.

---

## 🔑 Akun Demo

Berikut akun demo yang dapat digunakan untuk mencoba aplikasi.

**Password seluruh akun: `password`**

| Role | Email | Password |
|---|---|---|
| Administrator | `admin@siakad.test` | `password` |
| Guru | `guru@siakad.test` | `password` |
| Wali Kelas | `walikelas@siakad.test` | `password` |
| Siswa | `siswa@siakad.test` | `password` |
| Orang Tua | `orangtua@siakad.test` | `password` |

**Catatan:** Akun dan data demo dibuat melalui database seeder. Pastikan proses migrasi dan seeding telah berhasil sebelum mencoba login.

---

## 📂 Struktur Folder

Berikut gambaran struktur utama proyek:

```text
SIAKAD-App/
│
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   ├── Middleware/
│   │   └── Requests/
│   ├── Models/
│   └── Support/
│
├── database/
│   ├── migrations/
│   └── seeders/
│
├── resources/
│   ├── css/
│   │   └── app.css
│   └── js/
│       ├── components/
│       │   ├── navigation/
│       │   ├── siswa/
│       │   └── ui/
│       ├── constants/
│       ├── layouts/
│       ├── pages/
│       ├── types/
│       └── app.tsx
│
├── routes/
│   ├── web.php
│   └── settings.php
│
├── public/
├── storage/
├── tests/
│
├── .env.example
├── artisan
├── composer.json
├── package.json
├── vite.config.ts
├── documentation.md
└── README.md
```

---

## 💻 Persyaratan Sistem

Sebelum menjalankan aplikasi, pastikan perangkat sudah memiliki:

- PHP 8.3 atau lebih baru.
- Composer.
- Node.js dan NPM.
- Git.
- SQLite.
- Ekstensi PHP yang dibutuhkan Laravel dan SQLite.

---

## 🚀 Instalasi dan Menjalankan Aplikasi

Ikuti langkah berikut untuk menjalankan SIAKAD-App di lingkungan lokal.

### 1. Clone Repository

```bash
git clone <URL-REPOSITORY>
```

Masuk ke direktori proyek:

```bash
cd SIAKAD-App
```

### 2. Install Dependencies PHP

```bash
composer install
```

### 3. Install Dependencies Frontend

```bash
npm install
```

### 4. Konfigurasi Environment

Salin file `.env.example` menjadi `.env`.

**Windows:**

```bash
copy .env.example .env
```

**Linux / macOS:**

```bash
cp .env.example .env
```

Pastikan konfigurasi database menggunakan SQLite:

```env
DB_CONNECTION=sqlite
```

Jika file database belum tersedia, buat file `database.sqlite` sesuai konfigurasi proyek.

### 5. Generate Application Key

```bash
php artisan key:generate
```

### 6. Migrasi dan Seed Database

```bash
php artisan migrate:fresh --seed
```

Perintah tersebut akan membuat ulang seluruh tabel database sekaligus memasukkan data awal dan akun demo.

**Perhatian:** `migrate:fresh` akan menghapus seluruh tabel beserta data yang sudah ada. Gunakan hanya pada lingkungan pengembangan atau database yang memang boleh di-reset.

### 7. Build Frontend Assets

Untuk production:

```bash
npm run build
```

Untuk development:

```bash
npm run dev
```

### 8. Jalankan Laravel Server

Buka terminal baru jika Vite sedang berjalan, kemudian jalankan:

```bash
php artisan serve
```

### 9. Akses Aplikasi

Buka browser dan kunjungi:

```text
http://localhost:8000
```

Login menggunakan salah satu akun demo yang tersedia pada bagian [Akun Demo](#-akun-demo).

---

## 🧪 Panduan Testing Manual

Pengujian dilakukan dengan mencoba alur penggunaan aplikasi dari masing-masing role.

| No | Role | Skenario Pengujian |
|---|---|---|
| 1 | Admin | Mengelola tahun ajaran, semester, kelas, mata pelajaran, pengguna, penugasan, jadwal, dan tagihan. |
| 2 | Guru | Membuat pertemuan, mengunggah materi, membuat kuis, mengisi presensi, dan mengelola nilai. |
| 3 | Siswa | Mengakses materi, mengerjakan kuis, melihat nilai, mengajukan izin, dan melihat rapor. |
| 4 | Wali Kelas | Memverifikasi izin, mengelola bimbingan, merekap nilai, dan mempublikasikan rapor. |
| 5 | Orang Tua | Memantau nilai, presensi, tagihan SPP, dan mengajukan izin anak. |

### Alur Pengujian Terintegrasi

1. Login sebagai Admin dan siapkan data akademik.
2. Login sebagai Guru dan lakukan aktivitas pembelajaran.
3. Login sebagai Siswa dan coba fitur pembelajaran.
4. Login sebagai Wali Kelas dan lakukan verifikasi serta rekapitulasi.
5. Login sebagai Orang Tua dan periksa perkembangan akademik anak.

Pastikan setiap role hanya dapat mengakses halaman dan fitur sesuai dengan hak akses yang diberikan.

---

## 📚 Dokumentasi Lengkap

Untuk informasi lebih detail mengenai pengembangan dan implementasi aplikasi, silakan lihat:

**[Dokumentasi Proyek SIAKAD-App](documentation.md)**

Dokumentasi tersebut mencakup:

- Struktur menu dan navigasi setiap role.
- User flow dan alur sistem.
- Wireframe dan layout aplikasi.
- Design system dan komponen UI.
- Penjelasan fitur per role.
- Implementasi interaktivitas JavaScript.
- Responsivitas aplikasi.
- Struktur folder proyek.
- Panduan testing manual.
- Pemetaan kriteria penilaian Milestone 1.

---

## 📝 Catatan

SIAKAD-App dikembangkan sebagai proyek Sistem Informasi Akademik berbasis web untuk mendukung digitalisasi administrasi dan kegiatan pembelajaran sekolah.

Dokumentasi dan fitur aplikasi dapat diperbarui mengikuti perkembangan proses pengembangan proyek.

**SIAKAD-App — Integrated Academic Management System.**
