# Design System & UI/UX Specification: SILAJU
**Sistem Informasi Layanan Jalan dan Jembatan Terpadu**  
*Bidang Jalan dan Jembatan — Dinas PUPR Kota Banjarmasin*

---

## 1. Filosofi Visual & Arah Desain
Konsep visual **SILAJU** mengusung tema **"Architectural Blueprint meets Modern Civic Tech"**. Desain ini memadukan ketegasan estetika gambar teknik sipil (garis koordinat *blueprint*, tanda bidik sudut/*crosshair*, dan tipografi angka presisi) dengan antarmuka layanan publik modern yang bersih, ramah warga, dan berwibawa untuk dipresentasikan kepada pimpinan instansi.

### Prinsip Desain Utama:
1. **Otoritas & Kredibilitas Instansi:** Menggunakan kombinasi warna resmi kebinamargaan (Biru Tua PUPR dan Kuning Konstruksi) di atas latar putih bersih agar terlihat resmi dan mudah dibaca di berbagai kondisi pencahayaan layar.
2. **Estetika Teknik Sipil (Engineering Craft):** Menghadirkan tekstur latar *blueprint* geometris dan aksen garis teknis menggunakan CSS murni tanpa membebani waktu muat halaman (*zero heavy assets*).
3. **Kejelasan Informasi (Zero Friction):** Memisahkan dengan tegas alur bagi **Warga Umum** (lapor cepat di satu layar) dan **Pemohon/Mitra** (syarat SOP terstruktur dalam *modal*).

---

## 2. Design Tokens (Sistem Warna & Tipografi)

### 2.1 Palet Warna (Color Palette)

| Peran Warna | Nama Token | Kode Hex | Penggunaan Utama |
| :--- | :--- | :--- | :--- |
| **Primary Brand** | `--color-primary` | `#1E3A8A` | Header, teks judul utama, ikon teknis, tombol sekunder, footer. |
| **Primary Dark** | `--color-primary-dark` | `#172554` | Kondisi `:hover` tombol utama biru, latar belakang elemen kontras tinggi. |
| **Accent Construction** | `--color-accent` | `#F59E0B` | Tombol CTA utama (*Lapor Kerusakan*), garis sorotan, indikator aktif. |
| **Accent Hover** | `--color-accent-hover` | `#D97706` | Kondisi `:hover` pada tombol CTA kuning konstruksi. |
| **Canvas Background** | `--color-bg-canvas` | `#F8FAFC` | Latar belakang utama halaman dengan pola grid *blueprint* halus. |
| **Surface Card** | `--color-bg-surface` | `#FFFFFF` | Latar belakang kartu layanan, Bento Grid, modal, dan formulir. |
| **Text Heading** | `--color-text-main` | `#0F172A` | Judul halaman, subjudul section, dan angka statistik utama. |
| **Text Body** | `--color-text-muted` | `#475569` | Paragraf deskripsi, label formulir, dan keterangan pendukung. |
| **Border Subtle** | `--color-border` | `rgba(30, 58, 138, 0.12)` | Garis tepi kartu, pembatas tabel/SOP, dan garis koordinat. |

#### Warna Status Proyek (Semantic Badges):
* **Survei Lapangan:** Latar `#EFF6FF` | Teks `#1D4ED8` | Border `#BFDBFE`
* **Dalam Pengerjaan:** Latar `#FFFBEB` | Teks `#B45309` | Border `#FDE68A`
* **Selesai:** Latar `#ECFDF5` | Teks `#047857` | Border `#A7F3D0`

---

### 2.2 Tipografi (Typography Scale)
Menggunakan kombinasi tiga jenis huruf dari Google Fonts untuk menyeimbangkan karakter editorial, keterbacaan dokumen resmi, dan label teknis:

* **Display & Headings:** `'DM Serif Display', serif` (Weight: `400`, italic accent)
* **Body, UI & Tabular Numbers:** `'Space Grotesk', sans-serif` (Weight: `400`, `500`, `600`, `700`)
* **Labels / Mono:** `'JetBrains Mono', monospace` (Weight: `400`, `500`)

| Elemen | Font Family | Ukuran (Fluid `clamp`) | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Title (H1)** | DM Serif Display | `clamp(3.4rem, 9vw, 7.4rem)` | `0.94` | `-0.02em` |
| **Section Title (H2)** | DM Serif Display | `clamp(1.5rem, 2.5vw, 2.25rem)` | `1.25` | `-0.02em` |
| **Card Title (H3)** | DM Serif Display | `1.25rem` (`20px`) | `1.35` | `-0.01em` |
| **Body Large (Subtitle)** | Space Grotesk | `1.125rem` (`18px`) | `1.7` | `0` |
| **Body Regular** | Space Grotesk | `0.95rem` (`15.2px`) | `1.6` | `0` |
| **Stat Numbers** | DM Serif Display (`tabular-nums`) | `clamp(2rem, 3.5vw, 2.75rem)` | `1.1` | `-0.02em` |
| **Badge / Eyebrow** | JetBrains Mono (Uppercase) | `0.72rem` (`11.5px`) | `1.2` | `0.14em` |

### 2.3 Mode Gelap (Dark Mode)
Token override di `html[data-theme="dark"]`:
* `--color-bg-canvas`: `#0B1220`
* `--color-bg-surface`: `#111827`
* `--color-text-main`: `#E5E7EB`
* `--color-text-muted`: `#9CA3AF`
* `--color-border`: `rgba(255,255,255,0.12)`
* Toggle disimpan di `localStorage` (`silaju-theme`) + mengikuti `prefers-color-scheme`.

---

## 3. Elemen Visual Unik (Signature CSS Styling)

Agar tampilan halaman terasa unik, kompleks, dan memiliki identitas kuat Bidang Jalan & Jembatan tanpa memerlukan ilustrasi eksternal yang berat, diterapkan 3 teknik CSS khusus berikut:

### 3.1 Latar Belakang Blueprint Teknik Sipil
Diterapkan pada area *Hero* dan bagian belakang *Bento Grid* menggunakan kombinasi `linear-gradient` dan `radial-gradient` berukuran `32px x 32px`:
* Garis grid tipis horizontal & vertikal berwarna `rgba(30, 58, 138, 0.04)`.
* Titik koordinat halus di setiap persimpangan grid berwarna `rgba(30, 58, 138, 0.12)`.
* Efek *radial mask* (`mask-image: radial-gradient(...)`) sehingga pola *blueprint* memudar secara organik ke arah tepi layar.

### 3.2 Aksen Sudut Teknik (CAD Crosshair Markers)
Pada kartu statistik utama dan kartu katalog layanan, sudut kiri atas dan kanan bawah diberi pseudo-elemen (`::before` dan `::after`) berbentuk tanda siku atau titik koordinat kecil (`+`) berwarna `#F59E0B` dan `#1E3A8A`. Elemen mikro ini menyerupai lembar kerja gambar konstruksi (*engineering blueprint*) dan langsung membedakan tampilan dari *template* web biasa.

### 3.3 Bilah Navigasi Glassmorphism & Indikator Progres Scroll
* **Navbar:** Tinggi `72px`, posisi `sticky top: 0`, latar `rgba(255, 255, 255, 0.72)` (light) / `rgba(11, 18, 32, 0.72)` (dark) dengan `backdrop-filter: blur(16px)` dan garis bawah `1px solid var(--color-border)`. Brand serif DM Serif Display.
* **Top Accent Bar:** Garis tipis `3px` di paling atas layar dengan gradien `#1E3A8A` menuju `#F59E0B` sebagai penanda identitas visual instansi.
* **Hero (Xaviera-inspired):** Gradient mesh `#1E3A8A → #0B1220`, noise texture, stars canvas, meteor, orbs, parallax; editorial title (DM Serif Display) + eyebrow mono.

---

## 4. Spesifikasi Tata Letak & Komponen (Section-by-Section)

### 4.1 Container & Grid System
* **Lebar Maksimal Kontainer:** `1200px` dengan padding horizontal `24px` (desktop) dan `16px` (mobile).
* **Jarak Antar-Section:** `88px` (desktop) dan `56px` (mobile).

### 4.2 Section 1: Hero Section (Asymmetric 2-Column Split)
* **Proporsi Grid:** `1.15fr` (kolom konten kiri) : `0.85fr` (kolom visual panel teknis kanan).
* **Kolom Kiri:**
  * *Pill Badge* dengan titik indikator hijau aktif: `Bidang Jalan & Jembatan • Dinas PUPR Kota Banjarmasin`.
  * *Headline* utama yang menonjolkan konteks **Kota Seribu Sungai**.
  * Paragraf ringkas (maksimal 3 baris) mengenai layanan pemeliharaan jalan, jembatan, dan rekomendasi teknis.
  * Grup 2 tombol CTA berdampingan (`gap: 14px`).
* **Kolom Kanan (Visual Blueprint Card):**
  * Kartu visual bergaya *dashboard telemetry* ringan yang menampilkan ringkasan status kesiapsiagaan Bidang Jalan & Jembatan (contoh: *"Unit Reaksi Cepat (TRC) Siaga"*, cakupan *5 Kecamatan di Banjarmasin*, serta ilustrasi vektor SVG minimalis siluet jembatan lengkung khas Banjarmasin).

### 4.3 Section 2: Bento Grid Statistik Infrastruktur
Menggunakan CSS Grid 4 kolom (`grid-template-columns: repeat(4, 1fr)`) dengan proporsi asimetris:
* **Kartu 1 (Span 2 Kolom - Primary Highlight):** Latar gradien `#1E3A8A` ke `#172554`, teks putih, menampilkan **Total Panjang Ruas Jalan Kota (`642,50 km`)** beserta sub-info pembagian jalan kolektor dan lokal.
* **Kartu 2 (Span 1 Kolom):** Latar putih, menampilkan **Jumlah Jembatan Terdata (`184 Unit`)** dengan ikon jembatan.
* **Kartu 3 (Span 1 Kolom):** Latar putih, menampilkan **Target Kemantapan & Pemeliharaan (`92%`)** dilengkapi *progress bar* horizontal berwarna `#F59E0B`.
* **Kartu 4 (Span 4 Kolom - Strip Bawah Ringkas):** Bilah horizontal berisi 3 informasi cepat: *Waktu Respons Survei (`≤ 2x24 Jam`)*, *Cakupan Wilayah (`5 Kecamatan`)*, dan *Kanal Aduan (`Terintegrasi SP4N-LAPOR! & WA`)*.

### 4.4 Section 3: Katalog Layanan & Modal Interaktif SOP
* **Tata Letak:** Grid `2x2` (`repeat(2, 1fr)` di desktop, `1fr` di mobile) dengan `gap: 24px`.
* **Struktur Kartu Layanan:**
  * Nomor urut teknis di pojok kanan atas (`01`, `02`, `03`, `04`) dengan font monospace/tabular redup.
  * Kotak ikon `48px x 48px` berlatar `#EFF6FF` dan ikon `#1E3A8A`.
  * Judul layanan & deskripsi singkat (2–3 baris).
  * Tombol teks interaktif: `Lihat Syarat & Alur SOP →` yang berubah warna menjadi `#F59E0B` saat di-hover.
* **Spesifikasi Modal Popup SOP:**
  * Overlay gelap `rgba(15, 23, 42, 0.6)` dengan `backdrop-filter: blur(4px)`.
  * Kotak dialog putih (`max-width: 560px`, `border-radius: 20px`) berisi judul layanan, estimasi waktu layanan, daftar persyaratan bercentang (*checklist*), dan tombol tutup (`X` maupun klik di luar modal).

### 4.5 Section 4: Galeri Pantauan Titik Infrastruktur
* **Header Section & Filter:** Judul di sisi kiri dan grup tombol filter berbentuk *pill* di sisi kanan (**Semua Titik**, **Ruas Jalan**, **Jembatan**). Tombol aktif memiliki latar `#1E3A8A` dan teks putih.
* **Grid Kartu Proyek:** Grid 3 kolom (`repeat(3, 1fr)` di desktop, `2` di tablet, `1` di mobile).
* **Anatomi Kartu Titik Infrastruktur:**
  * Gambar dokumentasi lapangan dengan rasio aspek terkunci `aspect-ratio: 16 / 10` (`object-fit: cover`).
  * *Floating Badge* status di pojok kiri atas gambar (`Survei Lapangan`, `Dalam Pengerjaan`, `Selesai`).
  * Tag kategori kecil (`Ruas Jalan` / `Jembatan`) + Nama Kecamatan.
  * Nama ruas jalan/jembatan dan keterangan jenis penanganan teknis (misal: *Overlay Aspal Hotmix* atau *Perbaikan Oprit & Lantai Jembatan*).

### 4.6 Section 5: Kanal Pengaduan Cepat & Lokasi Kantor
* **Tata Letak:** Grid 2 kolom (`1.2fr` Form Aduan di kiri : `0.8fr` Informasi Resmi & Peta Kantor di kanan).
* **Kolom Kiri (Form Generator WhatsApp):**
  * Kartu putih berbingkai tegas dengan header aksen kuning konstruksi.
  * Field input bersih (`height: 46px`, `border-radius: 10px`, fokus border `#1E3A8A`): Nama Pelapor, Kategori Kerusakan, Kecamatan, Nama Jalan/Patokan, dan Keterangan Singkat.
  * Tombol submit lebar penuh berwarna `#F59E0B` dengan ikon WhatsApp: **"Kirim Laporan via WhatsApp"**.
* **Kolom Kanan (Kartu Pendamping):**
  * **Kartu A (SP4N-LAPOR!):** Kartu bernuansa biru lembut yang menjelaskan jalur pengaduan resmi nasional beserta tombol tautan eksternal ke `lapor.go.id`.
  * **Kartu B (Kantor Bidang Jalan & Jembatan):** Alamat lengkap Dinas PUPR Kota Banjarmasin (*Jl. Brigjen H. Hasan Basri No. 82*), jam pelayanan Senin–Jumat, serta tombol **"Buka Lokasi di Google Maps"**.

---

## 5. Spesifikasi Animasi & Micro-Interactions

1. **Animated Stat Counter (`IntersectionObserver`):** Angka pada Bento Grid (`642,50`, `184`, `92`) berhitung naik dari `0` selama `1.2 detik` ketika pengguna menggulir layar hingga bagian statistik terlihat.
2. **Smooth Category Filtering:** Saat tab filter *Jalan* atau *Jembatan* diklik, kartu yang sesuai muncul dengan transisi `opacity` dan `transform: translateY(8px) -> translateY(0)` selama `300ms`.
3. **Tactile Card Hover:** Kartu layanan dan proyek terangkat `translateY(-4px)` dengan peningkatan bayangan (`box-shadow: 0 12px 24px -8px rgba(30, 58, 138, 0.14)`) dan perubahan warna border menjadi `rgba(30, 58, 138, 0.35)`.
4. **Accessible Modal Transition:** Modal SOP terbuka dengan animasi `scale(0.95) -> scale(1)` dalam `220ms` dan mendukung penutupan menggunakan tombol `Escape` pada keyboard.

---

## 6. Aturan Responsivitas (Breakpoints)

| Breakpoint | Target Perangkat | Penyesuaian Tata Letak Utama |
| :--- | :--- | :--- |
| **`>= 1024px`** | Desktop / Laptop Presentasi | Tata letak penuh sesuai spesifikasi (Hero 2 kolom, Bento 4 kolom, Proyek 3 kolom). |
| **`768px – 1023px`** | Tablet | Hero menjadi 1 kolom bertumpuk; Bento Grid menjadi 2 kolom simetris; Proyek 2 kolom. |
| **`<= 767px`** | Smartphone (`375px` demo) | Menu navigasi diringkas menjadi menu *hamburger* atau tombol aksi cepat; seluruh grid menjadi 1 kolom (`1fr`); ukuran padding dikurangi agar nyaman digulir satu tangan. |

---

## 7. Referensi CSS Variables Siap Pakai (`:root`)

```css
:root {
  /* Brand & Accent Colors */
  --color-primary: #1E3A8A;
  --color-primary-dark: #172554;
  --color-primary-light: #EFF6FF;
  --color-accent: #F59E0B;
  --color-accent-hover: #D97706;
  --color-accent-soft: #FFFBEB;

  /* Neutral Surfaces & Text */
  --color-bg-canvas: #F8FAFC;
  --color-bg-surface: #FFFFFF;
  --color-text-main: #0F172A;
  --color-text-muted: #475569;
  --color-text-light: #94A3B8;
  --color-border: rgba(30, 58, 138, 0.12);
  --color-border-strong: rgba(30, 58, 138, 0.28);

  /* Typography */
  --font-heading: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

  /* Radii & Shadows */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --shadow-card: 0 4px 20px -2px rgba(15, 23, 42, 0.05);
  --shadow-hover: 0 14px 28px -6px rgba(30, 58, 138, 0.14);
  --shadow-modal: 0 24px 48px -12px rgba(15, 23, 42, 0.25);

  /* Transitions */
  --transition-fast: 180ms cubic-bezier(0.16, 1, 0.3, 1);
  --transition-smooth: 300ms cubic-bezier(0.16, 1, 0.3, 1);
}
```