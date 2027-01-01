/* Published content for the public pages, shaped the way their components expect it. */
import { cache } from 'react';
import { connect } from './db/connect.js';
import { models } from './db/models.js';
import { dayNames, hourName, PAGES } from './admin/modules.js';
import { brands } from '../app/content.js';
import { readSettings } from './settings.js';

export const SITE = 'https://www.amirait.com';

const published = cache(async (key) => {
  await connect();
  return models[key].find({ status: 'published' }).sort({ order: 1, _id: 1 }).lean();
});

/* Image sizes and descriptions live in the media library. */
const images = cache(async () => {
  await connect();
  return new Map((await models.media.find().lean()).map((m) => [m.src, { src: m.src, w: m.width, h: m.height, alt: m.alt }]));
});

export const getWork = cache(async () => {
  const [items, library] = await Promise.all([published('projects'), images()]);
  return items
    .filter((p) => library.has(p.cover))
    .map((p) => ({
      client: p.client,
      slug: p.slug,
      sector: p.sector,
      made: p.made,
      img: { ...library.get(p.cover), alt: p.coverAlt },
      more: p.gallery.map((src) => library.get(src)).filter(Boolean),
      seo: { title: p.seoTitle, description: p.seoDescription },
    }));
});

/* What people look for, for the services the website opened with. A new or renamed service uses its own name. */
const SEARCH_TITLES = {
  'Web development': 'Website development company in Dehradun',
  'App development': 'Mobile app development company in Dehradun',
  'Digital marketing': 'Digital marketing services in Dehradun',
  'Google Ads': 'Google Ads management services in Dehradun',
  'Meta Ads': 'Facebook and Instagram ads management',
  'Graphic design': 'Graphic design and branding in Dehradun',
};
const searchTitle = (s) => SEARCH_TITLES[s.name] || `${s.name} in Dehradun`;

export const getServices = cache(async () => {
  const seen = new Set();
  return (await published('services')).map((s) => {
    // Page anchors and ?service= links use the drawing's name; a second service sharing a drawing uses its address.
    const id = seen.has(s.sketch) ? s.slug : s.sketch;
    seen.add(id);
    return { id, sketch: s.sketch, slug: s.slug, href: `/services/${s.slug}`, name: s.name, text: s.summary, title: s.title, intro: s.intro, scope: s.scope, work: s.showWork, seo: { title: s.seoTitle || searchTitle(s), description: s.seoDescription } };
  });
});

export const getReviews = cache(async () =>
  (await published('reviews')).map((r) => ({ id: String(r._id), name: r.name, when: r.when, tags: r.tags, quote: r.quote, home: r.showHome, about: r.showAbout, homeQuote: r.homeQuote || r.quote }))
);

export const getVideos = cache(async () =>
  (await published('video-testimonials')).map((v) => ({ id: String(v._id), name: v.name, video: v.video, thumb: v.thumb, role: v.role, quote: v.quote }))
);

/* ---------- The admin's single forms ---------- */

export const getSettings = cache(readSettings);

const plainNumber = (n) => n.replace(/[^+\d]/g, '');

export const getCompany = cache(async () => {
  const { company: c } = await getSettings();
  return {
    ...c,
    phones: c.phones.map((p) => ({ label: p.number, tel: plainNumber(p.number), place: p.place })),
    days: dayNames(c.days),
    hours: `${hourName(c.opens)} to ${hourName(c.closes)}`,
    open: `${c.days.join(' ')} ${c.opens} ${c.closes}`, // read by components/Site.js
    rating: { score: c.ratingScore, count: c.ratingCount },
  };
});

export const getWebsites = cache(async () =>
  (await getSettings()).websites.websites.map((w) => ({ ...w, artwork: w.artwork && `/work/${w.artwork}` }))
);

export const getMoreServices = cache(async () => (await getSettings())['more-services'].services.map((s) => ({ ...s, href: `/services#${s.id}` })));

/* The AI and automation entry among the other services */
export const getAiService = cache(async () => {
  const { ai } = await getSettings();
  return { id: 'ai', sketch: 'ai', name: 'AI and automation', href: '/ai-services', text: ai.cardText, scope: ai.cardScope };
});

export const getLogos = cache(async () => {
  const [{ logos }, library] = await Promise.all([getSettings(), images()]);
  const original = new Map(brands.map((b) => [b.src, { ...b, alt: b.name }]));
  return logos.logos.map((src) => library.get(src) || original.get(src)).filter((l) => l?.w && l.h).map((l) => ({ ...l, name: l.alt.replace(/ logo$/i, '') }));
});

/* ---------- Titles and descriptions ---------- */

const SHARE = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Amirait. Your vision, our technology. Websites, apps, AI solutions and automation.' };

export function describe({ title, description, path, whole = false, image = SHARE }) {
  const full = whole ? title : `${title} | Amirait`;
  return {
    title: whole ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: 'Amirait', type: 'website', locale: 'en_IN', images: [image] },
    twitter: { card: 'summary_large_image', title: full, description, site: '@AmiraitGlobal', images: [image] },
  };
}

/* One of the main pages, by its key in PAGES */
export async function pageMeta(key) {
  const at = PAGES.findIndex(([id]) => id === key);
  const { title, description } = (await getSettings()).search.pages[at];
  const { rating } = await getCompany();
  const standard = key === 'testimonials' ? `What clients say about Amirait: rated ${rating.score} from ${rating.count} Google reviews, plus video reviews from clients.` : undefined;
  return describe({ title, description: description || standard, path: PAGES[at][2], whole: key === 'home' });
}
