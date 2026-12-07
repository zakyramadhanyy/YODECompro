// Halaman detail layanan. Konten per layanan: content/services.json.
// Judul section dan CTA yang sama untuk semua layanan: content/services-page.json (bagian "detail").
import { servicesPage } from '../content.mjs';
import { sectorName, types } from '../data/site.mjs';
import { productBySlug } from '../data/products.mjs';
import { crumbs, ctaPanel, img, accordion, icon, esc } from '../layout.mjs';

const d = servicesPage.detail;
const pad = (n) => String(n).padStart(2, '0');

// Kartu layanan terkait: foto di atas, judul, ringkasan. Seluruh kartu bisa diklik.
const relatedCard = (p, r) => `<li class="rel-card" data-reveal>
          <div class="media">${img(r.image, { w: 640, ratio: 3 / 2, sizes: '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 380px' })}</div>
          <h3><a class="stretch" href="${p}layanan/${r.slug}/">${esc(r.title)}</a></h3>
          <p>${esc(r.summary)}</p>
        </li>`;

export function productDetail(x) {
  const quote = (p) => `${p}contact/?layanan=${x.slug}`;
  const ba = x.galleryType === 'beforeAfter' && x.beforeAfter;
  const gallery = (x.gallery || []).filter((g) => g && g.image && g.image.src);
  const related = (x.related || []).map((s) => productBySlug[s]).filter((r) => r && r.slug !== x.slug);

  // Galeri: mode "sebelum dan sesudah" atau galeri foto pekerjaan (1 foto besar + foto pendamping).
  const galleryHtml = () => ba
    ? `<div class="pd-pair">
        <figure data-reveal>
          <div class="media cut">${img(ba.before.image, { w: 900, ratio: 4 / 3, sizes: '(max-width: 640px) 100vw, 600px' })}</div>
          <figcaption><b>${esc(ba.before.caption)}</b><span>${esc(ba.before.note)}</span></figcaption>
        </figure>
        <figure data-reveal>
          <div class="media">${img(ba.after.image, { w: 900, ratio: 4 / 3, sizes: '(max-width: 640px) 100vw, 600px' })}</div>
          <figcaption><b>${esc(ba.after.caption)}</b><span>${esc(ba.after.note)}</span></figcaption>
        </figure>
      </div>`
    : `<div class="pd-gallery">
        ${gallery.map((g, i) => `<figure class="g-${i + 1}" data-reveal>
          <div class="media${i === 0 ? ' cut' : ''}">${img(g.image, { w: i === 0 ? 1000 : 640, ratio: i === 0 ? 4 / 3 : 16 / 10, sizes: i === 0 ? '(max-width: 900px) 100vw, 680px' : '(max-width: 900px) 100vw, 480px' })}</div>
          <figcaption>${esc(g.caption)}</figcaption>
        </figure>`).join('\n        ')}
      </div>`;
  const hasGallery = ba || gallery.length;

  return {
    path: `layanan/${x.slug}/`,
    depth: 2,
    active: `layanan:${x.slug}`,
    title: `${x.title.charAt(0).toUpperCase() + x.title.slice(1)} | PT YODE`,
    description: x.lead,
    body: (p) => `
  <section class="pd-hero" aria-labelledby="pd-title">
    <div class="container">
      ${crumbs(p, [{ href: 'layanan/', label: 'Layanan' }, { label: x.title }])}
      <div class="pd-hero-grid">
        <div class="pd-intro">
          <h1 class="h-page" id="pd-title" data-hero>${esc(x.title)}</h1>
          <p class="lead" data-hero>${esc(x.lead)}</p>
          <div class="hero-actions" data-hero>
            <a class="btn btn-primary" href="${quote(p)}">${esc(d.buttonLabel)}</a>
          </div>
        </div>
        <figure class="media cut pd-photo" data-hero="media">${img(x.heroImage && x.heroImage.src ? x.heroImage : x.image, { w: 1000, ratio: 5 / 4, sizes: '(max-width: 900px) 100vw, 560px', eager: true })}</figure>
      </div>
      <dl class="pd-spec" data-hero>
        <div><dt>Bentuk layanan</dt><dd>${esc(types[x.type].short)}</dd></div>
        <div><dt>Jadwal</dt><dd>${esc(x.schedule)}</dd></div>
        <div><dt>Cocok untuk</dt><dd>${esc(x.sectors.map((s) => sectorName[s] || s).join(', '))}</dd></div>
        <div><dt>Pemantauan</dt><dd>${esc(d.monitoring)}</dd></div>
      </dl>
    </div>
  </section>

  <section class="pd-scope" aria-labelledby="scope-title">
    <div class="container">
      <div class="pd-scope-head" data-reveal-group>
        <h2 class="h-section" id="scope-title" data-reveal>${esc(d.scopeTitle)}</h2>
        <p class="lead" data-reveal>${esc(x.intro)}</p>
      </div>
      <div class="scope-table" data-reveal-group="0.08">
        ${x.scope.map((c, i) => `
        <div class="scope-row" data-reveal>
          <h3><span class="num" aria-hidden="true">${pad(i + 1)}</span>${esc(c.title)}</h3>
          <ul>${c.items.map((it) => `<li>${icon.check}<span>${esc(it)}</span></li>`).join('')}</ul>
        </div>`).join('')}
      </div>
    </div>
  </section>

  ${hasGallery ? `<section class="pd-gallery-sec" aria-labelledby="gal-title">
    <div class="container">
      <div class="pd-gal-head">
        <h2 class="h-card" id="gal-title">${esc(ba ? d.beforeAfterTitle : d.galleryTitle)}</h2>
        ${d.galleryNote ? `<p>${esc(d.galleryNote)}</p>` : ''}
      </div>
      ${galleryHtml()}
    </div>
  </section>` : ''}

  <section class="std on-dark" aria-labelledby="std-title">
    <div class="container std-grid">
      <div class="std-head">
        <h2 class="h-section" id="std-title">${esc(d.standardsTitle)}</h2>
        <p class="lead">${esc(d.standardsLead)}</p>
      </div>
      <ol class="std-steps" data-reveal-group="0.12">
        ${x.standards.map((s, i) => `
        <li data-reveal>
          <span class="num" aria-hidden="true">${pad(i + 1)}</span>
          <div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  ${x.faqs.length ? `<section class="pd-faq" aria-labelledby="pd-faq-title">
    <div class="container pd-faq-grid">
      <div data-reveal-group>
        <h2 class="h-section" id="pd-faq-title" data-reveal>${esc(d.faqTitle)}</h2>
        <a class="text-link" href="${p}faq/" data-reveal>Lihat semua FAQ</a>
      </div>
      <div data-reveal-group><div data-reveal>${accordion(x.faqs)}</div></div>
    </div>
  </section>` : ''}

  ${related.length ? `<section class="related" aria-labelledby="rel-title">
    <div class="container">
      <div class="related-head">
        <h2 class="h-card" id="rel-title">${esc(d.relatedTitle)}</h2>
        <a class="text-link" href="${p}layanan/">Semua layanan</a>
      </div>
      <ul class="rel-grid" data-reveal-group="0.08">
        ${related.map((r) => relatedCard(p, r)).join('\n        ')}
      </ul>
    </div>
  </section>` : ''}

  ${ctaPanel(p, { ...d.cta, buttonLink: quote(p) })}
`,
  };
}
