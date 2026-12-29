import { Anybody, Newsreader, JetBrains_Mono } from 'next/font/google';
import './base.css';
import './admin.css';

const display = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--f-display', display: 'swap' });
const serif = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--f-serif', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--f-mono', display: 'swap' });

export const metadata = {
  title: { default: 'Admin', template: '%s | Amirait admin' },
  description: null,
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false },
};

/* Access is checked in each page through requireAccess(), not here: a layout does not guard its pages. */
export default function AdminLayout({ children }) {
  return <div className={`adm ${display.variable} ${serif.variable} ${mono.variable}`}>{children}</div>;
}
