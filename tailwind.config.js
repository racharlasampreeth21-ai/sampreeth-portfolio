/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#0d0f12',
          deep: '#080a0c',
          panel: '#12151a',
        },
        graphite: {
          DEFAULT: '#1a1e24',
          light: '#232830',
          rim: '#2d333d',
        },
        ivory: {
          DEFAULT: '#f4efe4',
          muted: '#e8e0cf',
          dim: '#c9c1b0',
        },
        steel: {
          DEFAULT: '#8b939e',
          dark: '#4a515c',
          border: '#323842',
        },
        racing: {
          DEFAULT: '#ff5500',
          bright: '#ff6b1a',
          glow: 'rgba(255, 85, 0, 0.28)',
        },
        amber: {
          telemetry: '#f5a623',
        },
        phosphor: {
          DEFAULT: '#39d98a',
        },
      },
      fontFamily: {
        display: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        chassis: '0 18px 40px -18px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(244, 239, 228, 0.06)',
        switch: '0 4px 0 #080a0c, 0 8px 18px rgba(0, 0, 0, 0.6)',
        'orange-glow': '0 0 24px rgba(255, 85, 0, 0.35)',
      },
      backgroundImage: {
        'brushed-metal':
          'repeating-linear-gradient(90deg, rgba(255,255,255,0.014) 0px, rgba(255,255,255,0.014) 1px, transparent 1px, transparent 3px)',
        'perf-grille':
          'radial-gradient(rgba(139, 147, 158, 0.22) 1px, transparent 1px)',
      },
      backgroundSize: {
        'perf-grille': '8px 8px',
      },
    },
  },
  plugins: [],
};
