import { company, sectors } from '../data/site.mjs';
import { products } from '../data/products.mjs';
import { crumbs, accordion, img, icon } from '../layout.mjs';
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
  <section class="ar-hero on-dark" aria-labelledby="contact-title">
    <!-- Foto sementara (Unsplash License). Ganti dengan foto kantor atau tim PT YODE. -->
    <figure class="ar-hero-media" data-hero="media">${img({ id: '1759038086403-c607d67bb245', alt: '', pos: '50% 50%' }, { w: 1920, ratio: 16 / 9, sizes: '100vw', eager: true })}</figure>
    <div class="container ar-hero-inner">
      ${crumbs(p, [{ label: 'Kontak' }])}
      <div class="ar-hero-copy">
        <h1 class="h-page" id="contact-title" data-hero>Hubungi tim YODE</h1>
        <p class="lead" data-hero>Isi formulir untuk penawaran tertulis, atau hubungi kami langsung pada jam kerja.</p>
      </div>
    </div>
  </section>

  <section class="contact-main" aria-label="Saluran kontak dan formulir penawaran">
    <div class="container contact-grid">
      <div class="contact-copy" data-reveal-group>
        <h2 class="h-section" data-reveal>Bicarakan kebutuhan fasilitas Anda</h2>
        <p class="lead" data-reveal>Kami membalas pada hari kerja. Untuk pertanyaan singkat, telepon atau WhatsApp paling cepat.</p>
        <!-- CATATAN INTERNAL: kontak DUMMY (src/data/site.mjs). Sengaja teks biasa (bukan tel:/mailto:) supaya tidak
             menghubungi pihak lain. Setelah diganti kontak asli, jadikan tautan tel:, https://wa.me/, dan mailto:. -->
        <dl class="channels" data-reveal>
          <div><span class="ch-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z"/></svg></span><dt>Telepon</dt><dd>${company.phone}</dd></div>
          <div><span class="ch-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z"/></svg></span><dt>WhatsApp</dt><dd>${company.whatsapp}</dd></div>
          <div><span class="ch-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span><dt>Email</dt><dd>${company.email}</dd></div>
          <div><span class="ch-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><dt>Jam kerja</dt><dd>${company.hours}</dd></div>
        </dl>
        <div class="next-steps" data-reveal>
          <h3>Setelah Anda mengirim permintaan</h3>
          <ol>
            <li><b>1</b><span>Tim kami menghubungi Anda pada hari kerja untuk memahami kebutuhan.</span></li>
            <li><b>2</b><span>Bila perlu, kami meninjau lokasi untuk memetakan area dan jadwal.</span></li>
            <li><b>3</b><span>Anda menerima rencana kerja dan penawaran tertulis.</span></li>
          </ol>
        </div>
      </div>

        <div class="form-panel cut" data-reveal>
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

  <section class="contact-map" id="lokasi" aria-labelledby="map-title">
    <div class="container">
      <div class="map-head" data-reveal-group>
        <h2 class="h-section" id="map-title" data-reveal>Lokasi kantor</h2>
        <p class="lead" data-reveal>Kunjungan ke kantor sebaiknya dijadwalkan lebih dulu lewat telepon atau WhatsApp.</p>
      </div>
      <!-- CATATAN INTERNAL: alamat DUMMY, jadi titik peta hanya perkiraan. Setelah alamat asli tersedia,
           ganti company.address di src/data/site.mjs; peta dan tautan petunjuk arah ikut berubah. -->
      <div class="map-frame cut" data-reveal>
        <iframe title="Peta lokasi kantor PT YODE" src="https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&amp;z=15&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        <aside class="map-card" aria-label="Alamat kantor">
          <h3>Kantor PT YODE</h3>
          <p>${company.address}</p>
          <p class="map-hours">${company.hours}</p>
          <a class="btn btn-primary btn-sm" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(company.mapQuery)}" target="_blank" rel="noopener">Petunjuk arah</a>
        </aside>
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
