/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        navy: '#0a192f',
        darkNavy: '#020c1b',
        slate: '#8892b0',
        lightSlate: '#a8b2d1',
        lightBlue: '#64ffda',
        cyan: '#00d4ff',
        techCyan: '#00bcd4'
      },
      fontFamily: {
        mono: ['Fira Code', 'Monaco', 'Courier New', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  }
};
