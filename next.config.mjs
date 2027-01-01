// Addresses of the previous amirait.com, so its search results and links keep working.
const MOVED = {
  '/index.html': '/', '/about-us': '/about', '/contact-us': '/contact', '/portfolio': '/work',
  '/web-development-services': '/services/web-development-services', '/app-development': '/services/app-development',
  '/digital-marketing': '/services/digital-marketing-services', '/digital-marketing-services': '/services/digital-marketing-services',
  '/google-ads-management': '/services/google-ads-management', '/meta-ads': '/services/meta-ads', '/graphic-designing': '/services/graphic-designing',
  '/search-engine-optimize': '/services#seo', '/social-media-management': '/services#social', '/business-development': '/services#growth',
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Development only: lets page scripts run when the preview is opened by IP address.
  allowedDevOrigins: ['127.0.0.1', '192.168.*.*'],
  images: {
    // Fewer sizes than the defaults, so pages are smaller and fewer versions are made. The largest picture is 1800 wide.
    deviceSizes: [640, 750, 1080, 1440, 1920],
    imageSizes: [128, 256, 384],
    minimumCacheTTL: 2592000,
  },
  async redirects() {
    return Object.entries(MOVED).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  // The admin must never be framed by another site or indexed.
  async headers() {
    // Hosting addresses show the same pages as amirait.com, so search engines are told to skip them.
    // amirait.vercel.app is left open on purpose; its canonical links still name www.amirait.com.
    const temporary = { source: '/:path*', has: [{ type: 'host', value: '(?!amirait\\.vercel\\.app$).+\\.(vercel\\.app|onrender\\.com|netlify\\.app)' }], headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] };
    return [temporary, ...['/admin/:path*', '/api/admin/:path*'].map((source) => ({
      source,
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'Referrer-Policy', value: 'same-origin' },
      ],
    }))];
  },
};

export default nextConfig;
