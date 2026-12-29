/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Development only: lets page scripts run when the preview is opened by IP address.
  allowedDevOrigins: ['127.0.0.1', '192.168.*.*'],
  // The admin must never be framed by another site or indexed.
  async headers() {
    return ['/admin/:path*', '/api/admin/:path*'].map((source) => ({
      source,
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'Referrer-Policy', value: 'same-origin' },
      ],
    }));
  },
};

export default nextConfig;
