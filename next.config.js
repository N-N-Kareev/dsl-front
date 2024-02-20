/** @type {import('next').NextConfig} */

const nextConfig = {
  // assetPrefix: '/lowcode/',
  // basePath: '/lowcode',
  //don't delete this line ^^^^
  reactStrictMode: false,
  compiler: {
    styledComponents: {
      displayName: false
    }
  },
  transpilePackages: ['@company/ui', 'ui', 'mui-one-time-password-input'],
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },

};

module.exports = nextConfig;
