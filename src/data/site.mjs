// Data perusahaan, navigasi, sektor, dan bentuk layanan. Isinya diambil dari content/ (dikelola lewat CMS).
import { site, sectorsDoc, servicesPage } from '../content.mjs';

export const company = site.company;
export const footerText = site.footer.description;

// Nomor WhatsApp untuk tautan wa.me: hanya angka, awalan 0 diganti 62.
export const waNumber = String(company.whatsapp || '').replace(/\D/g, '').replace(/^0/, '62');
export const waLink = (message) => `https://wa.me/${waNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

// Menu utama tetap (mengikuti sitemap), tidak diubah lewat CMS.
export const nav = [
  { key: 'about', href: 'about-us/', label: 'Tentang Kami' },
  { key: 'layanan', href: 'layanan/', label: 'Layanan' },
  { key: 'artikel', href: 'artikel/', label: 'Artikel' },
  { key: 'faq', href: 'faq/', label: 'FAQ' },
  { key: 'contact', href: 'contact/', label: 'Kontak' },
];

export const sectors = sectorsDoc.items;
export const sectorName = Object.fromEntries(sectors.map((s) => [s.key, s.name]));
export const types = servicesPage.types;
