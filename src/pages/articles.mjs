// Halaman Artikel dan detail artikel. Konten: content/articles.json (bagian "page" dan daftar "items").
import { articlesDoc } from '../content.mjs';
import { articles, categories, dateTag } from '../data/articles.mjs';
import { productBySlug } from '../data/products.mjs';
import { crumbs, ctaPanel, img, icon, esc } from '../layout.mjs';

const c = articlesDoc.page;
const catKey = (s) => String(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const sectionId = (s, i) => s.id || catKey(s.title) || `bagian-${i + 1}`;

export function articleCard(p, a, { reveal = true } = {}) {
  return `<article class="ar-card"${reveal ? ' data-reveal' : ''} data-article data-cat="${catKey(a.category)}" data-text="${esc(a.title + ' ' + a.excerpt + ' ' + a.category)}">
          <div class="media">${img(a.image, { w: 720, ratio: 3 / 2, sizes: '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 380px' })}</div>
          <h3><a class="stretch" href="${p}artikel/${a.slug}/">${esc(a.title)}</a></h3>
          <p>${esc(a.excerpt)}</p>
          <p class="meta"><span class="cat">${esc(a.category)}</span>${dateTag(a)}</p>
        </article>`;
}

export const articlesPage = {
  path: 'artikel/',
  depth: 1,
  active: 'artikel',
  title: c.seo.title,
  description: c.seo.description,
  body: (p) => {
    const [feat, ...rest] = articles;
    return `
  <section class="ar-hero on-dark" aria-labelledby="ar-title">
    <figure class="ar-hero-media" data-hero="media">${img(c.hero.image, { w: 1920, ratio: 16 / 9, sizes: '100vw', eager: true })}</figure>
    <div class="container ar-hero-inner">
      ${crumbs(p, [{ label: 'Artikel' }])}
      <div class="ar-hero-copy">
        <h1 class="h-page" id="ar-title" data-hero>${esc(c.hero.title)}</h1>
        <p class="lead" data-hero>${esc(c.hero.lead)}</p>
      </div>
    </div>
  </section>

  <div class="container articles-list" data-article-filter>
    <nav class="ar-cats" aria-label="Kategori artikel">
      <div class="ar-cats-track">
        <button type="button" data-cat="semua" aria-pressed="true">Semua</button>
        ${categories.map((x) => `<button type="button" data-cat="${catKey(x)}" aria-pressed="false">${esc(x)}</button>`).join('\n        ')}
      </div>
    </nav>

    ${feat ? `<article class="ar-feature" data-article data-cat="${catKey(feat.category)}" data-text="${esc(feat.title + ' ' + feat.excerpt + ' ' + feat.category)}">
      <div class="media cut" data-hero="media">${img(feat.image, { w: 1100, ratio: 16 / 10, sizes: '(max-width: 900px) 100vw, 680px', eager: true })}</div>
      <div class="ar-feature-body" data-hero>
        <h2><a class="stretch" href="${p}artikel/${feat.slug}/">${esc(feat.title)}</a></h2>
        <p>${esc(feat.excerpt)}</p>
        <p class="meta"><span class="cat">${esc(feat.category)}</span>${dateTag(feat)}</p>
      </div>
    </article>` : ''}


    <div class="ar-grid" data-reveal-group="0.1">
      ${rest.map((a) => articleCard(p, a)).join('\n      ')}
    </div>

  </div>

  ${ctaPanel(p, c.cta)}
`;
  },
};

export function articleDetail(a) {
  const idx = articles.indexOf(a);
  const more = [1, 2, 3].map((k) => articles[(idx + k) % articles.length]).filter((m, i, arr) => m && m !== a && arr.indexOf(m) === i);
  const prod = a.service ? productBySlug[a.service] : null;
  const sections = a.sections.map((s, i) => ({ ...s, id: sectionId(s, i) }));
  const toc = () => sections.map((s) => `<li><a href="#${s.id}">${esc(s.title)}</a></li>`).join('');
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
          <h1 class="h-page" id="ad-title" data-hero>${esc(a.title)}</h1>
        </div>
      </div>
    </header>

    <div class="container ad-cover">
      <figure class="media cut" data-hero="media">${img(a.image, { w: 1400, ratio: 21 / 9, sizes: '(max-width: 1200px) 100vw, 1200px', eager: true })}</figure>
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
          ${sections.map((s) => `<h2 id="${s.id}">${esc(s.title)}</h2>\n${s.body}`).join('\n')}
        </div>
        <aside class="service-box cut" aria-label="Layanan terkait">
          ${prod
            ? `<div><span class="k">Layanan terkait</span><b>${esc(prod.title)}</b></div>
          <a class="btn btn-accent" href="${p}layanan/${prod.slug}/">Lihat layanan</a>`
            : `<div><span class="k">Siap membandingkan penawaran?</span><b>Lihat layanan kebersihan PT YODE</b></div>
          <a class="btn btn-accent" href="${p}layanan/">Lihat layanan</a>`}
        </aside>
      </div>
    </div>
  </article>

  ${more.length ? `<section class="more-articles" aria-labelledby="more-title">
    <div class="container">
      <div class="related-head">
        <h2 class="h-card" id="more-title">Artikel lainnya</h2>
        <a class="text-link" href="${p}artikel/">Semua artikel</a>
      </div>
      <div class="ar-grid" data-reveal-group="0.1">
        ${more.map((m) => articleCard(p, m)).join('\n        ')}
      </div>
    </div>
  </section>` : ''}

  ${ctaPanel(p, c.detailCta)}
`,
  };
}
