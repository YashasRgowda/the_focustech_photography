/* The FocusTech Photography — homepage interactions (no dependencies; Lenis is optional) */
(() => {
  'use strict';

  const html = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const WHATSAPP = '919740230549';

  const LABELS = {
    all: 'All', wedding: 'Weddings', prewedding: 'Pre-Wedding', engagement: 'Engagement',
    maternity: 'Maternity', babyshower: 'Baby Shower', newborn: 'Newborn & Baby',
    birthday: 'Birthdays', events: 'Corporate & Events'
  };
  const OCCASION = {
    wedding: 'Wedding', prewedding: 'Pre-Wedding', engagement: 'Engagement', maternity: 'Maternity',
    babyshower: 'Baby Shower', newborn: 'Newborn & Baby', birthday: 'Birthday', events: 'Corporate & Event'
  };

  /* ---------- Smooth scrolling (desktop only, optional) ---------- */
  let lenis = null;
  if (!reduceMotion && finePointer && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    html.classList.add('has-lenis');
  }

  let locks = 0;
  const lockScroll = () => { if (locks++ === 0) { html.classList.add('is-locked'); lenis && lenis.stop(); } };
  const unlockScroll = () => { if (locks > 0 && --locks === 0) { html.classList.remove('is-locked'); lenis && lenis.start(); } };

  const scrollToEl = (el) => {
    if (!el) return;
    const top = el === document.body ? 0 : el.getBoundingClientRect().top + window.scrollY;
    if (lenis) lenis.scrollTo(top, { duration: 1.6 });
    else window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  /* ---------- Loader → page ready ---------- */
  const loader = $('.loader');
  const started = performance.now();
  let isReady = false;
  const poster = new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve;
    img.src = 'assets/video/hero-poster.jpg';
  });
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

  function becomeReady() {
    if (isReady) return;
    isReady = true;
    const wait = Math.max(0, 1250 - (performance.now() - started));
    setTimeout(() => {
      if (loader) {
        loader.classList.add('is-leaving');
        setTimeout(() => loader.remove(), 1200);
      }
      html.classList.remove('is-loading');
      html.classList.add('is-ready');
      startHeroVideo();
    }, wait);
  }
  Promise.race([Promise.all([poster, fonts]), new Promise((r) => setTimeout(r, 2600))]).then(becomeReady);

  /* ---------- Hero film loop ---------- */
  const heroVideo = $('.hero__video');
  function startHeroVideo() {
    if (!heroVideo || reduceMotion) return;
    const conn = navigator.connection;
    if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ''))) return;
    const small = window.matchMedia('(max-width: 900px)').matches;
    heroVideo.src = small ? heroVideo.dataset.srcSmall : heroVideo.dataset.srcLarge;
    heroVideo.load();
    const tryPlay = () => { const p = heroVideo.play(); if (p && p.catch) p.catch(() => {}); };
    tryPlay();
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) tryPlay(); else heroVideo.pause();
    }, { threshold: 0.02 }).observe(heroVideo);
  }

  /* ---------- Header: solid on scroll, hides on scroll down ---------- */
  const header = $('[data-header]');
  let lastY = window.scrollY;
  let menuOpen = false;
  function updateHeader(y) {
    if (!header) return;
    header.classList.toggle('is-solid', y > 60);
    if (!menuOpen) {
      if (y > 480 && y > lastY + 6) header.classList.add('is-hidden');
      else if (y < lastY - 6 || y <= 480) header.classList.remove('is-hidden');
    }
    lastY = y;
  }

  /* ---------- Parallax ---------- */
  const parallaxLayers = $$('[data-parallax]');
  const parallaxImgs = $$('[data-parallax-img]');
  function updateParallax() {
    if (reduceMotion) return;
    const vh = window.innerHeight;
    const y = window.scrollY;
    parallaxLayers.forEach((el) => {
      if (y > vh * 1.3) return;
      el.style.transform = `translate3d(0, ${(y * parseFloat(el.dataset.parallax || '0.15')).toFixed(1)}px, 0)`;
    });
    parallaxImgs.forEach((img) => {
      const box = img.parentElement.getBoundingClientRect();
      if (box.bottom < -50 || box.top > vh + 50) return;
      const progress = (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2); // -1 → 1
      img.style.transform = `translate3d(0, ${(progress * box.height * 0.055).toFixed(1)}px, 0) scale(1.12)`;
    });
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateHeader(window.scrollY);
      updateParallax();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Scroll reveals ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    $$('[data-reveal], [data-map]').forEach((el) => io.observe(el));
  } else {
    $$('[data-reveal], [data-map]').forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Mobile menu ---------- */
  const menuToggle = $('[data-menu-toggle]');
  const menu = $('[data-menu]');
  function setMenu(open) {
    if (!menu || open === menuOpen) return;
    menuOpen = open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.querySelector('.menu-toggle__label').textContent = open ? 'Close' : 'Menu';
    html.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
      lockScroll();
    } else {
      menu.classList.remove('is-open');
      unlockScroll();
      setTimeout(() => { if (!menuOpen) menu.hidden = true; }, 600);
    }
  }
  menuToggle && menuToggle.addEventListener('click', () => setMenu(!menuOpen));

  /* ---------- Portfolio filtering ---------- */
  const masonry = $('[data-masonry]');
  const items = $$('.m-item', masonry || document);
  const tabs = $$('.tab');
  const indicator = $('.tabs__indicator');
  const scroller = $('[data-tabs]');
  const portfolioCta = $('[data-portfolio-cta]');
  let currentFilter = 'all';
  items.forEach((item, i) => { item.dataset.index = String(i); });

  tabs.forEach((tab) => {
    const sup = tab.querySelector('sup');
    if (sup) sup.textContent = String(items.filter((it) => it.dataset.cat === tab.dataset.filter).length).padStart(2, '0');
  });

  function moveIndicator(tab) {
    if (!indicator || !tab) return;
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  }

  const itemObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    let n = 0;
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.style.setProperty('--md', `${(n++ % 6) * 90}ms`);
      e.target.classList.add('is-in');
      itemObserver.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }) : null;

  /* Masonry: frames are dealt into columns in reading order, each to the currently shortest
     column (Packery-style), so the curated sequence reads left → right instead of down. */
  let ordered = [];
  let stash = null;
  let columns = [];
  // "All" is a 3-column mosaic; a single collection opens as a 2-column spread (larger frames, and
  // its frames are ordered in the HTML so the two columns balance). Small screens are always 2-up.
  const colCount = () => {
    const css = parseInt(getComputedStyle(masonry).getPropertyValue('--cols'), 10) || 3;
    return currentFilter === 'all' ? css : Math.min(css, 2);
  };
  const ratioOf = (it) => {
    const img = it.querySelector('img');
    return (Number(img.getAttribute('height')) || 1) / (Number(img.getAttribute('width')) || 1);
  };
  function layoutMasonry() {
    const n = colCount();
    masonry.dataset.cols = String(n);
    if (columns.length !== n) {
      columns.forEach((c) => c.remove()); // frames are re-dealt into the new columns below
      columns = Array.from({ length: n }, () => {
        const c = document.createElement('div');
        c.className = 'masonry__col';
        stash.before(c);
        return c;
      });
    }
    const heights = new Array(n).fill(0);
    const groups = columns.map(() => []);
    ordered.forEach((it) => {
      let k = 0;
      for (let j = 1; j < n; j++) if (heights[j] < heights[k] - 0.02) k = j;
      columns[k].appendChild(it);
      groups[k].push(it);
      heights[k] += ratioOf(it) + 0.05; // 0.05 ≈ the gutter, measured in column widths
    });
    masonry.classList.add('is-laid');
    lastGroups = groups;
    justifyMasonry(groups);
  }
  let lastGroups = [];
  // Even out the column bottoms: each column's frames are cropped (object-fit: cover) by the same
  // small factor — never more than ±20% — so every column ends on the same line.
  function justifyMasonry(groups) {
    const colW = columns[0].getBoundingClientRect().width || 1;
    const gap = parseFloat(getComputedStyle(masonry).columnGap) || 0;
    const g = gap / colW;
    const cols = groups.filter((grp) => grp.length).map((grp) => {
      const sum = grp.reduce((acc, it) => acc + ratioOf(it), 0);
      return { grp, sum, gaps: g * (grp.length - 1) };
    });
    const target = cols.reduce((acc, c) => acc + c.sum + c.gaps, 0) / (cols.length || 1);
    cols.forEach(({ grp, sum, gaps }) => {
      const s = Math.min(1.2, Math.max(0.8, (target - gaps) / sum));
      grp.forEach((it) => { it.style.aspectRatio = String(1 / (ratioOf(it) * s)); });
    });
  }

  function showItems(filter, animate) {
    const visible = items.filter((it) => (filter === 'all' ? it.dataset.all : it.dataset.cat === filter));
    const sorted = filter === 'all'
      ? visible.slice().sort((a, b) => Number(a.dataset.all) - Number(b.dataset.all))
      : visible.slice().sort((a, b) => Number(a.dataset.index) - Number(b.dataset.index));
    if (!stash) {
      stash = document.createElement('div');
      stash.className = 'masonry__stash';
      stash.hidden = true;
      masonry.appendChild(stash);
    }
    items.forEach((it) => {
      it.hidden = !visible.includes(it);
      if (it.hidden) stash.appendChild(it);
    });
    ordered = sorted;
    layoutMasonry();
    sorted.forEach((it, i) => {
      if (animate) {
        it.classList.remove('is-in');
        it.style.setProperty('--md', `${Math.min(i, 8) * 70}ms`);
        void it.offsetWidth;
        requestAnimationFrame(() => it.classList.add('is-in'));
      } else if (itemObserver) {
        itemObserver.observe(it);
      } else {
        it.classList.add('is-in');
      }
    });
  }

  function setFilter(filter, animate = true) {
    if (!LABELS[filter]) filter = 'all';
    currentFilter = filter;
    tabs.forEach((t) => {
      const on = t.dataset.filter === filter;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      if (on) {
        moveIndicator(t);
        if (scroller && scroller.scrollWidth > scroller.clientWidth) {
          scroller.scrollTo({ left: t.offsetLeft - (scroller.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
        }
      }
    });
    if (masonry) showItems(filter, animate);
    if (portfolioCta) {
      portfolioCta.firstChild.textContent = filter === 'all'
        ? 'Plan your shoot with us'
        : `Plan your ${LABELS[filter].toLowerCase()} shoot`;
      portfolioCta.dataset.occasion = OCCASION[filter] || '';
    }
  }

  tabs.forEach((t) => t.addEventListener('click', () => setFilter(t.dataset.filter)));
  if (masonry) {
    setFilter('all', false);
    // re-deal the columns when the column count changes (3 → 2 on small screens), else just re-justify
    let resizeRaf = 0;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        if (colCount() !== columns.length) layoutMasonry();
        else justifyMasonry(lastGroups);
      });
    }, { passive: true });
  }
  window.addEventListener('resize', () => moveIndicator($('.tab.is-active')));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveIndicator($('.tab.is-active')));

  /* ---------- In-page links (+ collection shortcuts) ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const target = id === '#top' ? document.body : $(id);
    if (!target) return;
    e.preventDefault();
    if (a.dataset.filterLink) setFilter(a.dataset.filterLink);
    if (a.dataset.occasion) preselectOccasion(a.dataset.occasion);
    const go = () => scrollToEl(target);
    if (menuOpen) { setMenu(false); setTimeout(go, 350); } else go();
  });

  /* ---------- Lightbox ---------- */
  const lb = $('[data-lightbox]');
  const lbImg = $('[data-lb-img]');
  const lbCount = $('[data-lb-count]');
  const lbCat = $('[data-lb-cat]');
  let lbList = [];
  let lbIndex = 0;
  let lastFocus = null;

  function renderLightbox() {
    const item = lbList[lbIndex];
    const img = item.querySelector('img');
    lbImg.classList.remove('is-loaded');
    lbImg.onload = () => lbImg.classList.add('is-loaded');
    lbImg.sizes = '(min-width: 1200px) 82vw, 100vw';
    lbImg.srcset = img.getAttribute('srcset');
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.alt;
    if (lbImg.complete && lbImg.naturalWidth) lbImg.classList.add('is-loaded');
    lbCount.textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${String(lbList.length).padStart(2, '0')}`;
    lbCat.textContent = item.querySelector('figcaption') ? item.querySelector('figcaption').textContent : '';
  }
  function openLightbox(item) {
    lbList = ordered.slice();
    lbIndex = Math.max(0, lbList.indexOf(item));
    lastFocus = document.activeElement;
    lb.hidden = false;
    renderLightbox();
    requestAnimationFrame(() => lb.classList.add('is-open'));
    lockScroll();
    $('[data-lb-close]').focus();
  }
  function closeLightbox() {
    lb.classList.remove('is-open');
    unlockScroll();
    setTimeout(() => { lb.hidden = true; lbImg.removeAttribute('src'); lbImg.removeAttribute('srcset'); }, 450);
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  const stepLightbox = (d) => { lbIndex = (lbIndex + d + lbList.length) % lbList.length; renderLightbox(); };

  if (masonry && lb) {
    items.forEach((it) => {
      it.tabIndex = 0;
      it.setAttribute('role', 'button');
      it.setAttribute('aria-label', `View larger: ${it.querySelector('img').alt}`);
      it.addEventListener('click', () => openLightbox(it));
      it.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(it); } });
    });
    $('[data-lb-close]').addEventListener('click', closeLightbox);
    $('[data-lb-prev]').addEventListener('click', () => stepLightbox(-1));
    $('[data-lb-next]').addEventListener('click', () => stepLightbox(1));
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lightbox__stage')) closeLightbox(); });
    let touchX = null;
    lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
      touchX = null;
    });
  }

  /* ---------- Film player ---------- */
  const filmModal = $('[data-film-modal]');
  const filmVideo = $('[data-film-video]');
  const filmTitle = $('[data-film-modal-title]');
  function openFilm(src, title) {
    if (!filmModal) return;
    lastFocus = document.activeElement;
    filmTitle.textContent = title || '';
    filmVideo.src = src;
    filmModal.hidden = false;
    requestAnimationFrame(() => filmModal.classList.add('is-open'));
    lockScroll();
    heroVideo && heroVideo.pause();
    const p = filmVideo.play(); if (p && p.catch) p.catch(() => {});
    $('[data-film-close]').focus();
  }
  function closeFilm() {
    filmModal.classList.remove('is-open');
    filmVideo.pause();
    unlockScroll();
    setTimeout(() => { filmModal.hidden = true; filmVideo.removeAttribute('src'); filmVideo.load(); }, 450);
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $$('[data-film]').forEach((btn) => btn.addEventListener('click', () => openFilm(btn.dataset.film, btn.dataset.filmTitle)));
  filmModal && $('[data-film-close]').addEventListener('click', closeFilm);

  document.addEventListener('keydown', (e) => {
    if (lb && !lb.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      return;
    }
    if (filmModal && !filmModal.hidden && e.key === 'Escape') { closeFilm(); return; }
    if (menuOpen && e.key === 'Escape') setMenu(false);
  });

  /* ---------- India map: pins ⇄ destination list ---------- */
  const pins = $$('.pin');
  const dests = $$('[data-dest-item]');
  function activateDest(id) {
    pins.forEach((p) => p.classList.toggle('is-active', !!id && p.dataset.dest === id));
    dests.forEach((d) => d.classList.toggle('is-active', !!id && d.dataset.destItem === id));
  }
  dests.forEach((d) => {
    d.addEventListener('mouseenter', () => activateDest(d.dataset.destItem));
    d.addEventListener('mouseleave', () => activateDest(null));
    d.addEventListener('focus', () => activateDest(d.dataset.destItem));
    d.addEventListener('blur', () => activateDest(null));
  });
  pins.forEach((p) => {
    p.addEventListener('mouseenter', () => activateDest(p.dataset.dest));
    p.addEventListener('mouseleave', () => activateDest(null));
    p.addEventListener('focus', () => activateDest(p.dataset.dest));
    p.addEventListener('blur', () => activateDest(null));
    p.addEventListener('click', () => activateDest(p.classList.contains('is-active') && !finePointer ? null : p.dataset.dest));
  });

  /* ---------- Enquiry → WhatsApp ---------- */
  const form = $('[data-enquiry-form]');
  function preselectOccasion(value) {
    if (!form || !value) return;
    const select = form.elements.occasion;
    if ([...select.options].some((o) => o.value === value)) select.value = value;
  }
  if (form) {
    const error = $('.form__error', form);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const get = (n) => (form.elements[n] ? String(form.elements[n].value).trim() : '');
      const name = get('name');
      const phone = get('phone');
      ['name', 'phone'].forEach((n) => form.elements[n].closest('.field').classList.toggle('is-invalid', !get(n)));
      if (!name || !phone) { error.hidden = false; return; }
      error.hidden = true;
      let date = get('date');
      if (date) {
        const d = new Date(`${date}T00:00:00`);
        if (!isNaN(d)) date = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
      }
      const occasion = get('occasion');
      const what = !occasion || occasion === 'Something else'
        ? 'a shoot'
        : `${/^[aeiou]/i.test(occasion) ? 'an' : 'a'} ${occasion.toLowerCase()} shoot`;
      const lines = [
        `Hello The FocusTech! I'd like to enquire about ${what}.`,
        '',
        `Name: ${name}`,
        `Phone: ${phone}`,
        date ? `Date: ${date}` : null,
        get('city') ? `City / venue: ${get('city')}` : null,
        get('message') ? `About it: ${get('message')}` : null
      ].filter((l) => l !== null);
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    });
  }

  /* ---------- Misc ---------- */
  const year = $('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
