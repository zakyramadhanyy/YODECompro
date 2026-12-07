// Daftar layanan (Product & Service). Isinya dari content/services.json, dikelola lewat CMS.
// Layanan berstatus draft tidak tampil di website, footer, formulir, maupun daftar "Layanan terkait".
import { servicesDoc, published } from '../content.mjs';

export const products = published(servicesDoc.items);
export const productBySlug = Object.fromEntries(products.map((p) => [p.slug, p]));
