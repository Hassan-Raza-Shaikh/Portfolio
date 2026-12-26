import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        band: 'var(--band)',
        drop: 'var(--drop)',
        pencil: 'var(--pencil)',
        key: 'var(--key)',
      },
    },
  },
  plugins: [],
};
export default config;
