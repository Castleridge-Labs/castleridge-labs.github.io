const { withContentlayer } = require('next-contentlayer');

import('./env.mjs').catch(err => console.error(err));

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The old pricing page listed plans that never existed.
    return [{ source: '/pricing', destination: '/', permanent: false }];
  },
};

module.exports = withContentlayer(nextConfig);
