# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Warga umum (masyarakat Kota Banjarmasin) yang melapor kerusakan jalan (berlubang) atau jembatan rusak tanpa perlu membuat akun atau login. Situasi: menemukan kerusakan di lapangan dan ingin cepat melapor dengan lokasi/patokan. Job: mengirim aduan terstruktur ke petugas Bidang Jalan & Jembatan dengan hambatan minimal (form → pesan WhatsApp otomatis).

Secondary audiences (confirmed): Pemohon/Mitra Utilitas yang mengurus rekomendasi teknis pemanfaatan bagian jalan (Rumija) / galian utilitas; dan Pembimbing & Pimpinan Kantor (evaluator presentasi PKL) yang menilai kredibilitas tampilan, terminologi resmi, responsivitas mobile, dan kemudahan pemeliharaan.

## Product Purpose

SILAJU (Sistem Informasi Layanan Jalan dan Jembatan Terpadu) adalah portal landing page satu halaman yang memusatkan informasi layanan teknis, transparansi penanganan infrastruktur, dan kanal pengaduan cepat pada Bidang Jalan dan Jembatan, Dinas PUPR Kota Banjarmasin. Tujuan: memudahkan warga melapor kerusakan jalan/jembatan, memberikan kejelasan syarat administrasi/teknis tiap layanan (modal SOP), dan menampilkan metrik infrastruktur kota. Dibangun sebagai prototipe untuk presentasi hasil PKL kepada pembimbing lapangan dan pimpinan bidang. Sukses = halaman dapat diakses publik via Vercel, responsif di 375px/768px/1280px+, semua fitur interaktif berfungsi tanpa error.

## Positioning

Mekanisme pembeda: pelaporan cepat tanpa login — formulir memvalidasi input, menyusun pesan resmi otomatis, dan membuka tautan WhatsApp (wa.me) dengan rangkuman laporan terstruktur, ditambah tautan langsung ke kanal resmi nasional SP4N-LAPOR! (lapor.go.id). Portal satu halaman ringan tanpa backend, deploy statis ke Vercel, siap dipresentasikan dalam 1 hari kerja (sprint 8 jam).

## Operating Context

- Instansi: Bidang Jalan dan Jembatan, Dinas Pekerjaan Umum dan Penataan Ruang (PUPR) Kota Banjarmasin, Kalimantan Selatan.
- Kota Banjarmasin = "Kota Seribu Sungai"; konektivitas jalan & jembatan vital bagi mobilitas.
- 5 kecamatan: Banjarmasin Utara, Tengah, Timur, Selatan, Barat.
- Jam pelayanan kantor: Senin–Jumat, 08.00–16.00 WITA.
- Alamat kantor: Jl. Brigjen H. Hasan Basri No. 82, Sungai Miai, Kec. Banjarmasin Utara.
- Deployment: Vercel (static, Framework Preset: Other, Output Directory: ./).
- Tech stack: HTML5, CSS3 (Custom Properties, Grid, Glassmorphism), Vanilla JavaScript. Zero framework. Target FCP < 1.5s.

## Capabilities and Constraints

Capabilities (confirmed dari PRD):
- F1 Navigasi sticky glassmorphism + identitas instansi + tombol "Lapor Kerusakan".
- F2 Hero section dengan dual CTA (Lapor Kerusakan Sekarang / Lihat Layanan & SOP).
- F3 Bento Grid statistik infrastruktur (4 kartu asimetris): total panjang jalan kota ±642,50 km; 184 jembatan terdata; target kemantapan 92% (progress bar); waktu respons survei ≤2x24 jam.
- F4 Katalog 4 layanan (Pemeliharaan rutin & berkala jalan; Pembangunan & rehabilitasi jembatan; Rekomendasi teknis Rumija; TRC penanganan darurat) dengan modal SOP interaktif.
- F5 Galeri pantauan 6 titik infrastruktur + filter kategori (Semua/Ruas Jalan/Jembatan) dengan status badge.
- F6 Form pengaduan → WhatsApp generator + kanal SP4N-LAPOR!.
- F7 Info lokasi kantor & footer instansi.

Constraints:
- Data statistik saat ini simulasi; angka disimpan di variabel/atribut terpusat agar mudah diganti bila pembimbing memberikan data riil dari arsip bidang.
- Foto dokumentasi lapangan = placeholder (assets/img/placeholder.svg).
- Nomor WhatsApp simulasi: 6281200000000 (mudah diganti).
- Logo = placeholder SVG (assets/logo-placeholder.svg).
- Tanpa backend; statis murni.

## Brand Commitments

- Nama produk: SILAJU (Sistem Informasi Layanan Jalan dan Jembatan Terpadu).
- Instansi: Bidang Jalan dan Jembatan — Dinas PUPR Kota Banjarmasin.
- Voice: resmi kebinamargaan, kredibel, ramah warga, mudah dipahami.
- Durable constraint (dari wawancara): identitas instansi (nama + logo SILAJU/Dinas PUPR) wajib dipertahankan; elemen visual lain (skema warna, tipografi, data simulasi) boleh berubah pada pekerjaan selanjutnya.
- Aset: logo placeholder Pemko/PUPR, foto placeholder kegiatan lapangan.

## Evidence on Hand

- PRD.md — dokumen kebutuhan produk lengkap (fitur F1–F7, non-fungsional, arsitektur file, jadwal 8-jam, acceptance criteria).
- DESIGN.md — sistem desain & UI/UX (palet, tipografi, komponen, animasi, responsivitas, CSS variables).
- Kode incumbent: index.html (semua 7 section), css/style.css, js/main.js, assets/.
- Git history: commit "feat: implement SILAJU landing page per PRD/design" + refinements (scroll-craft, adapt, animate, harden, colorize, optimize, dll.).
- Data riil dari arsip bidang: belum tersedia (masih simulasi).

## Product Principles

1. Ringan & cepat: HTML/CSS/JS murni tanpa framework berat, FCP < 1.5s, deploy statis ke Vercel.
2. Nol gesekan (zero friction): warga melapor tanpa login; form menyusun pesan otomatis; modal SOP terstruktur.
3. Kredibel & resmi: terminologi kebinamargaan, identitas instansi jelas, tampilan profesional untuk pimpinan.
4. Responsif mobile-first: optimal di 375px (demo langsung dari ponsel pembimbing), 768px, 1280px+.
5. Mudah dipelihara: kode bersih terdokumentasi, data terpusat (variabel/atribut) agar mudah disesuaikan.

## Accessibility & Inclusion

- Skip link ("Lewati ke konten utama") menuju #beranda; semantic HTML (header, nav, main, section, article, footer).
- ARIA attributes pada komponen interaktif (aria-label, aria-hidden, aria-pressed, aria-expanded, aria-controls).
- Keyboard: modal dapat ditutup dengan tombol Escape.
- Responsivitas penuh (375px/768px/1280px+); kontras warna teks gelap di atas latar terang.
- Tidak ada standar aksesibilitas spesifik yang ditetapkan di PRD; ikuti best practice WCAG 2.1 AA sebagai default.
