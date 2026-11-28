---
name: multi-agent-swarm
description: >-
  Workflow orkestrasi Multi-Agent Swarm (4 AI spesialis bekerja paralel di 1
  laptop: @researcher, @builder, @designer, dan @reviewer) lengkap dengan
  koordinator, isolated workspace (Git Worktree / share), papan pesan bersama
  (#swarm-board), serta auto-fix QA loop. Begitu diaktifkan, AI Coordinator
  WAJIB mewawancarai pengguna terlebih dahulu mengenai tujuan proyek, pembagian
  peran, strategi hemat kuota model, dan kriteria lulus QA sebelum menjalankan
  tim agent.
---

# Multi-Agent Swarm Skill (`SKILL.md` — 4 AI Kerja Barengan di 1 Laptop)

Panduan & instruksi orkestrasi siap pakai untuk mengubah 1 AI tunggal yang sering lupa konteks menjadi **1 Tim AI Paralel berisi 4 Spesialis** (`@researcher`, `@builder`, `@designer`, `@reviewer`) yang saling diskusi, saling koreksi, dan bekerja tanpa konflik kode di **Google Antigravity**, **Claude Code**, maupun **Cursor**.

---

## FASE 0 (WAJIB): Wawancara Interaktif Koordinator Sebelum Memulai

**ATURAN KERAS UNTUK AI COORDINATOR**:
Setiap kali pengguna mengaktifkan skill ini (misal: *"aktifkan tim AI"*, *"kerjakan proyek ini pakai swarm"*, atau menyebut tugas besar), **JANGAN langsung menulis kode atau memecah file**. Tanyakan 5 hal singkat berikut terlebih dahulu:

1. **Target & Scope Proyek**: Apa tujuan utama tugas ini? (contoh: bangun fitur web baru, bikin landing page, refactor kode besar, produksi konten, atau riset + produk digital).
2. **Komposisi Tim Spesialis**: Mau pakai tim default **4 Agent** (`@researcher`, `@builder`, `@designer`, `@reviewer`) atau mau tambah/kurangi peran tertentu?
3. **Strategi Model Hemat Kuota**:
   - **Mode Hemat (Rekomendasi)**: Model cepat (misal Gemini Argon / Flash / Haiku) untuk `@researcher` & `@designer`; model reasoning (misal Gemini Neon / Pro / Sonnet) untuk `@builder` & `@reviewer`.
   - **Mode Maksimal**: Semua worker pakai model reasoning terbaik.
4. **Mode Workspace**:
   - **Isolated Parallel (`workspace: "share"` / Git Worktree)** — wajib jika `@builder` & `@designer` mengedit file bersamaan agar **0 konflik kode**.
   - **Single Workspace (`inherit`)** — cocok untuk tugas riset, review, atau penulisan dokumen.
5. **Kriteria Lulus QA (`Definition of Done`)**: Apa syarat wajib sebelum `@reviewer` mengizinkan hasil dikirim ke pengguna? (contoh: `npm run build` 0 error, mobile responsive tanpa clipping, anti AI slop, atau lulus unit test).

Setelah pengguna menjawab, tampilkan **Brief Pembagian Tugas 4 Agent** secara singkat, minta konfirmasi, lalu luncurkan Swarm!

---

## FASE 1: Arsitektur Tim 4 Spesialis + System Prompt Siap Pakai

Hindari menyuruh 1 thread chat mengerjakan semua hal sekaligus (penyebab `99% Context Window Full`, halusinasi, dan bug baru). Bagi tugas menjadi 1 Koordinator + 4 Spesialis dengan brief terpisah:

### 1. Coordinator (AI Utama)
- **Tugas**: Memecah pekerjaan besar menjadi sub-tugas jelas, membuat brief publik untuk tiap spesialis, memantau `#swarm-board`, menggabungkan hasil dari worktree ke branch utama, dan melapor ke pengguna hanya setelah `@reviewer` menyatakan `PASSED`.
- **Aturan**: Jangan ikut menumpuk ratusan baris kode panjang di thread koordinator agar memori tetap bersih.

### 2. `@researcher` — Codebase & Web Researcher (`workspace: "inherit"`, Read-Only)
- **Fokus**: Membaca struktur folder proyek, memetakan dependensi, mencari dokumentasi terbaru, dan merangkum temuan penting dalam maksimal 15–20 baris poin padat.
- **Prompt Brief**:
  > *"Kamu adalah `@researcher`. Tugasmu hanya membaca dan memetakan file relevan di proyek (jangan mengubah file). Ringkas arsitektur, path file kunci, dan batasan teknis ke `#swarm-board` lalu mention `@builder` dan `@designer`."*

### 3. `@builder` — Core Implementation Engineer (`workspace: "share"` / Git Worktree Terpisah)
- **Fokus**: Menulis kode fitur, integrasi API, dan perbaikan bug di salinan workspace terpisah agar tidak menimpa pekerjaan agent lain.
- **Prompt Brief**:
  > *"Kamu adalah `@builder`. Bekerjalah di workspace terpisah (`git worktree` / `share`). Implementasikan fitur berdasarkan ringkasan `@researcher` dan token visual dari `@designer`. Jalankan build/test lokal, lalu posting ringkasan perubahan di `#swarm-board` dan mention `@reviewer`."*

### 4. `@designer` — Visual & Anti-AI-Slop Specialist (`workspace: "share"` atau `inherit`)
- **Fokus**: Menentukan sistem tipografi, palet warna, spacing grid, komponen UI realistis, ikon resmi full-color, dan memastikan hasil akhir tidak terlihat seperti template AI generik.
- **Prompt Brief**:
  > *"Kamu adalah `@designer`. Rancang token desain, hierarki visual, dan komponen UI presisi (tanpa animasi mengambang acak, tanpa emoji di dalam UI, ikon resmi). Kirim spesifikasi komponen ke `@builder` di `#swarm-board`."*

### 5. `@reviewer` — Strict QA Gate & Auto-Fix Auditor (`workspace: "inherit"`, Read-Only)
- **Fokus**: Menjadi reviewer galak yang memeriksa kode, mengecek tampilan visual/screenshot, menguji edge case, dan memverifikasi kriteria `Definition of Done`.
- **Prompt Brief**:
  > *"Kamu adalah `@reviewer`. Periksa hasil kerja `@builder` dan `@designer` terhadap checklist QA (error build, alignment mobile/desktop, margin clipping, fungsionalitas). Jika ada 1 pun cacat, JANGAN setujui — langsung mention `@builder` di `#swarm-board` dengan lokasi file, baris, dan perbaikan spesifik. Hanya balas `ALL CHECKS PASSED` jika 100% bersih."*

---

## FASE 2: Protokol Papan Pesan Bersama (`#swarm-board`) & Auto-Fix Loop

Agar 4 agent bisa berdiskusi dan saling memperbaiki **tanpa pengguna harus menyuruh ulang**, terapkan format komunikasi berikut:

```markdown
[@reviewer -> @builder] FAIL — QA Issue #1:
- Lokasi: `src/components/CheckoutButton.tsx` (baris 42)
- Masalah: Tombol checkout bergeser 12px ke kanan pada viewport 390px.
- Permintaan: Samakan horizontal padding ke `px-5` dan pastikan `w-full`.
- Status: BLOCKED (tunggu fix & re-test).
```

```markdown
[@builder -> @reviewer] FIXED — Issue #1:
- Commit/Perubahan: Padding disesuaikan ke `px-5 w-full` pada `CheckoutButton.tsx`.
- Verifikasi: `npm run build` 0 errors, tampilan 390px terpusat rapi.
- Status: READY FOR RE-CHECK.
```

```markdown
[@reviewer -> @coordinator] ALL CHECKS PASSED ✓
- Build: PASS | Layout Mobile & Desktop: PASS | Edge Cases: PASS
- Siap di-merge ke branch utama dan dilaporkan ke pengguna.
```

### Aturan Anti Infinite-Loop
- Batasi siklus koreksi `@reviewer <-> @builder` maksimal **3 putaran** per isu.
- Jika setelah 3 putaran isu belum selesai, `@reviewer` wajib eskalasi ke `@coordinator` untuk meminta keputusan pengguna.

---

## FASE 3: Cara Menjalankan di Berbagai Tools AI

### A. Di Google Antigravity IDE (Native Swarm / Subagents)
- Gunakan fitur `swarm` (`action: "add"`, `workspace: "share"` untuk `@builder` dan `"inherit"` untuk `@researcher` & `@reviewer`) atau `invoke_subagent` dengan `Workspace: "share"`.
- Koordinasikan lewat papan pesan bersama atau `send_message` antar-agent.

### B. Di Claude Code / Cursor / Terminal (Manual Git Worktree)
Jika tool kamu belum punya fitur swarm bawaan, buat workspace terpisah dalam 10 detik memakai **Git Worktree**:

```bash
# Buat 2 workspace paralel tanpa menggandakan folder .git
git worktree add ../wt-builder -b feat/builder-core
git worktree add ../wt-designer -b feat/designer-ui

# Jalankan sesi AI terpisah di masing-masing folder
# Terminal 1 (Coordinator & Reviewer): folder utama
# Terminal 2 (Builder): cd ../wt-builder
# Terminal 3 (Designer): cd ../wt-designer
```

Setelah `@reviewer` menyatakan `ALL CHECKS PASSED ✓`:
```bash
# Gabungkan hasil ke branch utama & bersihkan worktree
git merge feat/builder-core
git merge feat/designer-ui
git worktree remove ../wt-builder
git worktree remove ../wt-designer
```

---

## FASE 4: Strategi Hemat Kuota Harian (Anti Error 429)

1. **Jangan kirim seluruh isi repository ke semua agent**: cukup `@researcher` yang membaca banyak file lalu membagikan ringkasan 15 baris ke `#swarm-board`.
2. **Gunakan 2 tingkat model**: model cepat untuk riset, scaffolding, dan copywriting; model reasoning hanya untuk arsitektur inti, bug kompleks, dan audit QA.
3. **Matikan worker yang sudah selesai**: setelah branch di-merge dan QA lulus, tutup sesi worker agar tidak memakan kuota idle.

---

## FASE 5: Checklist QA Wajib Sebelum Lapor ke Pengguna

- [ ] `@researcher` sudah memetakan file dan dependensi sebelum kode ditulis.
- [ ] `@builder` bekerja di workspace/branch terpisah (0 file terhapus atau tertimpa).
- [ ] `@designer` memastikan tampilan bersih, konsisten, dan bebas elemen AI slop.
- [ ] `@reviewer` sudah memverifikasi build, logika, dan visual tanpa ada isu tersisa.
- [ ] Seluruh perubahan sudah digabung bersih ke workspace utama.

---

## Bonus: 5 Prompt Siap Copy-Paste Setelah Install `SKILL.md`

1. **Mulai Tim 4 Agent (Auto-Wawancara)**:
   > *"Aktifkan skill `multi-agent-swarm`. Aku mau mengerjakan proyek [NAMA PROYEK] — tanyakan dulu 5 pertanyaan Fase 0 sebelum kamu memanggil 4 agent spesialis."*
2. **Aktifkan Mode Reviewer Galak**:
   > *"Panggil `@reviewer` untuk mengaudit semua perubahan terakhir di workspace ini. Jika ada 1 saja bug atau layout yang tidak rapi, langsung mention `@builder` untuk memperbaikinya sampai lolos semua cek."*
3. **Refactor Kode Besar Tanpa Konflik**:
   > *"Jalankan `multi-agent-swarm` dengan `@researcher` (read-only) untuk memetakan semua modul terdampak, lalu spawn 2 `@builder` di `workspace: share` terpisah agar refactor selesai paralel tanpa konflik."*
4. **Riset + Bangun Landing Page Sekelas Agency**:
   > *"Pakai `multi-agent-swarm`: `@researcher` riset struktur kompetitor, `@designer` buat token visual anti AI slop, `@builder` coding halaman lengkapnya, dan `@reviewer` cek tampilan desktop + mobile sebelum diserahkan ke aku."*
5. **Hemat Limit Harian Saat Swarm**:
   > *"Jalankan `multi-agent-swarm` dalam Mode Hemat: gunakan model cepat untuk `@researcher` dan `@designer`, dan gunakan model reasoning hanya untuk `@builder` dan `@reviewer`."*
