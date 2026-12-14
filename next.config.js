/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // v2 L2 (D4, L2-D3): slug đã gỡ chuyển hướng vĩnh viễn (308) để link cũ không gãy.
  async redirects() {
    return [
      { source: '/projects/face-verification', destination: '/projects', permanent: true },
      { source: '/projects/events', destination: '/projects#more-work', permanent: true },
    ];
  },
};

module.exports = nextConfig;
