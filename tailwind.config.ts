import type { Config } from 'tailwindcss'

// Every colour is a CSS variable (see app/globals.css) so light/dark themes
// and print styles switch without touching component code.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.md'],
  theme: {
    extend: {
      fontFamily: {
        // Almanac: Hanken Grotesk for every head, Newsreader for prose and labels,
        // IBM Plex Mono for figures only. `serif` keeps its name so existing
        // `font-serif` heads pick up the grotesk.
        serif: ['"Hanken Grotesk Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Newsreader Variable"', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        bg: { DEFAULT: v('bg'), 2: v('bg2'), 3: v('bg3') },
        ink: v('ink'),
        strong: v('strong'),
        muted: v('muted'),
        line: v('line'),
        accent: { DEFAULT: v('accent'), 2: v('accent2'), ink: v('accent-ink') },
        // The old section accents all print in the one magenta.
        diary: { gold: v('accent'), amber: v('accent'), rose: v('accent') },
        pro: { cyan: v('accent'), blue: v('accent'), ice: v('accent') },
        research: { violet: v('accent'), green: v('accent'), lavender: v('accent') },
      },
      borderRadius: { none: '0', sm: '2px', DEFAULT: '2px' },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
}

export default config
