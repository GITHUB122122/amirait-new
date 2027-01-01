/*
  One definition per admin module. The list, editor, server validation and the
  Mongoose models all read from here, so a field is only ever described once.
  Safe to import from client components: nothing here is secret.

  `modules` are collections of items. `sections`, further down, are single forms for the words and
  details that exist once on the website; what they hold before anyone edits them is in lib/defaults.js.

  Field types: text, slug, email, url, textarea, lines, checks, select, bool, image, images, upload,
  and rows, a repeating group with its own `fields`. Rows marked `fixed` can be edited but not added,
  removed or moved, because the page's layout is drawn for that number.
  `part` starts a new titled part of the form, `half` lets two short fields share a line.
  `required` fields may stay empty in a draft and are enforced when publishing.
  `locked` fields hold page wording and layout. The website uses them, but the admin neither shows nor
  accepts them: saving keeps what is stored. `follows` names the field a locked one depends on. When that
  field changes, the locked value is out of date, so it is cleared, or with `copy` takes the new value.
*/
const CONTENT = [
  { id: 'draft', label: 'Draft' },
  { id: 'published', label: 'Published' },
];
const ENQUIRY = [
  { id: 'new', label: 'New' },
  { id: 'open', label: 'In progress' },
  { id: 'closed', label: 'Closed' },
];

/* Search wording. Empty means the page's own words are used. */
const search = (follows) => [
  { name: 'seoTitle', label: 'Search title', type: 'text', max: 70, locked: true, follows },
  { name: 'seoDescription', label: 'Search description', type: 'textarea', max: 200, locked: true, follows },
];

export const modules = {
  projects: {
    label: 'Campaign artwork', one: 'project', model: 'Project',
    intro: 'Design work for each client, shown on the Our work page. The first four also appear on the homepage.',
    title: 'client', sub: 'sector', thumb: 'cover', sortable: true, states: CONTENT,
    fields: [
      { name: 'client', label: 'Client name', type: 'text', required: true, max: 120 },
      { name: 'slug', label: 'Page address', type: 'slug', from: 'client', prefix: '/work/', required: true, max: 120 },
      { name: 'sector', label: 'Sector and place', type: 'text', required: true, max: 160, help: 'For example: Restaurant, Greater Noida' },
      { name: 'made', label: 'What we made', type: 'textarea', rows: 2, required: true, max: 300 },
      { name: 'cover', label: 'Main artwork', type: 'image', altField: 'coverAlt', required: true },
      { name: 'coverAlt', label: 'Main artwork description', type: 'text', required: true, max: 240, help: 'Read aloud to people who cannot see the image.' },
      { name: 'gallery', label: 'More artwork', type: 'images', maxItems: 12, help: 'Shown on the project page, in this order.' },
      ...search('client'),
    ],
  },
  'video-testimonials': {
    label: 'Video testimonials', one: 'video testimonial', model: 'VideoTestimonial',
    intro: 'Clients on camera, shown on the Testimonials page and the homepage. The first one plays largest.',
    title: 'name', sub: 'video', thumb: 'thumb', sortable: true, states: CONTENT,
    fields: [
      { name: 'name', label: 'Client name', type: 'text', required: true, max: 120 },
      { name: 'video', label: 'Video link', type: 'url', required: true, max: 600, help: 'A direct https link to an MP4 file.' },
      { name: 'thumb', label: 'Cover frame', type: 'image', required: true, help: 'Portrait images fit best.' },
      { name: 'role', label: 'Company or role', type: 'text', max: 120 },
      { name: 'quote', label: 'Line from their Google review', type: 'textarea', rows: 3, max: 240, help: 'Shown beside the video. Quote the client word for word.' },
    ],
  },
  reviews: {
    label: 'Written reviews', one: 'review', model: 'Review',
    intro: 'Written Google reviews. Quote clients word for word.',
    title: 'name', sub: 'quote', sortable: true, states: CONTENT,
    fields: [
      { name: 'name', label: 'Reviewer name', type: 'text', required: true, max: 120 },
      { name: 'quote', label: 'Review', type: 'textarea', rows: 5, required: true, max: 1200 },
      { name: 'when', label: 'When it was left', type: 'text', required: true, max: 60, help: 'As Google shows it, for example: 2 months ago' },
      { name: 'tags', label: 'What the client hired us for', type: 'checks', options: [
        { id: 'web', label: 'Websites' },
        { id: 'brand', label: 'Branding' },
        { id: 'growth', label: 'Search and growth' },
      ] },
      { name: 'showHome', label: 'Show on the homepage', type: 'bool', help: 'The first two marked here are used.' },
      { name: 'homeQuote', label: 'Line for the homepage', type: 'textarea', max: 240, locked: true, follows: 'quote' },
      { name: 'showAbout', label: 'Feature on the About page', type: 'bool', locked: true },
    ],
  },
  services: {
    label: 'Services', one: 'service', model: 'Service',
    intro: 'What Amirait offers, each with its own page.',
    title: 'name', sub: 'summary', sortable: true, states: CONTENT,
    fields: [
      { name: 'name', label: 'Service name', type: 'text', required: true, max: 120 },
      { name: 'slug', label: 'Page address', type: 'slug', from: 'name', prefix: '/services/', required: true, max: 120 },
      { name: 'summary', label: 'Short summary', type: 'textarea', rows: 3, required: true, max: 300, help: 'Used in lists and on the homepage.' },
      { name: 'title', label: 'Page heading', type: 'text', max: 160, locked: true, follows: 'name', copy: true },
      { name: 'intro', label: 'Full description', type: 'textarea', rows: 6, required: true, max: 1200, help: 'Opens the service page.' },
      { name: 'scope', label: 'What is included', type: 'lines', rows: 6, required: true, max: 120, maxItems: 20, help: 'One item per line.' },
      { name: 'sketch', label: 'Picture', type: 'select', required: true, options: [
        { id: 'web', label: 'Client websites' },
        { id: 'app', label: 'App screen' },
        { id: 'marketing', label: 'Campaign artwork' },
        { id: 'google', label: 'Search ad' },
        { id: 'meta', label: 'Social media ad' },
        { id: 'graphic', label: 'Brand and poster artwork' },
      ] },
      { name: 'showWork', label: 'Show campaign artwork on this page', type: 'bool', locked: true },
      ...search('name'),
    ],
  },
  media: {
    label: 'Media', one: 'image', model: 'Media',
    intro: 'Every image you can choose elsewhere in the admin. Drafts stay out of the picker.',
    title: 'name', sub: 'alt', thumb: 'src', sheet: true, states: CONTENT,
    fields: [
      { name: 'src', label: 'Image file', type: 'upload', required: true, max: 200 },
      { name: 'name', label: 'File name', type: 'text', required: true, max: 160 },
      { name: 'alt', label: 'Description', type: 'text', required: true, max: 240, help: 'Say what the image shows. Used as alternative text.' },
    ],
  },
  enquiries: {
    label: 'Enquiries', one: 'enquiry', model: 'Enquiry',
    intro: 'Messages from the website, plus any you log from calls or email.',
    title: 'name', sub: 'message', states: ENQUIRY,
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true, max: 120 },
      { name: 'email', label: 'Email', type: 'email', max: 200 },
      { name: 'phone', label: 'Phone', type: 'text', max: 40 },
      { name: 'services', label: 'Interested in', type: 'lines', rows: 2, max: 120, maxItems: 20, help: 'One service per line.' },
      { name: 'message', label: 'Message', type: 'textarea', rows: 6, required: true, max: 4000 },
      { name: 'notes', label: 'Team notes', type: 'textarea', rows: 4, max: 4000, help: 'Only visible in the admin.' },
    ],
  },
};

const DAYS = [['Mon', 'Monday'], ['Tue', 'Tuesday'], ['Wed', 'Wednesday'], ['Thu', 'Thursday'], ['Fri', 'Friday'], ['Sat', 'Saturday'], ['Sun', 'Sunday']].map(([id, label]) => ({ id, label }));
export const hourName = (h) => (Number(h) % 24 === 0 ? 'midnight' : Number(h) === 12 ? 'midday' : `${h % 12}${h < 12 ? 'am' : 'pm'}`);
const hours = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => ({ id: String(from + i), label: hourName(from + i) }));
/* "Monday to Saturday" when the days run on, otherwise each one by name */
export function dayNames(ids) {
  const at = DAYS.flatMap((d, i) => (ids.includes(d.id) ? [i] : []));
  const names = at.map((i) => DAYS[i].label);
  if (at.length > 2 && at.at(-1) - at[0] === at.length - 1) return `${names[0]} to ${names.at(-1)}`;
  return names.join(', ').replace(/, ([^,]*)$/, ' and $1');
}

/* Single forms. `page` is where the result can be seen. Only those listed in `menu` can be edited;
   the others hold page wording the website reads. */
export const sections = {
  homepage: {
    label: 'Homepage', page: '/', intro: 'The opening words, the three lines that follow as visitors scroll, and the introduction to Amirait.',
    fields: [
      { name: 'heroLine1', part: 'Opening', note: 'The large headline is set on two lines. Keep each one short so it fits on a phone.', label: 'Headline, first line', type: 'text', required: true, max: 18, half: true },
      { name: 'heroLine2', label: 'Headline, second line', type: 'text', required: true, max: 18, half: true },
      { name: 'heroText', label: 'Introduction', type: 'textarea', rows: 3, required: true, max: 180 },
      { name: 'heroButton', label: 'Main button', type: 'text', required: true, max: 24, half: true, help: 'Leads to the enquiry form.' },
      { name: 'heroButton2', label: 'Second button', type: 'text', required: true, max: 24, half: true, help: 'Leads to the services below.' },
      { name: 'sceneLine1', part: 'While scrolling', note: 'Shown over the screens as they appear, then replaced by the closing message.', label: 'Middle message, first line', type: 'text', required: true, max: 20, half: true },
      { name: 'sceneLine2', label: 'Middle message, second line', type: 'text', required: true, max: 20, half: true },
      { name: 'finalLabel', label: 'Small line above the closing message', type: 'text', required: true, max: 40 },
      { name: 'finalLine1', label: 'Closing message, first line', type: 'text', required: true, max: 20, half: true },
      { name: 'finalLine2', label: 'Closing message, second line', type: 'text', required: true, max: 20, half: true },
      { name: 'finalText', label: 'Closing text', type: 'textarea', rows: 2, required: true, max: 120 },
      { name: 'finalButton', label: 'Closing button', type: 'text', required: true, max: 24, half: true, help: 'Leads to the enquiry form.' },
      { name: 'aboutTitle', part: 'Introduction to Amirait', label: 'Heading', type: 'text', required: true, max: 80 },
      { name: 'aboutText', label: 'Text', type: 'textarea', rows: 3, required: true, max: 300 },
      { name: 'quoteTitle', part: 'Call us band', note: 'The phone numbers come from Company and contact.', label: 'Heading', type: 'text', required: true, max: 80 },
    ],
  },
  about: {
    label: 'About and achievements', page: '/about', intro: 'The About page, plus the figures, values and work process it shares with the homepage.',
    fields: [
      { name: 'title', part: 'About page opening', label: 'Heading', type: 'text', required: true, max: 70 },
      { name: 'text', label: 'Introduction', type: 'textarea', rows: 2, required: true, max: 220 },
      { name: 'notes', label: 'Two short notes', type: 'rows', fixed: true, one: 'note', fields: [
        { name: 'title', label: 'Title', type: 'text', required: true, max: 50 },
        { name: 'text', label: 'Text', type: 'textarea', rows: 3, required: true, max: 220 },
      ] },
      { name: 'achievements', part: 'Achievements', note: 'Shown on the homepage and About page. Only publish figures you can stand behind.', label: 'Figures', type: 'rows', fixed: true, one: 'figure', fields: [
        { name: 'value', label: 'Figure', type: 'text', required: true, max: 7, help: 'For example: 150+' },
        { name: 'label', label: 'What it counts', type: 'text', required: true, max: 28 },
      ] },
      { name: 'purpose', part: 'Mission, vision and values', label: 'Statements', type: 'rows', fixed: true, one: 'statement', fields: [
        { name: 'title', label: 'Title', type: 'text', required: true, max: 40 },
        { name: 'text', label: 'Text', type: 'textarea', rows: 3, required: true, max: 300 },
      ] },
      { name: 'steps', part: 'Work process', note: 'Shown on the homepage, the About page and every service page.', label: 'Four steps', type: 'rows', fixed: true, one: 'step', fields: [
        { name: 'title', label: 'Title', type: 'text', required: true, max: 40 },
        { name: 'text', label: 'Text', type: 'textarea', rows: 3, required: true, max: 200 },
      ] },
      { name: 'capabilities', part: 'We also help with', note: 'Listed on the About and Services pages.', label: 'Other capabilities', type: 'lines', rows: 5, max: 60, maxItems: 20, help: 'One per line.' },
    ],
  },
  websites: {
    label: 'Websites', page: '/work#websites', intro: 'Websites Amirait has built, shown on the Our work page, the homepage and the web development page.',
    fields: [
      { name: 'websites', label: 'Websites', type: 'rows', fold: true, maxItems: 12, required: true, one: 'website', fields: [
        { name: 'id', type: 'key', from: 'name' },
        { name: 'name', label: 'Name', type: 'text', required: true, max: 80, half: true },
        { name: 'kind', label: 'Kind of website', type: 'text', required: true, max: 80, half: true },
        { name: 'url', label: 'Web address', type: 'url', required: true, max: 300 },
        { name: 'text', label: 'Description', type: 'textarea', rows: 3, required: true, max: 300 },
        { name: 'parts', label: 'What it includes', type: 'lines', rows: 4, max: 80, maxItems: 8, help: 'One per line.' },
        { name: 'shot', label: 'Desktop screenshot', type: 'image', required: true, help: 'The top of the page, 1800 by 1000 pixels.' },
        { name: 'phone', label: 'Phone screenshot', type: 'image', required: true, help: 'Portrait, 780 by 1560 pixels.' },
        { name: 'shotLines', label: 'Desktop page structure', type: 'image', locked: true, follows: 'shot' },
        { name: 'phoneLines', label: 'Phone page structure', type: 'image', locked: true, follows: 'phone' },
        { name: 'quote', label: 'Client quote', type: 'textarea', rows: 2, max: 300, locked: true },
        { name: 'quoteBy', label: 'Who said it, and where', type: 'text', max: 120, locked: true },
        { name: 'quoteUrl', label: 'Link to the review', type: 'url', max: 300, locked: true },
        { name: 'artwork', label: 'Their campaign artwork page', type: 'slug', prefix: '/work/', max: 120, locked: true },
        { name: 'home', label: 'Show on the homepage', type: 'bool', help: 'The first two marked here are used.' },
      ] },
    ],
  },
  logos: {
    label: 'Client logos', page: '/#about', intro: 'The moving row of logos on the homepage and About page. Each logo takes its name from its description in the media library.',
    fields: [{ name: 'logos', label: 'Logos', type: 'images', required: true, maxItems: 24, help: 'Transparent PNG or WebP files look best.' }],
  },
  'more-services': {
    label: 'Other services', page: '/services', intro: 'Services without a page of their own, listed on the Services page, the homepage and in the footer.',
    fields: [
      { name: 'services', label: 'Services', type: 'rows', fold: true, maxItems: 8, one: 'service', fields: [
        { name: 'id', type: 'key', from: 'name' },
        { name: 'name', label: 'Name', type: 'text', required: true, max: 60 },
        { name: 'text', label: 'Short summary', type: 'textarea', rows: 3, required: true, max: 300 },
        { name: 'scope', label: 'What is included', type: 'lines', rows: 4, max: 80, maxItems: 8, help: 'One per line.' },
        { name: 'sketch', label: 'Picture', type: 'select', required: true, options: [
          { id: 'seo', label: 'Search result' },
          { id: 'social', label: 'Social media artwork' },
          { id: 'growth', label: 'Growth plan' },
        ] },
      ] },
    ],
  },
  ai: {
    label: 'AI and automation', page: '/ai-services', intro: 'The AI and automation page. The five automation services also appear on the homepage.',
    fields: [
      { name: 'title', part: 'Opening', label: 'Heading', type: 'text', required: true, max: 70 },
      { name: 'text', label: 'Introduction', type: 'textarea', rows: 3, required: true, max: 260 },
      { name: 'cardText', part: 'On the Services page', label: 'Short summary', type: 'textarea', rows: 2, required: true, max: 300 },
      { name: 'cardScope', label: 'What is included', type: 'lines', rows: 5, max: 80, maxItems: 8, help: 'One per line.' },
      { name: 'automation', part: 'Automation services', note: 'The drawing beside them switches on one part for each, so there are always five, in this order.', label: 'Services', type: 'rows', fixed: true, one: 'service', fields: [
        { name: 'name', label: 'Name', type: 'text', required: true, max: 40 },
        { name: 'text', label: 'Text', type: 'textarea', rows: 3, required: true, max: 220 },
      ] },
      { name: 'offers', part: 'AI services we offer', label: 'Services', type: 'rows', maxItems: 32, one: 'service', fields: [
        { name: 'group', label: 'Group', type: 'select', required: true, options: ['Conversation', 'Automation', 'Integration', 'Strategy'].map((g) => ({ id: g, label: g })) },
        { name: 'name', label: 'Name', type: 'text', required: true, max: 60 },
        { name: 'text', label: 'Text', type: 'textarea', rows: 2, required: true, max: 200 },
      ] },
      { name: 'solutions', part: 'Solutions, reasons and technology', label: 'AI solutions we build', type: 'lines', rows: 6, max: 60, maxItems: 30, help: 'One per line.' },
      { name: 'why', label: 'Why businesses choose us', type: 'lines', rows: 6, max: 120, maxItems: 16, help: 'One per line.' },
      { name: 'stack', label: 'Technology we work with', type: 'lines', rows: 6, max: 40, maxItems: 40, help: 'One per line.' },
      { name: 'process', part: 'How we build it', label: 'Nine stages', type: 'rows', fixed: true, one: 'stage', fields: [
        { name: 'name', label: 'Name', type: 'text', required: true, max: 40 },
        { name: 'text', label: 'Text', type: 'textarea', rows: 2, required: true, max: 160 },
      ] },
      { name: 'faq', part: 'Common questions', label: 'Questions', type: 'rows', fold: true, maxItems: 20, one: 'question', fields: [
        { name: 'question', label: 'Question', type: 'text', required: true, max: 140 },
        { name: 'answer', label: 'Answer', type: 'textarea', rows: 4, required: true, max: 600 },
      ] },
    ],
  },
  company: {
    label: 'Business settings', page: '/contact', intro: 'Contact details, opening hours, social links and the Google rating. Used on every page.',
    fields: [
      { name: 'legal', part: 'Contact', label: 'Registered company name', type: 'text', required: true, max: 120 },
      { name: 'email', label: 'Email', type: 'email', required: true, max: 200, half: true },
      { name: 'supportEmail', label: 'Support email', type: 'email', required: true, max: 200, half: true, help: 'Shown at the end of each policy.' },
      { name: 'phones', label: 'Phone numbers', type: 'rows', required: true, maxItems: 6, one: 'number', help: 'The first number is used in the header and footer.', fields: [
        { name: 'number', label: 'Number', type: 'text', required: true, max: 30, phone: true },
        { name: 'place', label: 'Country', type: 'text', max: 30, help: 'Only for offices outside India.' },
      ] },
      { name: 'address', label: 'Office address', type: 'lines', rows: 2, required: true, max: 120, maxItems: 4, help: 'One line of the address per line.' },
      { name: 'maps', label: 'Google Maps link', type: 'url', required: true, max: 600 },
      { name: 'days', part: 'Opening hours', note: 'Dehradun time. The contact page also uses these to say whether you are open right now.', label: 'Open on', type: 'checks', required: true, options: DAYS },
      { name: 'opens', label: 'From', type: 'select', required: true, options: hours(0, 23), half: true },
      { name: 'closes', label: 'Until', type: 'select', required: true, options: hours(1, 24), half: true },
      { name: 'social', part: 'Social links', label: 'Profiles', type: 'rows', maxItems: 8, one: 'profile', fields: [
        { name: 'label', label: 'Name', type: 'text', required: true, max: 30 },
        { name: 'href', label: 'Link', type: 'url', required: true, max: 300 },
      ] },
      { name: 'ratingScore', part: 'Google rating', label: 'Average rating', type: 'text', required: true, max: 4, half: true, help: 'As Google shows it, for example: 4.6' },
      { name: 'ratingCount', label: 'Number of reviews', type: 'text', required: true, max: 6, half: true },
      { name: 'googleReviews', label: 'Link to your Google reviews', type: 'url', required: true, max: 600 },
      { name: 'headerButton', label: 'Header button', type: 'text', max: 20, locked: true },
      { name: 'footerText', label: 'Footer introduction', type: 'textarea', max: 300, locked: true },
    ],
  },
  search: {
    label: 'Search and sharing', page: '/', intro: 'How the main pages appear on Google and when a link is shared. Services and campaign artwork have their own search listing.',
    fields: [
      { name: 'pages', label: 'Pages', type: 'rows', fixed: true, listing: true, one: 'page', fields: [
        { name: 'title', label: 'Title', type: 'text', required: true, max: 90 },
        { name: 'description', label: 'Description', type: 'textarea', rows: 3, max: 200, help: 'About 155 characters show on Google.' },
      ] },
    ],
  },
};
export const PAGES = [['home', 'Homepage', '/'], ['services', 'Services', '/services'], ['ai', 'AI and automation', '/ai-services'], ['work', 'Our work', '/work'], ['about', 'About', '/about'], ['testimonials', 'Testimonials', '/testimonials'], ['contact', 'Contact', '/contact']];

/* The sidebar and dashboard, below Enquiries. Two kinds of the same thing share one entry, as tabs.
   `count` is how the dashboard names what it counts. `site` marks a single form. */
const at = (key, tab, count) => ({ key, tab, count, href: `/admin/${key}` });
const form = (key, tab, count) => ({ key, tab, count, site: true, href: `/admin/site/${key}` });
export const menu = [
  { label: 'Services', tabs: [at('services', 'Service pages', 'service pages'), form('more-services', 'Other services', 'other services')] },
  { label: 'Projects and artwork', tabs: [at('projects', 'Campaign artwork', 'campaigns'), form('websites', 'Websites', 'websites')] },
  { label: 'Testimonials', tabs: [at('video-testimonials', 'Video', 'videos'), at('reviews', 'Written', 'written reviews')] },
  { label: 'Client logos', tabs: [form('logos', '', 'logos')] },
  { label: 'Media', tabs: [at('media', '', 'images')] },
  { label: 'Business settings', tabs: [form('company')] },
];
export const menuFor = (key) => menu.find((m) => m.tabs.some((t) => t.key === key));

export const moduleKeys = Object.keys(modules);
export const getModule = (key) => (Object.hasOwn(modules, key) ? { key, ...modules[key] } : null);
export const getSection = (key) => (Object.hasOwn(sections, key) ? { key, single: true, ...sections[key] } : null);
export const getForm = (key) => (menu.some((m) => m.tabs.some((t) => t.site && t.key === key)) ? getSection(key) : null);
export const isContent = (mod) => mod.states === CONTENT;
export const isList = (field) => ['lines', 'checks', 'images', 'rows'].includes(field.type);
export const emptyValue = (field) => (isList(field) ? [] : field.type === 'bool' ? false : '');
export const blankRow = (field) => Object.fromEntries(field.fields.map((f) => [f.name, emptyValue(f)]));
export const blank = (mod) => ({
  ...blankRow(mod),
  status: mod.states[0].id,
});
/* Every image chosen in a set of fields, including those inside rows, as [path, src] */
export const imagesIn = (fields, data, path = '') =>
  fields.flatMap((f) => {
    const value = data?.[f.name];
    if (f.type === 'rows') return (value || []).flatMap((row, i) => imagesIn(f.fields, row, `${path}${f.name}.${i}.`));
    return ['image', 'images'].includes(f.type) ? [value].flat().filter(Boolean).map((src) => [path + f.name, src]) : [];
  });
export const slugify = (s) =>
  s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Fixed to Dehradun time so server and browser always print the same string.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(new Date(iso).getTime() + 330 * 60000);
  const h = d.getUTCHours();
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${h % 12 || 12}:${String(d.getUTCMinutes()).padStart(2, '0')}${h < 12 ? 'am' : 'pm'}`;
}
