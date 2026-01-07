export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {}, // autoprefixer is usually included in @tailwindcss/postcss but keeping it is fine or redundant. 
    // Tailwind 4 docs say just @tailwindcss/postcss is enough usually, but let's keep it safe.
    // Actually, create-vite might expect standard format.
  },
}
