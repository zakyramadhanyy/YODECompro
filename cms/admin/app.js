// Antarmuka CMS PT YODE. Tanpa framework: membaca peta konten dari schema.js,
// menampilkan form per section, menyimpan draf ke server, dan menampilkan preview website.
import { NAV, PAGES, formatDate } from './schema.js';

/* ======================= Utilitas ======================= */
const $ = (s, r = document) => r.querySelector(s);
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style') el.style.cssText = v;
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  return el;
}
// replaceChildren/append mengubah null menjadi teks "null": saring dulu.
const fill = (el, ...kids) => el.replaceChildren(...kids.flat(Infinity).filter((k) => k != null && k !== false));
const clone = (o) => JSON.parse(JSON.stringify(o));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function getPath(obj, path) {
  return String(path).split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}
function setPath(obj, path, val) {
  const keys = String(path).split('.');
  let o = obj;
  keys.slice(0, -1).forEach((k, i) => {
    if (o[k] == null || typeof o[k] !== 'object') o[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
    o = o[k];
  });
  o[keys[keys.length - 1]] = val;
}
const slugify = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' dan ')
  .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 70).replace(/-$/, '');
const pad = (n) => String(n).padStart(2, '0');

const ICONS = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  page: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  building: '<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};
const icon = (name, size = 18) => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('width', size); s.setAttribute('height', size); s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2');
  s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
  s.innerHTML = ICONS[name] || '';
  return s;
};
const tool = (name, label, onclick, opts = {}) => h('button', { class: `icon-btn${opts.danger ? ' danger' : ''}`, type: 'button', title: label, 'aria-label': label, disabled: opts.disabled, onclick }, icon(name, 17));

// URL gambar untuk thumbnail: ID Unsplash, URL lengkap, atau file unggahan (/assets/uploads/...)
function thumbUrl(image, w = 480) {
  const src = image && image.src;
  if (!src) return '';
  if (/^\d{9,}-[0-9a-f]{6,}$/.test(src)) return `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${w}&q=60`;
  return src;
}

/* ======================= Data & server ======================= */
const state = {
  docs: {},
  changed: [],
  device: localStorage.getItem('cms-device') || 'desktop',
  edit: null, // { kind: 'page'|'item', doc, work, base, route }
  config: { mode: 'local' },
  rev: null, // commit draf terbaru (CMS online), dipakai agar preview selalu menampilkan simpanan terakhir
};
const DOC_LABEL = {
  site: 'Info perusahaan & kontak', sectors: 'Sektor tempat kerja', home: 'Beranda', about: 'Tentang Kami',
  'services-page': 'Halaman Layanan', services: 'Daftar layanan', articles: 'Artikel (halaman dan daftar)', faq: 'FAQ', contact: 'Kontak',
};

async function api(path, opts = {}) {
  const res = await fetch(path, { credentials: 'same-origin', ...opts });
  let data = {};
  try { data = await res.json(); } catch { /* kosong */ }
  if (res.status === 401 && data.login) { showLogin('Sesi Anda berakhir. Silakan masuk lagi.'); throw new Error(data.error); }
  if (!res.ok) throw new Error(data.error || `Gagal (${res.status})`);
  if (data.rev) state.rev = data.rev;
  return data;
}
async function loadAll() {
  const data = await api('/api/content');
  state.docs = data.docs;
  state.changed = data.changed;
}
const online = () => state.config.mode === 'online';
const demo = () => state.config.mode === 'demo';

// Foto besar dikecilkan di browser sebelum diunggah: lebih cepat dimuat di website, dan muat dalam batas unggahan.
async function shrinkImage(file, maxSide = 2400) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  let bmp;
  try { bmp = await createImageBitmap(file); } catch { return file; }
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  if (scale === 1 && file.size <= 1.5 * 1024 * 1024) { bmp.close(); return file; }
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bmp.width * scale); canvas.height = Math.round(bmp.height * scale);
  canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
  bmp.close();
  const type = file.type === 'image/png' ? 'image/webp' : file.type; // PNG foto jauh lebih kecil sebagai WebP
  const out = await new Promise((r) => canvas.toBlob(r, type, 0.85));
  return out && out.size < file.size ? new File([out], file.name, { type: out.type }) : file;
}

/* ======================= Masuk (khusus CMS online) ======================= */
function showLogin(message) {
  if ($('#login')) return;
  const input = h('input', { class: 'input', type: 'password', id: 'login-pass', autocomplete: 'current-password', required: true });
  const err = h('p', { class: 'login-err', role: 'alert', text: message || '' });
  const btn = h('button', { class: 'btn btn-primary', type: 'submit' }, 'Masuk');
  const form = h('form', { class: 'login-card', onsubmit: async (e) => {
    e.preventDefault();
    btn.disabled = true; err.textContent = '';
    try {
      const res = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: input.value }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Gagal masuk.');
      location.reload();
    } catch (ex) { err.textContent = ex.message; btn.disabled = false; input.select(); }
  } },
    h('img', { src: '/assets/logo-yode-mark.png', alt: '', width: 44, height: 50 }),
    h('h1', { text: 'Masuk ke CMS PT YODE' }),
    h('p', { class: 'muted', text: 'Kelola isi website PT YODE. Masukkan password admin.' }),
    h('label', { class: 'field-label', for: 'login-pass', text: 'Password' }), input, err, btn);
  document.body.append(h('div', { class: 'login', id: 'login' }, form));
  setTimeout(() => input.focus(), 30);
}
async function logout() {
  await fetch('/api/logout', { method: 'POST' }).catch(() => {});
  location.reload();
}

// Rapikan data sebelum disimpan: ID untuk pertanyaan FAQ dan bagian artikel dibuat otomatis.
function normalize(name, doc) {
  const unique = (base, used) => { let id = base || 'item'; let n = 2; while (used.has(id)) id = `${base}-${n++}`; used.add(id); return id; };
  if (name === 'faq') {
    const used = new Set();
    doc.groups.forEach((g) => g.items.forEach((f) => { f.id = unique(f.id || slugify(f.q).split('-').slice(0, 4).join('-'), used); }));
  }
  if (name === 'articles') {
    doc.items.forEach((a) => {
      const used = new Set();
      (a.sections || []).forEach((s) => { s.id = unique(s.id || slugify(s.title).split('-').slice(0, 4).join('-'), used); });
    });
  }
  if (name === 'services') {
    doc.items.forEach((x) => {
      x.related = (x.related || []).filter((s) => s !== x.slug);
      if (x.heroImage && !x.heroImage.src) x.heroImage = null;
      if (x.galleryType === 'beforeAfter' && !x.beforeAfter) x.beforeAfter = { before: { image: { src: '', alt: '', pos: '' }, caption: '', note: '' }, after: { image: { src: '', alt: '', pos: '' }, caption: '', note: '' } };
    });
  }
  return doc;
}
async function saveDoc(name, doc) {
  const data = demo()
    ? await api('/api/demo/save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, docs: { ...state.docs, [name]: normalize(name, clone(doc)) } }) })
    : await api(`/api/content/${name}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(normalize(name, doc)) });
  state.docs[name] = clone(doc);
  state.changed = data.changed;
  renderChrome();
}

/* ======================= Toast & modal ======================= */
function toast(msg, kind = 'ok') {
  const t = h('div', { class: `toast ${kind}`, role: 'status' }, icon(kind === 'ok' ? 'check' : 'info'), h('span', { text: msg }));
  $('#toasts').append(t);
  setTimeout(() => t.remove(), kind === 'ok' ? 3800 : 7000);
}
function modal({ title, desc, body, actions, small }) {
  return new Promise((resolve) => {
    const root = $('#modal-root');
    const prevFocus = document.activeElement;
    const close = (v) => { back.remove(); document.removeEventListener('keydown', onKey); if (prevFocus) prevFocus.focus(); resolve(v); };
    const onKey = (e) => { if (e.key === 'Escape') close(null); };
    const box = h('div', { class: `modal${small ? ' small' : ''}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
      h('header', {}, h('div', {}, h('h2', { text: title }), desc ? h('p', { text: desc }) : null), tool('close', 'Tutup', () => close(null))),
      body ? h('div', { class: 'm-body' }, body) : null,
      h('footer', {}, actions.map((a) => h('button', { class: `btn ${a.class || 'btn-quiet'}`, type: 'button', onclick: async () => {
        if (a.validate && !a.validate()) return;
        close(a.value);
      } }, a.label))));
    const back = h('div', { class: 'modal-back', onmousedown: (e) => { if (e.target === back) close(null); } }, box);
    root.append(back);
    document.addEventListener('keydown', onKey);
    setTimeout(() => { const f = box.querySelector('input, textarea, select, [contenteditable]') || box.querySelector('footer .btn:last-child'); if (f) f.focus(); }, 30);
  });
}
const confirmBox = (title, desc, okLabel = 'Ya, lanjutkan', danger = false) =>
  modal({ title, desc, small: true, actions: [{ label: 'Batal', value: false }, { label: okLabel, value: true, class: danger ? 'btn-danger' : 'btn-primary' }] });

/* ======================= Konteks pilihan (dropdown) ======================= */
function ctx() {
  const sp = state.docs['services-page'];
  const services = state.docs.services.items;
  const sectors = state.docs.sectors.items;
  return {
    types: { tenaga: sp.types.tenaga.short, deep: sp.types.deep.short },
    sectorName: Object.fromEntries(sectors.map((s) => [s.key, s.name])),
    options(kind, self) {
      if (Array.isArray(kind)) return kind;
      const svc = services.map((x) => ({ value: x.slug, label: x.title + (x.status === 'draft' ? ' (draf)' : '') }));
      if (kind === 'services') return svc;
      if (kind === 'services-other') return svc.filter((o) => !self || o.value !== self.slug);
      if (kind === 'services-optional') return [{ value: '', label: 'Tidak ada (tampilkan ajakan ke daftar layanan)' }, ...svc];
      if (kind === 'sectors') return sectors.map((s) => ({ value: s.key, label: s.name }));
      if (kind === 'types') return [{ value: 'tenaga', label: sp.types.tenaga.name }, { value: 'deep', label: sp.types.deep.name }];
      if (kind === 'faq') return state.docs.faq.groups.flatMap((g) => g.items.filter((f) => f.id).map((f) => ({ value: f.id, label: `${f.q}`, group: g.title })));
      if (kind === 'categories') return [...new Set(state.docs.articles.items.map((a) => a.category).filter(Boolean))].map((c) => ({ value: c, label: c }));
      return [];
    },
  };
}

/* ======================= Form fields ======================= */
// Membuat form dari daftar field. target = objek yang diedit (dokumen atau item).
// env: { onChange, rerender, persist, validators, self }
function renderFields(fields, target, env) {
  const wrap = h('div', { class: 'form' });
  for (const f of fields) {
    if (f.showIf && !f.showIf(target)) continue;
    const el = renderField(f, target, env);
    if (el) wrap.append(el);
  }
  return wrap;
}

function fieldShell(f, control, extra) {
  const id = `f-${Math.random().toString(36).slice(2, 9)}`;
  if (control && control.matches && control.matches('input, textarea, select')) control.id = id;
  const count = f.max && control && control.matches && control.matches('input, textarea') ? h('span', { class: 'count' }) : null;
  const update = () => {
    if (!count) return;
    const n = control.value.length;
    count.textContent = `${n}/${f.max}`;
    count.classList.toggle('over', n > f.max);
  };
  if (count) { control.addEventListener('input', update); update(); }
  return h('div', { class: 'field' },
    h('label', { for: control && control.id ? id : null, class: 'field-label' }, f.label, f.required ? h('span', { class: 'req', 'aria-hidden': 'true', text: '*' }) : null, count),
    f.help ? h('p', { class: 'help', text: f.help }) : null,
    control, extra);
}

function renderField(f, target, env) {
  const C = ctx();
  const val = f.key ? getPath(target, f.key) : undefined;
  const set = (v) => { setPath(target, f.key, v); env.onChange(); };

  switch (f.type) {
    case 'heading':
      return h('h3', { class: 'subhead', text: f.label });
    case 'note':
      return h('div', { class: 'note' }, icon('info'), h('p', {}, f.text, ' ', f.link ? h('a', { class: 'btn-link', href: `#/${PAGES[f.link.to].type === 'collection' ? 'coll' : 'page'}/${f.link.to}` }, f.link.label) : null));
    case 'text': case 'textarea': {
      const input = f.type === 'text'
        ? h('input', { class: 'input', type: 'text', value: val ?? '' })
        : h('textarea', { class: 'textarea', rows: f.rows || 3 }, val ?? '');
      if (f.suggest) {
        const listId = `dl-${Math.random().toString(36).slice(2, 8)}`;
        input.setAttribute('list', listId);
        const dl = h('datalist', { id: listId }, C.options(f.suggest).map((o) => h('option', { value: o.value })));
        input.addEventListener('input', () => set(input.value));
        const shell = fieldShell(f, input, dl);
        if (f.required) env.validators.push(() => check(input, f));
        return shell;
      }
      input.addEventListener('input', () => { set(input.value); input.classList.remove('invalid'); });
      if (f.type === 'textarea') {
        // Tinggi kotak mengikuti isi agar seluruh teks terlihat tanpa scroll di dalam kotak.
        const fit = () => { if (!input.isConnected) return; input.style.height = 'auto'; input.style.height = `${input.scrollHeight + 2}px`; };
        input.addEventListener('input', fit);
        requestAnimationFrame(fit);
        document.fonts?.ready.then(fit);
        let lastW = 0;
        new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w !== lastW) { lastW = w; fit(); } }).observe(input);
      }
      if (f.required) env.validators.push(() => check(input, f));
      return fieldShell(f, input);
    }
    case 'number': {
      const input = h('input', { class: 'input', type: 'number', min: 0, step: 1, value: val ?? 0, style: 'max-width:180px' });
      input.addEventListener('input', () => set(input.value === '' ? 0 : Number(input.value)));
      return fieldShell(f, input);
    }
    case 'date': {
      const input = h('input', { class: 'input', type: 'date', value: val || '', style: 'max-width:220px' });
      input.addEventListener('input', () => set(input.value));
      env.validators.push(() => check(input, { ...f, label: f.label }));
      return fieldShell(f, input);
    }
    case 'slug': {
      const input = h('input', { class: 'input', type: 'text', value: val || '', spellcheck: 'false' });
      const fix = () => { input.value = slugify(input.value); set(input.value); };
      input.addEventListener('input', () => { set(input.value); input.classList.remove('invalid'); env.slugTouched = true; });
      input.addEventListener('blur', fix);
      const gen = h('button', { class: 'btn btn-quiet btn-sm', type: 'button', onclick: () => { input.value = slugify(getPath(target, f.from)); set(input.value); } }, 'Buat dari judul');
      env.slugInput = input;
      env.validators.push(() => {
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(input.value)) { input.classList.add('invalid'); return `${f.label} wajib diisi dengan huruf kecil, angka, dan tanda hubung.`; }
        return null;
      });
      return fieldShell(f, h('div', { class: 'row-inline' }, input, gen));
    }
    case 'toggle': {
      const input = h('input', { type: 'checkbox', checked: val !== false });
      input.addEventListener('change', () => set(input.checked));
      return h('div', { class: 'field' }, h('label', { class: 'switch' }, input, h('span', { class: 'track' }), h('span', { text: f.label })), f.help ? h('p', { class: 'help', text: f.help }) : null);
    }
    case 'status': {
      const seg = h('div', { class: 'seg', role: 'group', 'aria-label': f.label });
      const opts = [['published', 'Tayang'], ['draft', 'Draf']];
      const paint = () => seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === (getPath(target, f.key) || 'published'))));
      opts.forEach(([v, l]) => seg.append(h('button', { type: 'button', 'data-v': v, class: v === 'published' ? 'live' : '', onclick: () => { set(v); paint(); } }, l)));
      paint();
      return h('div', { class: 'field' }, h('span', { class: 'field-label', text: f.label }), h('p', { class: 'help', text: 'Draf tidak tampil di website, tetapi tetap bisa dilihat di preview.' }), seg);
    }
    case 'select': {
      const opts = C.options(f.options, target);
      const sel = h('select', { class: 'select' }, opts.map((o) => h('option', { value: o.value, selected: (val ?? '') === o.value }, o.label)));
      sel.addEventListener('change', () => { set(sel.value); env.rerender(); });
      return fieldShell(f, sel);
    }
    case 'multiselect': {
      const cur = new Set(Array.isArray(val) ? val : []);
      const opts = C.options(f.options, env.self || target);
      const box = h('div', { class: 'chips', role: 'group', 'aria-label': f.label });
      let lastGroup = null;
      opts.forEach((o) => {
        if (o.group && o.group !== lastGroup) { lastGroup = o.group; box.append(h('div', { class: 'help', style: 'flex-basis:100%;margin-top:4px', text: o.group })); }
        const cb = h('input', { type: 'checkbox', checked: cur.has(o.value) });
        cb.addEventListener('change', () => {
          const now = new Set(Array.isArray(getPath(target, f.key)) ? getPath(target, f.key) : []);
          cb.checked ? now.add(o.value) : now.delete(o.value);
          // pertahankan urutan sesuai daftar pilihan
          set(opts.map((x) => x.value).filter((v) => now.has(v)));
        });
        box.append(h('label', { class: 'chip' }, cb, h('span', { text: o.label })));
      });
      return h('div', { class: 'field' }, h('span', { class: 'field-label', text: f.label }), f.help ? h('p', { class: 'help', text: f.help }) : null, box);
    }
    case 'image':
      return imageField(f, target, env);
    case 'richtext':
      return richField(f, target, env);
    case 'list':
      return listField(f, target, env);
    case 'items':
      return itemsField(f, target, env);
    default:
      return null;
  }
}
function check(input, f) {
  if (!String(input.value || '').trim()) { input.classList.add('invalid'); return `${f.label} wajib diisi.`; }
  return null;
}

/* ---------- Gambar ---------- */
const POS = [['', 'Tengah'], ['50% 0%', 'Atas'], ['50% 100%', 'Bawah'], ['0% 50%', 'Kiri'], ['100% 50%', 'Kanan']];
function imageField(f, target, env) {
  const get = () => getPath(target, f.key);
  const ensure = () => { if (!get()) setPath(target, f.key, { src: '', alt: '', pos: '' }); return get(); };
  const wrap = h('div', { class: 'field' });
  const draw = () => {
    const img = get();
    const has = img && img.src;
    const thumb = h('div', { class: 'img-thumb' }, has ? h('img', { src: thumbUrl(img), alt: '' }) : h('span', { text: f.optional ? 'Tidak ada foto khusus' : 'Belum ada foto' }));
    const file = h('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', class: 'visually-hidden' });
    file.addEventListener('change', async () => {
      const fl = file.files[0]; if (!fl) return;
      try {
        toast('Mengunggah foto...');
        const up = await shrinkImage(fl);
        if (up.size > 4.3 * 1024 * 1024) throw new Error('Foto terlalu besar. Gunakan foto di bawah 4 MB.');
        const r = await api(`/api/upload?name=${encodeURIComponent(fl.name)}`, { method: 'POST', headers: { 'Content-Type': up.type }, body: up });
        ensure().src = r.src; env.onChange(); draw();
        toast('Foto terunggah. Jangan lupa simpan perubahan.');
      } catch (e) { toast(e.message, 'err'); }
    });
    const urlRow = h('div', { class: 'row-inline', hidden: true });
    const urlInput = h('input', { class: 'input', type: 'text', placeholder: 'https://... atau ID foto Unsplash' });
    urlRow.append(urlInput, h('button', { class: 'btn btn-quiet btn-sm', type: 'button', onclick: () => { ensure().src = urlInput.value.trim(); env.onChange(); draw(); } }, 'Pakai'));
    const alt = h('input', { class: 'input', type: 'text', value: (img && img.alt) || '', placeholder: 'Contoh: Petugas mengepel lantai lobi kantor' });
    alt.addEventListener('input', () => { ensure().alt = alt.value; env.onChange(); });
    const posSel = h('select', { class: 'select' });
    const curPos = (img && img.pos) || '';
    const list = POS.some(([v]) => v === curPos) ? POS : [...POS, [curPos, `Kustom (${curPos})`]];
    list.forEach(([v, l]) => posSel.append(h('option', { value: v, selected: v === curPos }, l)));
    posSel.addEventListener('change', () => { ensure().pos = posSel.value; env.onChange(); });
    const side = h('div', { class: 'img-side' },
      h('div', { class: 'img-actions' },
        h('label', { class: 'btn btn-quiet btn-sm', role: 'button', tabindex: 0, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); file.click(); } } }, 'Unggah foto', file),
        h('button', { class: 'btn btn-quiet btn-sm', type: 'button', onclick: () => pickUpload((src) => { ensure().src = src; env.onChange(); draw(); }) }, 'Pilih dari unggahan'),
        h('button', { class: 'btn-link', type: 'button', onclick: () => { urlRow.hidden = !urlRow.hidden; if (!urlRow.hidden) urlInput.focus(); } }, 'Pakai tautan'),
        has && f.optional ? h('button', { class: 'btn-link', type: 'button', onclick: () => { setPath(target, f.key, null); env.onChange(); draw(); } }, 'Hapus foto') : null),
      urlRow,
      has ? h('p', { class: 'img-src', title: img.src, text: `Sumber: ${img.src}` }) : null,
      has ? h('div', { class: 'mini' }, h('label', { text: 'Teks alternatif (untuk pembaca layar dan SEO)' }), alt) : null,
      has ? h('div', { class: 'mini' }, h('label', { text: 'Bagian foto yang diutamakan saat dipotong' }), posSel) : null);
    fill(wrap,
      h('span', { class: 'field-label', text: f.label }),
      f.help ? h('p', { class: 'help', text: f.help }) : null,
      h('div', { class: 'img-field' }, thumb, side));
  };
  draw();
  return wrap;
}
async function pickUpload(onPick) {
  let files = [];
  try { files = (await api('/api/uploads')).files; } catch (e) { toast(e.message, 'err'); return; }
  let chosen = null;
  const grid = h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px' });
  if (!files.length) grid.append(h('p', { class: 'muted', text: 'Belum ada foto yang diunggah. Gunakan tombol "Unggah foto".' }));
  files.forEach((src) => {
    const b = h('button', { type: 'button', style: 'padding:0;border:2px solid transparent;border-radius:10px;overflow:hidden;cursor:pointer;aspect-ratio:4/3;background:#eee', onclick: () => {
      chosen = src; grid.querySelectorAll('button').forEach((x) => { x.style.borderColor = 'transparent'; }); b.style.borderColor = 'var(--green-600)';
    } }, h('img', { src, alt: '', style: 'width:100%;height:100%;object-fit:cover;display:block' }));
    grid.append(b);
  });
  const ok = await modal({ title: 'Pilih foto dari unggahan', desc: 'Foto yang pernah diunggah lewat CMS.', body: grid, actions: [{ label: 'Batal', value: false }, { label: 'Pakai foto ini', value: true, class: 'btn-primary' }] });
  if (ok && chosen) onPick(chosen);
}

/* ---------- Teks kaya (isi artikel, jawaban FAQ) ---------- */
function sanitize(html, simple) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  const allowed = simple ? ['STRONG', 'B', 'EM', 'I', 'A', 'BR', 'SPAN'] : ['P', 'BR', 'STRONG', 'B', 'EM', 'I', 'UL', 'OL', 'LI', 'A', 'DIV', 'SPAN'];
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 8) { n.remove(); return; }
      if (n.nodeType !== 1) return;
      walk(n);
      const tag = n.tagName;
      if (!allowed.includes(tag)) {
        if (simple && (tag === 'P' || tag === 'DIV')) n.after(document.createTextNode(' '));
        n.replaceWith(...n.childNodes); return;
      }
      if (tag === 'B' || tag === 'I') { const r = document.createElement(tag === 'B' ? 'strong' : 'em'); r.append(...n.childNodes); n.replaceWith(r); return; }
      const keep = {};
      if (tag === 'A' && n.getAttribute('href')) keep.href = n.getAttribute('href');
      if (tag === 'DIV' && n.classList.contains('callout')) keep.class = 'callout';
      if (tag === 'SPAN' && n.classList.contains('fill')) keep.class = 'fill';
      [...n.attributes].forEach((a) => n.removeAttribute(a.name));
      Object.entries(keep).forEach(([k, v]) => n.setAttribute(k, v));
      if (tag === 'DIV' && !keep.class) { const p = document.createElement('p'); p.append(...n.childNodes); n.replaceWith(p); }
      if (tag === 'SPAN' && !keep.class) n.replaceWith(...n.childNodes);
    });
  };
  walk(tpl.content);
  let out = tpl.innerHTML.replace(/ /g, ' ').replace(/<p>\s*(<br>)?\s*<\/p>/g, '').trim();
  if (simple) out = out.replace(/\s+/g, ' ').replace(/(<br>\s*)+$/g, '').trim();
  return out;
}
function richField(f, target, env) {
  const simple = !!f.simple;
  const body = h('div', { class: `rte-body${simple ? ' simple' : ''}`, contenteditable: 'true', role: 'textbox', 'aria-multiline': String(!simple), 'aria-label': f.label });
  body.innerHTML = getPath(target, f.key) || '';
  const sync = () => { setPath(target, f.key, sanitize(body.innerHTML, simple)); env.onChange(); };
  body.addEventListener('input', sync);
  body.addEventListener('paste', (e) => { e.preventDefault(); const t = (e.clipboardData || window.clipboardData).getData('text/plain'); document.execCommand('insertText', false, t); });
  if (simple) body.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
  const cmd = (c, v) => () => { body.focus(); document.execCommand(c, false, v); sync(); };
  const link = () => {
    body.focus();
    const url = window.prompt('Alamat tautan (misalnya ../contact/ atau https://...)', 'https://');
    if (url) { document.execCommand('createLink', false, url); sync(); }
  };
  const callout = () => {
    body.focus();
    const sel = window.getSelection();
    const text = sel && sel.toString() ? sel.toString() : 'Tulis kalimat sorotan di sini.';
    document.execCommand('insertHTML', false, `<div class="callout">${text.replace(/[<>&]/g, '')}</div><p><br></p>`);
    sync();
  };
  const btn = (label, title, fn) => h('button', { type: 'button', title, 'aria-label': title, onmousedown: (e) => e.preventDefault(), onclick: fn }, label);
  const bar = h('div', { class: 'rte-bar' },
    btn('B', 'Huruf tebal', cmd('bold')),
    simple ? null : btn('I', 'Huruf miring', cmd('italic')),
    simple ? null : h('span', { class: 'sep' }),
    simple ? null : btn('• Daftar', 'Daftar poin', cmd('insertUnorderedList')),
    simple ? null : btn('1. Daftar', 'Daftar bernomor', cmd('insertOrderedList')),
    h('span', { class: 'sep' }),
    btn('Tautan', 'Tambah tautan', link),
    btn('Hapus tautan', 'Hapus tautan', cmd('unlink')),
    simple ? null : btn('Kotak sorotan', 'Kotak sorotan hijau', callout),
    btn('Bersihkan', 'Hapus format', cmd('removeFormat')));
  return h('div', { class: 'field' }, h('span', { class: 'field-label', text: f.label }), f.help ? h('p', { class: 'help', text: f.help }) : null, h('div', { class: 'rte' }, bar, body));
}

/* ---------- Daftar teks ---------- */
function listField(f, target, env) {
  const wrap = h('div', { class: 'field' });
  const arr = () => { let a = getPath(target, f.key); if (!Array.isArray(a)) { a = []; setPath(target, f.key, a); } return a; };
  const draw = () => {
    const a = arr();
    const rows = a.map((v, i) => {
      const input = h('input', { class: 'input', type: 'text', value: v, 'aria-label': `${f.label} ${i + 1}` });
      input.addEventListener('input', () => { a[i] = input.value; env.onChange(); });
      return h('div', { class: 'list-row' }, h('span', { class: 'num', text: `${i + 1}.` }), input,
        h('div', { class: 'row-tools' },
          tool('up', 'Pindah ke atas', () => { [a[i - 1], a[i]] = [a[i], a[i - 1]]; env.onChange(); draw(); }, { disabled: i === 0 }),
          tool('down', 'Pindah ke bawah', () => { [a[i + 1], a[i]] = [a[i], a[i + 1]]; env.onChange(); draw(); }, { disabled: i === a.length - 1 }),
          tool('trash', 'Hapus baris', () => { a.splice(i, 1); env.onChange(); draw(); }, { danger: true })));
    });
    const add = h('button', { class: 'btn btn-quiet btn-sm add-btn', type: 'button', onclick: () => { a.push(''); env.onChange(); draw(); wrap.querySelector('.list-row:last-of-type input')?.focus(); } }, icon('plus', 16), f.addLabel || 'Tambah');
    fill(wrap, h('span', { class: 'field-label', text: f.label }), f.help ? h('p', { class: 'help', text: f.help }) : null,
      h('div', { class: 'list-field' }, rows.length ? rows : h('div', { class: 'empty-box', text: 'Belum ada isi.' }), add));
  };
  draw();
  return wrap;
}

/* ---------- Daftar item (objek) ---------- */
function itemsField(f, target, env) {
  const wrap = h('div', { class: 'field' });
  const arr = () => { let a = getPath(target, f.key); if (!Array.isArray(a)) { a = []; setPath(target, f.key, a); } return a; };
  const titleOf = (x, i) => (f.itemTitle ? f.itemTitle(x) : '') || `Item ${i + 1}`;
  const move = (i, d) => { const a = arr(); [a[i + d], a[i]] = [a[i], a[i + d]]; };

  const editModal = async (item, isNew) => {
    const work = clone(item);
    const localEnv = { onChange: () => {}, rerender: () => {}, validators: [], self: env.self };
    const holder = h('div');
    const draw = () => { localEnv.validators = []; holder.replaceChildren(renderFields(f.fields, work, { ...localEnv, rerender: draw })); };
    draw();
    const ok = await modal({
      title: isNew ? (f.addLabel || 'Tambah item') : `Edit ${f.label.toLowerCase()}`, desc: isNew ? 'Isi lalu tekan Simpan.' : titleOf(item, 0), body: holder,
      actions: [{ label: 'Batal', value: false }, { label: 'Simpan', value: true, class: 'btn-primary', validate: () => {
        const errs = localEnv.validators.map((v) => v()).filter(Boolean);
        if (errs.length) { toast(errs[0], 'err'); return false; }
        return true;
      } }],
    });
    return ok ? work : null;
  };

  const draw = () => {
    const a = arr();
    let list;
    if (f.inline) {
      list = a.map((x, i) => {
        const t = h('span', { class: 't', text: `${pad(i + 1)}  ${titleOf(x, i)}` });
        const sub = { ...env, onChange: () => { t.textContent = `${pad(i + 1)}  ${titleOf(x, i)}`; env.onChange(); } };
        return h('section', { class: 'item-card' },
          h('header', {}, t, f.fixed ? null : h('div', { class: 'row-tools' },
            tool('up', 'Pindah ke atas', () => { move(i, -1); env.onChange(); draw(); }, { disabled: i === 0 }),
            tool('down', 'Pindah ke bawah', () => { move(i, 1); env.onChange(); draw(); }, { disabled: i === a.length - 1 }),
            tool('trash', 'Hapus', async () => { if (await confirmBox('Hapus item ini?', `"${titleOf(x, i)}" akan dihapus dari daftar setelah Anda menyimpan perubahan.`, 'Hapus', true)) { a.splice(i, 1); env.onChange(); draw(); } }, { danger: true }))),
          h('div', { class: 'body' }, renderFields(f.fields, x, sub)));
      });
    } else {
      list = a.map((x, i) => h('div', { class: 'item-row' },
        f.itemImage ? h('span', { class: 'thumb' }, thumbUrl(f.itemImage(x)) ? h('img', { src: thumbUrl(f.itemImage(x)), alt: '' }) : null) : null,
        h('div', { class: 'tx' }, h('b', { text: titleOf(x, i) }), f.itemSub ? h('span', { text: f.itemSub(x) || '' }) : null),
        f.status ? h('span', { class: `pill ${x.status === 'draft' ? 'draft' : 'live'}`, text: x.status === 'draft' ? 'Draf' : 'Tayang' }) : null,
        h('div', { class: 'row-tools' },
          tool('up', 'Pindah ke atas', async () => { move(i, -1); draw(); await env.persist(); }, { disabled: i === 0 }),
          tool('down', 'Pindah ke bawah', async () => { move(i, 1); draw(); await env.persist(); }, { disabled: i === a.length - 1 }),
          tool('edit', 'Edit', async () => { const r = await editModal(x, false); if (r) { a[i] = r; draw(); await env.persist(`"${titleOf(r, i)}" disimpan.`); } }),
          f.fixed ? null : tool('trash', 'Hapus', async () => {
            if (await confirmBox('Hapus item ini?', `"${titleOf(x, i)}" akan dihapus dan langsung disimpan sebagai draf.`, 'Hapus', true)) { a.splice(i, 1); draw(); await env.persist('Item dihapus.'); }
          }, { danger: true }))));
    }
    const canAdd = !f.fixed && (!f.max || a.length < f.max);
    const add = canAdd ? h('button', { class: 'btn btn-quiet btn-sm add-btn', type: 'button', onclick: async () => {
      const blank = f.empty ? f.empty() : {};
      if (f.inline) { a.push(blank); env.onChange(); draw(); return; }
      const r = await editModal(blank, true);
      if (r) { a.push(r); draw(); await env.persist(`"${titleOf(r, a.length - 1)}" ditambahkan.`); }
    } }, icon('plus', 16), f.addLabel || 'Tambah') : null;
    fill(wrap, h('span', { class: 'field-label', text: f.label }), f.help ? h('p', { class: 'help', text: f.help }) : null,
      h('div', { class: f.inline ? 'items' : 'items' }, list.length ? list : h('div', { class: 'empty-box', text: 'Belum ada isi.' }), add));
  };
  draw();
  return wrap;
}

/* ======================= Preview ======================= */
function previewPane(url, selector, note) {
  const frame = h('div', { class: `preview-frame${state.device === 'mobile' ? ' mobile' : ''}` });
  const loading = h('div', { class: 'preview-loading', text: 'Memperbarui preview...' });
  const urlText = h('span', { class: 'url', text: url == null ? '' : `/${url}` });
  let iframe = null;
  let sel = selector;
  const fit = () => {
    if (!iframe) return;
    const w = frame.clientWidth; const hgt = frame.clientHeight;
    const base = state.device === 'mobile' ? w : 1280;
    const scale = Math.min(1, w / base);
    iframe.style.width = `${base}px`;
    iframe.style.height = `${hgt / scale}px`;
    iframe.style.transform = `scale(${scale})`;
  };
  const focus = () => {
    try {
      const d = iframe.contentDocument; if (!d || !sel) return;
      const el = d.querySelector(sel); if (!el) return;
      if (!d.getElementById('cms-hl-style')) d.head.append(Object.assign(d.createElement('style'), { id: 'cms-hl-style', textContent: '.cms-hl{outline:4px solid #4E8A55!important;outline-offset:-4px;transition:outline-color .6s}.cms-hl.fade{outline-color:transparent!important}' }));
      const top = el.getBoundingClientRect().top + iframe.contentWindow.scrollY - 76;
      iframe.contentWindow.scrollTo(0, Math.max(0, top));
      el.classList.add('cms-hl');
      setTimeout(() => el.classList.add('fade'), 1200);
      setTimeout(() => el.classList.remove('cms-hl', 'fade'), 2000);
    } catch { /* abaikan */ }
  };
  const load = () => {
    if (url == null) { frame.replaceChildren(h('div', { class: 'preview-empty', text: note || 'Preview tersedia setelah item disimpan.' })); return; }
    iframe = h('iframe', { title: 'Preview halaman', src: `/preview/${url}?t=${Date.now()}${state.rev ? `&rev=${state.rev}` : ''}` });
    iframe.addEventListener('load', () => { loading.classList.remove('on'); fit(); setTimeout(focus, 350); });
    frame.replaceChildren(iframe, loading);
    loading.classList.add('on');
    fit();
  };
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Ukuran preview' },
    ...[['desktop', 'Desktop'], ['mobile', 'HP']].map(([v, l]) => h('button', { type: 'button', 'aria-pressed': String(state.device === v), onclick: (e) => {
      state.device = v; localStorage.setItem('cms-device', v);
      e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      frame.classList.toggle('mobile', v === 'mobile'); fit();
    } }, l)));
  const el = h('aside', { class: 'preview', 'aria-label': 'Preview' },
    h('div', { class: 'preview-bar' }, h('span', { class: 'label', text: 'Preview' }), urlText, seg,
      url == null ? null : h('a', { class: 'icon-btn', href: `/preview/${url}`, target: '_blank', rel: 'noopener', title: 'Buka preview di tab baru', 'aria-label': 'Buka preview di tab baru' }, icon('ext', 17))),
    frame);
  new ResizeObserver(fit).observe(frame);
  setTimeout(load, 0);
  return { el, reload: (s) => { if (s !== undefined) sel = s; load(); }, focus: (s) => { sel = s; focus(); } };
}
function previewUrl(page, section) {
  const u = section && section.previewUrl;
  if (u === 'first-service') { const x = state.docs.services.items.find((s) => s.status !== 'draft') || state.docs.services.items[0]; return x ? `layanan/${x.slug}/` : 'layanan/'; }
  if (u === 'first-article') { const a = state.docs.articles.items.slice().sort((p, q) => String(q.date).localeCompare(String(p.date)))[0]; return a ? `artikel/${a.slug}/` : 'artikel/'; }
  return page.url;
}

/* ======================= Kerangka (sidebar, topbar) ======================= */
function renderChrome(route = state.route) {
  const nav = $('#nav');
  nav.replaceChildren(...NAV.map((g) => h('div', { class: 'nav-group' },
    g.group ? h('h2', { text: g.group }) : null,
    g.items.map((it) => {
      const doc = PAGES[it.id] && PAGES[it.id].doc;
      const active = route && route.id === it.id;
      return h('a', { class: 'nav-link', href: `#/${it.id === 'dashboard' ? 'dashboard' : (PAGES[it.id].type === 'collection' ? 'coll' : 'page')}/${it.id === 'dashboard' ? '' : it.id}`.replace(/\/$/, ''), 'aria-current': active ? 'page' : null },
        icon(it.icon), h('span', { text: it.label }), doc && state.changed.includes(doc) ? h('span', { class: 'dot', title: 'Ada perubahan belum dipublikasikan' }) : null);
    }))));
  const n = state.changed.length;
  const ds = $('#draft-state');
  ds.textContent = n ? `${n} bagian berubah, belum dipublikasikan` : 'Semua perubahan sudah dipublikasikan';
  ds.classList.toggle('has-changes', !!n);
  const pb = $('#publish-btn');
  pb.disabled = !n;
  pb.replaceChildren('Publikasikan', n ? h('span', { class: 'badge', text: n }) : '');
}
function setCrumbs(parts) {
  fill($('#crumbs'), ...parts.flatMap((p, i) => [
    i ? h('span', { 'aria-hidden': 'true', text: '›' }) : null,
    p.href ? h('a', { href: p.href, text: p.label }) : h('b', { text: p.label }),
  ]));
  document.title = `${parts[parts.length - 1].label} · CMS PT YODE`;
}

/* ======================= Halaman: Ringkasan ======================= */
function viewDashboard() {
  setCrumbs([{ label: 'Ringkasan' }]);
  const d = state.docs;
  const count = (list) => ({ live: list.filter((x) => x.status !== 'draft').length, draft: list.filter((x) => x.status === 'draft').length });
  const svc = count(d.services.items); const art = count(d.articles.items);
  const faq = count(d.faq.groups.flatMap((g) => g.items)); const tst = count(d.home.testimonials.items);
  const line = (label, c, href) => h('a', { href }, h('span', {}, label, c.draft ? h('span', { class: 'muted', text: `  (${c.draft} draf)` }) : null), h('b', { text: c.live }));
  const pages = NAV[1].items.concat(NAV[3].items);
  const changes = state.changed;
  return h('div', { class: 'dash-grid' },
    h('section', { class: 'card hello span-12' },
      h('div', {}, h('h2', { text: 'Kelola konten website PT YODE' }), h('p', { text: 'Pilih halaman di menu kiri. Setiap halaman dibagi per section, sama seperti urutan di website. Perubahan tersimpan sebagai draf dan langsung terlihat di preview sebelum dipublikasikan.' })),
      h('a', { class: 'btn btn-primary', href: '#/page/home' }, 'Mulai dari Beranda')),
    h('section', { class: 'card span-12' }, h('h2', { text: 'Cara kerja' }),
      h('ol', { class: 'steps3' },
        h('li', {}, h('b', { text: 'Ubah konten' }), 'Buka halaman, pilih section, lalu ubah teks atau gambar.'),
        h('li', {}, h('b', { text: 'Simpan dan cek preview' }), 'Tekan "Simpan perubahan". Preview di kanan langsung diperbarui. Website belum berubah.'),
        h('li', {}, h('b', { text: 'Publikasikan' }), 'Tekan "Publikasikan" di kanan atas untuk memperbarui website. Lalu commit dan push agar tayang di internet.'))),
    h('section', { class: 'card span-8' }, h('h2', { text: 'Halaman website' }),
      h('div', { class: 'page-links' }, pages.map((it) => {
        const pg = PAGES[it.id];
        return h('a', { class: 'page-link', href: `#/${pg.type === 'collection' ? 'coll' : 'page'}/${it.id}` },
          state.changed.includes(pg.doc) ? h('span', { class: 'dot-amber dot', title: 'Ada perubahan belum dipublikasikan' }) : h('span', { class: 'dot', style: 'width:8px' }),
          h('span', {}, h('b', { text: it.label }), h('span', { text: pg.desc })));
      }))),
    h('section', { class: 'card span-4' }, h('h2', { text: 'Konten tayang' }),
      h('div', { class: 'stat-list' },
        line('Layanan', svc, '#/coll/services'), line('Artikel', art, '#/coll/articles'),
        line('Pertanyaan FAQ', faq, '#/page/faq'), line('Testimoni', tst, '#/page/home/testimonials'))),
    h('section', { class: 'card span-12' }, h('h2', { text: 'Perubahan belum dipublikasikan' }),
      changes.length
        ? [h('ul', { class: 'changes' }, changes.map((c) => h('li', {}, h('span', { class: 'dot-amber' }), DOC_LABEL[c] || c))),
          h('div', { class: 'row-inline' }, h('button', { class: 'btn btn-primary', type: 'button', onclick: publish }, 'Publikasikan sekarang'),
            h('button', { class: 'btn btn-quiet', type: 'button', onclick: discard }, 'Buang semua draf'))]
        : h('p', { class: 'muted', text: 'Tidak ada. Website sudah sama dengan konten terbaru.' })));
}

/* ======================= Halaman: editor section ======================= */
function viewPage(pageId, sectionId) {
  const page = PAGES[pageId];
  if (!state.edit || state.edit.kind !== 'page' || state.edit.doc !== page.doc) {
    state.edit = { kind: 'page', doc: page.doc, work: clone(state.docs[page.doc]), base: JSON.stringify(state.docs[page.doc]) };
  }
  const ed = state.edit;
  const sections = typeof page.sections === 'function' ? page.sections(ed.work) : page.sections;
  const open = sections.find((s) => s.id === sectionId);
  setCrumbs([{ label: 'Halaman website' }, { label: page.label, href: `#/page/${pageId}` }, ...(open ? [{ label: open.label }] : [])]);

  const pv = previewPane(previewUrl(page, open), open && open.selector);
  const list = h('div', { class: 'sections' });
  sections.forEach((s, i) => {
    const isOpen = open && s.id === open.id;
    const head = h('button', { class: 'sec-head', type: 'button', 'aria-expanded': String(!!isOpen), onclick: () => { location.hash = isOpen ? `#/page/${pageId}` : `#/page/${pageId}/${s.id}`; } },
      h('span', { class: 'sec-num', text: pad(i + 1) }), h('span', { class: 'tx' }, h('b', { text: s.label }), h('span', { text: s.desc })), h('span', { class: 'chev' }, icon('chev')));
    const card = h('section', { class: `sec${isOpen ? ' open' : ''}`, id: `sec-${s.id}` }, head);
    if (isOpen) card.append(sectionBody(page, s, pv));
    list.append(card);
  });
  const view = h('div', {},
    h('div', { class: 'page-head' }, h('div', {}, h('h1', { text: page.label }), h('p', { text: page.desc })),
      h('div', { class: 'actions' }, h('a', { class: 'btn btn-quiet btn-sm', href: `/site/${page.url}`, target: '_blank', rel: 'noopener' }, icon('ext', 16), 'Lihat versi tayang'))),
    h('div', { class: 'workspace' }, list, pv.el));
  if (open) setTimeout(() => document.getElementById(`sec-${open.id}`)?.scrollIntoView({ block: 'start' }), 0);
  return view;
}
function sectionBody(page, s, pv) {
  const ed = state.edit;
  const stateEl = h('span', { class: 'state' });
  const paint = () => { const dirty = JSON.stringify(ed.work) !== ed.base; stateEl.textContent = dirty ? 'Ada perubahan belum disimpan' : 'Tersimpan'; stateEl.classList.toggle('dirty', dirty); saveBtn.disabled = !dirty; resetBtn.disabled = !dirty; };
  const formHolder = h('div');
  const env = {
    validators: [],
    onChange: () => paint(),
    rerender: () => draw(),
    persist: async (msg) => { await doSave(msg || 'Perubahan disimpan sebagai draf.'); },
  };
  const draw = () => { env.validators = []; formHolder.replaceChildren(renderFields(s.fields, ed.work, env)); };
  const doSave = async (msg) => {
    const errs = env.validators.map((v) => v()).filter(Boolean);
    if (errs.length) { toast(errs[0], 'err'); return false; }
    saveBtn.disabled = true; stateEl.textContent = 'Menyimpan...';
    try {
      await saveDoc(page.doc, ed.work);
      ed.work = clone(state.docs[page.doc]); ed.base = JSON.stringify(ed.work);
      draw(); paint(); pv.reload(s.selector);
      toast(msg);
      return true;
    } catch (e) { toast(e.message, 'err'); paint(); return false; }
  };
  ed.save = () => doSave('Perubahan disimpan sebagai draf.');
  const saveBtn = h('button', { class: 'btn btn-primary', type: 'button', onclick: () => doSave('Perubahan disimpan sebagai draf. Lihat hasilnya di preview.') }, 'Simpan perubahan');
  const resetBtn = h('button', { class: 'btn btn-quiet', type: 'button', onclick: () => { ed.work = clone(state.docs[page.doc]); draw(); paint(); } }, 'Batalkan');
  draw(); paint();
  return h('div', { class: 'sec-body' }, formHolder, h('div', { class: 'form-foot' }, stateEl, resetBtn, saveBtn));
}

/* ======================= Koleksi: daftar ======================= */
function viewCollection(pageId) {
  state.edit = null;
  const page = PAGES[pageId];
  setCrumbs([{ label: 'Koleksi konten' }, { label: page.label }]);
  const doc = state.docs[page.doc];
  const C = ctx();
  const order = doc.items.map((x, i) => i);
  if (page.sort) order.sort((a, b) => page.sort(doc.items[a], doc.items[b]));
  const persist = async (msg) => { try { await saveDoc(page.doc, doc); toast(msg); render(); } catch (e) { toast(e.message, 'err'); await loadAll(); render(); } };
  const rows = order.map((i, pos) => {
    const x = doc.items[i];
    const href = `#/coll/${pageId}/${i}`;
    const draft = x.status === 'draft';
    return h('div', { class: 'coll-row' },
      h('a', { class: 'thumb', href, tabindex: -1, 'aria-hidden': 'true' }, thumbUrl(page.image(x), 240) ? h('img', { src: thumbUrl(page.image(x), 240), alt: '' }) : null),
      h('div', { class: 'tx' }, h('a', { href, text: x[page.titleKey] || `(${page.itemLabel} tanpa judul)` }), h('span', { text: page.sub(x, C) })),
      page.status ? h('span', { class: `pill ${draft ? 'draft' : 'live'}`, text: draft ? 'Draf' : 'Tayang' }) : h('span'),
      h('div', { class: 'row-tools' },
        !page.sort && !page.fixed ? tool('up', 'Pindah ke atas', () => { [doc.items[i - 1], doc.items[i]] = [doc.items[i], doc.items[i - 1]]; persist('Urutan disimpan.'); }, { disabled: pos === 0 }) : null,
        !page.sort && !page.fixed ? tool('down', 'Pindah ke bawah', () => { [doc.items[i + 1], doc.items[i]] = [doc.items[i], doc.items[i + 1]]; persist('Urutan disimpan.'); }, { disabled: pos === order.length - 1 }) : null,
        page.status ? h('button', { class: 'btn btn-quiet btn-sm', type: 'button', onclick: () => { x.status = draft ? 'published' : 'draft'; persist(draft ? `"${x[page.titleKey]}" ditayangkan (draf).` : `"${x[page.titleKey]}" dijadikan draf.`); } }, draft ? 'Tayangkan' : 'Jadikan draf') : null,
        h('a', { class: 'btn btn-quiet btn-sm', href }, icon('edit', 15), 'Edit'),
        page.fixed ? null : tool('trash', 'Hapus', async () => {
          if (await confirmBox(`Hapus ${page.itemLabel} ini?`, `"${x[page.titleKey]}" dan halamannya akan dihapus dari website setelah dipublikasikan. Tindakan ini bisa dibatalkan dengan "Buang semua draf" sebelum publikasi.`, 'Hapus', true)) {
            doc.items.splice(i, 1); persist(`${page.itemLabel[0].toUpperCase() + page.itemLabel.slice(1)} dihapus.`);
          }
        }, { danger: true })));
  });
  return h('div', {},
    h('div', { class: 'page-head' }, h('div', {}, h('h1', { text: page.label }), h('p', { text: page.desc })),
      page.fixed ? null : h('div', { class: 'actions' }, h('a', { class: 'btn btn-primary', href: `#/coll/${pageId}/new` }, icon('plus', 16), `Tambah ${page.itemLabel}`))),
    h('div', { class: 'coll-list' }, rows.length ? rows : h('div', { class: 'empty-box', text: `Belum ada ${page.itemLabel}.` })));
}

/* ======================= Koleksi: editor item ======================= */
function viewItem(pageId, idx, tabId) {
  const page = PAGES[pageId];
  const doc = state.docs[page.doc];
  const isNew = idx === 'new';
  const i = isNew ? -1 : Number(idx);
  if (!isNew && !doc.items[i]) { location.hash = `#/coll/${pageId}`; return h('div'); }
  const key = `${pageId}/${idx}`;
  if (!state.edit || state.edit.kind !== 'item' || state.edit.key !== key) {
    const item = isNew ? page.empty() : clone(doc.items[i]);
    state.edit = { kind: 'item', key, doc: page.doc, work: item, base: JSON.stringify(item) };
  }
  const ed = state.edit;
  const tab = page.tabs.find((t) => t.id === tabId) || page.tabs[0];
  const title = ed.work[page.titleKey] || (isNew ? `${page.itemLabel[0].toUpperCase() + page.itemLabel.slice(1)} baru` : '(tanpa judul)');
  setCrumbs([{ label: page.label, href: `#/coll/${pageId}` }, { label: title }]);

  const savedItem = isNew ? null : doc.items[i];
  const pv = previewPane(savedItem ? page.url(savedItem) : null, tab.selector, isNew ? 'Preview tersedia setelah item disimpan pertama kali.' : null);
  const stateEl = h('span', { class: 'state' });
  const saveBtn = h('button', { class: 'btn btn-primary', type: 'button' }, isNew ? `Simpan ${page.itemLabel}` : 'Simpan perubahan');
  const resetBtn = h('button', { class: 'btn btn-quiet', type: 'button' }, 'Batalkan');
  const paint = () => { const dirty = JSON.stringify(ed.work) !== ed.base || isNew; stateEl.textContent = isNew ? 'Belum disimpan' : (dirty ? 'Ada perubahan belum disimpan' : 'Tersimpan'); stateEl.classList.toggle('dirty', dirty); saveBtn.disabled = !dirty; resetBtn.disabled = isNew || !dirty; };
  const formHolder = h('div');
  const env = { validators: [], self: ed.work, onChange: () => { paint(); autoSlug(); }, rerender: () => draw(), persist: async (msg) => { await save(msg); } };
  const autoSlug = () => {
    const sf = tab.fields.find((f) => f.type === 'slug');
    if (isNew && sf && !env.slugTouched && env.slugInput) { const v = slugify(ed.work[sf.from]); env.slugInput.value = v; ed.work[sf.key] = v; }
  };
  const draw = () => { env.validators = []; env.slugInput = null; formHolder.replaceChildren(renderFields(tab.fields, ed.work, env)); };
  const save = async (msg) => {
    const errs = env.validators.map((v) => v()).filter(Boolean);
    if (errs.length) { toast(errs[0], 'err'); return false; }
    const next = clone(doc);
    if (isNew) next.items.push(ed.work); else next.items[i] = ed.work;
    try {
      await saveDoc(page.doc, next);
      if (isNew) { state.edit = null; location.hash = `#/coll/${pageId}/${next.items.length - 1}/${tab.id}`; toast(msg || `${page.itemLabel[0].toUpperCase() + page.itemLabel.slice(1)} disimpan sebagai draf.`); return true; }
      ed.work = clone(state.docs[page.doc].items[i]); ed.base = JSON.stringify(ed.work); env.self = ed.work;
      draw(); paint(); pv.reload(tab.selector);
      toast(msg || 'Perubahan disimpan sebagai draf. Lihat hasilnya di preview.');
      return true;
    } catch (e) { toast(e.message, 'err'); return false; }
  };
  ed.save = () => save();
  saveBtn.onclick = () => save();
  resetBtn.onclick = () => { ed.work = clone(doc.items[i]); env.self = ed.work; draw(); paint(); };
  draw(); paint();

  const tabs = h('div', { class: 'tabs', role: 'tablist' }, page.tabs.map((t, n) => h('button', { role: 'tab', type: 'button', 'aria-selected': String(t.id === tab.id), onclick: () => {
    if (t.id === tab.id) return;
    // pindah tab tanpa kehilangan perubahan: data tetap di state.edit.work
    location.hash = `#/coll/${pageId}/${idx}/${t.id}`;
  } }, h('span', { class: 'tab-n', text: n + 1 }), t.label)));
  const status = page.status ? h('span', { class: `pill ${ed.work.status === 'draft' ? 'draft' : 'live'}`, text: ed.work.status === 'draft' ? 'Draf' : 'Tayang' }) : null;
  return h('div', {},
    h('div', { class: 'item-head' },
      h('a', { class: 'btn btn-quiet btn-sm', href: `#/coll/${pageId}` }, '‹ Kembali ke daftar'),
      h('h1', { text: title }), status,
      savedItem && savedItem.status !== 'draft' && page.status ? h('a', { class: 'btn-link', href: `/site/${page.url(savedItem)}`, target: '_blank', rel: 'noopener' }, 'Lihat versi tayang') : null),
    h('div', { class: 'workspace' },
      h('div', {}, tabs, h('div', { class: 'panel', role: 'tabpanel' }, formHolder, h('div', { class: 'form-foot' }, stateEl, resetBtn, saveBtn))),
      pv.el));
}

/* ======================= Publikasi ======================= */
async function publish() {
  if (demo()) { toast('Mode demo: publikasi dimatikan. Perubahan hanya tampil di pratinjau.', 'err'); return; }
  if (state.edit && JSON.stringify(state.edit.work) !== state.edit.base && state.edit.kind === 'page') {
    const go = await confirmBox('Ada perubahan yang belum disimpan', 'Perubahan di form yang sedang terbuka belum disimpan dan tidak ikut dipublikasikan. Lanjutkan publikasi?', 'Lanjutkan');
    if (!go) return;
  }
  const list = h('ul', { class: 'changes' }, state.changed.map((c) => h('li', {}, h('span', { class: 'dot-amber' }), DOC_LABEL[c] || c)));
  const body = h('div', {}, h('p', { class: 'muted', style: 'margin-bottom:12px', text: 'Bagian berikut akan diperbarui di website:' }), list,
    h('div', { class: 'note' }, icon('info'), h('p', { text: online()
      ? 'Website dibangun ulang dan tayang di internet sekitar 1 menit setelah publikasi.'
      : 'File website di folder proyek akan dibangun ulang. Agar tampil di internet, lakukan commit dan push setelah publikasi.' })));
  const ok = await modal({ title: 'Publikasikan perubahan?', body, actions: [{ label: 'Batal', value: false }, { label: 'Publikasikan', value: true, class: 'btn-primary' }] });
  if (!ok) return;
  const btn = $('#publish-btn'); btn.disabled = true; btn.textContent = 'Mempublikasikan...';
  try {
    const r = await api('/api/publish', { method: 'POST' });
    state.changed = r.changed;
    toast(online() ? 'Dipublikasikan. Website tayang dengan versi baru dalam sekitar 1 menit.' : 'Website diperbarui. Commit dan push agar tayang di internet.');
  } catch (e) { toast(e.message, 'err'); }
  renderChrome(); render();
}
async function discard() {
  if (!(await confirmBox('Buang semua draf?', 'Semua perubahan yang belum dipublikasikan akan dikembalikan ke versi tayang. Tindakan ini tidak bisa dibatalkan.', 'Buang draf', true))) return;
  try { await api('/api/discard', { method: 'POST' }); await loadAll(); state.edit = null; toast('Draf dibuang. Konten kembali ke versi tayang.'); } catch (e) { toast(e.message, 'err'); }
  renderChrome(); render();
}

/* ======================= Router ======================= */
function parse(hash) {
  const p = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (p[0] === 'page' && PAGES[p[1]]) return { view: 'page', id: p[1], section: p[2] };
  if (p[0] === 'coll' && PAGES[p[1]]) return p[2] != null ? { view: 'item', id: p[1], idx: p[2], tab: p[3] } : { view: 'coll', id: p[1] };
  return { view: 'dashboard', id: 'dashboard' };
}
function render() {
  const r = state.route = parse(location.hash);
  renderChrome(r);
  let el;
  if (r.view === 'page') el = viewPage(r.id, r.section);
  else if (r.view === 'coll') el = viewCollection(r.id);
  else if (r.view === 'item') el = viewItem(r.id, r.idx, r.tab);
  else { state.edit = null; el = viewDashboard(); }
  $('#view').replaceChildren(el);
  $('#sidebar').classList.remove('open');
  // Pindah ke halaman lain: mulai dari atas. Pindah section/tab di halaman yang sama: posisi diatur oleh view.
  const key = `${r.view}/${r.id || ''}/${r.idx ?? ''}`;
  if (key !== lastViewKey && !(r.view === 'page' && r.section)) window.scrollTo(0, 0);
  lastViewKey = key;
}
let lastViewKey = '';
const isDirty = () => state.edit && (JSON.stringify(state.edit.work) !== state.edit.base);
let lastHash = location.hash;
let skip = false;
// Peringatan saat meninggalkan form yang belum disimpan. Berpindah tab di editor item yang sama tidak perlu peringatan.
window.addEventListener('hashchange', async () => {
  if (skip) { skip = false; return; }
  const target = location.hash;
  const to = parse(target);
  const sameItem = state.edit && state.edit.kind === 'item' && to.view === 'item' && `${to.id}/${to.idx}` === state.edit.key;
  if (isDirty() && !sameItem) {
    skip = true; location.hash = lastHash;
    const choice = await modal({ title: 'Simpan perubahan dulu?', desc: 'Ada perubahan di form ini yang belum disimpan.', small: true,
      actions: [{ label: 'Tetap di sini', value: 'stay' }, { label: 'Buang perubahan', value: 'drop' }, { label: 'Simpan', value: 'save', class: 'btn-primary' }] });
    if (!choice || choice === 'stay') return;
    if (choice === 'save' && state.edit.save) { const ok = await state.edit.save(); if (ok === false) return; }
    if (choice === 'drop') state.edit = null;
    lastHash = target; skip = true; location.hash = target; render();
    return;
  }
  lastHash = target;
  render();
});
window.addEventListener('beforeunload', (e) => { if (isDirty()) { e.preventDefault(); e.returnValue = ''; } });
$('#publish-btn').addEventListener('click', publish);
$('#menu-btn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));

/* ======================= Mulai ======================= */
(async () => {
  try {
    state.config = await (await fetch('/api/config', { credentials: 'same-origin' })).json();
  } catch { state.config = { mode: 'local', siteUrl: '/site/', loggedIn: true, ready: true }; }
  const siteLink = $('#site-link');
  if (state.config.siteUrl) siteLink.href = state.config.siteUrl; else siteLink.hidden = true;
  if (online() && state.config.ready === false) {
    $('#publish-btn').hidden = true;
    const missing = state.config.missing?.length ? state.config.missing : ['ADMIN_PASSWORD', 'GITHUB_TOKEN', 'GITHUB_REPO'];
    $('#view').replaceChildren(h('div', { class: 'card' }, h('h2', { text: 'CMS belum selesai diatur' }),
      h('p', { class: 'muted', text: `Belum terbaca: ${missing.join(', ')}. Isi di Vercel > Settings > Environment Variables (centang Production), lalu buka Deployments dan pilih Redeploy.` })));
    return;
  }
  if (online()) $('#side-foot').append(h('button', { class: 'logout', type: 'button', onclick: logout }, 'Keluar'));
  if (demo()) $('#side-foot').append(h('p', { class: 'demo-note', text: 'Mode demo. Perubahan hanya tampil di pratinjau dan tidak disimpan.' }));
  if (!state.config.loggedIn) { showLogin(); return; }
  try {
    await loadAll();
    if (!location.hash) { skip = false; location.replace('#/dashboard'); lastHash = '#/dashboard'; }
    render();
  } catch (e) {
    $('#view').replaceChildren(h('div', { class: 'card' }, h('h2', { text: 'CMS tidak bisa memuat konten' }), h('p', { class: 'muted', text: e.message })));
  }
})();
void formatDate;
