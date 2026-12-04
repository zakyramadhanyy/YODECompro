/* ==========================================================================
   MOTION (dial MOTION 2 atas permintaan pemilik)
   Tujuan tiap animasi:
   - Pembuka halaman: foto terbuka dari bawah, teks masuk sesuai urutan baca.
     Di Beranda angka statistik juga menghitung naik untuk menarik perhatian ke bukti angka.
   - Section: muncul sekali saat masuk layar, berurutan per kelompok, untuk mengatur tempo membaca.
   - Garis aksen TMS (Beranda): digambar dari kiri untuk menegaskan pembeda utama PT YODE.
   - Hover kartu Beranda: satu efek per jenis kartu, maju saat masuk, mundur saat keluar.
     Kartu di halaman lain memakai transisi CSS yang setara (transform dan warna saja).
   - Lenis: scroll yang lebih halus dan tersinkron dengan ScrollTrigger.
   Semua dimatikan bila pengguna memilih "kurangi gerak" (prefers-reduced-motion).
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger) { root.classList.remove('js'); return; }
  gsap.registerPlugin(ScrollTrigger);
  var $ = function (sel) { return document.querySelector(sel); };
  var has = function (sel) { return !!document.querySelector(sel); };

  var mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', function () {
    var header = $('.site-header');
    var lenis = null, tick = null;

    /* ---------- Lenis smooth scroll ---------- */
    if (window.Lenis) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      tick = function (time) { lenis.raf(time * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Tautan anchor di halaman yang sama: digulir oleh Lenis dengan offset tinggi header
    function onAnchorClick(e) {
      if (!lenis) return;
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (id === '#top') { e.preventDefault(); lenis.scrollTo(0, { duration: 1.2 }); history.replaceState(null, '', id); return; }
      var target = id.length > 1 && document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      // Posisi dihitung dari scroll nyata (window.scrollY), bukan dari elemen: Lenis sudah ikut membaca
      // scroll-padding-top CSS, sehingga offset header akan terhitung dua kali bila elemen yang dikirim.
      var sticky = target.closest('.faq-groups') && document.querySelector('.faq-search');
      var y = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight - (target.matches('.faq-group, .prose h2') ? 24 : 0) - (sticky ? sticky.offsetHeight - 16 : 0);
      lenis.scrollTo(y, { duration: 1.2 });
      if (id === '#main') target.focus({ preventScroll: true });
      if (target.tagName === 'DETAILS') target.open = true;
      history.replaceState(null, '', id);
    }
    document.addEventListener('click', onAnchorClick);

    // Hentikan scroll halaman selama dialog Quick Call terbuka
    var dialog = document.getElementById('quick-call');
    var dialogObserver = new MutationObserver(function () {
      if (!lenis) return;
      if (dialog.open) lenis.stop(); else lenis.start();
    });
    dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] });

    // Tinggi konten berubah (tab, filter, accordion, gambar): hitung ulang posisi trigger
    var refreshTimer = null;
    var sizeObserver = new ResizeObserver(function () {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(function () { ScrollTrigger.refresh(); }, 120);
    });
    sizeObserver.observe(document.getElementById('main'));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });

    /* ---------- Pembuka halaman ---------- */
    var intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    var heroMedia = $('.hero-media');
    if (heroMedia) {
      // Beranda
      intro
        .fromTo(heroMedia, { opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
          { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath' }, 0)
        .fromTo(heroMedia.querySelector('img'), { scale: 1.08 }, { scale: 1, duration: 1.1, ease: 'power3.inOut', clearProps: 'transform' }, 0)
        .fromTo('.hero-copy [data-hero]', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.15)
        .from('.hero-card', { opacity: 0, y: 32, duration: 0.9, clearProps: 'transform,opacity' }, 0.4)
        .from('.stat', { opacity: 0, y: 24, duration: 0.8, stagger: 0.08, clearProps: 'transform,opacity' }, 0.5);
    } else {
      // Halaman dalam: teks pembuka berurutan, foto pembuka ([data-hero="media"]) terbuka dari bawah
      var texts = gsap.utils.toArray('[data-hero]:not([data-hero="media"])');
      var medias = gsap.utils.toArray('[data-hero="media"]');
      if (texts.length) intro.fromTo(texts, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.85, stagger: 0.08, clearProps: 'transform' }, 0.05);
      medias.forEach(function (m) {
        intro.fromTo(m, { opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
          { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath' }, 0.2);
        var img = m.querySelector('img');
        if (img) intro.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 1.2, ease: 'power3.inOut', clearProps: 'transform' }, 0.2);
      });
    }

    // Angka statistik (Beranda) menghitung naik saat panelnya terlihat
    gsap.utils.toArray('.count').forEach(function (el) {
      var end = parseInt(el.textContent, 10);
      var counter = { v: 0 };
      el.style.display = 'inline-block';
      el.style.minWidth = String(end).length + 'ch'; // cegah tanda "+" bergeser saat digit bertambah
      el.textContent = '0';
      gsap.to(counter, {
        v: end, duration: 1.6, ease: 'power2.out', delay: 0.6,
        onUpdate: function () { el.textContent = Math.round(counter.v); },
        scrollTrigger: { trigger: '.stats', start: 'top 92%', once: true }
      });
    });

    /* ---------- Reveal saat scroll (sekali, berurutan per kelompok) ---------- */
    function reveal(targets, trigger, vars) {
      var els = gsap.utils.toArray(targets);
      if (!els.length) return;
      gsap.from(els, Object.assign({
        y: 32, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: trigger || els[0], start: 'top 85%', once: true }
      }, vars || {}));
    }

    // Beranda
    document.querySelectorAll('.section-head').forEach(function (head) {
      reveal(head.querySelectorAll('.label, .h-section, .lead'), head);
    });
    if (has('.wp-tabs')) {
      reveal('.wp-tab', '.wp-tabs', { y: 20, stagger: 0.06 });
      reveal('.wp-panels', '.wp-panels', { y: 40, duration: 1 });
    }
    if (has('.adv-feature')) {
      reveal('.adv-intro > :not(figure)', '.adv-intro');
      reveal('.adv-intro figure', '.adv-intro figure', { y: 48, duration: 1 });
      gsap.timeline({ scrollTrigger: { trigger: '.adv-feature', start: 'top 80%', once: true }, defaults: { ease: 'power3.out' } })
        .from('.adv-rule', { scaleX: 0, duration: 1, ease: 'power3.inOut' })
        .from('.adv-feature .num, .adv-feature h3, .adv-feature p', { opacity: 0, y: 24, duration: 0.8, stagger: 0.08, clearProps: 'transform,opacity' }, 0.25);
      reveal('.adv-item', '.adv-list', { stagger: 0.12 });
    }
    if (has('.t-grid')) reveal('.t-card', '.t-grid', { stagger: 0.12 });
    if (has('.a-grid')) {
      reveal('.a-card.large', '.a-grid', { y: 40, duration: 1 });
      reveal('.a-card.row', '.a-side', { stagger: 0.12 });
    }
    if (has('.consult-copy')) {
      reveal('.consult-copy > *', '.consult-copy');
      reveal('.consult .form-panel', '.consult .form-panel', { x: 48, y: 0, duration: 1 });
    }

    // Halaman dalam: setiap [data-reveal-group] memunculkan anak bertanda [data-reveal] secara berurutan
    document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
      var kids = Array.prototype.filter.call(group.querySelectorAll('[data-reveal]'), function (el) {
        return el.closest('[data-reveal-group]') === group;
      });
      reveal(kids, group, { stagger: parseFloat(group.getAttribute('data-reveal-group')) || 0.08 });
    });
    reveal('.f-top > *', '.site-footer', { y: 24, stagger: 0.1 });

    /* ---------- Hover kartu Beranda: animasi masuk & keluar (hanya perangkat dengan mouse) ---------- */
    var hoverable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var hoverCleanups = [];
    function hoverAnim(el, build) {
      var tl = gsap.timeline({ paused: true, defaults: { duration: 0.45, ease: 'power3.out' } });
      build(tl);
      var enter = function () { tl.timeScale(1).play(); };
      var leave = function () { tl.timeScale(1.6).reverse(); }; // keluar sedikit lebih cepat dari masuk
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
      hoverCleanups.push(function () { el.removeEventListener('mouseenter', enter); el.removeEventListener('mouseleave', leave); tl.kill(); });
    }
    if (hoverable) {
      var green = getComputedStyle(root).getPropertyValue('--green-700').trim();
      var softLine = getComputedStyle(root).getPropertyValue('--on-dark-muted').trim();
      // Artikel: foto zoom pelan + judul berubah ke Eco Green
      gsap.utils.toArray('.a-card').forEach(function (card) {
        hoverAnim(card, function (tl) {
          tl.to(card.querySelector('.media img'), { scale: 1.06, duration: 0.7 })
            .to(card.querySelector('h3'), { color: green }, 0);
        });
      });
      // Panel Workplaces: foto zoom pelan
      gsap.utils.toArray('.wp-panel').forEach(function (panel) {
        hoverAnim(panel, function (tl) { tl.to(panel.querySelector('.media img'), { scale: 1.05, duration: 0.8 }); });
      });
      // Testimoni: kartu terangkat; kartu utama (berpotongan diagonal) menggeser tanda kutip karena bayangan terpotong clip-path
      gsap.utils.toArray('.t-card').forEach(function (card) {
        hoverAnim(card, function (tl) {
          tl.to(card, { y: -6 });
          if (card.classList.contains('featured')) tl.to(card.querySelector('.mark'), { x: 8 }, 0);
          else tl.to(card, { boxShadow: '0 22px 40px -24px rgba(12,44,78,0.35)', borderColor: softLine }, 0);
        });
      });
      // Keunggulan & standar kerja: garis aksen tumbuh dari kiri, nomor bergeser sedikit
      gsap.utils.toArray('.adv-item').forEach(function (item) {
        hoverAnim(item, function (tl) {
          tl.to(item.querySelector('.adv-item-rule'), { scaleX: 1, duration: 0.55 })
            .to(item.querySelector('.num'), { x: 6 }, 0);
        });
      });
    }

    return function cleanup() {
      document.removeEventListener('click', onAnchorClick);
      dialogObserver.disconnect();
      sizeObserver.disconnect();
      hoverCleanups.forEach(function (fn) { fn(); });
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
    };
  });
});
