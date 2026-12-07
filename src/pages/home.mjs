// Beranda. Konten: content/home.json (hero, statistik, keunggulan, testimoni, artikel, CTA)
// dan content/sectors.json (tab enam tempat kerja). Tata letak mengikuti desain Beranda yang sudah disetujui.
import { home, published } from '../content.mjs';
import { company, sectors, waLink } from '../data/site.mjs';
import { productBySlug } from '../data/products.mjs';
import { articles } from '../data/articles.mjs';
import { esc, imageUrl } from '../layout.mjs';
import { articleCard } from './articles.mjs';

const arrowUp = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const check = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const pad = (n) => String(n).padStart(2, '0');
const initials = (name) => String(name).replace(/[^A-Za-zÀ-ÿ ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
const href = (p, link) => (/^(https?:|mailto:|tel:|#)/.test(link || '') ? link : `${p}${link || ''}`);
const pos = (image) => (image && image.pos ? ` style="object-position: ${esc(image.pos)}"` : '');

export const homePage = {
  path: '',
  depth: 0,
  active: 'home',
  title: home.seo.title,
  description: home.seo.description,
  body: (p) => {
    const { hero, stats, workplaces, advantages, testimonials, cta } = home;
    const heroSrc = hero.image.src;
    const quotes = published(testimonials.items);
    const [featured, ...side] = quotes;
    const latest = articles.slice(0, 3);
    const person = (t) => `<figcaption class="t-person">
            <span class="avatar" aria-hidden="true">${esc(initials(t.name))}</span>
            <span class="who"><b>${esc(t.name)}</b><span>${esc(t.role)}</span></span>
          </figcaption>`;
    return `
  <!-- HERO & CTA, dengan STATISTIK di dasar hero (content/home.json: hero, stats) -->
  <section class="hero on-dark" aria-labelledby="hero-title">
    <figure class="hero-media" aria-hidden="true">
      <img src="${esc(imageUrl(heroSrc, 1600, 0, 75))}"
        srcset="${[800, 1280, 1920, 2560].map((w) => `${esc(imageUrl(heroSrc, w, 0, 75))} ${w}w`).join(', ')}"
        sizes="100vw" width="1920" height="1280" fetchpriority="high" alt="${esc(hero.image.alt)}"${pos(hero.image)}>
    </figure>
    <div class="hero-shade" aria-hidden="true"></div>

    <div class="container hero-body">
      <div class="hero-copy">
        <h1 class="h-display" id="hero-title" data-hero>${esc(hero.title)}</h1>
        <p class="lead" data-hero>${esc(hero.lead)}</p>
        <div class="hero-actions" data-hero>
          <a class="btn-hero" href="${esc(href(p, hero.buttonLink))}">${esc(hero.buttonLabel)}<span class="btn-dot" aria-hidden="true">${arrowUp}</span></a>
          ${hero.linkLabel ? `<a class="link-quiet" href="#workplaces">${esc(hero.linkLabel)}</a>` : ''}
        </div>
      </div>
      ${hero.card && hero.card.show !== false ? `<a class="hero-card" href="${esc(href(p, hero.card.link))}">
        <span class="hero-card-media"><img src="${esc(imageUrl(hero.card.image.src, 520, 390, 75))}" width="520" height="390" alt="${esc(hero.card.image.alt)}" loading="lazy"${pos(hero.card.image)}></span>
        <span class="hero-card-text">
          <span class="hero-card-title">${esc(hero.card.title)}</span>
          <span class="circle-arrow" aria-hidden="true">${arrowUp}</span>
        </span>
      </a>` : ''}
    </div>

    <div class="container hero-foot">
      <dl class="stats" aria-label="PT YODE dalam angka">
        ${stats.map((s) => `<div class="stat"><dt class="stat-label">${esc(s.label)}</dt><dd class="stat-num"><span class="count">${esc(s.value)}</span>${esc(s.suffix || '')}</dd></div>`).join('\n        ')}
      </dl>
    </div>
  </section>

  <!-- WORKPLACES (content/sectors.json) -->
  <section class="workplaces" id="workplaces" aria-labelledby="wp-title">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="h-section" id="wp-title">${esc(workplaces.title)}</h2>
        </div>
      </div>

      <div class="wp-layout">
        <div class="wp-tabs" role="tablist" aria-label="Jenis tempat kerja">
          ${sectors.map((s, i) => `<button class="wp-tab" role="tab" id="tab-${s.key}" aria-controls="panel-${s.key}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" type="button">
            <span class="num">${pad(i + 1)}</span><span class="name">${esc(s.name)}</span><span class="sub">${esc(s.sub)}</span>
          </button>`).join('\n          ')}
        </div>

        <div class="wp-panels">
          ${sectors.map((s, i) => {
            const services = (s.services || []).map((slug) => productBySlug[slug]).filter(Boolean);
            return `<div class="wp-panel" role="tabpanel" id="panel-${s.key}" aria-labelledby="tab-${s.key}" data-workplace="${esc(s.name)}" tabindex="0"${i === 0 ? '' : ' hidden'}>
            <figure class="media cut"><img src="${esc(imageUrl(s.image.src, 1000, 850))}" width="1000" height="850" loading="lazy" alt="${esc(s.image.alt)}"${pos(s.image)}></figure>
            <div class="wp-body">
              <h3 class="h-card">${esc(s.homeTitle)}</h3>
              <p>${esc(s.homeText)}</p>
              ${services.length ? `<div class="wp-services">
                <p class="wp-services-title">${esc(workplaces.servicesLabel)}</p>
                <ul>
                  ${services.map((x) => `<li>${check}<a href="${p}layanan/${x.slug}/">${esc(x.title)}</a></li>`).join('\n                  ')}
                </ul>
              </div>` : ''}
              ${s.ctaLabel ? `<a class="text-link" href="${esc(waLink(s.waMessage))}" target="_blank" rel="noopener">${esc(s.ctaLabel)}</a>` : ''}
            </div>
          </div>`;
          }).join('\n\n          ')}
        </div>
      </div>
    </div>
  </section>

  <!-- KEUNGGULAN KAMI (content/home.json: advantages) -->
  <section class="advantages on-dark" id="keunggulan" aria-labelledby="adv-title">
    <div class="container">
      <h2 class="h-section adv-title" id="adv-title">${esc(advantages.title)}</h2>
    </div>
    <div class="container adv-grid">
      <div class="adv-intro">
        <figure>
          <img class="cut" src="${esc(imageUrl(advantages.image.src, 900))}" width="900" height="990" loading="lazy" alt="${esc(advantages.image.alt)}"${pos(advantages.image)}>
        </figure>
      </div>

      <div class="adv-content">
        <article class="adv-feature">
          <span class="adv-rule" aria-hidden="true"></span>
          <span class="num" aria-hidden="true">01</span>
          <h3>${esc(advantages.featured.title)}</h3>
          <p>${esc(advantages.featured.text)}</p>
        </article>

        <div class="adv-list">
          ${advantages.items.map((a, i) => `<article class="adv-item">
            <span class="adv-item-rule" aria-hidden="true"></span>
            <span class="num" aria-hidden="true">${pad(i + 2)}</span>
            <h3>${esc(a.title)}</h3>
            <p>${esc(a.text)}</p>
          </article>`).join('\n          ')}
        </div>
      </div>
    </div>
  </section>

  ${featured ? `<!-- TESTIMONI KLIEN (content/home.json: testimonials). Testimoni pertama yang tayang tampil besar. -->
  <section class="testimonials" id="testimoni" aria-labelledby="t-title">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="h-section" id="t-title">${esc(testimonials.title)}</h2>
        </div>
        <p class="lead">${esc(testimonials.lead)}</p>
      </div>

      <div class="t-grid">
        <figure class="t-card featured cut">
          <blockquote>
            <span class="mark" aria-hidden="true">&ldquo;</span>
            <p>${esc(featured.quote)}</p>
          </blockquote>
          ${person(featured)}
        </figure>

        ${side.length ? `<div class="t-side">
          ${side.map((t) => `<figure class="t-card">
            <blockquote>
              <p>${esc(t.quote)}</p>
            </blockquote>
            ${person(t)}
          </figure>`).join('\n          ')}
        </div>` : ''}
      </div>
    </div>
  </section>` : ''}

  <!-- ARTIKEL TERBARU: tiga artikel terbaru yang tayang (content/articles.json) -->
  <section class="articles" id="artikel" aria-labelledby="a-title">
    <div class="container">
      <div class="articles-head">
        <div>
          <h2 class="h-section" id="a-title">${esc(home.articles.title)}</h2>
          <p class="lead">${esc(home.articles.lead)}</p>
        </div>
        <a class="btn btn-quiet" href="artikel/">${esc(home.articles.buttonLabel)} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>
      <div class="ar-grid" data-reveal-group="0.1">
        ${latest.map((a) => articleCard('', a)).join('\n        ')}
      </div>
    </div>
  </section>

  <!-- CTA WHATSAPP (content/home.json: cta; nomor dari Info perusahaan) -->
  <section class="consult" id="konsultasi" aria-labelledby="c-title">
    <div class="container consult-cta">
      <div class="consult-copy">
        <h2 class="h-section" id="c-title">${esc(cta.title)}</h2>
        <p class="lead">${esc(cta.lead)}</p>
      </div>
      <div class="consult-actions">
        <a class="btn btn-accent btn-chat" href="${esc(waLink(cta.waMessage))}" target="_blank" rel="noopener">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z"/></svg>
          ${esc(cta.buttonLabel)}
        </a>
        <p class="consult-note"><span>WhatsApp <span class="ph">${esc(company.whatsapp)}</span></span><span>Email <span class="ph">${esc(company.email)}</span></span></p>
      </div>
    </div>
  </section>
`;
  },
};
