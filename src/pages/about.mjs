// Tentang Kami. Konten: content/about.json, sektor dari content/sectors.json.
import { about as c } from '../content.mjs';
import { sectors } from '../data/site.mjs';
import { crumbs, ctaPanel, img, esc } from '../layout.mjs';

const shield = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>';
const pad = (n) => String(n).padStart(2, '0');
const href = (p, link) => (/^(https?:|mailto:|tel:|#)/.test(link || '') ? link : `${p}${link || ''}`);
// Fakta "Sektor" menaut ke daftar sektor di halaman ini.
const factValue = (f) => (f.label === 'Sektor' ? `<a href="#sektor">${esc(f.value)}</a>` : esc(f.value));

export const about = {
  path: 'about-us/',
  depth: 1,
  active: 'about',
  title: c.seo.title,
  description: c.seo.description,
  body: (p) => `
  <section class="about-hero on-dark" aria-labelledby="about-title">
    <div class="container">
      ${crumbs(p, [{ label: 'Tentang Kami' }])}
      <div class="about-hero-grid">
        <div>
          <h1 class="h-page" id="about-title" data-hero>${esc(c.hero.title)}</h1>
        </div>
        <div>
          <p class="lead" data-hero>${esc(c.hero.lead)}</p>
          <div class="hero-actions" data-hero>
            <a class="btn btn-accent" href="${esc(href(p, c.hero.buttonLink))}">${esc(c.hero.buttonLabel)}</a>
            ${c.hero.linkLabel ? `<a class="text-link" href="${esc(href(p, c.hero.linkTarget))}">${esc(c.hero.linkLabel)}</a>` : ''}
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="bridge">
    <div class="container">
      <figure class="media cut" data-hero="media">
        ${img(c.hero.image, { w: 1400, ratio: 21 / 8, sizes: '(max-width: 1200px) 100vw, 1200px', eager: true })}
      </figure>
    </div>
  </div>

  <section class="profile" aria-labelledby="profile-title">
    <div class="container profile-grid">
      <div class="profile-copy" data-reveal-group>
        <h2 class="h-section" id="profile-title" data-reveal>${esc(c.profile.title)}</h2>
        <p class="big" data-reveal>${esc(c.profile.text)}</p>
      </div>
      <dl class="facts" data-reveal-group>
        ${c.profile.facts.map((f) => `<div data-reveal><dt>${esc(f.label)}</dt><dd>${factValue(f)}</dd></div>`).join('\n        ')}
      </dl>
    </div>
  </section>

  <section class="name-sec" aria-labelledby="name-title">
    <div class="container">
      <div class="name-head" data-reveal-group>
        <h2 class="h-section" id="name-title" data-reveal>${esc(c.name.title)}</h2>
        <p class="lead" data-reveal>${esc(c.name.lead)}</p>
      </div>
      <div class="name-grid" data-reveal-group="0.1">
        ${c.name.letters.map((x) => `
        <div class="name-col" data-reveal>
          <span class="name-letter" aria-hidden="true">${esc(x.letter)}</span>
          <p class="name-pair"><span class="tag">${esc(x.word)}</span></p>
          <p>${esc(x.text)}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="vm" id="visi-misi" aria-labelledby="vm-title">
    <div class="container">
      <h2 class="h-section" id="vm-title" data-reveal>${esc(c.visionMission.title)}</h2>
      <div class="vm-grid">
        <div class="vm-visi" data-reveal-group>
          <h3 class="vm-label" data-reveal>Visi</h3>
          <p class="vm-text" data-reveal>${esc(c.visionMission.vision)}</p>
        </div>
        <div class="vm-misi" data-reveal-group>
          <h3 class="vm-label" data-reveal>Misi</h3>
          <ol class="vm-list">
            ${c.visionMission.missions.map((t, i) => `<li data-reveal><span class="num" aria-hidden="true">${pad(i + 1)}</span><span>${esc(t)}</span></li>`).join('\n            ')}
          </ol>
        </div>
      </div>
    </div>
  </section>

  <section class="process on-dark" aria-labelledby="process-title">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="h-section" id="process-title">${esc(c.process.title)}</h2>
        </div>
        <p class="lead">${esc(c.process.lead)}</p>
      </div>
      <ol class="steps" data-reveal-group="0.1">
        ${c.process.steps.map((s, i) => `
        <li class="step" data-reveal>
          <span class="num" aria-hidden="true">${pad(i + 1)}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="sectors" id="sektor" aria-labelledby="sector-title">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="h-section" id="sector-title">${esc(c.sectors.title)}</h2>
        </div>
        <p class="lead">${esc(c.sectors.lead)}</p>
      </div>
      <ul class="sector-grid" data-reveal-group="0.06">
        ${sectors.map((s) => `
        <li data-reveal>
          <a class="sector" href="${p}layanan/#pembersihan">
            ${img(s.image, { w: 640, ratio: 4 / 3, sizes: '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 400px' })}
            <span class="sector-text"><b>${esc(s.name)}</b><span>${esc(s.sub)}</span><span class="go">${esc(c.sectors.linkLabel)}</span></span>
          </a>
        </li>`).join('')}
      </ul>
    </div>
  </section>

  <section class="legal-sec" id="legalitas" aria-labelledby="legal-title">
    <div class="container legal-grid">
      <div class="legal-head" data-reveal-group>
        <h2 class="h-section" id="legal-title" data-reveal>${esc(c.legal.title)}</h2>
        <p class="lead" data-reveal>${esc(c.legal.lead)}</p>
        ${c.legal.certifications.length ? `<ul class="certs" aria-label="Sertifikasi">
          ${c.legal.certifications.map((x) => `<li data-reveal><span class="cert-icon">${shield}</span><span><b>${esc(x.name)}</b>${esc(x.description)}</span></li>`).join('\n          ')}
        </ul>` : ''}
      </div>
      <dl class="facts" data-reveal-group>
        ${c.legal.facts.map((f) => `<div data-reveal><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('\n        ')}
      </dl>
    </div>
  </section>

  ${ctaPanel(p, c.cta)}
`,
};
