import { sectors, sectorName, types } from '../data/site.mjs';
import { products } from '../data/products.mjs';
import { crumbs, ctaPanel, img, icon } from '../layout.mjs';

// Satu baris layanan. Seluruh baris bisa diklik lewat tautan judul (tautan "melebar").
export function productRow(p, x, { base = 'produk/', thumb = 200 } = {}) {
  return `<li class="p-row" data-type="${x.type}" data-sectors="${x.sectors.join(' ')}" data-reveal>
          <div class="media p-thumb">${img(x.img, { w: Math.round(thumb * 1.6), ratio: 4 / 3, sizes: `(max-width: 640px) 96px, ${thumb}px` })}</div>
          <div class="p-row-body">
            <h3><a class="stretch" href="${p}${base}${x.slug}/">${x.title}</a></h3>
            <p>${x.summary}</p>
            <ul class="tags" aria-label="Sektor">${x.sectors.map((s) => `<li>${sectorName[s]}</li>`).join('')}</ul>
          </div>
          <span class="p-arrow" aria-hidden="true">${icon.arrow}</span>
        </li>`;
}

export const productsPage = {
  path: 'produk/',
  depth: 1,
  active: 'produk',
  title: 'Produk & Layanan Kebersihan | PT YODE',
  description: 'Tujuh layanan kebersihan PT YODE untuk fasilitas kesehatan, kantor, ruang produksi makanan dan minuman, serta fasilitas umum: penempatan petugas harian dan deep cleaning.',
  body: (p) => {
    const count = (t) => products.filter((x) => x.type === t).length;
    return `
  <section class="page-head" aria-labelledby="produk-title">
    <div class="container">
      ${crumbs(p, [{ label: 'Produk' }])}
      <div class="page-head-grid">
        <div>
          <h1 class="h-page" id="produk-title" data-hero>Produk &amp; layanan</h1>
        </div>
        <p class="lead" data-hero>Tujuh layanan dalam dua bentuk kerja sama: petugas yang ditempatkan rutin di lokasi Anda, atau pembersihan menyeluruh per proyek.</p>
      </div>
    </div>
  </section>

  <div class="container" data-product-filter>
    <form class="p-toolbar" role="search" aria-label="Saring layanan" onsubmit="return false" data-hero>
      <fieldset class="seg">
        <legend>Bentuk layanan</legend>
        <input type="radio" name="tipe" id="t-semua" value="semua" checked><label for="t-semua">Semua <span class="n">${products.length}</span></label>
        <input type="radio" name="tipe" id="t-tenaga" value="tenaga"><label for="t-tenaga">${types.tenaga.short} <span class="n">${count('tenaga')}</span></label>
        <input type="radio" name="tipe" id="t-deep" value="deep"><label for="t-deep">${types.deep.short} <span class="n">${count('deep')}</span></label>
      </fieldset>
      <div class="field">
        <label for="f-sector">Sektor</label>
        <select id="f-sector" name="sektor">
          <option value="">Semua sektor</option>
          ${sectors.map((s) => `<option value="${s.key}">${s.name}</option>`).join('\n          ')}
        </select>
      </div>
      <p class="result-count" data-result-count aria-live="polite">Menampilkan ${products.length} dari ${products.length} layanan.</p>
    </form>

    <div class="p-catalog">
      ${['tenaga', 'deep'].map((t) => `
      <section class="p-group" data-type="${t}" aria-labelledby="g-${t}">
        <div class="p-group-head" data-reveal-group>
          <h2 id="g-${t}" data-reveal>${types[t].name}</h2>
          <p data-reveal>${types[t].text}</p>
          <p class="count" data-reveal>${count(t)} layanan</p>
        </div>
        <ul class="p-list" data-reveal-group="0.08">
        ${products.filter((x) => x.type === t).map((x) => productRow(p, x)).join('\n        ')}
        </ul>
      </section>`).join('')}

      <div class="empty" data-empty hidden>
        <h2>Belum ada layanan untuk kombinasi ini</h2>
        <p>Coba pilih sektor lain, atau tampilkan semua layanan. Anda juga bisa menceritakan kebutuhan Anda langsung kepada tim kami.</p>
        <button class="btn btn-quiet btn-sm" type="button" data-reset>Tampilkan semua layanan</button>
      </div>
    </div>
  </div>

  ${ctaPanel(p, {
    title: 'Belum yakin layanan mana yang cocok?',
    text: 'Ceritakan fasilitas Anda dalam panggilan 15 menit. Kami bantu memilih bentuk layanan dan jadwal yang sesuai.',
  })}
`;
  },
};
