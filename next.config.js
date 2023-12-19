/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: false,
  compiler: {
    styledComponents: {
      displayName: false
    }
  },
  transpilePackages: ['@company/ui', 'ui', 'mui-one-time-password-input']
};

module.exports = nextConfig;
