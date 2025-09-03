module.exports = {
  content: ['./src/**/*.{astro,html,md,mdx,ts,tsx}'],
  theme: { extend: {} },
  plugins: [require('@tailwindcss/typography'), require('@tailwindcss/forms')]
};