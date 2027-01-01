/* Structured data (schema.org), built from the same records the pages show. Ratings are left out on
   purpose: Google does not accept a company's own markup of reviews collected elsewhere. */
import { getCompany, SITE } from './site.js';

const ORG = `${SITE}/#organization`;
const abs = (path) => (path.startsWith('http') ? path : `${SITE}${path}`);
const DAY = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };
const clock = (h) => (Number(h) === 24 ? '23:59' : `${String(h).padStart(2, '0')}:00`);

/* "…, Dehradun, Uttarakhand 248001" gives its city, state and PIN code. Any other form is kept as one line. */
function address(lines) {
  const parts = lines.join(', ').split(',').map((p) => p.trim()).filter(Boolean);
  const end = parts.at(-1)?.match(/^(\D+?)\s+(\d{6})$/);
  if (!end || parts.length < 3) return { '@type': 'PostalAddress', streetAddress: parts.join(', '), addressCountry: 'IN' };
  return { '@type': 'PostalAddress', streetAddress: parts.slice(0, -2).join(', '), addressLocality: parts.at(-2), addressRegion: end[1], postalCode: end[2], addressCountry: 'IN' };
}

/* The company as an organisation and a local business, for the homepage, About and Contact. */
export async function organization() {
  const c = await getCompany();
  const [opens, closes, days] = [c.opens, c.closes, c.open.split(' ').slice(0, -2)];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': ORG,
        name: 'Amirait',
        legalName: c.legal,
        description: c.footerText,
        url: SITE,
        logo: abs('/brand/amirait-logo.png'),
        image: abs('/opengraph-image'),
        email: c.email,
        telephone: c.phones[0].tel,
        address: address(c.address),
        hasMap: c.maps,
        openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: days.map((d) => DAY[d]), opens: clock(opens), closes: clock(closes) },
        sameAs: c.social.map((s) => s.href),
      },
      { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'Amirait', url: SITE, inLanguage: 'en-IN', publisher: { '@id': ORG } },
    ],
  };
}

export const service = ({ name, description, path }) => ({
  '@context': 'https://schema.org', '@type': 'Service', name, serviceType: name, description, url: abs(path),
  provider: { '@type': 'Organization', '@id': ORG, name: 'Amirait', url: SITE },
  areaServed: [{ '@type': 'City', name: 'Dehradun' }, { '@type': 'Country', name: 'India' }],
});

/* trail: [name, path] for each step, the current page last */
export const breadcrumbs = (trail) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const questions = (faq) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
});
