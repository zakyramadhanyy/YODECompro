import { sectorName, types } from '../data/site.mjs';
import { productBySlug } from '../data/products.mjs';
import { crumbs, ctaPanel, img, checks, accordion } from '../layout.mjs';
import { productRow } from './products.mjs';

export function productDetail(x) {
  const quote = (p) => `${p}contact/?layanan=${x.slug}`;
  const media = (p) => x.pair
    ? `<div class="pd-pair">
        <figure>
          <div class="media cut" data-hero="media">${img(x.pair.before, { w: 900, ratio: 4 / 3, sizes: '(max-width: 640px) 100vw, 600px', eager: true })}</div>
          <figcaption><b>${x.pair.before.cap}:</b> ${x.pair.before.note}</figcaption>
        </figure>
        <figure>
          <div class="media" data-hero="media">${img(x.pair.after, { w: 900, ratio: 4 / 3, sizes: '(max-width: 640px) 100vw, 600px', eager: true })}</div>
          <figcaption><b>${x.pair.after.cap}:</b> ${x.pair.after.note}</figcaption>
        </figure>
      </div>`
    : `<figure class="media cut" data-hero="media">${img(x.img, { w: 1400, ratio: 21 / 8, sizes: '(max-width: 1200px) 100vw, 1200px', eager: true })}</figure>`;

  return {
    path: `produk/${x.slug}/`,
    depth: 2,
    active: `produk:${x.slug}`,
    title: `${x.title.charAt(0).toUpperCase() + x.title.slice(1)} | PT YODE`,
    description: x.lead,
    body: (p) => `
  <section class="pd-head" aria-labelledby="pd-title">
    <div class="container">
      ${crumbs(p, [{ href: 'produk/', label: 'Produk' }, { label: x.title }])}
      <div class="pd-grid">
        <div class="pd-intro">
          <h1 class="h-page" id="pd-title" data-hero>${x.title}</h1>
          <p class="lead" data-hero>${x.lead}</p>
          <div class="hero-actions" data-hero>
            <a class="btn btn-primary" href="${quote(p)}">Minta penawaran</a>
            <button class="text-link" type="button" data-open-quick-call>Schedule Quick Call</button>
          </div>
        </div>
        <aside class="pd-summary cut" aria-labelledby="pd-sum-title" data-hero>
          <h2 id="pd-sum-title">Ringkasan layanan</h2>
          <dl class="facts">
            <div><dt>Bentuk layanan</dt><dd>${types[x.type].name}</dd></div>
            <div><dt>Jadwal</dt><dd>${x.schedule}</dd></div>
            <div><dt>Cocok untuk</dt><dd><ul class="tags">${x.sectors.map((s) => `<li>${sectorName[s]}</li>`).join('')}</ul></dd></div>
            <div><dt>Pemantauan</dt><dd>Task Management System PT YODE</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  </section>

  <div class="container pd-media">
    <!-- Foto sementara (Unsplash License). Ganti dengan foto pekerjaan PT YODE untuk layanan ini. -->
    ${media(p)}
  </div>

  <section class="pd-about" aria-labelledby="scope-title">
    <div class="container">
      <div class="pd-about-grid" data-reveal-group>
        <div>
          <h2 class="h-section" id="scope-title" data-reveal>Ruang lingkup pekerjaan</h2>
        </div>
        <div class="profile-copy">
          ${x.intro.map((t, i) => `<p${i === 0 ? ' class="big"' : ''} data-reveal>${t}</p>`).join('\n          ')}
        </div>
      </div>
      <div class="scope" data-reveal-group="0.1">
        ${x.scope.map((c) => `
        <div class="scope-col" data-reveal>
          <h3>${c.title}</h3>
          ${checks(c.items)}
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="std on-dark" aria-labelledby="std-title">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="h-section" id="std-title">Cara kami menjalankannya</h2>
        </div>
        <p class="lead">Tiga kebiasaan kerja yang membuat hasil tetap sama dari hari ke hari.</p>
      </div>
      <div class="std-list" data-reveal-group="0.12">
        ${x.standards.map((s, i) => `
        <article class="std-item" data-reveal>
          <span class="num" aria-hidden="true">0${i + 1}</span>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="pd-faq" aria-labelledby="pd-faq-title">
    <div class="container pd-faq-grid">
      <div data-reveal-group>
        <h2 class="h-section" id="pd-faq-title" data-reveal>Pertanyaan tentang layanan ini</h2>
        <p class="lead" data-reveal>Jawaban singkat untuk hal yang paling sering ditanyakan sebelum kerja sama dimulai.</p>
        <a class="text-link" href="${p}faq/" data-reveal>Lihat semua FAQ</a>
      </div>
      <div data-reveal-group><div data-reveal>${accordion(x.faqs)}</div></div>
    </div>
  </section>

  <section class="related" aria-labelledby="rel-title">
    <div class="container">
      <div class="related-head">
        <h2 class="h-card" id="rel-title">Layanan terkait</h2>
        <a class="text-link" href="${p}produk/">Semua produk &amp; layanan</a>
      </div>
      <ul class="p-list" data-reveal-group="0.08">
        ${x.related.map((s) => productRow(p, productBySlug[s], { thumb: 160 })).join('\n        ')}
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
