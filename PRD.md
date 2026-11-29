# Product Requirements Document (PRD): SILAJU
**Sistem Informasi Layanan Jalan dan Jembatan Terpadu**

| Atribut Dokumen | Detail Spesifikasi |
| :--- | :--- |
| **Nama Produk** | **SILAJU** (Sistem Informasi Layanan Jalan dan Jembatan Terpadu) |
| **Instansi Target** | Bidang Jalan dan Jembatan — Dinas PUPR Kota Banjarmasin |
| **Tujuan Proyek** | Prototipe Landing Page Layanan Publik & Presentasi Hasil PKL |
| **Target Waktu** | 1 Hari Kerja (Sprint 8 Jam) |
| **Tech Stack** | HTML5, Modern CSS3 (Custom Properties, Grid, Glassmorphism), Vanilla JavaScript |
| **Target Deployment** | Vercel (Static Production URL) |

---

## 1. Ringkasan Eksekutif & Latar Belakang

**SILAJU** adalah portal landing page satu halaman (*single-page web application*) yang dirancang untuk memusatkan informasi layanan teknis, transparansi penanganan infrastruktur, dan kanal pengaduan cepat pada Bidang Jalan dan Jembatan, Dinas Pekerjaan Umum dan Penataan Ruang (PUPR) Kota Banjarmasin.

Sebagai wilayah berjuluk *Kota Seribu Sungai*, konektivitas jalan dan jembatan di Kota Banjarmasin memiliki peran vital bagi mobilitas masyarakat. Selama ini, informasi syarat perizinan pemanfaatan bagian jalan maupun pelaporan kerusakan jalan dan jembatan sering kali tersebar dan belum terangkum dalam satu antarmuka yang ringkas. SILAJU hadir sebagai solusi digital ringan tanpa ketergantungan *backend* rumit, sehingga dapat diselesaikan dalam 1 hari namun tetap tampil profesional untuk dipresentasikan kepada pembimbing lapangan dan pimpinan bidang.

---

## 2. Target Pengguna & Kebutuhan Utama

| Segmen Pengguna | Kebutuhan Utama | Solusi di Dalam SILAJU |
| :--- | :--- | :--- |
| **Warga Umum** | Kemudahan melaporkan jalan berlubang atau jembatan rusak tanpa harus membuat akun atau login yang rumit. | Form aduan instan yang otomatis menyusun format laporan terstruktur ke WhatsApp serta tautan langsung ke **SP4N-LAPOR!**. |
| **Pemohon / Mitra Utilitas** | Kejelasan syarat administrasi dan teknis sebelum mengurus rekomendasi galian utilitas atau pemanfaatan ruang milik jalan. | Katalog layanan dengan fitur *Modal Popup* interaktif yang menampilkan daftar dokumen persyaratan tiap layanan. |
| **Pembimbing & Pimpinan Kantor** | Tampilan antarmuka yang kredibel, menggunakan terminologi resmi kebinamargaan, responsif di ponsel, dan mudah diperbarui. | Tata letak modern bernuansa teknik sipil (*blueprint*), ringkasan metrik infrastruktur, dan struktur kode rapi yang siap di-deploy ke **Vercel**. |

---

## 3. Spesifikasi Fungsional (Fitur Utama)

### F1. Navigasi Sticky & Identitas Instansi
* **Header Glassmorphism:** Bilah navigasi transparan dengan efek blur (`backdrop-filter: blur(14px)`) yang menempel di bagian atas layar saat digulir (*scroll*).
* **Elemen:** Logo placeholder Pemerintah Kota Banjarmasin / Dinas PUPR, judul **SILAJU**, menu tautan cepat (*Beranda*, *Data*, *Layanan*, *Pantauan*, *Pengaduan*), serta satu tombol aksi cepat **"Lapor Kerusakan"**.

### F2. Hero Section & Visual Engineering Blueprint
* **Konten Utama:**
  * *Badge* identitas: `Bidang Jalan dan Jembatan • Dinas PUPR Kota Banjarmasin`
  * *Headline:* **"Mewujudkan Konektivitas Jalan & Jembatan yang Andal di Kota Seribu Sungai."**
  * *Subheadline:* Ringkasan peran bidang dalam penyelenggaraan pemeliharaan jalan kota, rehabilitasi jembatan, dan pelayanan rekomendasi teknis infrastruktur.
* **Aksi (Dual CTA):**
  * Tombol Utama (Kuning Konstruksi): **"Lapor Kerusakan Sekarang"** (scroll halus menuju form pengaduan).
  * Tombol Sekunder (Outline Biru): **"Lihat Layanan & SOP"** (scroll halus menuju katalog layanan).

### F3. Bento Grid Statistik Infrastruktur (Data Simulasi Terstruktur)
* Menampilkan ringkasan kapasitas dan kinerja Bidang Jalan & Jembatan dalam tata letak **Bento Grid** asimetris (4 kartu dengan proporsi bervariasi):
  1. **Total Panjang Jaringan Jalan Kota:** $\pm 642,50\text{ km}$ *(Kartu Utama / Highlight)*
  2. **Jumlah Jembatan Terdata:** $184\text{ Unit}$ *(Jembatan Rangka Baja, Beton, & Titian/Ulin)*
  3. **Target Penanganan & Kemantapan:** $92\%$ *(Dilengkapi indikator bar progres visual)*
  4. **Waktu Respons Survei Aduan:** $\le 2 \times 24\text{ Jam}$ *(Komitmen layanan cepat)*
* *Catatan Teknis:* Seluruh angka disimpan di variabel/atribut yang terpusat agar mudah disesuaikan apabila pembimbing memberikan data riil dari arsip bidang.

### F4. Katalog Layanan & Modal Interaktif Syarat SOP
Menampilkan 4 kartu layanan utama yang relevan dengan tugas pokok Bidang Jalan dan Jembatan Dinas PUPR Kota Banjarmasin. Setiap kartu memiliki tombol **"Lihat Persyaratan"** yang memicu *Modal Popup* (JavaScript) tanpa memuat ulang halaman:

1. **Pemeliharaan Rutin & Berkala Jalan Kota**
   * *Deskripsi:* Penambalan lubang (*patching*), pelapisan ulang aspal (*overlay*), serta pembersihan bahu dan drainase tepi jalan.
   * *Isi Modal SOP:* Dasar penanganan (laporan masyarakat atau hasil survei rutin), alur verifikasi lapangan, dan estimasi tindak lanjut.
2. **Pembangunan & Rehabilitasi Jembatan**
   * *Deskripsi:* Peningkatan struktur jembatan penghubung antar-kawasan, perbaikan oprit jembatan, dan penggantian lantai jembatan.
   * *Isi Modal SOP:* Kriteria pengajuan musrenbang atau usulan kelurahan, dokumen lokasi titik koordinat, dan foto kondisi eksisting.
3. **Rekomendasi Teknis Pemanfaatan Bagian Jalan (Rumija)**
   * *Deskripsi:* Penerbitan rekomendasi teknis untuk pekerjaan galian jaringan utilitas (pipa air minum, kabel fiber optik, listrik) dan jalan masuk.
   * *Isi Modal SOP:* Surat permohonan resmi, gambar teknis rencana/denah lokasi, metode pelaksanaan galian, serta surat pernyataan kesanggupan perbaikan kembali konstruksi jalan.
4. **Tim Reaksi Cepat (TRC) Penanganan Darurat**
   * *Deskripsi:* Penanganan sementara pada titik kerusakan jalan atau oprit jembatan yang membahayakan keselamatan pengguna jalan.
   * *Isi Modal SOP:* Panduan pelaporan darurat, titik lokasi patokan terdekat, dan foto kondisi lapangan.

### F5. Galeri Pantauan Titik Infrastruktur + Filter Kategori
* **Kontrol Filter (JavaScript):** 3 tombol tab interaktif (**Semua Titik** | **Ruas Jalan** | **Jembatan**) dengan transisi kartu yang halus.
* **Konten Kartu (6 Contoh Titik di Banjarmasin):**
  * Menampilkan foto placeholder kegiatan lapangan, nama ruas jalan/jembatan (contoh: *Jl. Brigjen H. Hasan Basri*, *Jembatan Pasar Lama*, *Jl. Pangeran Antasari*, *Jembatan Sungai Jingah*, *Jl. Ahmad Yani*, *Jembatan Antasari*), kecamatan, jenis penanganan, dan *status badge* berwarna:
    * `Survei Lapangan` (Biru Muda)
    * `Dalam Pengerjaan` (Kuning Konstruksi)
    * `Selesai` (Hijau)

### F6. Kanal Pengaduan Terintegrasi (WhatsApp Generator & SP4N-LAPOR!)
* **Formulir Laporan Cepat:**
  * Input Nama Pelapor
  * Kategori Infrastruktur (`Jalan Rusak/Berlubang`, `Jembatan Rusak`, `Drainase Tepi Jalan`, `Galian Utilitas Belum Rapi`)
  * Kecamatan (dropdown 5 kecamatan di Kota Banjarmasin: *Banjarmasin Utara, Banjarmasin Tengah, Banjarmasin Timur, Banjarmasin Selatan, Banjarmasin Barat*)
  * Nama Jalan / Patokan Lokasi & Keterangan Singkat
* **Logika JavaScript:** Saat tombol **"Kirim Laporan via WhatsApp"** ditekan, skrip memvalidasi isian, menyusun format pesan resmi secara otomatis, dan membuka tab baru menuju `https://wa.me/6281200000000?text=...` (nomor simulasi yang mudah diganti).
* **Kanal Resmi Nasional:** Menyediakan kartu pendamping dengan tombol tautan langsung menuju portal **SP4N-LAPOR! (`https://www.lapor.go.id`)** sebagai kanal pengaduan resmi pemerintah.

### F7. Informasi Lokasi Kantor & Footer Instansi
* Menampilkan alamat resmi **Dinas PUPR Kota Banjarmasin** (*Jl. Brigjen H. Hasan Basri No. 82, Sungai Miai, Kec. Banjarmasin Utara, Kota Banjarmasin, Kalimantan Selatan*), jam operasional pelayanan kantor (Senin–Jumat), serta tombol **"Buka di Google Maps"**.

---

## 4. Spesifikasi Non-Fungsional

1. **Performa & Ringan:** Dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript murni tanpa *framework* berat sehingga waktu muat halaman (*First Contentful Paint*) di bawah $1,5\text{ detik}$.
2. **Responsivitas Penuh:** Tampilan wajib optimal pada layar ponsel ($375\text{px}$) untuk keperluan demo langsung dari ponsel pembimbing, tablet ($768\text{px}$), maupun layar desktop ($1280\text{px}$ ke atas).
3. **Kemudahan Pemeliharaan:** Struktur kode bersih dan terdokumentasi dengan komentar jelas agar mudah diperbarui oleh staf atau peserta PKL berikutnya.

---

## 5. Arsitektur File & Deployment (Vercel)

```text
silaju-pupr-bjm/
├── PRD.md                     # Dokumen kebutuhan produk
├── DESIGN.md                  # Dokumen sistem desain & UI/UX
├── index.html                 # Struktur semantik seluruh section & modal SOP
├── css/
│   └── style.css              # Variabel warna, pola blueprint, Bento Grid, & responsivitas
├── js/
│   └── main.js                # Logika filter proyek, modal SOP, counter angka, & generator WA
└── assets/
    ├── logo-placeholder.svg   # Placeholder logo Pemko/PUPR
    └── img/                   # Foto dokumentasi kegiatan jalan & jembatan
```

* **Konfigurasi Vercel:** Proyek statis murni (*Zero-Config Deployment*), cukup hubungkan repositori GitHub ke Vercel dengan pengaturan *Framework Preset: Other* dan *Output Directory: `./`*.

---

## 6. Jadwal Eksekusi 1 Hari (8-Hour Sprint Plan)

| Tahap | Alokasi Waktu | Fokus Pengerjaan | Hasil Akhir Tahap |
| :--- | :--- | :--- | :--- |
| **Tahap 1: Setup & Struktur** | $1,5\text{ Jam}$ | Membuat folder proyek, menyimpan `PRD.md` dan `DESIGN.md`, serta menulis struktur lengkap `index.html`. | Kerangka HTML seluruh 7 fitur selesai dan terstruktur. |
| **Tahap 2: Styling Kompleks** | $3,5\text{ Jam}$ | Membangun `style.css`: variabel warna PUPR, pola latar *blueprint*, *glassmorphism navbar*, *Bento Grid*, dan aturan responsif HP. | Tampilan visual halaman utuh dan responsif di desktop maupun HP. |
| **Tahap 3: Interaktivitas JS** | $2\text{ Jam}$ | Menulis `main.js`: fungsi buka/tutup modal SOP, filter kategori Jalan/Jembatan, animasi angka statistik, dan generator pesan WhatsApp. | Seluruh tombol, modal, filter, dan form berfungsi tanpa *error*. |
| **Tahap 4: QA & Vercel Deploy** | $1\text{ Jam}$ | Pengujian klik di mode layar HP/laptop, perapian teks/ejaan instansi, push ke GitHub, dan deploy ke **Vercel**. | Tautan publik aktif dan siap dipresentasikan ke pembimbing. |

---

## 7. Kriteria Keberhasilan (Acceptance Criteria)

* [ ] Seluruh 5 bagian utama halaman tampil rapi tanpa *horizontal scroll* pada lebar layar $375\text{px}$ maupun $1280\text{px}$.
* [ ] Keempat tombol *"Lihat Persyaratan"* pada kartu layanan membuka modal SOP dengan isi yang sesuai dan dapat ditutup kembali dengan lancar.
* [ ] Filter kategori (**Semua Titik**, **Ruas Jalan**, **Jembatan**) menyaring kartu proyek secara akurat.
* [ ] Formulir pengaduan memvalidasi input kosong dan berhasil membentuk tautan WhatsApp berisi rangkuman laporan yang terstruktur rapi.
* [ ] Halaman berhasil di-deploy ke **Vercel** dan dapat diakses melalui tautan publik.