// Halaman Kontak. Konten: content/contact.json; kontak dari Info perusahaan (content/site.json);
// pilihan jenis tempat dan layanan di formulir mengikuti daftar sektor dan layanan yang tayang.
import { contact as c } from '../content.mjs';
import { company, sectors } from '../data/site.mjs';
import { products } from '../data/products.mjs';
import { crumbs, accordion, img, esc } from '../layout.mjs';
import { faqById } from './faq.mjs';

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
  title: c.seo.title,
  description: c.seo.description,
  body: (p) => {
    const penawaran = (c.faq.questions || []).map((id) => faqById[id]).filter(Boolean);
    return `
  <section class="ar-hero on-dark" aria-labelledby="contact-title">
    <figure class="ar-hero-media" data-hero="media">${img(c.hero.image, { w: 1920, ratio: 16 / 9, sizes: '100vw', eager: true })}</figure>
    <div class="container ar-hero-inner">
      ${crumbs(p, [{ label: 'Kontak' }])}
      <div class="ar-hero-copy">
        <h1 class="h-page" id="contact-title" data-hero>${esc(c.hero.title)}</h1>
        <p class="lead" data-hero>${esc(c.hero.lead)}</p>
      </div>
    </div>
  </section>

  <section class="contact-main" aria-label="Saluran kontak dan formulir penawaran">
    <div class="container contact-grid">
      <div class="contact-copy" data-reveal-group>
        <h2 class="h-section" data-reveal>${esc(c.intro.title)}</h2>
        <p class="lead" data-reveal>${esc(c.intro.lead)}</p>
        <dl class="channels" data-reveal>
          <div><span class="ch-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z"/></svg></span><dt>Telepon</dt><dd>${esc(company.phone)}</dd></div>
          <div><span class="ch-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z"/></svg></span><dt>WhatsApp</dt><dd>${esc(company.whatsapp)}</dd></div>
          <div><span class="ch-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span><dt>Email</dt><dd>${esc(company.email)}</dd></div>
          <div><span class="ch-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><dt>Jam kerja</dt><dd>${esc(company.hours)}</dd></div>
        </dl>
        <div class="next-steps" data-reveal>
          <h3>${esc(c.nextSteps.title)}</h3>
          <ol>
            ${c.nextSteps.steps.map((t, i) => `<li><b>${i + 1}</b><span>${esc(t)}</span></li>`).join('\n            ')}
          </ol>
        </div>
      </div>

        <div class="form-panel cut" data-reveal>
          <h2 class="h-card">${esc(c.form.title)}</h2>
          <p>${esc(c.form.note)}</p>
          <form id="contact-form" novalidate>
            <div class="form-grid">
              ${field('k-name', 'Nama lengkap', '<input id="k-name" name="name" type="text" autocomplete="name" required aria-describedby="k-name-err">')}
              ${field('k-company', 'Perusahaan / instansi', '<input id="k-company" name="company" type="text" autocomplete="organization" required aria-describedby="k-company-err">')}
              ${field('k-email', 'Email kerja', '<input id="k-email" name="email" type="email" autocomplete="email" required aria-describedby="k-email-err">')}
              ${field('k-phone', 'Nomor telepon / WhatsApp', '<input id="k-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required aria-describedby="k-phone-err">')}
              ${field('k-workplace', 'Jenis tempat kerja', `<select id="k-workplace" name="workplace" required aria-describedby="k-workplace-err">
                <option value="">Pilih jenis tempat</option>
                ${sectors.map((s) => `<option value="${s.key}">${esc(s.name)} (${esc(s.sub.toLowerCase())})</option>`).join('\n                ')}
                <option value="lainnya">Lainnya</option>
              </select>`)}
              ${field('k-service', 'Layanan yang dibutuhkan', `<select id="k-service" name="service" required aria-describedby="k-service-err">
                <option value="">Pilih layanan</option>
                ${products.map((x) => `<option value="${x.slug}">${esc(x.title)}</option>`).join('\n                ')}
                <option value="belum-yakin">Belum yakin, butuh saran</option>
              </select>`)}
              ${field('k-area', 'Perkiraan luas area', `<select id="k-area" name="area">
                <option value="">Pilih perkiraan</option>
                ${c.form.areaOptions.map((o) => `<option>${esc(o)}</option>`).join('\n                ')}
              </select>`, { opt: true, full: true })}
              ${field('k-message', 'Catatan kebutuhan', `<textarea id="k-message" name="message" placeholder="${esc(c.form.messagePlaceholder)}"></textarea>`, { opt: true, full: true })}
            </div>
            <div class="form-actions">
              <button class="btn btn-primary" type="submit"><span class="spinner" aria-hidden="true"></span><span class="btn-text">${esc(c.form.submitLabel)}</span></button>
              <small>${esc(c.form.privacyNote)}</small>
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
        <h2 class="h-section" id="map-title" data-reveal>${esc(c.map.title)}</h2>
        <p class="lead" data-reveal>${esc(c.map.lead)}</p>
      </div>
      <div class="map-frame cut" data-reveal>
        <iframe title="Peta lokasi kantor PT YODE" src="https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&amp;z=15&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        <aside class="map-card" aria-label="Alamat kantor">
          <h3>${esc(c.map.cardTitle)}</h3>
          <p>${esc(company.address)}</p>
          <p class="map-hours">${esc(company.hours)}</p>
          <a class="btn btn-primary btn-sm" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(company.mapQuery)}" target="_blank" rel="noopener">${esc(c.map.buttonLabel)}</a>
        </aside>
      </div>
    </div>
  </section>

  ${penawaran.length ? `<section class="contact-faq" aria-labelledby="cf-title">
    <div class="container contact-faq-grid">
      <div data-reveal-group>
        <h2 class="h-section" id="cf-title" data-reveal>${esc(c.faq.title)}</h2>
        <p class="lead" data-reveal>${esc(c.faq.lead)}</p>
        <a class="text-link" href="${p}faq/" data-reveal>Lihat semua FAQ</a>
      </div>
      <div data-reveal-group><div data-reveal>${accordion(penawaran.map(({ q, a }) => ({ q, a })))}</div></div>
    </div>
  </section>` : ''}
`;
  },
};
