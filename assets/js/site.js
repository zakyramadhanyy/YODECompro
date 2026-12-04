/* PT YODE: perilaku situs yang tidak bergantung pada library animasi.
   Setiap bagian dicek keberadaannya dulu, jadi file ini aman dipakai di semua halaman. */
(function () {
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var params = new URLSearchParams(location.search);

  /* ---------- Header: bayangan tipis setelah halaman digulir ---------- */
  var header = $('.site-header');
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var toggle = $('.menu-toggle');
  var links = document.getElementById('nav-links');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    links.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  links.addEventListener('click', function (e) { if (e.target.closest('a, button')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && links.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- Tabs Workplaces di Beranda (pola ARIA tabs) ---------- */
  var tabs = $$('.wp-tabs [role="tab"]');
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      if (on) { panel.classList.remove('is-entering'); void panel.offsetWidth; panel.classList.add('is-entering'); }
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  // Tautan "Diskusikan kebutuhan ..." mengisi otomatis jenis tempat kerja di formulir konsultasi Beranda
  $$('[data-prefill]').forEach(function (a) {
    a.addEventListener('click', function () {
      var select = document.getElementById('c-workplace');
      if (select) select.value = a.getAttribute('data-prefill');
    });
  });

  /* ---------- Dialog Quick Call (Escape menutup secara native; klik backdrop juga menutup) ---------- */
  var dialog = document.getElementById('quick-call');
  var lastTrigger = null;
  $$('[data-open-quick-call]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      lastTrigger = btn;
      resetForm(document.getElementById('qc-form'));
      dialog.showModal();
      document.getElementById('q-name').focus();
    });
  });
  $('[data-close-quick-call]', dialog).addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', function () { if (lastTrigger && lastTrigger.offsetParent !== null) lastTrigger.focus(); });

  /* ---------- Validasi formulir ---------- */
  var rules = {
    name: function (v) { return v.trim().length >= 2 ? '' : 'Masukkan nama Anda.'; },
    company: function (v) { return v.trim().length >= 2 ? '' : 'Masukkan nama perusahaan atau instansi.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Masukkan alamat email yang valid, misalnya nama@perusahaan.co.id.'; },
    phone: function (v) { var d = v.replace(/\D/g, ''); return d.length >= 9 && d.length <= 15 ? '' : 'Masukkan nomor telepon yang valid, minimal 9 digit.'; },
    workplace: function (v) { return v ? '' : 'Pilih jenis tempat kerja.'; },
    service: function (v) { return v ? '' : 'Pilih layanan yang dibutuhkan.'; },
    time: function (v) { return v ? '' : 'Pilih waktu yang nyaman.'; }
  };
  function validateField(el) {
    var rule = rules[el.name];
    if (!rule || !el.required) return true;
    var msg = rule(el.value);
    var err = document.getElementById(el.getAttribute('aria-describedby'));
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg;
    return !msg;
  }
  function resetForm(form) {
    form.reset();
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
    $$('.error', form).forEach(function (el) { el.textContent = ''; });
    var status = $('.form-status', form);
    status.textContent = ''; status.className = 'form-status';
  }

  function wireForm(form, successText) {
    if (!form) return;
    var btn = $('button[type="submit"]', form);
    var btnText = $('.btn-text', btn);
    var defaultText = btnText.textContent;
    var status = $('.form-status', form);

    $$('input, select', form).forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value) validateField(el); });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') validateField(el); });
      el.addEventListener('change', function () { if (el.getAttribute('aria-invalid') === 'true') validateField(el); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = ''; status.className = 'form-status';
      var firstBad = null;
      $$('input[required], select[required]', form).forEach(function (el) { if (!validateField(el) && !firstBad) firstBad = el; });
      if (firstBad) {
        status.className = 'form-status is-error';
        status.textContent = 'Beberapa kolom belum lengkap. Periksa pesan di bawah kolom yang ditandai.';
        firstBad.focus();
        return;
      }

      // Status memuat
      btn.disabled = true; btn.classList.add('is-loading'); btnText.textContent = 'Mengirim...';

      // TODO: hubungkan ke endpoint formulir PT YODE (email, CRM, atau WhatsApp API).
      // Saat ini pengiriman disimulasikan supaya status sukses dan gagal bisa ditinjau.
      setTimeout(function () {
        btn.disabled = false; btn.classList.remove('is-loading'); btnText.textContent = defaultText;
        if (!navigator.onLine) {
          status.className = 'form-status is-error';
          status.textContent = 'Permintaan belum terkirim karena koneksi terputus. Periksa internet Anda lalu coba lagi.';
          return;
        }
        var name = $('[name="name"]', form).value.trim().split(' ')[0];
        status.className = 'form-status is-success';
        status.textContent = 'Terima kasih, ' + name + '. ' + successText;
        $$('input, select, textarea', form).forEach(function (el) { el.value = ''; el.removeAttribute('aria-invalid'); });
      }, 900);
    });
  }
  wireForm(document.getElementById('consult-form'), 'Permintaan konsultasi Anda sudah kami terima. Tim kami akan menghubungi Anda melalui email atau telepon.');
  wireForm(document.getElementById('contact-form'), 'Pesan Anda sudah kami terima. Tim kami akan menghubungi Anda melalui email atau telepon pada hari kerja.');
  wireForm(document.getElementById('qc-form'), 'Jadwal panggilan Anda sudah kami terima. Tim kami akan menelepon pada waktu yang Anda pilih.');

  // Halaman Kontak: layanan dan sektor bisa terisi otomatis dari tautan (?layanan=slug&sektor=medical)
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var svc = params.get('layanan'), sec = params.get('sektor');
    var svcSel = document.getElementById('k-service'), secSel = document.getElementById('k-workplace');
    if (svc && svcSel.querySelector('option[value="' + CSS.escape(svc) + '"]')) svcSel.value = svc;
    if (sec && secSel.querySelector('option[value="' + CSS.escape(sec) + '"]')) secSel.value = sec;
  }

  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Foto panel Workplaces yang tersembunyi dimuat setelah halaman selesai, supaya tidak ada jeda saat tab diganti
  window.addEventListener('load', function () {
    $$('.wp-panel[hidden] img[loading="lazy"]').forEach(function (img) { img.loading = 'eager'; });
  });

  /* ---------- Produk: filter bentuk layanan + sektor, status tersimpan di URL ---------- */
  var catalog = $('[data-product-filter]');
  if (catalog) {
    var rows = $$('.p-row', catalog);
    var groups = $$('.p-group', catalog);
    var typeInputs = $$('input[name="tipe"]');
    var sectorSel = document.getElementById('f-sector');
    var countEl = $('[data-result-count]');
    var empty = $('[data-empty]');
    var sectorNames = {};
    $$('option', sectorSel).forEach(function (o) { sectorNames[o.value] = o.textContent; });

    function applyProducts(push) {
      var type = (typeInputs.filter(function (i) { return i.checked; })[0] || {}).value || 'semua';
      var sector = sectorSel.value;
      var n = 0;
      rows.forEach(function (r) {
        var show = (type === 'semua' || r.dataset.type === type) && (!sector || r.dataset.sectors.split(' ').indexOf(sector) > -1);
        r.hidden = !show; if (show) n++;
      });
      groups.forEach(function (g) {
        var visible = $$('.p-row:not([hidden])', g).length;
        g.hidden = visible === 0;
        var c = $('.count', g); if (c) c.textContent = visible + ' layanan';
      });
      empty.hidden = n > 0;
      countEl.textContent = 'Menampilkan ' + n + ' dari ' + rows.length + ' layanan' + (sector ? ' untuk sektor ' + sectorNames[sector] : '') + '.';
      if (push) {
        var q = new URLSearchParams();
        if (type !== 'semua') q.set('tipe', type);
        if (sector) q.set('sektor', sector);
        history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
      }
    }
    var t0 = params.get('tipe'), s0 = params.get('sektor');
    typeInputs.forEach(function (i) { if (i.value === t0) i.checked = true; });
    if (s0 && sectorSel.querySelector('option[value="' + CSS.escape(s0) + '"]')) sectorSel.value = s0;
    typeInputs.forEach(function (i) { i.addEventListener('change', function () { applyProducts(true); }); });
    sectorSel.addEventListener('change', function () { applyProducts(true); });
    $$('[data-reset]').forEach(function (b) {
      b.addEventListener('click', function () {
        typeInputs[0].checked = true; sectorSel.value = ''; applyProducts(true); typeInputs[0].focus();
      });
    });
    applyProducts(false);
  }

  /* ---------- Teks pencarian: huruf kecil, tanpa aksen ---------- */
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function wireSearch(input, onChange) {
    var clear = input.parentNode.querySelector('.clear');
    var sync = function () { if (clear) clear.hidden = !input.value; onChange(norm(input.value.trim())); };
    input.addEventListener('input', sync);
    if (clear) clear.addEventListener('click', function () { input.value = ''; sync(); input.focus(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape' && input.value) { input.value = ''; sync(); } });
    return sync;
  }

  /* ---------- Artikel: filter kategori + pencarian judul/ringkasan ---------- */
  var arRoot = $('[data-article-filter]');
  if (arRoot) {
    var items = $$('[data-article]');
    var catInputs = $$('input[name="kategori"]');
    var arSearch = document.getElementById('ar-search');
    var arCount = $('[data-result-count]');
    var arEmpty = $('[data-empty]');
    var query = '';
    function applyArticles() {
      var cat = (catInputs.filter(function (i) { return i.checked; })[0] || {}).value || 'semua';
      var n = 0;
      items.forEach(function (el) {
        var show = (cat === 'semua' || el.dataset.cat === cat) && (!query || norm(el.dataset.text).indexOf(query) > -1);
        el.hidden = !show; if (show) n++;
      });
      arEmpty.hidden = n > 0;
      $$('[data-empty-query]').forEach(function (q) { q.textContent = arSearch.value.trim() ? '"' + arSearch.value.trim() + '"' : 'kategori ini'; });
      arCount.textContent = n === items.length ? 'Menampilkan semua ' + n + ' artikel.' : 'Menampilkan ' + n + ' dari ' + items.length + ' artikel.';
    }
    catInputs.forEach(function (i) { i.addEventListener('change', applyArticles); });
    wireSearch(arSearch, function (q) { query = q; applyArticles(); });
    $$('[data-reset]').forEach(function (b) {
      b.addEventListener('click', function () { arSearch.value = ''; query = ''; catInputs[0].checked = true; arSearch.parentNode.querySelector('.clear').hidden = true; applyArticles(); arSearch.focus(); });
    });
    applyArticles();
  }

  /* ---------- FAQ: pencarian pertanyaan & jawaban ---------- */
  var faqSearch = document.getElementById('faq-search');
  if (faqSearch) {
    var qs = $$('.faq-group details');
    var fGroups = $$('.faq-group');
    var fEmpty = $('[data-empty]');
    var fCount = $('[data-result-count]');
    wireSearch(faqSearch, function (q) {
      var n = 0;
      qs.forEach(function (d) { var show = !q || norm(d.textContent).indexOf(q) > -1; d.hidden = !show; if (show) n++; });
      fGroups.forEach(function (g) {
        var count = $$('details:not([hidden])', g).length;
        g.hidden = count === 0;
        var link = $('.faq-nav a[href="#' + g.id + '"]');
        if (link) { link.parentNode.hidden = count === 0; $('.n', link).textContent = count; }
      });
      fEmpty.hidden = n > 0;
      $$('[data-empty-query]').forEach(function (el) { el.textContent = '"' + faqSearch.value.trim() + '"'; });
      fCount.textContent = q ? n + ' pertanyaan cocok dengan pencarian Anda.' : '';
    });
    $$('[data-reset]').forEach(function (b) {
      b.addEventListener('click', function () { faqSearch.value = ''; faqSearch.dispatchEvent(new Event('input')); faqSearch.focus(); });
    });
    // Buka pertanyaan yang ditautkan langsung (misalnya /faq/#biaya)
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t && t.tagName === 'DETAILS') t.open = true; }
  }

  /* ---------- Penanda posisi baca: daftar isi artikel & navigasi kategori FAQ ----------
     Bagian aktif = judul terakhir yang sudah melewati sepertiga atas layar (atau yang pertama). */
  $$('[data-spy]').forEach(function (nav) {
    var navLinks = $$('a[href^="#"]', nav);
    var pairs = navLinks.map(function (a) { return { a: a, t: document.getElementById(a.getAttribute('href').slice(1)) }; }).filter(function (x) { return x.t; });
    if (!pairs.length) return;
    var current = null, ticking = false;
    function update() {
      ticking = false;
      var line = window.innerHeight * 0.33, active = pairs[0];
      pairs.forEach(function (x) { if (x.t.offsetParent !== null && x.t.getBoundingClientRect().top <= line) active = x; });
      if (active === current) return;
      current = active;
      pairs.forEach(function (x) { if (x === active) x.a.setAttribute('aria-current', 'location'); else x.a.removeAttribute('aria-current'); });
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- Salin tautan artikel ---------- */
  $$('[data-copy-link]').forEach(function (btn) {
    var label = $('.btn-text', btn), original = label.textContent, timer;
    btn.addEventListener('click', function () {
      var done = function (ok) {
        btn.dataset.state = ok ? 'done' : 'fail';
        label.textContent = ok ? 'Tautan disalin' : 'Salin dari bilah alamat';
        clearTimeout(timer);
        timer = setTimeout(function () { btn.dataset.state = ''; label.textContent = original; }, 2400);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(location.href).then(function () { done(true); }, function () { done(false); });
      else done(false);
    });
  });
})();
