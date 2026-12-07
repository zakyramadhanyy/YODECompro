// Halaman Layanan. Konten: content/services-page.json, daftar layanan dari content/services.json.
import { servicesPage as c } from '../content.mjs';
import { sectorName, types } from '../data/site.mjs';
import { products } from '../data/products.mjs';
import { crumbs, ctaPanel, img, icon, checks, esc } from '../layout.mjs';

// Satu baris layanan. Seluruh baris bisa diklik lewat tautan judul (tautan "melebar").
export function productRow(p, x, { base = 'layanan/', thumb = 200, h = 'h3' } = {}) {
  return `<li class="p-row" data-type="${x.type}" data-sectors="${x.sectors.join(' ')}" data-reveal>
          <div class="media p-thumb">${img(x.image, { w: Math.round(thumb * 1.6), ratio: 4 / 3, sizes: `(max-width: 640px) 96px, ${thumb}px` })}</div>
          <div class="p-row-body">
            <${h}><a class="stretch" href="${p}${base}${x.slug}/">${esc(x.title)}</a></${h}>
            <p>${esc(x.summary)}</p>
            <ul class="tags" aria-label="Sektor">${x.sectors.map((s) => `<li>${esc(sectorName[s] || s)}</li>`).join('')}</ul>
          </div>
          <span class="p-arrow" aria-hidden="true">${icon.arrow}</span>
        </li>`;
}

export const productsPage = {
  path: 'layanan/',
  depth: 1,
  active: 'layanan',
  title: c.seo.title,
  description: c.seo.description,
  body: (p) => {
    return `
  <section class="l-hero on-dark" aria-labelledby="layanan-title">
    <figure class="l-hero-media" data-hero="media">${img(c.hero.image, { w: 1920, ratio: 16 / 9, sizes: '100vw', eager: true })}</figure>
    <div class="container l-hero-inner">
      ${crumbs(p, [{ label: 'Layanan' }])}
      <div class="l-hero-grid">
        <div class="l-hero-copy">
          <h1 class="h-page" id="layanan-title" data-hero>${esc(c.hero.title)}</h1>
          <p class="lead" data-hero>${esc(c.hero.lead)}</p>
          <div class="hero-actions" data-hero>
            <a class="btn btn-accent" href="${p}contact/">${esc(c.hero.buttonLabel)}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="l-section" id="pembersihan" aria-labelledby="pembersihan-title">
  <div class="container l-section-head">
    <h2 class="h-section" id="pembersihan-title">${esc(c.catalog.title)}</h2>
    <p class="lead">${esc(c.catalog.lead)}</p>
  </div>
  <div class="container">

    <div class="p-catalog">
      ${['tenaga', 'deep'].filter((t) => products.some((x) => x.type === t)).map((t) => `
      <section class="p-group" data-type="${t}" aria-labelledby="g-${t}">
        <div class="p-group-head" data-reveal-group>
          <h3 id="g-${t}" data-reveal>${esc(types[t].name)}</h3>
          <p data-reveal>${esc(types[t].text)}</p>
        </div>
        <ul class="p-list" data-reveal-group="0.08">
        ${products.filter((x) => x.type === t).map((x) => productRow(p, x, { h: 'h4' })).join('\n        ')}
        </ul>
      </section>`).join('')}

    </div>
  </div>
  </section>

  <section class="l-tms on-dark" id="task-management" aria-labelledby="tms-title">
    <div class="container l-split">
      <div class="l-copy" data-reveal-group>
        <h2 class="h-section" id="tms-title" data-reveal>${esc(c.tms.title)}</h2>
        <p class="lead" data-reveal>${esc(c.tms.lead)}</p>
        ${checks(c.tms.points)}
      </div>
      <figure class="media cut l-photo l-photo-wide" data-reveal>
        ${img(c.tms.image, { w: 1000, ratio: 16 / 10, sizes: '(max-width: 900px) 100vw, 600px' })}
      </figure>
    </div>
  </section>

  ${ctaPanel(p, c.cta)}
`;
  },
};
