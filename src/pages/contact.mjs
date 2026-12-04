import { company, sectors } from '../data/site.mjs';
import { products } from '../data/products.mjs';
import { crumbs, accordion } from '../layout.mjs';
import { faqGroups } from './faq.mjs';

const field = (id, label, input, { full = false, opt = false } = {}) => `
            <div class="field${full ? ' full' : ''}">
              <label for="${id}">${label}${opt ? ' <span class="opt">(opsional)</span>' : ''}</label>
              ${input}
              ${opt ? '' : `<p class="error" id="${id}-err"></p>`}
            </div>`;

export const contactPage = {
  path: 'contact/',
  depth: 1,
  active: 'contact',
  title: 'Kontak & Permintaan Penawaran | PT YODE',
  description: 'Hubungi PT Yasa Optima Daya Ecoclean (YODE) untuk konsultasi dan penawaran layanan kebersihan: telepon, WhatsApp, email, atau formulir permintaan penawaran.',
  body: (p) => {
    const penawaran = faqGroups.find((g) => g.id === 'penawaran').items.slice(0, 3);
    return `
  <section class="contact-top on-dark" aria-labelledby="contact-title">
    <div class="container">
      ${crumbs(p, [{ label: 'Kontak' }])}
      <div class="contact-grid">
        <div class="contact-copy">
          <h1 class="h-page" id="contact-title" data-hero>Bicarakan kebutuhan fasilitas Anda</h1>
          <p class="lead" data-hero>Isi formulir untuk penawaran tertulis, atau hubungi kami langsung pada jam kerja.</p>
          <!-- CATATAN INTERNAL: kontak DUMMY (src/data/site.mjs). Sengaja teks biasa (bukan tel:/mailto:) supaya tidak
               menghubungi pihak lain. Setelah diganti kontak asli, jadikan tautan tel:, https://wa.me/, dan mailto:. -->
          <dl class="channels" data-hero>
            <div><dt>Telepon</dt><dd>${company.phone}</dd></div>
            <div><dt>WhatsApp</dt><dd>${company.whatsapp}</dd></div>
            <div><dt>Email</dt><dd>${company.email}</dd></div>
            <div><dt>Kantor</dt><dd>${company.address}<small>${company.hours}</small></dd></div>
          </dl>
        </div>

        <div class="form-panel cut" data-hero>
          <h2 class="h-card">Minta penawaran</h2>
          <p>Semua kolom wajib diisi kecuali yang bertanda opsional. Kami membalas pada hari kerja.</p>
          <form id="contact-form" novalidate>
            <div class="form-grid">
              ${field('k-name', 'Nama lengkap', '<input id="k-name" name="name" type="text" autocomplete="name" required aria-describedby="k-name-err">')}
              ${field('k-company', 'Perusahaan / instansi', '<input id="k-company" name="company" type="text" autocomplete="organization" required aria-describedby="k-company-err">')}
              ${field('k-email', 'Email kerja', '<input id="k-email" name="email" type="email" autocomplete="email" required aria-describedby="k-email-err">')}
              ${field('k-phone', 'Nomor telepon / WhatsApp', '<input id="k-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required aria-describedby="k-phone-err">')}
              ${field('k-workplace', 'Jenis tempat kerja', `<select id="k-workplace" name="workplace" required aria-describedby="k-workplace-err">
                <option value="">Pilih jenis tempat</option>
                ${sectors.map((s) => `<option value="${s.key}">${s.name} (${s.sub.toLowerCase()})</option>`).join('\n                ')}
                <option value="lainnya">Lainnya</option>
              </select>`)}
              ${field('k-service', 'Layanan yang dibutuhkan', `<select id="k-service" name="service" required aria-describedby="k-service-err">
                <option value="">Pilih layanan</option>
                ${products.map((x) => `<option value="${x.slug}">${x.title}</option>`).join('\n                ')}
                <option value="belum-yakin">Belum yakin, butuh saran</option>
              </select>`)}
              ${field('k-area', 'Perkiraan luas area', `<select id="k-area" name="area">
                <option value="">Pilih perkiraan</option>
                <option>Di bawah 500 m²</option>
                <option>500 sampai 2.000 m²</option>
                <option>2.000 sampai 5.000 m²</option>
                <option>Di atas 5.000 m²</option>
                <option>Belum tahu</option>
              </select>`, { opt: true, full: true })}
              ${field('k-message', 'Catatan kebutuhan', '<textarea id="k-message" name="message" placeholder="Contoh: klinik 2 lantai, butuh 3 petugas shift pagi mulai bulan depan"></textarea>', { opt: true, full: true })}
            </div>
            <div class="form-actions">
              <button class="btn btn-primary" type="submit"><span class="spinner" aria-hidden="true"></span><span class="btn-text">Kirim permintaan</span></button>
              <small>Data Anda hanya dipakai untuk menghubungi Anda terkait permintaan ini.</small>
            </div>
            <div class="form-status" role="status" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <section class="contact-faq" aria-labelledby="cf-title">
    <div class="container contact-faq-grid">
      <div data-reveal-group>
        <h2 class="h-section" id="cf-title" data-reveal>Sebelum menghubungi kami</h2>
        <p class="lead" data-reveal>Tiga hal yang paling sering ditanyakan tentang penawaran.</p>
        <a class="text-link" href="${p}faq/" data-reveal>Lihat semua FAQ</a>
      </div>
      <div data-reveal-group><div data-reveal>${accordion(penawaran.map(({ q, a }) => ({ q, a })))}</div></div>
    </div>
  </section>
`;
  },
};
