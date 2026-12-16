/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The old SVG logo was replaced by PNG icons; keep old links working.
    return [
      { source: '/icon.svg', destination: '/icon-512.png', permanent: true },
      // Two guides competed for the same search ("color analysis for clothing"
      // vs "clothes"); the weaker one now points to the stronger one.
      { source: '/guides/color-analysis-for-clothing', destination: '/guides/color-analysis-for-clothes', permanent: true },
    ];
  },
};

export default nextConfig;
