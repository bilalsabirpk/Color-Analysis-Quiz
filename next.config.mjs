/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The old SVG logo was replaced by PNG icons; keep old links working.
    return [{ source: '/icon.svg', destination: '/icon-512.png', permanent: true }];
  },
};

export default nextConfig;
