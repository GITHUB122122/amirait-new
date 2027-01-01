/*
  What each single form in the admin holds before anyone saves it: the wording the website was
  built with, from app/content.js. Saving a form stores it in MongoDB, which is used from then on.
*/
import { achievements, aiService, aiSite, automation, brands, company, contact, moreCapabilities, moreServices, purpose, social, steps, websites } from '../app/content.js';

const pair = (a, b) => (rows) => rows.map(([x, y]) => ({ [a]: x, [b]: y }));

export const defaults = {
  homepage: {
    heroLine1: 'Your vision,', heroLine2: 'our technology.',
    heroText: 'Amirait is an IT and digital solutions company. We craft websites, apps, AI and marketing around your business goals.',
    heroButton: 'Start a project', heroButton2: 'Our services',
    sceneLine1: 'Websites, apps,', sceneLine2: 'AI and automation',
    finalLabel: 'ONE TEAM. EVERY POSSIBILITY.', finalLine1: 'Technology that', finalLine2: 'moves you forward',
    finalText: 'From your first website to intelligent automation, delivered by one team in Dehradun, India.', finalButton: 'Make it happen',
    aboutTitle: 'We deliver solutions, not just services',
    aboutText: 'We go beyond standard IT services to provide tailored solutions that align with your business goals and drive growth.',
    quoteTitle: 'Stay connected with cutting edge IT solutions',
  },
  about: {
    title: 'We deliver solutions, not just services.',
    text: 'We provide tailored solutions that align with your business goals and drive growth.',
    notes: [
      { title: 'Digital strategy that works', text: 'Our expert team crafts digital strategies that transform businesses, from websites to apps, with seamless performance and user engagement.' },
      { title: 'Helping businesses evolve', text: 'We are committed to helping businesses move forward through modern website design, development and digital marketing.' },
    ],
    achievements, purpose, steps, capabilities: moreCapabilities,
  },
  websites: {
    websites: websites.map(({ artwork = '', quote = '', quoteBy = '', quoteUrl = '', ...w }) => ({
      ...w, quote, quoteBy, quoteUrl, artwork: artwork.replace('/work/', ''), home: w.id !== 'ai',
      shot: `/screens/${w.id}.webp`, shotLines: `/screens/${w.id}-lines.webp`, phone: `/screens/${w.id}-m.webp`, phoneLines: `/screens/${w.id}-m-lines.webp`,
    })),
  },
  logos: { logos: brands.map((b) => b.src) },
  'more-services': { services: moreServices.map(({ href, ...s }) => s) },
  ai: {
    title: 'AI solutions for your business',
    text: 'We build intelligent automation, AI chatbots, content generation and custom AI solutions tailored to your business.',
    cardText: aiService.text, cardScope: aiService.scope, automation,
    offers: aiSite.groups.flatMap((g) => g.items.map(([name, text]) => ({ group: g.name, name, text }))),
    solutions: aiSite.solutions, why: aiSite.why, stack: aiSite.stack,
    process: pair('name', 'text')(aiSite.process), faq: pair('question', 'answer')(aiSite.faq),
  },
  company: {
    email: contact.email, supportEmail: company.supportEmail,
    phones: contact.phones.map((p) => ({ number: p.label, place: p.tel.startsWith('+64') ? 'New Zealand' : '' })),
    address: contact.address, maps: company.maps,
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], opens: '9', closes: '22',
    social,
    ratingScore: company.rating.score, ratingCount: String(company.rating.count), googleReviews: company.googleReviews,
    headerButton: 'Start a project', legal: company.legal,
    footerText: 'We are an IT and digital solutions company in Dehradun, India. We design and develop websites, apps, AI solutions and automation that help your business grow.',
  },
  // One row per entry in PAGES (lib/admin/modules.js), in the same order.
  search: {
    pages: [
      { title: 'Web development, AI and digital marketing in Dehradun | Amirait', description: 'Amirait is an IT and digital solutions company in Dehradun, India. We design and develop websites, apps, AI solutions and automation, and help businesses grow with digital marketing.' },
      { title: 'IT, web and digital marketing services in Dehradun', description: 'Web and app development, AI and automation, digital marketing, SEO, Google Ads, Meta Ads, graphic design and business development from Amirait.' },
      { title: 'AI automation and chatbot development services', description: 'AI chatbots, custom assistants, email and WhatsApp automation and workflow automation from Amirait, tailored to your business.' },
      { title: 'Website and design portfolio', description: 'Websites designed and developed by Amirait, plus campaign and brand artwork for restaurants, tour operators and adventure companies.' },
      { title: 'About our IT company in Dehradun', description: 'Amirait is a team of web, AI, marketing and design specialists in Dehradun, India, building tailored solutions for growing businesses.' },
      { title: 'Client testimonials and reviews', description: '' }, // written from the Google rating, so it is never out of date
      { title: 'Contact our team in Dehradun', description: 'Contact Amirait in Dehradun for websites, AI, automation, apps, marketing and design. Call, email or send us your project details.' },
    ],
  },
};
