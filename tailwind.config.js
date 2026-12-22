/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: 'var(--cream)',
        peach: 'var(--peach)',
        card: 'var(--card)',
        rust: 'var(--rust)',
        'rust-soft': 'var(--rust-soft)',
        'rust-deep': 'var(--rust-deep)',
        cocoa: 'var(--cocoa)',
        taupe: 'var(--taupe)',
        tan: 'var(--tan)',
        sage: 'var(--sage)',
        bg: 'var(--bg)',
        'bg-alt': 'var(--bg-alt)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        soft: 'var(--soft)',
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        line: 'var(--line)',
        'line-strong': 'var(--line-strong)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        script: ['var(--font-script)'],
        amharic: ['var(--font-amharic)'],
      },
      maxWidth: {
        shell: '75rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      transitionTimingFunction: {
        kairo: 'var(--ease)',
      },
    },
  },
  plugins: [],
};
