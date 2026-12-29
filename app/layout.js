import { Mona_Sans } from 'next/font/google';

// One family for the whole website: wide for headlines, normal width for reading.
const next = Mona_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--f-next', display: 'swap' });

const title = 'Amirait | Website development, AI solutions and business automation';
const description =
  'Amirait is an IT and digital solutions company in Dehradun, India. We design and develop websites, apps, AI solutions and automation, and help businesses grow with digital marketing.';

// Admin changes refresh pages at once (lib/admin/api.js). This catches anything changed directly in the database.
export const revalidate = 600;

export const metadata = {
  metadataBase: new URL('https://www.amirait.com'),
  title: { default: title, template: '%s | Amirait' },
  description,
  openGraph: { title, description, url: '/', siteName: 'Amirait', type: 'website', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title, description, site: '@AmiraitGlobal' },
};

export const viewport = { themeColor: '#ffffff' };

/* Styles are loaded by components/Shell.js for the website and admin/layout.js for the admin. */
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={next.variable}>
      <body>{children}</body>
    </html>
  );
}
