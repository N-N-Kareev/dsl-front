/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: false,
  compiler: {
    styledComponents: {
      displayName: false
    }
  },
  transpilePackages: ['@company/ui', 'ui', 'mui-one-time-password-input'],
  // webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
  transpilePackages: ['@company/ui', 'ui', 'mui-one-time-password-input'],
  // webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
  //   // Note: we provide webpack above so you should not `require` it
  //   // Perform customizations to webpack config
  //   config.plugins.push(new MonacoWebpackPlugin());

  //   // Important: return the modified config
  //   return config
  // },
  env: {
    DEMO_FRONTEND_CLIENT_ID: 'wz-web-dev-private',
    DEMO_FRONTEND_CLIENT_SECRET: 'Kt9buPLEPnnSZWtUR0WviKJQgAW6xnea',
    AUTH_ISSUER: 'https://app.wizquant.com/*',
    NEXTAUTH_URL: 'https://app.wizquant.com/*'
  }
};

module.exports = nextConfig;
