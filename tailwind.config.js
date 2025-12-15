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
  /* theme: {
    extend: {
      // 2. EXTENSIONS: This is where you add custom colors, fonts, etc.
      // Example: Adding a custom shade for your brand
      backgroundImage: {
        'nav-bg': "url('/home-page/navigation-bg.jpg')",
      },
    },
  }, */
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require('@tailwindcss/line-clamp')],
};
