/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {}
  },
  plugins: [require('@tailwindcss/typography'), require('daisyui')],
  daisyui: {
    themes: [
      {
        lemonade: {
          ...require('daisyui/src/theming/themes')['[data-theme=lemonade]'],
          // The stock pale text on this green is 2.8:1; dark text passes WCAG AA.
          'primary-content': '#0b1400'
        }
      },
      'forest'
    ],
    // Follows the system setting (prefers-color-scheme: dark).
    darkTheme: 'forest',
    logs: false
  }
}
