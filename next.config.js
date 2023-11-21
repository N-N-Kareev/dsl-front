/** @type {import('next').NextConfig} */
const MonacoWebpackPlugin = require('monaco-editor-webpack-plugin');


const nextConfig = {
  reactStrictMode: false,
  compiler: {
    styledComponents: {
      displayName: false,
    },
  },
  transpilePackages: ["@company/ui","ui", 'mui-one-time-password-input'],
  // webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
  //   // Note: we provide webpack above so you should not `require` it
  //   // Perform customizations to webpack config
  //   config.plugins.push(new MonacoWebpackPlugin());

  //   // Important: return the modified config
  //   return config
  // },
}

module.exports = nextConfig
