/** @type {import('next').NextConfig} */

const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'standalone',
  assetPrefix: isProd ? '/lowcode/' : undefined,
  reactStrictMode: false,
  compiler: {
    styledComponents: {
      displayName: false
    }
  },
  transpilePackages: ['@company/ui', 'ui', 'mui-one-time-password-input'],
  eslint: {
    ignoreDuringBuilds: true
  },
  typescript: {
    ignoreBuildErrors: true
  },
  experimental: {
    esmExternals: 'loose'
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups'
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'unsafe-none'
          }
        ]
      }
    ];
  },
  webpack: (config, { isServer }) => {
    config.externals.push({
      'utf-8-validate': 'commonjs utf-8-validate',
      bufferutil: 'commonjs bufferutil',
      canvas: 'commonjs canvas'
    });

    // Добавьте для решения проблем с GrapesJS
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false
    };

    // Для клиентской сборки
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        '@grapesjs/react': require.resolve('@grapesjs/react')
      };
    }

    return config;
  }
};

module.exports = nextConfig;

// /** @type {import('next').NextConfig} */

// const isProd = process.env.NODE_ENV === 'production';

// const nextConfig = {
//   output: 'standalone',
//   assetPrefix: isProd ? '/lowcode/' : undefined,
//   reactStrictMode: false,
//   compiler: {
//     styledComponents: {
//       displayName: false
//     }
//   },
//   transpilePackages: ['@company/ui', 'ui', 'mui-one-time-password-input'],
//   eslint: {
//     ignoreDuringBuilds: true
//   },
//   typescript: {
//     ignoreBuildErrors: true
//   },
//   webpack: (config) => {
//     config.externals.push({
//       'utf-8-validate': 'commonjs utf-8-validate',
//       bufferutil: 'commonjs bufferutil',
//       canvas: 'commonjs canvas'
//     });

//     // config.infrastructureLogging = { debug: /PackFileCache/ };
//     return config;
//   }
// };

// module.exports = nextConfig;
