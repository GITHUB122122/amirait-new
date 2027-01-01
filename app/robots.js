import { SITE } from '../lib/site';

/* The admin is not listed here: search engines must be able to read its noindex header (next.config.mjs). */
export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${SITE}/sitemap.xml` };
}
