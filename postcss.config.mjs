// Tailwind 3 runs as a PostCSS plugin through Vite; it used to be wired in by @astrojs/tailwind.
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
