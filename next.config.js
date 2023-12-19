/** @type {import('next').NextConfig} */

const nextConfig = {
  basePath: '/lowcode',
  reactStrictMode: false,
  compiler: {
    styledComponents: {
      displayName: false
    }
  },
  transpilePackages: ['@company/ui', 'ui', 'mui-one-time-password-input'],
  env: {
    API_URL: 'http://192.168.88.64/lowcode/dashboard-service/api/v1/',
    WIZQUANT_URL:
      'https://app.wizquant.com/auth/realms/wizquant/protocol/openid-connect/token',
    CLIENT_ID: 'wz-web-dev',
    REDIRECT_URL: 'http://localhost:8080',
    LOGIN_URL:
      'https://app.wizquant.com/auth/realms/wizquant/protocol/openid-connect/auth?client_id=wz-web-dev&redirect_uri=http%3A%2F%2Flocalhost%3A8080%2F&response_mode=fragment&response_type=code&scope=openid'
  }
};

module.exports = nextConfig;
