let lastFocus = null;
document.documentElement.classList.add('js-ready');
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { document.documentElement.classList.add('reduced-motion'); }
const SOP = {
  m1: {
    title: 'Pemeliharaan Rutin & Berkala Jalan Kota',
    est: 'Estimasi tindak lanjut: 7–14 hari kerja',
    items: ['Dasar penanganan: laporan masyarakat atau hasil survei rutin', 'Verifikasi lapangan oleh petugas teknis', 'Penjadwalan patching/overlay sesuai prioritas', 'Estimasi tindak lanjut setelah verifikasi']
  },
  m2: {
    title: 'Pembangunan & Rehabilitasi Jembatan',
    est: 'Estimasi tindak lanjut: sesuai usulan musrenbang',
    items: ['Kriteria pengajuan musrenbang atau usulan kelurahan', 'Dokumen lokasi titik koordinat', 'Foto kondisi eksisting jembatan', 'Verifikasi teknis dan penyusunan rencana']
  },
  m3: {
    title: 'Rekomendasi Teknis Pemanfaatan Bagian Jalan (Rumija)',
    est: 'Estimasi layanan: 5–10 hari kerja',
    items: ['Surat permohonan resmi', 'Gambar teknis rencana/denah lokasi', 'Metode pelaksanaan galian', 'Surat pernyataan kesanggupan perbaikan kembali konstruksi jalan']
  },
  m4: {
    title: 'Tim Reaksi Cepat (TRC) Penanganan Darurat',
    est: 'Respons: ≤ 2×24 jam',
    items: ['Panduan pelaporan darurat', 'Titik lokasi patokan terdekat', 'Foto kondisi lapangan', 'Penanganan sementara oleh TRC']
  }
};

const overlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalEst = document.getElementById('modalEst');
const modalList = document.getElementById('modalList');

function openModal(id) {
  const d = SOP[id];
  if (!d) return;
  lastFocus = document.activeElement;
  modalTitle.textContent = d.title;
  modalEst.textContent = d.est;
  modalList.innerHTML = d.items.map((i) => `<li>${i}</li>`).join('');
  overlay.hidden = false;
  document.getElementById('modalClose').focus();
}
function closeModal() {
  overlay.hidden = true;
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

document.querySelectorAll('[data-modal]').forEach((el) => {
  el.addEventListener('click', () => openModal(el.dataset.modal));
});
document.getElementById('modalClose').addEventListener('click', closeModal);
overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
document.addEventListener('keydown', (e) => {
  if (overlay.hidden || e.key !== 'Tab') return;
  const focusable = overlay.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

document.getElementById('hamburger').addEventListener('click', () => {
  const nav = document.getElementById('navLinks');
  const open = nav.classList.toggle('open');
  document.getElementById('hamburger').setAttribute('aria-expanded', String(open));
});
document.getElementById('navReportBtn').addEventListener('click', () => {
  document.getElementById('pengaduan').scrollIntoView({ behavior: 'smooth' });
});
document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => {
  document.getElementById('navLinks').classList.remove('open');
}));

const hideTimers = new WeakMap();
const filterBtns = document.querySelectorAll('.filter-btn');
function applyFilter(f) {
  document.querySelectorAll('.project-card').forEach((card) => {
    const show = f === 'all' || card.dataset.cat === f;
    if (show) {
      const t = hideTimers.get(card);
      if (t) { clearTimeout(t); hideTimers.delete(card); }
      card.style.display = '';
      void card.offsetWidth;
      requestAnimationFrame(() => card.classList.remove('hiding'));
    } else {
      card.classList.add('hiding');
      const t = setTimeout(() => {
        if (card.classList.contains('hiding')) card.style.display = 'none';
        hideTimers.delete(card);
      }, 300);
      hideTimers.set(card, t);
    }
  });
}
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    applyFilter(btn.dataset.filter);
  });
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const counter = el.querySelector('.counter');
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / 1200, 1);
      const val = target * p;
const raw = el.dataset.count.includes('.') ? val.toFixed(2).replace('.', ',') : String(Math.round(val));
counter.textContent = raw + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    const bar = el.querySelector('.progress-bar');
    if (bar) setTimeout(() => { bar.style.width = bar.dataset.width; }, 200);
    observer.unobserve(el);
  });
}, { threshold: 0.4 });
document.querySelectorAll('[data-count]').forEach((el) => observer.observe(el));

document.getElementById('reportForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const kategori = document.getElementById('kategori').value;
  const kecamatan = document.getElementById('kecamatan').value;
  const lokasi = document.getElementById('lokasi').value.trim();
  const keterangan = document.getElementById('keterangan').value.trim();
  if (!nama || !kategori || !kecamatan || !lokasi || !keterangan) return;
  const text = [
    '*LAPORAN KERUSAKAN INFRASTRUKTUR — SILAJU*',
    '',
    `Nama Pelapor: ${nama}`,
    `Kategori: ${kategori}`,
    `Kecamatan: ${kecamatan}`,
    `Lokasi: ${lokasi}`,
    `Keterangan: ${keterangan}`,
    '',
    'Mohon ditindaklanjuti. Terima kasih.'
  ].join('\n');
  window.open(`https://wa.me/6281200000000?text=${encodeURIComponent(text)}`, '_blank');
});

// Scroll-driven motion: reveals, progress bar, bridge draw
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const progressBar = document.querySelector('.scroll-progress');
const bridgeArc = document.querySelector('.bridge-arc');
const hero = document.querySelector('.hero');
let arcLen = 0;
if (bridgeArc) { arcLen = bridgeArc.getTotalLength(); bridgeArc.style.strokeDasharray = arcLen; bridgeArc.style.strokeDashoffset = arcLen; }

let rafPending = false;
function onScroll() {
  if (rafPending) return;
  rafPending = true;
  requestAnimationFrame(() => {
    rafPending = false;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const scrollY = window.scrollY;
    const p = docH > 0 ? Math.min(scrollY / docH, 1) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${p})`;
    if (bridgeArc && hero) {
      const heroH = hero.offsetHeight;
      const hp = Math.min(Math.max(scrollY / heroH, 0), 1);
      bridgeArc.style.strokeDashoffset = arcLen * (1 - hp);
    }
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();