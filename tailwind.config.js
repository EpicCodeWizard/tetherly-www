import theme from 'daisyui/src/theming/themes'

// Tetherly's palette, taken from the desktop app (app/src/ui/base.css and
// windows/main.css): blue-leaning greys, the logo blue, and the one step darker
// "tether fill" that white text clears 4.5:1 on. Each theme sets the same tokens.
const lightTokens = {
  '--tl-paper': '#f2f4f7',
  '--tl-surface': '#e6e9ee',
  '--tl-ink': '#15181d',
  '--tl-muted': '#59606a',
  '--tl-line': '#c3c9d1',
  '--tl-link': '#2b64b8',
  // a window or card set on the page
  '--tl-sheet': '#ffffff',
  '--tl-hero': '#dbe6f7',
  '--tl-brand-chip': '#e6e9ee',
  '--tl-brand-edge': '#dadee5',
  '--tl-spot': '#2f6bc2',
  '--tl-spot-hover': '#295fae',
  '--tl-on-spot': '#ffffff',
  // the status bar's link chips
  '--tl-chip': '#1d4b8c',
  '--tl-chip-line': '#12346a',
  '--tl-chip-soft': '#c8d6ec',
  '--tl-chip-ring': '#9cc3f5',
  '--tl-tile': '#e6e9ee',
  '--tl-tile-line': '#dadee5',
  '--tl-tile-hover': '#dce0e6',
  '--tl-live': '#34c759',
  '--tl-live-ink': '#157a39',
  '--tl-device': '#15181d',
  '--tl-desk': '#c3c9d1',
}
const darkTokens = {
  '--tl-paper': '#16181b',
  '--tl-surface': '#1c1f23',
  '--tl-ink': '#eceff3',
  '--tl-muted': '#9aa2ac',
  '--tl-line': '#454b53',
  '--tl-link': '#7eaeec',
  '--tl-sheet': '#212429',
  '--tl-hero': '#1b2533',
  '--tl-brand-chip': '#212429',
  '--tl-brand-edge': '#30343a',
  '--tl-spot': '#2c62ad',
  '--tl-spot-hover': '#3069b8',
  '--tl-on-spot': '#ffffff',
  '--tl-chip': '#1d4b8c',
  '--tl-chip-line': '#12346a',
  '--tl-chip-soft': '#c8d6ec',
  '--tl-chip-ring': '#9cc3f5',
  '--tl-tile': '#2a2e34',
  '--tl-tile-line': '#33383f',
  '--tl-tile-hover': '#31363d',
  '--tl-live': '#30d158',
  '--tl-live-ink': '#30d158',
  '--tl-device': '#0b0c0e',
  '--tl-desk': '#454b53',
}
const shared = {
  primary: '#2f6bc2',
  'primary-content': '#ffffff',
  secondary: '#59606a',
  neutral: '#15181d',
  info: '#3a7bd5',
  success: '#34c759',
  warning: '#ff9f0a',
  error: '#c42b1c',
  '--rounded-box': '0.875rem',
  '--rounded-btn': '0.375rem',
  '--animation-btn': '0',
  '--animation-input': '0',
  '--btn-focus-scale': '1',
}

/** @type {import('tailwindcss').Config} */
export default {
  // hover styles only where there is a real hover, so a tapped row doesn't stay shaded on touch
  future: { hoverOnlyWhenSupported: true },
  content: ['./src/**/*.{js,jsx,ts,tsx}', 'index.html'],
  // daisyUI only supplies the themes here. Its component classes are common words
  // (table, menu, card...) that the scanner finds in copy, so never generate them.
  blocklist: ['alert', 'artboard', 'avatar', 'badge', 'btn', 'card', 'carousel', 'chat', 'checkbox', 'collapse', 'countdown', 'diff', 'divider', 'drawer', 'dropdown', 'file-input', 'footer', 'form-control', 'glass', 'hero', 'indicator', 'input', 'join', 'kbd', 'label', 'link', 'loading', 'mask', 'menu', 'modal', 'navbar', 'progress', 'radio', 'range', 'rating', 'select', 'skeleton', 'stack', 'stat', 'stats', 'step', 'steps', 'swap', 'tab', 'table', 'tabs', 'textarea', 'timeline', 'toast', 'toggle', 'tooltip'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '3rem',
        xl: '4rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
    fontFamily: {
      sans: ['var(--tl-font-body)'],
      body: ['var(--tl-font-body)'],
      mono: ['var(--tl-font-mono)'],
    },
    extend: {
      colors: {
        paper: 'var(--tl-paper)',
        surface: 'var(--tl-surface)',
        ink: 'var(--tl-ink)',
        muted: 'var(--tl-muted)',
        line: 'var(--tl-line)',
        link: 'var(--tl-link)',
        sheet: 'var(--tl-sheet)',
        hero: 'var(--tl-hero)',
        // the app's "tether fill": the logo blue one step darker, so white type on it passes AA
        spot: 'var(--tl-spot)',
        'logo-blue': '#3a7bd5',
      },
      borderRadius: {
        // the app's radius steps (--r-sm, --r-md, --r-lg, --r-xl)
        cell: '6px',
        control: '6px',
        panel: '10px',
        shot: '14px',
        tile: '14px',
        window: '18px',
      },
      boxShadow: {
        shot: '0 8px 24px rgba(21, 32, 51, 0.16), 0 1px 2px rgba(21, 32, 51, 0.12)',
      },
    },
  },
  daisyui: {
    themes: [
      {
        light: {
          ...theme.light,
          ...shared,
          'base-100': '#f2f4f7',
          'base-200': '#e6e9ee',
          'base-300': '#c3c9d1',
          'base-content': '#15181d',
          ...lightTokens,
        },
        dark: {
          ...theme.dark,
          ...shared,
          'base-100': '#16181b',
          'base-200': '#1c1f23',
          'base-300': '#454b53',
          'base-content': '#eceff3',
          ...darkTokens,
        },
      },
    ],
  },
  plugins: [require('@tailwindcss/typography'), require('daisyui')],
}
