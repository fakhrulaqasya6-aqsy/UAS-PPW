'use strict';

const DESTINATIONS = [
  {
    id: 'pantai-trikora', name: 'Pantai Trikora', category: 'Alam', badge: 'badge-alam', area: 'Bintan',
    image: 'assets/images/pantai-trikora.jpg', pos: 'center 62%',
    alt: 'Pantai Trikora dengan pasir putih, bebatuan granit, air laut jernih, dan langit biru di Bintan',
    desc: 'Kenali pilihan rekreasi alam di kawasan pantai.', info: 'Aktivitas pantai', duration: 'Setengah hari',
    bestTime: '07.00 – 10.30 / 15.30 – 17.30',
    summary: 'Kawasan pesisir berpasir putih dengan susunan batu granit alami khas Bintan. Cocok untuk bersantai bersama keluarga, menikmati angin laut, dan mengenal rekreasi alam pesisir (data simulasi).',
    highlights: ['Menikmati pemandangan pantai landai dan batuan granit ikonik di pesisir.', 'Aktivitas santai tepi pantai seperti jalan kaki pagi dan dokumentasi alam.', 'Area singgah teduh untuk rekreasi keluarga maupun rombongan kecil.'],
    route: 'Simulasi rute: Dari pusat Tanjungpinang menuju jalur darat lintas timur Bintan (± 45–60 menit tergantung titik singgah dan kondisi lalu lintas).'
  },
  {
    id: 'pulau-penyengat', name: 'Pulau Penyengat', category: 'Budaya', badge: 'badge-budaya', area: 'Tanjungpinang',
    image: 'assets/images/pulau-penyengat.jpg', pos: 'center 40%',
    alt: 'Tampak atas Masjid Raya Sultan Riau bernuansa kuning dan hijau di Pulau Penyengat, Tanjungpinang',
    desc: 'Temukan informasi sejarah dan budaya.', info: 'Sejarah dan budaya', duration: '3–4 jam',
    bestTime: '08.00 – 11.30 / 14.30 – 17.00',
    summary: 'Destinasi warisan Melayu yang sarat nilai sejarah Kesultanan Riau-Lingga dan tradisi bahasa. Pengunjung dapat menyusuri kawasan bersejarah serta situs budaya secara tertib dan edukatif (data simulasi).',
    highlights: ['Mengenal arsitektur tradisional bernuansa kuning yang menjadi ciri khas kawasan.', 'Kunjungan edukasi sejarah Melayu, sastra, dan situs peninggalan budaya.', 'Pengalaman menyeberang singkat dari dermaga Tanjungpinang menuju pulau.'],
    route: 'Simulasi rute: Menuju dermaga penyeberangan di Tanjungpinang lalu menggunakan perahu penyeberangan penumpang singkat menuju Pulau Penyengat.'
  },
  {
    id: 'teluk-bakau', name: 'Teluk Bakau', category: 'Ekowisata', badge: 'badge-ekowisata', area: 'Bintan',
    image: 'assets/images/teluk-bakau.jpg', pos: 'center 50%',
    alt: 'Panorama bebatuan granit pesisir Teluk Bakau dengan laut tenang saat senja di Bintan',
    desc: 'Lihat informasi wisata dan lingkungan pesisir.', info: 'Lingkungan pesisir', duration: '2–3 jam',
    bestTime: '07.30 – 10.30 / 15.00 – 17.00',
    summary: 'Kawasan wisata berbasis lingkungan yang memperkenalkan fungsi ekosistem pesisir dan mangrove. Ideal untuk kegiatan edukasi lingkungan, komunitas, maupun kunjungan santai bernuansa alam (data simulasi).',
    highlights: ['Susur jalur edukasi pesisir untuk mengamati ekosistem mangrove.', 'Mengenal peran hutan bakau dalam menjaga kelestarian garis pantai.', 'Pilihan kegiatan belajar luar ruang untuk pelajar dan rombongan kampus.'],
    route: 'Simulasi rute: Dapat dijangkau melalui jalur darat kawasan pesisir timur Bintan dan kerap dipadukan dalam satu jadwal dengan kunjungan ke Pantai Trikora.'
  }
];

const state = { query: '', category: 'Semua', sortKey: null, sortDir: 'asc' };
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const $ = (id) => document.getElementById(id);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mapSortKey = { name: 'name', category: 'category', mainInfo: 'info' };

const pills = $$('.filter-pill'), sortBtns = $$('.sort-btn'), topics = $$('.topic-option');
let lastTrigger = null, activeDest = null, toastTimer = null;

function toast(msg) {
  $('toast').textContent = msg;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3000);
}

function getFiltered() {
  const q = state.query.trim().toLowerCase();
  const list = DESTINATIONS.filter((d) =>
    (state.category === 'Semua' || d.category === state.category) &&
    (!q || [d.name, d.category, d.area, d.desc, d.info, d.summary].join(' ').toLowerCase().includes(q))
  );
  if (state.sortKey) {
    const key = mapSortKey[state.sortKey], dir = state.sortDir === 'asc' ? 1 : -1;
    list.sort((a, b) => a[key].localeCompare(b[key], 'id') * dir);
  }
  return list;
}

function render() {
  const items = getFiltered(), empty = !items.length;
  const hasFilter = state.category !== 'Semua' || state.query.trim().length > 0;
  pills.forEach((p) => {
    const on = p.dataset.category === state.category;
    p.classList.toggle('is-active', on);
    p.setAttribute('aria-pressed', String(on));
  });
  $('search-clear').hidden = !state.query.length;
  $('reset-filters-top').hidden = !hasFilter;
  const kbd = document.querySelector('.search-kbd');
  if (kbd) kbd.style.opacity = state.query.length ? '0' : '1';
  $('result-summary').innerHTML = `Menampilkan <strong>${items.length}</strong> dari <strong>${DESTINATIONS.length}</strong> destinasi`;
  $('table-filter-badge').textContent = `Filter: ${state.category}`;
  $('table-count').textContent = `${items.length} baris`;
  sortBtns.forEach((b) => b.closest('th')?.setAttribute('aria-sort', b.dataset.sort === state.sortKey ? (state.sortDir === 'asc' ? 'ascending' : 'descending') : 'none'));
  $('cards-grid').hidden = empty;
  $('cards-empty').hidden = !empty;
  $('table-empty').hidden = !empty;

  $('cards-grid').innerHTML = items.map((d, i) => `<article class="destination-card" data-category="${esc(d.category)}" style="animation-delay:${i * 55}ms">
    <div class="card-media"><img src="${esc(d.image)}" alt="${esc(d.alt)}" style="object-position:${d.pos}" loading="lazy"><span class="badge ${d.badge} card-badge">${esc(d.category)}</span><span class="card-area">${esc(d.area)}</span></div>
    <div class="card-body"><h3 class="card-title">${esc(d.name)}</h3><p class="card-text">${esc(d.desc)}</p>
      <div class="card-meta"><span>${esc(d.info)}</span><span class="meta-dot" aria-hidden="true"></span><span>${esc(d.duration)}</span></div>
      <div class="card-actions"><button type="button" class="btn btn-soft btn-sm" data-open-modal="${esc(d.id)}">Lihat detail</button><button type="button" class="link-action" data-inquire="${esc(d.name)}">Tanya rute</button></div>
    </div></article>`).join('');

  $('table-body').innerHTML = items.map((d) => `<tr>
    <td data-label="Destinasi"><div class="table-dest"><strong>${esc(d.name)}</strong><span>${esc(d.area)}</span></div></td>
    <td data-label="Kategori"><span class="badge ${d.badge}">${esc(d.category)}</span></td>
    <td data-label="Informasi utama">${esc(d.info)}</td>
    <td data-label="Aksi" class="td-actions"><button type="button" class="btn-table" data-open-modal="${esc(d.id)}">Detail</button><button type="button" class="btn-table btn-table-accent" data-inquire="${esc(d.name)}">Tanya rute</button></td>
  </tr>`).join('');
}

function resetFilters() {
  Object.assign(state, { query: '', category: 'Semua', sortKey: null, sortDir: 'asc' });
  $('search-input').value = '';
  render();
  toast('Pencarian dan filter direset ke semua destinasi.');
}

function closeNav() {
  if ($('mobile-nav').hidden) return;
  $('menu-toggle').setAttribute('aria-expanded', 'false');
  $('menu-toggle').setAttribute('aria-label', 'Buka menu navigasi');
  $('mobile-nav').hidden = true;
}

function openModal(id, trigger) {
  const d = DESTINATIONS.find((x) => x.id === id);
  if (!d) return;
  activeDest = d; lastTrigger = trigger || document.activeElement;
  Object.assign($('modal-image'), { src: d.image, alt: d.alt });
  $('modal-image').style.objectPosition = d.pos;
  Object.assign($('modal-badge'), { textContent: d.category, className: `badge ${d.badge} modal-badge` });
  $('modal-location').textContent = `Kawasan ${d.area}`;
  $('modal-title').textContent = d.name;
  $('modal-summary').textContent = d.summary;
  $('modal-main-info').textContent = d.info;
  $('modal-duration').textContent = d.duration;
  $('modal-best-time').textContent = d.bestTime;
  $('modal-route').textContent = d.route;
  $('modal-highlights').innerHTML = d.highlights.map((h) => `<li>${esc(h)}</li>`).join('');
  $('destination-modal').hidden = false;
  document.body.style.overflow = 'hidden';
  $('destination-modal').querySelector('.modal-close')?.focus();
}

function closeModal() {
  if ($('destination-modal').hidden) return;
  $('destination-modal').hidden = true;
  document.body.style.overflow = '';
  lastTrigger?.focus?.();
}

const syncTopics = () => topics.forEach((b) => {
  const on = b.dataset.selectTopic === $('topik').value;
  b.classList.toggle('is-selected', on);
  b.setAttribute('aria-pressed', String(on));
});
const updateCounter = () => { $('char-counter').textContent = `${$('pesan').value.length} / 400`; };
const setErr = (f, msg) => {
  const err = $(`error-${f}`);
  if (msg) { $(f).setAttribute('aria-invalid', 'true'); err.textContent = msg; err.hidden = false; }
  else { $(f).removeAttribute('aria-invalid'); err.textContent = ''; err.hidden = true; }
};

function prefill(name, topic = 'Informasi rute') {
  closeModal(); closeNav();
  $('form-success').hidden = true; $('inquiry-form').hidden = false;
  $('topik').value = topic; syncTopics(); setErr('topik', '');
  $('pesan').value = `Halo pengelola wisata, saya ingin menanyakan ${topic.toLowerCase()} menuju ${name} di kawasan Tanjungpinang dan Bintan.`.slice(0, 400);
  updateCounter(); setErr('pesan', '');
  $('formulir').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => $('nama').focus({ preventScroll: true }), 450);
  toast(`Topik dan pesan disiapkan untuk ${name}.`);
}

function init() {
  window.addEventListener('scroll', () => $('site-header').classList.toggle('is-scrolled', window.scrollY > 12), { passive: true });
  window.addEventListener('resize', () => { if (window.innerWidth > 768) closeNav(); });
  $('menu-toggle').addEventListener('click', () => {
    const exp = $('menu-toggle').getAttribute('aria-expanded') === 'true';
    $('menu-toggle').setAttribute('aria-expanded', String(!exp));
    $('menu-toggle').setAttribute('aria-label', exp ? 'Buka menu navigasi' : 'Tutup menu navigasi');
    $('mobile-nav').hidden = exp;
  });
  $$('a', $('mobile-nav')).forEach((a) => a.addEventListener('click', closeNav));

  $('search-input').addEventListener('input', (e) => { state.query = e.target.value; render(); });
  $('search-clear').addEventListener('click', () => { state.query = ''; $('search-input').value = ''; render(); $('search-input').focus(); });
  $('reset-filters-top').addEventListener('click', resetFilters);
  pills.forEach((p) => p.addEventListener('click', () => { state.category = p.dataset.category || 'Semua'; render(); }));
  sortBtns.forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.sort;
    state.sortDir = state.sortKey === k && state.sortDir === 'asc' ? 'desc' : 'asc';
    state.sortKey = k; render();
  }));

  document.addEventListener('click', (e) => {
    if (!$('mobile-nav').hidden && !$('site-header').contains(e.target)) closeNav();
    const o = e.target.closest('[data-open-modal]'); if (o) return openModal(o.dataset.openModal, o);
    const q = e.target.closest('[data-inquire]'); if (q) return prefill(q.dataset.inquire);
    if (e.target.closest('[data-reset-all]')) return resetFilters();
    if (e.target.closest('[data-close-modal]')) closeModal();
  });
  $('modal-inquire-btn').addEventListener('click', () => activeDest && prefill(activeDest.name));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && !$('destination-modal').hidden) {
      const f = $$('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', $('destination-modal'));
      if (f.length && e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (f.length && !e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    } else if (e.key === 'Escape') {
      if (!$('destination-modal').hidden) closeModal();
      else if (!$('mobile-nav').hidden) { closeNav(); $('menu-toggle').focus(); }
    } else if (e.key === '/' && $('destination-modal').hidden && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault(); $('search-input').focus(); $('search-input').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  topics.forEach((b) => b.addEventListener('click', () => {
    $('form-success').hidden = true; $('inquiry-form').hidden = false;
    $('topik').value = b.dataset.selectTopic || ''; syncTopics(); setErr('topik', ''); $('pesan').focus({ preventScroll: true });
  }));
  $('topik').addEventListener('change', () => { syncTopics(); if ($('topik').value) setErr('topik', ''); });
  $('nama').addEventListener('input', () => $('nama').value.trim().length >= 2 && setErr('nama', ''));
  $('email').addEventListener('input', () => emailRe.test($('email').value.trim()) && setErr('email', ''));
  $('pesan').addEventListener('input', () => { updateCounter(); if ($('pesan').value.trim().length >= 10) setErr('pesan', ''); });

  $('inquiry-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const rules = [
      ['nama', $('nama').value.trim().length >= 2, 'Masukkan nama lengkap minimal 2 karakter.'],
      ['email', emailRe.test($('email').value.trim()), 'Masukkan alamat email yang valid (contoh: nama@email.com).'],
      ['topik', !!$('topik').value.trim(), 'Pilih salah satu topik pertanyaan.'],
      ['pesan', $('pesan').value.trim().length >= 10, 'Tuliskan pesan minimal 10 karakter agar pertanyaan jelas.']
    ];
    rules.forEach(([f, ok, msg]) => setErr(f, ok ? '' : msg));
    if (!rules.every(([, ok]) => ok)) return $('inquiry-form').querySelector('[aria-invalid="true"]')?.focus();
    const data = [['Nama', $('nama').value.trim()], ['Email', $('email').value.trim()], ['Topik', $('topik').value], ['Pesan', $('pesan').value.trim()]];
    $('success-name').textContent = data[0][1];
    $('success-summary').innerHTML = data.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('inquiry-form').hidden = true; $('form-success').hidden = false;
    $('form-success').scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast('Simulasi pengiriman formulir berhasil.');
  });
  $('send-another').addEventListener('click', () => {
    $('inquiry-form').reset(); updateCounter(); syncTopics();
    ['nama', 'email', 'topik', 'pesan'].forEach((f) => setErr(f, ''));
    $('form-success').hidden = true; $('inquiry-form').hidden = false; $('nama').focus();
  });

  if ('IntersectionObserver' in window) {
    const links = $$('.desktop-nav .nav-link');
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${en.target.id}`));
    }), { rootMargin: '-35% 0px -55% 0px' });
    ['destinasi', 'pilihan', 'akses'].forEach((id) => $(id) && obs.observe($(id)));
  }
}

['Semua', 'Alam', 'Budaya', 'Ekowisata'].forEach((cat) => {
  const n = document.querySelector(`[data-count-for="${cat}"]`);
  if (n) n.textContent = String(cat === 'Semua' ? DESTINATIONS.length : DESTINATIONS.filter((d) => d.category === cat).length);
});
updateCounter(); syncTopics(); init(); render();
