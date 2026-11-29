/**
 * SILAJU — landing page interactions
 * Modal (focus trap + Esc + click-outside), gallery filter, stat counters,
 * WhatsApp report generator, mobile nav, scroll progress, and reveals.
 */
(() => {
  'use strict';

  const doc = document.documentElement;
  doc.classList.add('js');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Scroll progress ----------
  const progressBar = document.querySelector('.scroll-progress');
  let scrollRaf = 0;
  const updateProgress = () => {
    if (!progressBar) return;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    progressBar.style.transform = `scaleX(${p})`;
  };
  window.addEventListener('scroll', () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      updateProgress();
    });
  }, { passive: true });
  updateProgress();

  // ---------- Reveal on scroll ----------
  const reveals = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => revealObs.observe(el));
  }

  // ---------- Mobile nav ----------
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navReportBtn = document.getElementById('navReportBtn');
  const closeNav = () => {
    if (!navLinks || !hamburger) return;
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  };
  hamburger?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
  });
  navLinks?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));
  navReportBtn?.addEventListener('click', () => {
    closeNav();
    document.getElementById('pengaduan')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  // ---------- Modal with focus trap ----------
  const SOP = {
    m1: {
      title: 'Pemeliharaan Rutin & Berkala Jalan Kota',
      est: 'Estimasi tindak lanjut: 7–14 hari kerja',
      items: [
        'Dasar penanganan: laporan masyarakat atau hasil survei rutin.',
        'Verifikasi lapangan oleh petugas teknis.',
        'Penjadwalan patching/overlay sesuai prioritas.',
        'Estimasi tindak lanjut disampaikan setelah verifikasi.'
      ]
    },
    m2: {
      title: 'Pembangunan & Rehabilitasi Jembatan',
      est: 'Estimasi tindak lanjut: sesuai usulan musrenbang',
      items: [
        'Kriteria pengajuan musrenbang atau usulan kelurahan.',
        'Dokumen lokasi titik koordinat.',
        'Foto kondisi eksisting jembatan.',
        'Verifikasi teknis dan penyusunan rencana penanganan.'
      ]
    },
    m3: {
      title: 'Rekomendasi Teknis Pemanfaatan Bagian Jalan (Rumija)',
      est: 'Estimasi layanan: 5–10 hari kerja',
      items: [
        'Surat permohonan resmi.',
        'Gambar teknis rencana/denah lokasi.',
        'Metode pelaksanaan galian.',
        'Surat pernyataan kesanggupan perbaikan kembali konstruksi jalan.'
      ]
    },
    m4: {
      title: 'Tim Reaksi Cepat (TRC) Penanganan Darurat',
      est: 'Respons survei: ≤ 2×24 jam',
      items: [
        'Panduan pelaporan darurat.',
        'Titik lokasi patokan terdekat.',
        'Foto kondisi lapangan.',
        'Penanganan sementara oleh TRC untuk keselamatan pengguna jalan.'
      ]
    }
  };

  const overlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalEst = document.getElementById('modalEst');
  const modalList = document.getElementById('modalList');
  const modalClose = document.getElementById('modalClose');
  let lastFocus = null;

  const focusableSelector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  const getFocusable = () => overlay ? Array.from(overlay.querySelectorAll(focusableSelector)).filter((el) => !el.disabled && el.offsetParent !== null) : [];

  function openModal(id) {
    const data = SOP[id];
    if (!data || !overlay) return;
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalTitle.textContent = data.title;
    modalEst.textContent = data.est;
    modalList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join('');
    overlay.hidden = false;
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  }

  function closeModal() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  document.querySelectorAll('[data-modal]').forEach((el) => {
    el.addEventListener('click', (e) => {
      // Avoid double-open when clicking the link inside a service card that also has data-modal.
      const id = el.getAttribute('data-modal');
      if (!id) return;
      if (el.classList.contains('svc-link')) e.stopPropagation();
      openModal(id);
    });
  });
  modalClose?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (!overlay || overlay.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const focusable = getFocusable();
    if (focusable.length === 0) { e.preventDefault(); return; }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // ---------- Gallery filter ----------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  const hideTimers = new WeakMap();

  function applyFilter(filter) {
    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.cat === filter;
      const prev = hideTimers.get(card);
      if (prev) { clearTimeout(prev); hideTimers.delete(card); }
      if (show) {
        card.hidden = false;
        card.style.display = '';
        void card.offsetWidth; // reflow for transition
        requestAnimationFrame(() => card.classList.remove('hiding'));
      } else {
        card.classList.add('hiding');
        const t = setTimeout(() => {
          if (card.classList.contains('hiding')) { card.hidden = true; card.style.display = 'none'; }
          hideTimers.delete(card);
        }, reducedMotion ? 0 : 300);
        hideTimers.set(card, t);
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  // ---------- Animated counters ----------
  const counters = document.querySelectorAll('[data-count]');
  const formatCount = (value, decimals) => {
    const fixed = value.toFixed(decimals);
    if (decimals === 0) return fixed;
    return fixed.replace('.', ',');
  };
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count || '0');
    const suffix = el.dataset.suffix || '';
    const decimals = (el.dataset.count || '').includes('.') ? 2 : 0;
    const counter = el.querySelector('.counter');
    const bar = el.querySelector('.progress-bar');
    if (bar) bar.style.width = bar.dataset.width || '0%';
    if (!counter) return;
    if (reducedMotion) { counter.textContent = formatCount(target, decimals) + suffix; return; }
    const start = performance.now();
    const duration = 1200;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      counter.textContent = formatCount(target * eased, decimals) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (reducedMotion || !('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
  } else {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animateCounter(entry.target); countObs.unobserve(entry.target); }
      });
    }, { threshold: 0.35 });
    counters.forEach((el) => countObs.observe(el));
  }

  // ---------- WhatsApp report generator ----------
  const form = document.getElementById('reportForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = ['nama', 'kategori', 'kecamatan', 'lokasi', 'keterangan'];
    let firstInvalid = null;
    const values = {};
    fields.forEach((id) => {
      const el = document.getElementById(id);
      const value = (el?.value || '').trim();
      values[id] = value;
      if (!value && !firstInvalid) firstInvalid = el;
      el?.setAttribute('aria-invalid', value ? 'false' : 'true');
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    const text = [
      '*LAPORAN KERUSAKAN INFRASTRUKTUR — SILAJU*',
      '',
      `Nama Pelapor: ${values.nama}`,
      `Kategori: ${values.kategori}`,
      `Kecamatan: ${values.kecamatan}`,
      `Lokasi: ${values.lokasi}`,
      `Keterangan: ${values.keterangan}`,
      '',
      'Mohon ditindaklanjuti. Terima kasih.'
    ].join('\n');
    window.open(`https://wa.me/62882020888391?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  });
})();
