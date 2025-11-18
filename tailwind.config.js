// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. CONTENT: Tells Tailwind where to look for class names (crucial for purging unused CSS)
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}', // Add this if you use a 'src' directory
  ],
  theme: {
    extend: {
      // 2. EXTENSIONS: This is where you add custom colors, fonts, etc.
      // Example: Adding a custom shade for your brand
      colors: {
        'brand-blue': '#1e40af', // Example custom color
      },
      fontFamily: {
        sans: ['var(--font-rubik)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
