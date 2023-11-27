/** @type {import('next').NextConfig} */
const nextConfig = {reactStrictMode: false,
  compiler: {
    styledComponents: {
      displayName: false,
    },
  },
  transpilePackages: ["@company/ui","ui", 'mui-one-time-password-input'],
  env: {
    DEMO_FRONTEND_CLIENT_ID: 'wz-web-dev-private',
    DEMO_FRONTEND_CLIENT_SECRET: 'Kt9buPLEPnnSZWtUR0WviKJQgAW6xnea',
    AUTH_ISSUER: 'https://app.wizquant.com/*',
    NEXTAUTH_URL: 'https://app.wizquant.com/*'
  },
}

module.exports = nextConfig
