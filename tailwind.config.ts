import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#161C23',
        dark: '#23272B',
        navy: '#547FFF',
        'dsl-purple-500': '#504DE3',
        'dsl-purple-600': '#4441CC',
        'dsl-purple-700': '#3D3AB8',
        'dsl-purple-800': '#2A2B6B',
        'dsl-gray-100': '#D3D6E7',
        'dsl-gray-400': '#959595',
        'dsl-gray-500': '#898887',
        'dsl-gray-600': '#727170',
        'dsl-gray-800': '#3F444A',
        'dsl-gray-900': '#2e3033',
        'dsl-dark': '#10161C80',
      },
      backgroundImage: {
        'custom-linear-gradient': 'linear-gradient(45deg, rgba(10,15,24,1) 0%, rgba(55,59,68,1) 100%)',
        'custom-linear-gradient-to-right': 'linear-gradient(90deg, rgba(10,15,24,1) 0%, rgba(55,59,68,1) 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
