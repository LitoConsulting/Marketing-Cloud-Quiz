import type { Config } from "tailwindcss";

// Theme tokens are CSS variables (RGB triplets) defined in app/globals.css
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        accent: token('accent'),
        score: token('score'),
        primary: token('primary'),
        'primary-hover': token('primary-hover'),
        good: token('good'),
        bad: token('bad'),
        warn: token('warn'),
        danger: token('danger'),
        gold: token('gold'),
        bronze: token('bronze'),
        'opt-1': token('opt-1'),
        'opt-2': token('opt-2'),
        'opt-3': token('opt-3'),
        'opt-4': token('opt-4'),
      },
      fontFamily: {
        rethink: ['var(--font-rethink)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
