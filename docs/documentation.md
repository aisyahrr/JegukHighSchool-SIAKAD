# Dokumentasi Proyek SIAKAD-App

**Sistem Informasi Akademik (SIAKAD) Berbasis Web**
Tema: *Jeguk Korean Vocational High School*

Dokumen ini disusun untuk memenuhi **Milestone 1 (Dokumentasi .md)** pada kriteria penilaian, mencakup struktur menu, user flow, wireframe, design system, serta penjelasan fitur dan interaktivitas aplikasi.

---

## Daftar Isi

1. [Gambaran Umum](#1-gambaran-umum)
2. [Tech Stack](#2-tech-stack)
3. [Akun Demo](#3-akun-demo)
4. [Struktur Menu](#4-struktur-menu)
5. [User Flow](#5-user-flow)
6. [Wireframe & Layout](#6-wireframe--layout)
7. [Design System](#7-design-system)
8. [Fitur per Role](#8-fitur-per-role)
9. [Interaktivitas JavaScript](#9-interaktivitas-javascript)
10. [Responsivitas](#10-responsivitas)
11. [Struktur Folder Proyek](#11-struktur-folder-proyek)
12. [Cara Menjalankan](#12-cara-menjalankan)
13. [Panduan Testing Manual](#13-panduan-testing-manual)
14. [Pemetaan Kriteria Penilaian](#14-pemetaan-kriteria-penilaian)

---

## 1. Gambaran Umum

SIAKAD-App adalah aplikasi Sistem Informasi Akademik multi-role yang mendukung **Kurikulum Merdeka**. Aplikasi menghubungkan seluruh aktivitas akademik sekolah dalam satu platform: pengelolaan data master, pembelajaran, presensi, penilaian, rapor digital, keuangan/SPP, dan pengumuman.

Sistem memiliki **5 peran pengguna** dengan hak akses dan dashboard masing-masing:

| Role | Nama Role (Spatie) | Dashboard |
|------|--------------------|-----------|
| Administrator | `admin` | `/admin` |
| Guru / Pengampu | `guru` | `/guru` |
| Wali Kelas | `wali-kelas` | `/wali-kelas` |
| Siswa | `siswa` | `/siswa` |
| Orang Tua | `orangtua` | `/orang-tua` |

Setelah login, pengguna diarahkan otomatis ke dashboard sesuai role melalui method `homePath()` pada model `User`.

---

## 2. Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Backend | PHP 8.3+, Laravel 13 |
| Frontend | React 19 + TypeScript, Inertia.js v3 |
| Styling | TailwindCSS v4 (Neumorphism) |
| UI Icons | Lucide React |
| Komponen UI | Radix UI (dialog, select, sidebar, dropdown, dll) |
| Auth & Role | Laravel Fortify + Spatie Laravel Permission |
| Database | SQLite |
| Build Tool | Vite (`vp`) |
| Testing | Pest PHP |
| Code Style | Laravel Pint |

---

## 3. Akun Demo

Semua akun menggunakan password: **`password`**

| Role | Email |
|------|-------|
| Admin | `admin@siakad.test` |
| Guru | `guru@siakad.test` |
| Wali Kelas | `walikelas@siakad.test` |
| Siswa | `siswa@siakad.test` |
| Orang Tua | `orangtua@siakad.test` |

Data awal (tahun ajaran, kelas, mapel, penugasan, nilai, tagihan, pengumuman, kuis) sudah tersedia melalui seeder `AcademicMasterSeeder`.

---

## 4. Struktur Menu

Menu ditentukan di `resources/js/constants/roleNavigation.ts` dan dijaga di sisi server melalui middleware `role:` pada `routes/web.php`.

### 4.1 Administrator

| No | Menu | Path | Ikon |
|----|------|------|------|
| 1 | Dashboard | `/admin` | House |
| 2 | Pengguna | `/admin/pengguna` | Users |
| 3 | Guru & Siswa | `/admin/data-akademik` | GraduationCap |
| 4 | Import Data | `/admin/import` | Upload |
| 5 | Tahun Ajaran | `/admin/tahun-ajaran` | CalendarDays |
| 6 | Kelas & Mapel | `/admin/master-data` | BookOpen |
| 7 | Jadwal Pelajaran | `/admin/jadwal-pelajaran` | CalendarDays |
| 8 | Presensi Guru | `/admin/presensi-guru` | Clock |
| 9 | Keuangan | `/admin/keuangan` | CreditCard |
| 10 | Pengaturan | `/admin/pengaturan` | Settings |

### 4.2 Guru

| No | Menu | Path | Ikon |
|----|------|------|------|
| 1 | Dashboard Guru | `/guru` | House |
| 2 | Portal Wali Kelas | `/wali-kelas` | Users |
| 3 | Mata Pelajaran | `/guru/mata-pelajaran` | BookOpen |
| 4 | Pertemuan | `/guru/pertemuan` | Layers |
| 5 | Materi Ajar | `/guru/materi` | FileText |
| 6 | Kuis & Ujian | `/guru/kuis` | ClipboardCheck |
| 7 | Presensi | `/guru/presensi` | ClipboardCheck |
| 8 | Nilai | `/guru/nilai` | BarChart3 |
| 9 | Pengumuman | `/guru/pengumuman` | Megaphone |

### 4.3 Wali Kelas

| No | Menu | Path | Ikon |
|----|------|------|------|
| 1 | Dashboard Wali Kelas | `/wali-kelas` | House |
| 2 | Portal Guru Pengampu | `/guru` | BookOpen |
| 3 | Siswa Binaan | `/wali-kelas/dossier` | Users |
| 4 | Presensi | `/wali-kelas/presensi` | ClipboardCheck |
| 5 | Nilai Kelas | `/wali-kelas/rekap-nilai` | BarChart3 |
| 6 | Bimbingan | `/wali-kelas/bimbingan` | UserRound |
| 7 | Pengumuman | `/wali-kelas/pengumuman` | Megaphone |

### 4.4 Siswa

| No | Menu | Path | Ikon |
|----|------|------|------|
| 1 | Dashboard | `/siswa` | House |
| 2 | Jadwal | `/siswa/schedule` | CalendarDays |
| 3 | Materi | `/siswa/materi` | GraduationCap |
| 4 | Library | `/siswa/library` | BookOpen |
| 5 | Kuis Online | `/siswa/kuis` | ClipboardCheck |
| 6 | Nilai | `/siswa/nilai` | ClipboardCheck |
| 7 | Presensi | `/siswa/presensi` | Clock |
| 8 | Rapor Digital | `/siswa/rapor` | FileText |
| 9 | Pengumuman | `/siswa/pengumuman` | Megaphone |
| 10 | Profil | `/siswa/profil` | UserRound |

### 4.5 Orang Tua

| No | Menu | Path | Ikon |
|----|------|------|------|
| 1 | Dashboard | `/orang-tua` | House |
| 2 | Nilai Anak | `/orang-tua/nilai` | BarChart3 |
| 3 | Presensi | `/orang-tua/presensi` | ClipboardCheck |
| 4 | Keuangan | `/orang-tua/keuangan` | CreditCard |
| 5 | Pengumuman | `/orang-tua/pengumuman` | Megaphone |

### 4.6 Menu Publik & Global

| Menu | Path |
|------|------|
| Landing Page | `/` |
| Login | `/login` |
| Lupa Password (OTP) | `/forgot-password` |
| Pengaturan Akun | `/settings/profile` |
| Logout | `POST /logout` |

---

## 5. User Flow

### 5.1 Autentikasi & Redirect Role

```mermaid
flowchart TD
    A[Landing Page] --> B{Sudah login?}
    B -- Belum --> C[Halaman Login]
    B -- Sudah --> D[Redirect ke Dashboard Role]
    C --> E[Validasi Email & Password]
    E -->|Gagal| C
    E -->|Berhasil| F{homePath role}
    F --> G[/admin]
    F --> H[/guru]
    F --> I[/wali-kelas]
    F --> J[/siswa]
    F --> K[/orang-tua]
    C -.-> L[Lupa Password]
    L --> M[Kirim OTP ke Email]
    M --> N[Verifikasi OTP]
    N --> O[Reset Password]
    O --> C
```

### 5.2 Alur Utama Akademik (End-to-End)

```mermaid
flowchart LR
    AD[Admin] -->|Tahun Ajaran & Semester| AD
    AD -->|Kelas, Mapel, Pengguna| AD
    AD -->|Penugasan Mengajar & Wali Kelas| AD
    AD -->|Tagihan SPP| AD

    G[Guru] -->|Buat Pertemuan| MT[Materi Ajar]
    G -->|Isi Presensi| PR[Presensi Siswa]
    G -->|Buat Asesmen/Kuis| NL[Nilai]
    NL --> RP[Rekap & Rapor]

    W[Wali Kelas] -->|Verifikasi Izin/Sakit| PR
    W -->|Bimbingan Konseling| W
    W -->|Publikasi Rapor| RP

    S[Siswa] -->|Akses Materi & Kuis| S
    S -->|Ajukan Izin| W
    S -->|Lihat Nilai & Rapor| S

    O[Orang Tua] -->|Pantau Nilai & Presensi| O
    O -->|Cek Tagihan SPP| O
    O -->|Ajukan Izin Anak| W
```

### 5.3 Inisialisasi Akademik (Admin)

```mermaid
flowchart TD
    A1[Buat Tahun Ajaran] --> A2[Aktifkan Tahun Ajaran]
    A2 --> A3[Buat Semester Ganjil/Genap]
    A3 --> A4[Aktifkan Semester]
    A4 --> A5[Buat Kelas & Mapel]
    A5 --> A6[Daftarkan Akun Guru/Siswa]
    A6 --> A7[Assign Wali Kelas]
    A7 --> A8[Assign Penugasan Mengajar]
    A8 --> A9[Susun Jadwal Pelajaran]
    A9 --> A10[Kelola Tagihan Keuangan]
```

---

## 6. Wireframe & Layout

> Wireframe detail tersedia pada tautan **Stitch Google**. Berikut ringkasan struktur layout yang diimplementasikan.

### 6.1 Layout Autentikasi (Login / Lupa Password)

```
+----------------------------------------------------------+
|                     [ Logo Jeguk ]                        |
|                                                          |
|   +--------------------------------------------------+   |
|   |           Selamat Datang di Portal               |   |
|   |                                                  |   |
|   |  [ Email ......................... ] (pill)      |   |
|   |  [ Password ................. ] (pill + eye)     |   |
|   |                                                  |   |
|   |  [        Masuk ke Portal        ] (primary)     |   |
|   |  Lupa password?                                  |   |
|   +--------------------------------------------------+   |
+----------------------------------------------------------+
```

### 6.2 Layout Dashboard (Semua Role)

```
+----------------+-------------------------------------------+
|   SIDEBAR      |  HEADER (judul, role, notifikasi, avatar) |
|                +-------------------------------------------+
|  Logo          |                                           |
|  - Menu 1      |   KONTEN HALAMAN                          |
|  - Menu 2      |   +-----------------------------------+   |
|  - Menu 3      |   |  Kartu statistik / ringkasan      |   |
|  - ...         |   +-----------------------------------+   |
|                |   +-----------------------------------+   |
|                |   |  Tabel / daftar data              |   |
|  [Logout]      |   +-----------------------------------+   |
+----------------+-------------------------------------------+
```

- **Sidebar** dapat di-collapse/expand (sidebar toggle) dan menyimpan status melalui cookie `sidebar_state`.
- **Header** menampilkan label role (contoh: "Portal Akademik Siswa"), tombol notifikasi, dan menu profil.
- **Konten** berupa grid responsif (1 kolom di mobile, 2–4 kolom di desktop).

### 6.3 Layout Modal Form (Create / Edit)

```
+--------------------------------------------+
|  Judul Modal                     [ X ]      |
|  Deskripsi singkat                          |
|                                             |
|  Label                                      |
|  [ Input pill ......................... ]   |
|                                             |
|  Label                                      |
|  [ Select pill ....................... v]   |
|                                             |
|  Label                                      |
|  [ Textarea (rounded-lg) ............. ]    |
|                                             |
|                 [ Batal ]  [ Simpan ]       |
+--------------------------------------------+
```

---

## 7. Design System

Menggunakan gaya **Neumorphism** (soft UI): elemen timbul/tenggelam dari latar abu-abu kebiruan menggunakan kombinasi shadow terang dan gelap.

### 7.1 Palet Warna

| Token | Hex | Penggunaan |
|-------|-----|------------|
| `--color-primary` | `#2563eb` | Tombol utama, aksen, link aktif |
| `--color-primary-dark` | `#1d4ed8` | Hover tombol utama |
| `--color-primary-soft` | `#3b82f6` | Gradien / aksen sekunder |
| `--color-background` | `#e8ecf2` | Latar aplikasi & permukaan komponen |
| `--color-text` | `#0f172a` | Teks utama |
| `--color-secondary-text` | `#475569` | Teks sekunder / deskripsi |
| `--color-border` | `#d5dce6` | Garis pemisah |
| `--neumorph-shadow` | `#c8cfd8` | Bayangan gelap (inset/outset) |
| `--neumorph-highlight` | `#ffffff` | Sorotan terang (inset/outset) |
| Danger | `#e11d48` | Pesan error / validasi |
| Success | emerald | Status positif |

### 7.2 Tipografi

| Peran | Font | Keterangan |
|-------|------|------------|
| Heading (`h1`–`h6`) | **Figtree** | 700–800, tracking rapat |
| Body | **Lato** | 400–700, tinggi baris nyaman |

Skala tipografi:
- Judul halaman: `text-3xl` – `text-4xl`, `font-extrabold`
- Sub-judul / label: `text-xs` – `text-sm`, `font-bold`
- Teks bantu: `text-[10px]` – `text-xs`, warna `#475569` / `#64748b`

### 7.3 Shadow Neumorphism

| Efek | Nilai |
|------|-------|
| Outset (timbul) | `6px 6px 12px #c8cfd8, -6px -6px 12px #ffffff` |
| Inset (tenggelam) | `inset 4px 4px 8px #c8cfd8, inset -4px -4px 8px #ffffff` |
| Hover/active | transisi outset → inset |

### 7.4 Radius & Spacing

| Elemen | Radius |
|--------|--------|
| Tombol, input teks, select, badge | `rounded-full` (pill) |
| Textarea | `rounded-lg` |
| Kartu konten besar | `rounded-2xl` – `rounded-[28px]` |
| Modal | `rounded-[27px]` – `rounded-[32px]` |

### 7.5 Komponen UI

Komponen dasar tersedia di `resources/js/components/ui/`:

| Komponen | File | Fungsi |
|----------|------|--------|
| Button | `button.tsx` | Tombol primary/secondary/destructive |
| Input | `input.tsx` | Field teks neumorphic pill |
| Select | `select.tsx` | Dropdown (Radix) |
| Dialog/Modal | `dialog.tsx` | Modal create/edit/konfirmasi |
| Card | `Card.tsx` | Wadah konten |
| Badge | `badge.tsx` | Label status |
| Sidebar | `sidebar.tsx` + `navigation/Sidebar.tsx` | Navigasi per role |
| Header | `navigation/Header.tsx` | Header dashboard |
| Avatar | `avatar.tsx` | Foto profil |
| Checkbox / Toggle | `checkbox.tsx`, `toggle.tsx` | Input pilihan |
| Tooltip | `tooltip.tsx` | Petunjuk singkat |
| Toast | `sonner.tsx` | Notifikasi hasil aksi |

**Gaya field form terbaru:** seluruh input teks, select, dan textarea menggunakan permukaan `#e8ecf2` dengan inset shadow (pill untuk input/select, `rounded-lg` untuk textarea) serta ring fokus biru.

---

## 8. Fitur per Role

### 8.1 Administrator
- Manajemen pengguna: tambah, edit, aktif/nonaktif, reset password, hapus.
- Manajemen tahun ajaran & semester (aktif/nonaktif).
- Master data kelas & mata pelajaran.
- Penempatan siswa ke kelas & penugasan guru (wali kelas dan mengajar).
- Penyusunan jadwal pelajaran.
- Keuangan: kelola tagihan SPP/pembayaran.
- Presensi guru & import data (CSV/Excel).
- Pengaturan aplikasi.

### 8.2 Guru
- Dashboard ringkasan kelas & jadwal.
- Kelola pertemuan (tatap muka/online).
- Unggah materi pembelajaran per pertemuan.
- Buat kuis/tugas (pilihan ganda & uraian) dan nilai otomatis/manual.
- Rekam presensi siswa per sesi.
- Input asesmen & nilai.

### 8.3 Wali Kelas
- Semua fitur guru pengampu.
- Dossier (data lengkap) siswa binaan.
- Verifikasi pengajuan izin/sakit siswa.
- Bimbingan konseling (CRUD).
- Rekap nilai & publikasi rapor.

### 8.4 Siswa
- Dashboard akademik pribadi (nilai, kehadiran, tagihan).
- Jadwal pelajaran & materi pembelajaran.
- Perpustakaan digital.
- Mengerjakan kuis online.
- Melihat nilai & rapor digital.
- Mengajukan izin/sakit.
- Melihat pengumuman & profil.

### 8.5 Orang Tua
- Memantau nilai & presensi anak.
- Memantau status pembayaran SPP/tagihan.
- Mengajukan izin atas nama anak.
- Melihat pengumuman.

---

## 9. Interaktivitas JavaScript

| Fitur Interaktif | Implementasi |
|------------------|--------------|
| Modal Create/Edit | State React + `dialog.tsx`, form Inertia `useForm` |
| Sidebar toggle | Komponen sidebar + cookie `sidebar_state` |
| Validasi input | Validasi Laravel (server) + tampilan error per-field di form |
| Search & filter | Filter real-time pada tabel (pengguna, presensi, materi, dll) |
| Kuis online | Pilih jawaban, submit, penilaian otomatis + grading essay |
| Tab / segmented control | Perpindahan tampilan tanpa reload |
| Toast notifikasi | `sonner` untuk feedback aksi |
| Notifikasi & badge | Indikator jumlah data pada header/daftar |
| Visualisasi data | Kartu statistik, progress bar, dan ringkasan nilai berbasis CSS (tanpa library chart eksternal) |

---

## 10. Responsivitas

- **Mobile-first** dengan breakpoint Tailwind (`sm`, `md`, `lg`).
- Sidebar berubah menjadi drawer (sheet) pada layar kecil.
- Grid konten otomatis menyesuaikan: 1 kolom (mobile) → 2–4 kolom (desktop).
- Tabel besar menggunakan wrapper `overflow-x-auto` agar tetap dapat digulir horizontal.
- Tombol aksi menumpuk vertikal pada layar sempit.

---

## 11. Struktur Folder Proyek

```
SIAKAD-App/
├─ app/
│  ├─ Http/
│  │  ├─ Controllers/        # Controller per domain (Admin, Guru, Siswa, dll)
│  │  ├─ Middleware/         # HandleInertiaRequests, CheckRole
│  │  └─ Requests/           # Form validation
│  ├─ Models/                # Eloquent model
│  └─ Support/               # Helper (mis. ProfilePresenter)
├─ database/
│  ├─ migrations/            # Skema tabel
│  └─ seeders/               # RoleSeeder, UserSeeder, AcademicMasterSeeder
├─ resources/
│  ├─ css/app.css            # Design token & gaya global (Neumorphism)
│  └─ js/
│     ├─ components/
│     │  ├─ navigation/      # Sidebar, Header
│     │  ├─ siswa/           # Komponen khusus siswa
│     │  └─ ui/              # Komponen UI reusable
│     ├─ constants/          # roleNavigation, dll
│     ├─ layouts/            # AdminLayout, GuruLayout, SiswaLayout, dst
│     ├─ pages/              # Halaman per role (admin, guru, siswa, ...)
│     ├─ types/              # TypeScript type definitions
│     └─ app.tsx             # Entry point Inertia
├─ routes/
│  ├─ web.php                # Routing utama + guard role
│  └─ settings.php           # Routing pengaturan akun
└─ documentation.md          # Dokumen ini
```

---

## 12. Cara Menjalankan

```bash
# 1. Install dependency
composer install
npm install

# 2. Konfigurasi environment
copy .env.example .env      # Windows
php artisan key:generate

# 3. Migrasi & seed data demo
php artisan migrate:fresh --seed

# 4. Build / jalankan frontend
npm run build               # produksi
npm run dev                 # development

# 5. Jalankan server
php artisan serve
```

Akses aplikasi pada `http://localhost:8000`, lalu login dengan akun demo (lihat [bagian 3](#3-akun-demo)).

---

## 13. Panduan Testing Manual

**Alur terintegrasi lintas role:**

1. **Admin** — siapkan tahun ajaran & semester aktif → master data (kelas/mapel) → pengguna → penugasan siswa/guru → jadwal → tagihan SPP.
2. **Guru** — buat pertemuan → unggah materi → isi presensi → input nilai/asesmen → buat kuis.
3. **Siswa** — buka materi → kerjakan kuis → lihat nilai & rapor → ajukan izin → lihat pengumuman.
4. **Wali Kelas** — verifikasi izin/sakit siswa → kelola bimbingan → rekap nilai → publikasikan rapor.
5. **Orang Tua** — pantau nilai & presensi anak → cek tagihan SPP → ajukan izin → lihat pengumuman.

Detail langkah per menu dapat diuji berurutan sesuai [Struktur Menu](#4-struktur-menu).

---

## 14. Pemetaan Kriteria Penilaian

| No | Komponen Penilaian | Bobot | Pemenuhan dalam Proyek |
|----|--------------------|-------|------------------------|
| 1 | Milestone 1 (Dokumentasi .md) | 20% | Dokumen ini memuat struktur menu lengkap 5 role, user flow (Mermaid), wireframe layout, dan design system (warna, tipografi, komponen). |
| 2 | Kualitas Kode HTML & CSS | 30% | Struktur JSX semantik, komponen UI terpisah, class Tailwind rapi, design token CSS, dan layout responsif. |
| 3 | Interaktivitas JavaScript | 20% | Modal create/edit, sidebar toggle, validasi form, search/filter real-time, kuis online, dan notifikasi toast. |
| 4 | Kesesuaian UI & UX Topik | 20% | UI SIAKAD dengan dashboard per role, ringkasan statistik, tabel data, serta alur administrasi akademik yang jelas. |
| 5 | Presentasi | 10% | Dokumentasi alur & testing manual (bagian 5, 8, 13) menjadi bahan penjelasan saat demo. |

---

*Dokumen ini dibuat untuk keperluan Milestone 1 dan dapat diperbarui seiring perkembangan fitur.*
