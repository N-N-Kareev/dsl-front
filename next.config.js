/** @type {import('next').NextConfig} */

const nextConfig = {
  // assetPrefix: '/lowcode/',
  //don't delete this line ^^^^
  reactStrictMode: false,
  compiler: {
    styledComponents: {
      displayName: false
    }
  },
  transpilePackages: ['@company/ui', 'ui', 'mui-one-time-password-input'],
  env: {
    DEMO_FRONTEND_CLIENT_ID: 'wz-web-dev-private',
    DEMO_FRONTEND_CLIENT_SECRET: 'Kt9buPLEPnnSZWtUR0WviKJQgAW6xnea',
    AUTH_ISSUER: 'https://app.wizquant.com/auth/realms/wizquant',
    NEXTAUTH_URL: 'http://localhost:8080',
    NEXTAUTH_SECRET: 'randomstring'
  },
};

module.exports = nextConfig;
