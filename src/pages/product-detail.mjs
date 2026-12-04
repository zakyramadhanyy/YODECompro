import { sectorName, types } from '../data/site.mjs';
import { productBySlug } from '../data/products.mjs';
import { crumbs, ctaPanel, img, accordion, icon } from '../layout.mjs';

// Kartu layanan terkait: foto di atas, judul, ringkasan. Seluruh kartu bisa diklik.
const relatedCard = (p, r) => `<li class="rel-card" data-reveal>
          <div class="media">${img(r.img, { w: 640, ratio: 3 / 2, sizes: '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 380px' })}</div>
          <p class="rel-type">${types[r.type].short}</p>
          <h3><a class="stretch" href="${p}layanan/${r.slug}/">${r.title}</a></h3>
          <p>${r.summary}</p>
        </li>`;

export function productDetail(x) {
  const quote = (p) => `${p}contact/?layanan=${x.slug}`;

  // Galeri: layanan renovasi memakai perbandingan sebelum/sesudah, layanan lain memakai tiga foto pekerjaan.
  const gallery = () => x.pair
    ? `<div class="pd-pair">
        <figure data-reveal>
          <div class="media cut">${img(x.pair.before, { w: 900, ratio: 4 / 3, sizes: '(max-width: 640px) 100vw, 600px' })}</div>
          <figcaption><b>${x.pair.before.cap}</b><span>${x.pair.before.note}</span></figcaption>
        </figure>
        <figure data-reveal>
          <div class="media">${img(x.pair.after, { w: 900, ratio: 4 / 3, sizes: '(max-width: 640px) 100vw, 600px' })}</div>
          <figcaption><b>${x.pair.after.cap}</b><span>${x.pair.after.note}</span></figcaption>
        </figure>
      </div>`
    : `<div class="pd-gallery">
        ${x.gallery.map((g, i) => `<figure class="g-${i + 1}" data-reveal>
          <div class="media${i === 0 ? ' cut' : ''}">${img(g, { w: i === 0 ? 1000 : 640, ratio: i === 0 ? 4 / 3 : 16 / 10, sizes: i === 0 ? '(max-width: 900px) 100vw, 680px' : '(max-width: 900px) 100vw, 480px' })}</div>
          <figcaption>${g.cap}</figcaption>
        </figure>`).join('\n        ')}
      </div>`;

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
          <p class="pd-type" data-hero>${types[x.type].name}</p>
          <h1 class="h-page" id="pd-title" data-hero>${x.title}</h1>
          <p class="lead" data-hero>${x.lead}</p>
          <div class="hero-actions" data-hero>
            <a class="btn btn-primary" href="${quote(p)}">Minta penawaran</a>
            <button class="text-link" type="button" data-open-quick-call>Schedule Quick Call</button>
          </div>
        </div>
        <!-- Foto sementara (Unsplash License). Ganti dengan foto pekerjaan PT YODE untuk layanan ini. -->
        <figure class="media cut pd-photo" data-hero="media">${img(x.hero || x.img, { w: 1000, ratio: 5 / 4, sizes: '(max-width: 900px) 100vw, 560px', eager: true })}</figure>
      </div>
      <dl class="pd-spec" data-hero>
        <div><dt>Bentuk layanan</dt><dd>${types[x.type].short}</dd></div>
        <div><dt>Jadwal</dt><dd>${x.schedule}</dd></div>
        <div><dt>Cocok untuk</dt><dd>${x.sectors.map((s) => sectorName[s]).join(', ')}</dd></div>
        <div><dt>Pemantauan</dt><dd>Task Management System</dd></div>
      </dl>
    </div>
  </section>

  <section class="pd-scope" aria-labelledby="scope-title">
    <div class="container">
      <div class="pd-scope-head" data-reveal-group>
        <h2 class="h-section" id="scope-title" data-reveal>Ruang lingkup pekerjaan</h2>
        <p class="lead" data-reveal>${x.intro}</p>
      </div>
      <div class="scope-table" data-reveal-group="0.08">
        ${x.scope.map((c, i) => `
        <div class="scope-row" data-reveal>
          <h3><span class="num" aria-hidden="true">0${i + 1}</span>${c.title}</h3>
          <ul>${c.items.map((it) => `<li>${icon.check}<span>${it}</span></li>`).join('')}</ul>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="pd-gallery-sec" aria-labelledby="gal-title">
    <div class="container">
      <div class="pd-gal-head">
        <h2 class="h-card" id="gal-title">${x.pair ? 'Sebelum dan sesudah' : 'Galeri pekerjaan'}</h2>
        <!-- CATATAN INTERNAL: foto galeri masih sementara (Unsplash License). Ganti dengan dokumentasi pekerjaan PT YODE untuk layanan ini. -->
        <p>Foto ilustrasi, akan diganti dokumentasi pekerjaan tim YODE.</p>
      </div>
      ${gallery()}
    </div>
  </section>

  <section class="std on-dark" aria-labelledby="std-title">
    <div class="container std-grid">
      <div class="std-head">
        <h2 class="h-section" id="std-title">Cara kami menjalankannya</h2>
        <p class="lead">Tiga kebiasaan kerja yang membuat hasil tetap sama dari hari ke hari.</p>
      </div>
      <ol class="std-steps" data-reveal-group="0.12">
        ${x.standards.map((s, i) => `
        <li data-reveal>
          <span class="num" aria-hidden="true">0${i + 1}</span>
          <div><h3>${s.title}</h3><p>${s.text}</p></div>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="pd-faq" aria-labelledby="pd-faq-title">
    <div class="container pd-faq-grid">
      <div data-reveal-group>
        <h2 class="h-section" id="pd-faq-title" data-reveal>Pertanyaan tentang layanan ini</h2>
        <a class="text-link" href="${p}faq/" data-reveal>Lihat semua FAQ</a>
      </div>
      <div data-reveal-group><div data-reveal>${accordion(x.faqs)}</div></div>
    </div>
  </section>

  <section class="related" aria-labelledby="rel-title">
    <div class="container">
      <div class="related-head">
        <h2 class="h-card" id="rel-title">Layanan terkait</h2>
        <a class="text-link" href="${p}layanan/">Semua layanan</a>
      </div>
      <ul class="rel-grid" data-reveal-group="0.08">
        ${x.related.map((s) => relatedCard(p, productBySlug[s])).join('\n        ')}
      </ul>
    </div>
  </section>

  ${ctaPanel(p, {
    title: 'Butuh rencana kerja untuk fasilitas Anda?',
    text: 'Ceritakan jenis tempat, luas area, dan jadwal yang Anda butuhkan. Kami siapkan rencana kerja dan penawaran tertulis.',
    secondary: { href: quote(p), label: 'Minta penawaran tertulis' },
  })}
`,
  };
}
