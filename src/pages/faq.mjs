// Halaman FAQ. Konten: content/faq.json. Pertanyaan berstatus draft tidak ditampilkan.
import { faqDoc, published } from '../content.mjs';
import { company } from '../data/site.mjs';
import { crumbs, ctaPanel, accordion, icon, img, esc } from '../layout.mjs';

// Kategori FAQ yang tampil (hanya pertanyaan yang tayang; kategori kosong disembunyikan).
export const faqGroups = faqDoc.groups
  .map((g) => ({ ...g, items: published(g.items) }))
  .filter((g) => g.items.length);
export const faqById = Object.fromEntries(faqGroups.flatMap((g) => g.items).map((f) => [f.id, f]));

export const faqPage = {
  path: 'faq/',
  depth: 1,
  active: 'faq',
  title: faqDoc.seo.title,
  description: faqDoc.seo.description,
  body: (p) => {
    const total = faqGroups.reduce((n, g) => n + g.items.length, 0);
    return `
  <section class="ar-hero faq-hero on-dark" aria-labelledby="faq-title">
    <figure class="ar-hero-media" data-hero="media">${img(faqDoc.hero.image, { w: 1920, ratio: 16 / 9, sizes: '100vw', eager: true })}</figure>
    <div class="container ar-hero-inner">
      ${crumbs(p, [{ label: 'FAQ' }])}
      <div class="ar-hero-copy faq-hero-copy">
        <h1 class="h-page" id="faq-title" data-hero>${esc(faqDoc.hero.title)}</h1>
        <p class="lead" data-hero>${esc(String(faqDoc.hero.lead).replace('{jumlah}', total))}</p>
      </div>
    </div>
  </section>

  <div class="container faq-layout">
    <nav class="faq-nav" aria-labelledby="faq-nav-title" data-spy>
      <h2 id="faq-nav-title">Kategori</h2>
      <ol>
        ${faqGroups.map((g) => `<li><a href="#${g.id}"><span>${esc(g.title)}</span><span class="n">${g.items.length}</span></a></li>`).join('\n        ')}
      </ol>
    </nav>
    <div class="faq-groups">
      <form class="search faq-search" role="search" onsubmit="return false">
        <label class="visually-hidden" for="faq-search">Cari pertanyaan</label>
        <input id="faq-search" type="search" autocomplete="off" placeholder="Cari pertanyaan">
          ${icon.search}
        <button class="clear" type="button" aria-label="Hapus pencarian" hidden>${icon.close}</button>
      </form>
      <p class="result-count" data-result-count aria-live="polite"></p>
      ${faqGroups.map((g) => `
      <section class="faq-group" id="${g.id}" aria-labelledby="${g.id}-title" data-reveal-group>
        <h2 id="${g.id}-title" data-reveal>${esc(g.title)}</h2>
        <div data-reveal>${accordion(g.items)}</div>
      </section>`).join('')}
      <div class="empty" data-empty hidden>
        <h2>Tidak ada pertanyaan yang cocok dengan <span data-empty-query>pencarian ini</span></h2>
        <p>Coba kata kunci lain, atau tanyakan langsung kepada tim kami. Kami menjawab pada hari kerja, ${esc(String(company.hours).toLowerCase())}.</p>
        <button class="btn btn-quiet btn-sm" type="button" data-reset>Tampilkan semua pertanyaan</button>
      </div>
    </div>
  </div>

  ${ctaPanel(p, faqDoc.cta)}
`;
  },
};
