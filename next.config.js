/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: false,
  compiler: {
    styledComponents: {
      displayName: false
    }
  },
  transpilePackages: ['@company/ui', 'ui', 'mui-one-time-password-input'],
  env: {
    API_URL: 'http://192.168.88.64/lowcode/dashboard-service/api/v1/'
  }
};

module.exports = nextConfig;
