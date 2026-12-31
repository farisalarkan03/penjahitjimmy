/* =========================================================
   PENJAHIT JIMMY (TAILOR & KONVEKSI) - MAIN SCRIPT
   Vanilla JavaScript, tanpa dependensi.
========================================================= */

const CONFIG = {
  whatsappNumber: '6281367623939', // format internasional tanpa "+" / spasi
  whatsappMessages: {
    umum:      'Halo Penjahit Jimmy, saya ingin konsultasi jahit. Nama saya: ... Kebutuhan saya: ...',
    custom:    'Halo Penjahit Jimmy, saya ingin jahit custom (jas/kemeja/celana/kebaya/...) untuk acara tanggal ... Kapan saya bisa datang untuk diukur?',
    seragam:   'Halo Penjahit Jimmy, saya ingin pesan seragam untuk (instansi/komunitas) ... dengan perkiraan jumlah ... pcs. Boleh minta penawaran?',
    permak:    'Halo Penjahit Jimmy, saya ingin permak (jenis pakaian) ... Bagian yang perlu disesuaikan: ... Berapa kira-kira biaya dan lamanya?',
    referensi: 'Halo Penjahit Jimmy, saya punya foto referensi model pakaian. Boleh saya kirim untuk dicek?',
    jadwal:    'Halo Penjahit Jimmy, saya ingin menjadwalkan ukur badan. Hari/jam yang saya inginkan: ...'
  },
  phoneNumber: '+6281367623939',
  instagram: 'penjahitjimmy',
  mapsUrl: 'https://maps.app.goo.gl/DY1T4GGZCp5JcJGq8',
  sliderInterval: 5500
};

document.addEventListener('DOMContentLoaded', () => {
  initContactLinks();
  initImageFallback();
  initHeader();
  initMobileNav();
  initSmoothScroll();
  initActiveMenu();
  initSlider();
  initBrandsMarquee();
  initServicesCarousel();
  initPortfolioFilter();
  initLightbox();
  initScrollReveal();
  initBackToTop();
});

/* ---------- Tautan kontak dari CONFIG ---------- */
function initContactLinks() {
  document.querySelectorAll('[data-wa]').forEach(a => {
    const key = a.dataset.wa || 'umum';
    const msg = CONFIG.whatsappMessages[key] || CONFIG.whatsappMessages.umum;
    a.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    a.target = '_blank';
    a.rel = 'noopener';
  });
  document.querySelectorAll('[data-phone]').forEach(a => { a.href = `tel:${CONFIG.phoneNumber}`; });
  document.querySelectorAll('[data-instagram]').forEach(a => { a.href = `https://instagram.com/${CONFIG.instagram}`; });
  document.querySelectorAll('[data-instagram-text]').forEach(el => { el.textContent = `@${CONFIG.instagram}`; });
  document.querySelectorAll('[data-maps]').forEach(a => { a.href = CONFIG.mapsUrl; });
}

/* ---------- Fallback gambar jika URL gagal dimuat ---------- */
function initImageFallback() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
    <rect width="100%" height="100%" fill="#1A2F16"/>
    <circle cx="400" cy="460" r="180" fill="#C5F162" fill-opacity="0.1"/>
    <text x="50%" y="48%" fill="#C5F162" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="42" text-anchor="middle">PENJAHIT JIMMY</text>
    <text x="50%" y="54%" fill="#FFFFFF" font-family="Georgia, serif" font-style="italic" font-size="26" text-anchor="middle">Tailor &amp; Konveksi · Sejak 2001</text>
  </svg>`;
  const fallback = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

  const apply = img => {
    if (img.dataset.fallback) return;
    img.dataset.fallback = '1';
    img.src = fallback;
  };
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => apply(img));
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) apply(img);
  });
}

/* ---------- Floating header state saat scroll ---------- */
function initHeader() {
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 36);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- Mobile navbar toggle ---------- */
function initMobileNav() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('navMenu');

  const setOpen = open => {
    btn.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    document.body.classList.toggle('no-scroll', open);
  };

  btn.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', e => {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 1024) setOpen(false); });
}

/* ---------- Smooth scroll dengan offset header ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = id === '#beranda' ? 0 : 88;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      history.replaceState(null, '', id);
    });
  });
}

/* ---------- Menu aktif sesuai section ---------- */
function initActiveMenu() {
  const links = document.querySelectorAll('.nav-link');
  const sections = [...links].map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  const setActive = id => {
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
  };

  const observer = new IntersectionObserver(entries => {
    if (window.scrollY < 120) {
      setActive('beranda');
      return;
    }
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      setActive(entry.target.id);
    });
  }, { rootMargin: '-38% 0px -52% 0px' });

  window.addEventListener('scroll', () => {
    if (window.scrollY < 120) setActive('beranda');
  }, { passive: true });

  sections.forEach(s => observer.observe(s));
}

/* ---------- Hero image slider ---------- */
function initSlider() {
  const slider = document.getElementById('slider');
  const slides = slider.querySelectorAll('.slide');
  const dotsWrap = document.getElementById('sliderDots');
  let current = 0;
  let timer = null;

  let dots = dotsWrap.querySelectorAll('button');
  if (dots.length !== slides.length) {
    dotsWrap.replaceChildren();
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Tampilkan foto ${i + 1} dari ${slides.length}`);
      dotsWrap.appendChild(dot);
    });
    dots = dotsWrap.querySelectorAll('button');
  }
  dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); restart(); }));

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === current)));
  }
  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  const start = () => { stop(); timer = setInterval(next, CONFIG.sliderInterval); };
  const stop = () => { clearInterval(timer); timer = null; };
  const restart = () => start();

  document.getElementById('nextSlide').addEventListener('click', () => { next(); restart(); });
  document.getElementById('prevSlide').addEventListener('click', () => { prev(); restart(); });

  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);

  let startX = 0, startY = 0;
  slider.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    stop();
  }, { passive: true });
  slider.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : prev();
    start();
  });

  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').hidden) return;
    if (window.scrollY > window.innerHeight * 0.6) return;
    if (e.key === 'ArrowRight') { next(); restart(); }
    if (e.key === 'ArrowLeft') { prev(); restart(); }
  });

  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  goTo(0);
  start();
}

/* ---------- Marquee logo brand (duplikasi DOM untuk loop mulus di mobile) ---------- */
function initBrandsMarquee() {
  const track = document.getElementById('brandsTrack');
  if (!track || track.children.length > 1) return;
  const first = track.firstElementChild;
  if (!first) return;
  const clone = first.cloneNode(true);
  clone.classList.add('brands-group-clone');
  clone.setAttribute('aria-hidden', 'true');
  clone.querySelectorAll('img').forEach(img => { img.alt = ''; });
  track.appendChild(clone);
}

/* ---------- Carousel Layanan ---------- */
function initServicesCarousel() {
  const rail = document.getElementById('servicesRail');
  const prevBtn = document.getElementById('servicesPrev');
  const nextBtn = document.getElementById('servicesNext');
  if (!rail || !prevBtn || !nextBtn) return;

  const getStep = () => {
    const card = rail.querySelector('.service-card');
    return card ? card.offsetWidth + 20 : 346;
  };

  const updateButtons = () => {
    prevBtn.disabled = rail.scrollLeft <= 4;
    nextBtn.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
  };

  prevBtn.addEventListener('click', () => rail.scrollBy({ left: -getStep(), behavior: 'smooth' }));
  nextBtn.addEventListener('click', () => rail.scrollBy({ left: getStep(), behavior: 'smooth' }));
  rail.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);
  updateButtons();
}

/* ---------- Filter portofolio ---------- */
function initPortfolioFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.gallery-item');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });

      items.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.remove('fade-in');
        item.classList.toggle('hide', !match);
        if (match) {
          item.classList.add('visible');
          void item.offsetWidth;
          item.classList.add('fade-in');
        }
      });
    });
  });
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const items = [...document.querySelectorAll('.gallery-item')];
  let index = 0;
  let lastFocus = null;

  const visibleItems = () => items.filter(i => !i.classList.contains('hide'));

  function show(item) {
    const img = item.querySelector('img');
    const cap = item.querySelector('figcaption');
    const tag = item.querySelector('.gallery-tag');
    lbImg.src = img.src.replace(/w=\d+/, 'w=1600');
    lbImg.alt = img.alt;
    const prefix = tag ? `${tag.textContent.trim()} · ` : '';
    lbCaption.textContent = cap ? `${prefix}${cap.textContent.trim()}` : img.alt;
  }

  function open(item) {
    lastFocus = document.activeElement;
    index = visibleItems().indexOf(item);
    show(item);
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('show'));
    document.body.classList.add('no-scroll');
    document.getElementById('lbClose').focus();
  }

  function close() {
    lb.classList.remove('show');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { lb.hidden = true; lbImg.src = ''; }, 300);
    if (lastFocus) lastFocus.focus();
  }

  function step(dir) {
    const list = visibleItems();
    if (!list.length) return;
    index = (index + dir + list.length) % list.length;
    show(list[index]);
  }

  items.forEach(item => {
    item.setAttribute('tabindex', '0');
    item.addEventListener('click', () => open(item));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(item); }
    });
  });

  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', () => step(-1));
  document.getElementById('lbNext').addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });

  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  let sx = 0;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });
}

/* ---------- Scroll reveal ---------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = [...entry.target.parentElement.children].filter(c => c.classList.contains('reveal'));
      const delay = Math.min(siblings.indexOf(entry.target), 5) * 80;
      entry.target.style.transitionDelay = `${delay}ms`;
      entry.target.classList.add('visible');
      setTimeout(() => { entry.target.style.transitionDelay = ''; }, delay + 800);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.02, rootMargin: '0px 0px -10px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ---------- Back to top ---------- */
function initBackToTop() {
  const btn = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > window.innerHeight * 0.75);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
