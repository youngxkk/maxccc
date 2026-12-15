import tailwindcss from 'tailwindcss';

export default {
  plugins: [
    tailwindcss({
      content: ['./src/pages/tools/**/*.astro', './src/layouts/ToolLayout.astro', './src/components/ToolFooter.astro'],
      darkMode: ['selector', '[data-theme="dark"]'],
      theme: { extend: { fontFamily: { sans: ['Outfit', 'system-ui', 'sans-serif'] } } },
    }),
  ],
};
