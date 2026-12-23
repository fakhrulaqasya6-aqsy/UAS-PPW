'use strict';

/* ============================================================
   Data Simulasi Praktikum — Tipe D Website Informasi Wisata Pesisir
   ============================================================ */
const DESTINATIONS = [
  {
    id: 'pantai-trikora',
    name: 'Pantai Trikora',
    category: 'Alam',
    badgeClass: 'badge-alam',
    area: 'Bintan',
    image: 'assets/images/pantai-trikora.svg',
    imageAlt: 'Pantai Trikora dengan pasir putih, air laut jernih, dan batu granit di pesisir Bintan',
    cardDescription: 'Kenali pilihan rekreasi alam di kawasan pantai.',
    mainInfo: 'Aktivitas pantai',
    duration: 'Setengah hari',
    bestTime: '07.00 – 10.30 / 15.30 – 17.30',
    modalSummary:
      'Kawasan pesisir berpasir putih dengan susunan batu granit alami khas Bintan. Cocok untuk bersantai bersama keluarga, menikmati angin laut, dan mengenal rekreasi alam pesisir (data simulasi).',
    highlights: [
      'Menikmati pemandangan pantai landai dan batuan granit ikonik di pesisir.',
      'Aktivitas santai tepi pantai seperti jalan kaki pagi dan dokumentasi alam.',
      'Area singgah teduh untuk rekreasi keluarga maupun rombongan kecil.'
    ],
    routeNote:
      'Simulasi rute: Dari pusat Tanjungpinang menuju jalur darat lintas timur Bintan (± 45–60 menit tergantung titik singgah dan kondisi lalu lintas).'
  },
  {
    id: 'pulau-penyengat',
    name: 'Pulau Penyengat',
    category: 'Budaya',
    badgeClass: 'badge-budaya',
    area: 'Tanjungpinang',
    image: 'assets/images/pulau-penyengat.svg',
    imageAlt: 'Arsitektur masjid bersejarah bernuansa kuning dan hijau di Pulau Penyengat, Tanjungpinang',
    cardDescription: 'Temukan informasi sejarah dan budaya.',
    mainInfo: 'Sejarah dan budaya',
    duration: '3–4 jam',
    bestTime: '08.00 – 11.30 / 14.30 – 17.00',
    modalSummary:
      'Destinasi warisan Melayu yang sarat nilai sejarah Kesultanan Riau-Lingga dan tradisi bahasa. Pengunjung dapat menyusuri kawasan bersejarah serta situs budaya secara tertib dan edukatif (data simulasi).',
    highlights: [
      'Mengenal arsitektur tradisional bernuansa kuning yang menjadi ciri khas kawasan.',
      'Kunjungan edukasi sejarah Melayu, sastra, dan situs peninggalan budaya.',
      'Pengalaman menyeberang singkat dari dermaga Tanjungpinang menuju pulau.'
    ],
    routeNote:
      'Simulasi rute: Menuju dermaga penyeberangan di Tanjungpinang lalu menggunakan perahu penyeberangan penumpang singkat menuju Pulau Penyengat.'
  },
  {
    id: 'teluk-bakau',
    name: 'Teluk Bakau',
    category: 'Ekowisata',
    badgeClass: 'badge-ekowisata',
    area: 'Bintan',
    image: 'assets/images/teluk-bakau.svg',
    imageAlt: 'Jembatan kayu ekowisata mangrove di kawasan lingkungan pesisir Teluk Bakau, Bintan',
    cardDescription: 'Lihat informasi wisata dan lingkungan pesisir.',
    mainInfo: 'Lingkungan pesisir',
    duration: '2–3 jam',
    bestTime: '07.30 – 10.30 / 15.00 – 17.00',
    modalSummary:
      'Kawasan wisata berbasis lingkungan yang memperkenalkan fungsi ekosistem pesisir dan mangrove. Ideal untuk kegiatan edukasi lingkungan, komunitas, maupun kunjungan santai bernuansa alam (data simulasi).',
    highlights: [
      'Susur jalur edukasi pesisir untuk mengamati ekosistem mangrove.',
      'Mengenal peran hutan bakau dalam menjaga kelestarian garis pantai.',
      'Pilihan kegiatan belajar luar ruang untuk pelajar dan rombongan kampus.'
    ],
    routeNote:
      'Simulasi rute: Dapat dijangkau melalui jalur darat kawasan pesisir timur Bintan dan kerap dipadukan dalam satu jadwal dengan kunjungan ke Pantai Trikora.'
  }
];

/* ============================================================
   Application State
   ============================================================ */
const state = {
  query: '',
  category: 'Semua',
  sortKey: null,
  sortDir: 'asc'
};

let lastModalTrigger = null;
let activeModalDestination = null;
let toastTimer = null;

/* ============================================================
   DOM References
   ============================================================ */
const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');
const resetTopBtn = document.getElementById('reset-filters-top');
const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
const resultSummary = document.getElementById('result-summary');
const cardsGrid = document.getElementById('cards-grid');
const cardsEmpty = document.getElementById('cards-empty');
const tableBody = document.getElementById('table-body');
const tableEmpty = document.getElementById('table-empty');
const tableFilterBadge = document.getElementById('table-filter-badge');
const tableCount = document.getElementById('table-count');
const sortButtons = Array.from(document.querySelectorAll('.sort-btn'));

const modal = document.getElementById('destination-modal');
const modalImage = document.getElementById('modal-image');
const modalBadge = document.getElementById('modal-badge');
const modalLocation = document.getElementById('modal-location');
const modalTitle = document.getElementById('modal-title');
const modalSummary = document.getElementById('modal-summary');
const modalMainInfo = document.getElementById('modal-main-info');
const modalDuration = document.getElementById('modal-duration');
const modalBestTime = document.getElementById('modal-best-time');
const modalHighlights = document.getElementById('modal-highlights');
const modalRoute = document.getElementById('modal-route');
const modalInquireBtn = document.getElementById('modal-inquire-btn');

const inquiryForm = document.getElementById('inquiry-form');
const inputNama = document.getElementById('nama');
const inputEmail = document.getElementById('email');
const inputTopik = document.getElementById('topik');
const inputPesan = document.getElementById('pesan');
const charCounter = document.getElementById('char-counter');
const topicOptions = Array.from(document.querySelectorAll('.topic-option'));
const formSuccess = document.getElementById('form-success');
const successName = document.getElementById('success-name');
const successSummary = document.getElementById('success-summary');
const sendAnotherBtn = document.getElementById('send-another');
const toastEl = document.getElementById('toast');

/* ============================================================
   Utilities
   ============================================================ */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3000);
}

function getFilteredDestinations() {
  const normalizedQuery = state.query.trim().toLowerCase();

  const filtered = DESTINATIONS.filter((item) => {
    const matchesCategory = state.category === 'Semua' || item.category === state.category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const haystack = [
      item.name,
      item.category,
      item.area,
      item.cardDescription,
      item.mainInfo,
      item.modalSummary
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  if (state.sortKey) {
    const key = state.sortKey;
    const multiplier = state.sortDir === 'asc' ? 1 : -1;
    filtered.sort((a, b) => a[key].localeCompare(b[key], 'id') * multiplier);
  }

  return filtered;
}

/* ============================================================
   Render Functions
   ============================================================ */
function updateCategoryCounts() {
  const categories = ['Semua', 'Alam', 'Budaya', 'Ekowisata'];
  categories.forEach((cat) => {
    const el = document.querySelector(`[data-count-for="${cat}"]`);
    if (!el) return;
    const count = cat === 'Semua'
      ? DESTINATIONS.length
      : DESTINATIONS.filter((item) => item.category === cat).length;
    el.textContent = String(count);
  });
}

function renderCards(items) {
  if (items.length === 0) {
    cardsGrid.innerHTML = '';
    cardsGrid.hidden = true;
    cardsEmpty.hidden = false;
    return;
  }

  cardsEmpty.hidden = true;
  cardsGrid.hidden = false;
  cardsGrid.innerHTML = items
    .map(
      (item, index) => `
      <article class="destination-card" data-category="${escapeHtml(item.category)}" style="animation-delay:${index * 55}ms">
        <div class="card-media">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt)}" loading="lazy">
          <span class="badge ${escapeHtml(item.badgeClass)} card-badge">${escapeHtml(item.category)}</span>
          <span class="card-area">${escapeHtml(item.area)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${escapeHtml(item.name)}</h3>
          <p class="card-text">${escapeHtml(item.cardDescription)}</p>
          <div class="card-meta">
            <span class="meta-item">${escapeHtml(item.mainInfo)}</span>
            <span class="meta-dot" aria-hidden="true"></span>
            <span class="meta-item">${escapeHtml(item.duration)}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-soft btn-sm" data-open-modal="${escapeHtml(item.id)}">Lihat detail</button>
            <button type="button" class="link-action" data-inquire="${escapeHtml(item.name)}">Tanya rute</button>
          </div>
        </div>
      </article>`
    )
    .join('');
}

function renderTable(items) {
  tableFilterBadge.textContent = `Filter: ${state.category}`;
  tableCount.textContent = `${items.length} baris`;

  if (items.length === 0) {
    tableBody.innerHTML = '';
    tableEmpty.hidden = false;
    return;
  }

  tableEmpty.hidden = true;
  tableBody.innerHTML = items
    .map(
      (item) => `
      <tr>
        <td data-label="Destinasi">
          <div class="table-dest">
            <strong>${escapeHtml(item.name)}</strong>
            <span>${escapeHtml(item.area)}</span>
          </div>
        </td>
        <td data-label="Kategori"><span class="badge ${escapeHtml(item.badgeClass)}">${escapeHtml(item.category)}</span></td>
        <td data-label="Informasi utama">${escapeHtml(item.mainInfo)}</td>
        <td data-label="Aksi" class="td-actions">
          <button type="button" class="btn-table" data-open-modal="${escapeHtml(item.id)}">Detail</button>
          <button type="button" class="btn-table btn-table-accent" data-inquire="${escapeHtml(item.name)}">Tanya rute</button>
        </td>
      </tr>`
    )
    .join('');
}

function updateUI() {
  const filtered = getFilteredDestinations();
  const hasFilter = state.category !== 'Semua' || state.query.trim().length > 0;

  filterPills.forEach((pill) => {
    const isActive = pill.dataset.category === state.category;
    pill.classList.toggle('is-active', isActive);
    pill.setAttribute('aria-pressed', String(isActive));
  });

  searchClear.hidden = state.query.length === 0;
  resetTopBtn.hidden = !hasFilter;

  const kbd = document.querySelector('.search-kbd');
  if (kbd) {
    kbd.style.opacity = state.query.length > 0 ? '0' : '1';
  }

  resultSummary.innerHTML = `Menampilkan <strong>${filtered.length}</strong> dari <strong>${DESTINATIONS.length}</strong> destinasi`;

  sortButtons.forEach((btn) => {
    const th = btn.closest('th');
    if (!th) return;
    if (btn.dataset.sort === state.sortKey) {
      th.setAttribute('aria-sort', state.sortDir === 'asc' ? 'ascending' : 'descending');
    } else {
      th.setAttribute('aria-sort', 'none');
    }
  });

  renderCards(filtered);
  renderTable(filtered);
}

function resetAllFilters() {
  state.query = '';
  state.category = 'Semua';
  state.sortKey = null;
  state.sortDir = 'asc';
  searchInput.value = '';
  updateUI();
  showToast('Pencarian dan filter direset ke semua destinasi.');
}

function closeMobileNav() {
  if (!menuToggle || !mobileNav || mobileNav.hidden) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
  mobileNav.hidden = true;
}

function getModalFocusableElements() {
  return Array.from(
    modal.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
  );
}

/* ============================================================
   Modal Detail Destinasi
   ============================================================ */
function openModal(destinationId, triggerEl) {
  const destination = DESTINATIONS.find((item) => item.id === destinationId);
  if (!destination) return;

  activeModalDestination = destination;
  lastModalTrigger = triggerEl || document.activeElement;

  modalImage.src = destination.image;
  modalImage.alt = destination.imageAlt;
  modalBadge.textContent = destination.category;
  modalBadge.className = `badge ${destination.badgeClass} modal-badge`;
  modalLocation.textContent = `Kawasan ${destination.area}`;
  modalTitle.textContent = destination.name;
  modalSummary.textContent = destination.modalSummary;
  modalMainInfo.textContent = destination.mainInfo;
  modalDuration.textContent = destination.duration;
  modalBestTime.textContent = destination.bestTime;
  modalRoute.textContent = destination.routeNote;
  modalHighlights.innerHTML = destination.highlights
    .map((text) => `<li>${escapeHtml(text)}</li>`)
    .join('');

  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
    lastModalTrigger.focus();
  }
}

/* ============================================================
   Pre-fill Inquiry Helper
   ============================================================ */
function syncTopicButtons() {
  const current = inputTopik.value;
  topicOptions.forEach((btn) => {
    const selected = btn.dataset.selectTopic === current;
    btn.classList.toggle('is-selected', selected);
    btn.setAttribute('aria-pressed', String(selected));
  });
}

function prefillInquiry(destinationName, topic = 'Informasi rute') {
  closeModal();
  closeMobileNav();

  // Pastikan formulir terlihat jika sebelumnya menampilkan state sukses
  formSuccess.hidden = true;
  inquiryForm.hidden = false;

  inputTopik.value = topic;
  syncTopicButtons();
  clearFieldError('topik');

  const template = `Halo pengelola wisata, saya ingin menanyakan ${topic.toLowerCase()} menuju ${destinationName} di kawasan Tanjungpinang dan Bintan.`;
  inputPesan.value = template.slice(0, 400);
  updateCharCounter();
  clearFieldError('pesan');

  document.getElementById('formulir').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => {
    inputNama.focus({ preventScroll: true });
  }, 450);

  showToast(`Topik dan pesan disiapkan untuk ${destinationName}.`);
}

/* ============================================================
   Form Validation & Simulation Submit
   ============================================================ */
function setFieldError(fieldName, message) {
  const field = document.getElementById(fieldName);
  const errorEl = document.getElementById(`error-${fieldName}`);
  if (!field || !errorEl) return;
  field.setAttribute('aria-invalid', 'true');
  errorEl.textContent = message;
  errorEl.hidden = false;
}

function clearFieldError(fieldName) {
  const field = document.getElementById(fieldName);
  const errorEl = document.getElementById(`error-${fieldName}`);
  if (!field || !errorEl) return;
  field.removeAttribute('aria-invalid');
  errorEl.textContent = '';
  errorEl.hidden = true;
}

function updateCharCounter() {
  charCounter.textContent = `${inputPesan.value.length} / 400`;
}

function validateInquiryForm() {
  let valid = true;
  const nama = inputNama.value.trim();
  const email = inputEmail.value.trim();
  const topik = inputTopik.value.trim();
  const pesan = inputPesan.value.trim();

  if (nama.length < 2) {
    setFieldError('nama', 'Masukkan nama lengkap minimal 2 karakter.');
    valid = false;
  } else {
    clearFieldError('nama');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email)) {
    setFieldError('email', 'Masukkan alamat email yang valid (contoh: nama@email.com).');
    valid = false;
  } else {
    clearFieldError('email');
  }

  if (!topik) {
    setFieldError('topik', 'Pilih salah satu topik pertanyaan.');
    valid = false;
  } else {
    clearFieldError('topik');
  }

  if (pesan.length < 10) {
    setFieldError('pesan', 'Tuliskan pesan minimal 10 karakter agar pertanyaan jelas.');
    valid = false;
  } else {
    clearFieldError('pesan');
  }

  return valid;
}

/* ============================================================
   Event Listeners
   ============================================================ */
function initEvents() {
  // Sticky header shadow
  window.addEventListener(
    'scroll',
    () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  // Mobile nav drawer
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute('aria-label', expanded ? 'Buka menu navigasi' : 'Tutup menu navigasi');
    mobileNav.hidden = expanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });

  // Tutup menu ponsel jika pengguna klik di luar header atau memperlebar layar
  document.addEventListener('click', (event) => {
    if (!mobileNav.hidden && !header.contains(event.target)) {
      closeMobileNav();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMobileNav();
    }
  });

  // Search input
  searchInput.addEventListener('input', (event) => {
    state.query = event.target.value;
    updateUI();
  });

  searchClear.addEventListener('click', () => {
    state.query = '';
    searchInput.value = '';
    updateUI();
    searchInput.focus();
  });

  resetTopBtn.addEventListener('click', resetAllFilters);

  // Category filter pills
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      state.category = pill.dataset.category || 'Semua';
      updateUI();
    });
  });

  // Sortable table headers
  sortButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortKey = key;
        state.sortDir = 'asc';
      }
      updateUI();
    });
  });

  // Delegated clicks for modal, inquire, reset
  document.addEventListener('click', (event) => {
    const openBtn = event.target.closest('[data-open-modal]');
    if (openBtn) {
      openModal(openBtn.dataset.openModal, openBtn);
      return;
    }

    const inquireBtn = event.target.closest('[data-inquire]');
    if (inquireBtn) {
      prefillInquiry(inquireBtn.dataset.inquire, 'Informasi rute');
      return;
    }

    const resetBtn = event.target.closest('[data-reset-all]');
    if (resetBtn) {
      resetAllFilters();
      return;
    }

    const closeBtn = event.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeModal();
    }
  });

  modalInquireBtn.addEventListener('click', () => {
    if (activeModalDestination) {
      prefillInquiry(activeModalDestination.name, 'Informasi rute');
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab' && !modal.hidden) {
      const focusables = getModalFocusableElements();
      if (focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }

    if (event.key === 'Escape') {
      if (!modal.hidden) {
        closeModal();
      } else if (!mobileNav.hidden) {
        closeMobileNav();
        menuToggle.focus();
      }
    }

    const activeTag = document.activeElement?.tagName;
    if (
      event.key === '/' &&
      modal.hidden &&
      activeTag !== 'INPUT' &&
      activeTag !== 'TEXTAREA' &&
      activeTag !== 'SELECT'
    ) {
      event.preventDefault();
      searchInput.focus();
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // Topic quick cards synced with select
  topicOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      formSuccess.hidden = true;
      inquiryForm.hidden = false;
      inputTopik.value = btn.dataset.selectTopic || '';
      syncTopicButtons();
      clearFieldError('topik');
      inputPesan.focus({ preventScroll: true });
    });
  });

  inputTopik.addEventListener('change', () => {
    syncTopicButtons();
    if (inputTopik.value) clearFieldError('topik');
  });

  // Live error clearing & character counter
  inputNama.addEventListener('input', () => {
    if (inputNama.value.trim().length >= 2) clearFieldError('nama');
  });

  inputEmail.addEventListener('input', () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (emailPattern.test(inputEmail.value.trim())) clearFieldError('email');
  });

  inputPesan.addEventListener('input', () => {
    updateCharCounter();
    if (inputPesan.value.trim().length >= 10) clearFieldError('pesan');
  });

  // Submit handler (simulasi lokal)
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateInquiryForm()) {
      const firstInvalid = inquiryForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const nama = inputNama.value.trim();
    const email = inputEmail.value.trim();
    const topik = inputTopik.value;
    const pesan = inputPesan.value.trim();

    successName.textContent = nama;
    successSummary.innerHTML = `
      <div><dt>Nama</dt><dd>${escapeHtml(nama)}</dd></div>
      <div><dt>Email</dt><dd>${escapeHtml(email)}</dd></div>
      <div><dt>Topik</dt><dd>${escapeHtml(topik)}</dd></div>
      <div><dt>Pesan</dt><dd>${escapeHtml(pesan)}</dd></div>
    `;

    inquiryForm.hidden = true;
    formSuccess.hidden = false;
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Simulasi pengiriman formulir berhasil.');
  });

  sendAnotherBtn.addEventListener('click', () => {
    inquiryForm.reset();
    updateCharCounter();
    syncTopicButtons();
    ['nama', 'email', 'topik', 'pesan'].forEach(clearFieldError);
    formSuccess.hidden = true;
    inquiryForm.hidden = false;
    inputNama.focus();
  });

  // Active nav highlight on scroll
  const navSections = ['destinasi', 'pilihan', 'akses']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));

  if ('IntersectionObserver' in window && navSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    navSections.forEach((sec) => observer.observe(sec));
  }
}

/* ============================================================
   Init
   ============================================================ */
updateCategoryCounts();
updateCharCounter();
syncTopicButtons();
initEvents();
updateUI();
