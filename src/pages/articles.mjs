import { articles, categories, dateTag } from '../data/articles.mjs';
import { productBySlug } from '../data/products.mjs';
import { crumbs, ctaPanel, img, icon, esc } from '../layout.mjs';

const catKey = (c) => c.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export function articleCard(p, a, { reveal = true } = {}) {
  return `<article class="ar-card"${reveal ? ' data-reveal' : ''} data-article data-cat="${catKey(a.cat)}" data-text="${esc(a.title + ' ' + a.excerpt + ' ' + a.cat)}">
          <div class="media">${img(a.img, { w: 720, ratio: 3 / 2, sizes: '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 380px' })}</div>
          <h3><a class="stretch" href="${p}artikel/${a.slug}/">${a.title}</a></h3>
          <p>${a.excerpt}</p>
          <p class="meta"><span class="cat">${a.cat}</span>${dateTag(a)}</p>
        </article>`;
}

export const articlesPage = {
  path: 'artikel/',
  depth: 1,
  active: 'artikel',
  title: 'Artikel: Panduan Merawat Fasilitas | PT YODE',
  description: 'Panduan praktis dari PT YODE tentang standar kebersihan, pemilihan produk, dan perawatan fasilitas kesehatan, kantor, ruang produksi, dan fasilitas umum.',
  body: (p) => {
    const [feat, ...rest] = articles;
    return `
  <section class="ar-hero on-dark" aria-labelledby="ar-title">
    <!-- Foto sementara (Unsplash License, Jakub Żerdzicki). Ganti dengan foto tim YODE saat briefing atau inspeksi. -->
    <figure class="ar-hero-media" data-hero="media">${img({ id: '1754548930515-ac7eb978280d', alt: '', pos: '62% 50%' }, { w: 1920, ratio: 16 / 9, sizes: '100vw', eager: true })}</figure>
    <div class="container ar-hero-inner">
      ${crumbs(p, [{ label: 'Artikel' }])}
      <div class="ar-hero-copy">
        <h1 class="h-page" id="ar-title" data-hero>Panduan praktis merawat fasilitas</h1>
        <p class="lead" data-hero>Catatan dari lapangan tentang standar kebersihan, pemilihan produk, dan perawatan ruang.</p>
      </div>
    </div>
  </section>

  <div class="container articles-list" data-article-filter>
    <nav class="ar-cats" aria-label="Kategori artikel">
      <div class="ar-cats-track">
        <button type="button" data-cat="semua" aria-pressed="true">Semua</button>
        ${categories.map((c) => `<button type="button" data-cat="${catKey(c)}" aria-pressed="false">${c}</button>`).join('\n        ')}
      </div>
    </nav>

    <article class="ar-feature" data-article data-cat="${catKey(feat.cat)}" data-text="${esc(feat.title + ' ' + feat.excerpt + ' ' + feat.cat)}">
      <div class="media cut" data-hero="media">${img(feat.img, { w: 1100, ratio: 16 / 10, sizes: '(max-width: 900px) 100vw, 680px', eager: true })}</div>
      <div class="ar-feature-body" data-hero>
        <h2><a class="stretch" href="${p}artikel/${feat.slug}/">${feat.title}</a></h2>
        <p>${feat.excerpt}</p>
        <p class="meta"><span class="cat">${feat.cat}</span>${dateTag(feat)}</p>
      </div>
    </article>


    <div class="ar-grid" data-reveal-group="0.1">
      ${rest.map((a) => articleCard(p, a)).join('\n      ')}
    </div>

  </div>

  ${ctaPanel(p, {
    title: 'Punya pertanyaan tentang fasilitas Anda?',
    text: 'Artikel memberi gambaran umum. Untuk kondisi fasilitas Anda, bicarakan langsung dengan tim kami.',
  })}
`;
  },
};

export function articleDetail(a) {
  const idx = articles.indexOf(a);
  const more = [articles[(idx + 1) % articles.length], articles[(idx + 2) % articles.length], articles[(idx + 3) % articles.length]];
  const prod = a.product ? productBySlug[a.product] : null;
  const toc = () => a.sections.map((s) => `<li><a href="#${s.id}">${s.h}</a></li>`).join('');
  return {
    path: `artikel/${a.slug}/`,
    depth: 2,
    active: `artikel:${a.slug}`,
    title: `${a.title} | PT YODE`,
    description: a.excerpt,
    body: (p) => `
  <article aria-labelledby="ad-title">
    <header class="ad-head">
      <div class="container">
        ${crumbs(p, [{ href: 'artikel/', label: 'Artikel' }, { label: a.title }])}
        <div class="ad-head-inner">
          <h1 class="h-page" id="ad-title" data-hero>${a.title}</h1>
        </div>
      </div>
    </header>

    <div class="container ad-cover">
      <!-- Foto sementara (Unsplash License). -->
      <figure class="media cut" data-hero="media">${img(a.img, { w: 1400, ratio: 21 / 9, sizes: '(max-width: 1200px) 100vw, 1200px', eager: true })}</figure>
    </div>

    <div class="container ad-body">
      <nav class="toc" aria-labelledby="toc-title" data-spy>
        <h2 id="toc-title">Daftar isi</h2>
        <ol>${toc()}</ol>
      </nav>
      <div>
        <details class="toc-mobile">
          <summary>Daftar isi <span aria-hidden="true">${icon.plus}</span></summary>
          <ol>${toc()}</ol>
        </details>
        <div class="prose">
          ${a.sections.map((s) => `<h2 id="${s.id}">${s.h}</h2>${s.html}`).join('\n')}
        </div>
        <aside class="service-box cut" aria-label="Layanan terkait">
          ${prod
            ? `<div><span class="k">Layanan terkait</span><b>${prod.title}</b></div>
          <a class="btn btn-accent" href="${p}layanan/${prod.slug}/">Lihat layanan</a>`
            : `<div><span class="k">Siap membandingkan penawaran?</span><b>Lihat tujuh layanan kebersihan PT YODE</b></div>
          <a class="btn btn-accent" href="${p}layanan/">Lihat layanan</a>`}
        </aside>
      </div>
    </div>
  </article>

  <section class="more-articles" aria-labelledby="more-title">
    <div class="container">
      <div class="related-head">
        <h2 class="h-card" id="more-title">Artikel lainnya</h2>
        <a class="text-link" href="${p}artikel/">Semua artikel</a>
      </div>
      <div class="ar-grid" data-reveal-group="0.1">
        ${more.map((m) => articleCard(p, m)).join('\n        ')}
      </div>
    </div>
  </section>

  ${ctaPanel(p, {
    title: 'Butuh rencana kebersihan untuk fasilitas Anda?',
    text: 'Ceritakan jenis tempat, luas area, dan jadwal yang Anda butuhkan. Kami susun rencana kerja dan penawaran tertulis.',
  })}
`,
  };
}
