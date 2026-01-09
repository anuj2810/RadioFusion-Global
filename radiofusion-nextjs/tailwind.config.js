const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Enterprise-Grade Professional Color Palette - Calm & Trustworthy
        primary: {
          50: '#f0f4f8',   // Very light blue-gray
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',  // Professional muted blue - Main brand
          600: '#486581',  // Corporate blue - Primary actions
          700: '#334e68',  // Deep corporate blue
          800: '#243b53',  // Navy - Headers
          900: '#102a43',  // Dark navy - Text
          950: '#0a1929',  // Deepest navy
        },
        secondary: {
          50: '#f7f9fc',
          100: '#ecf0f5',
          200: '#d9e1ea',
          300: '#bdc8d6',
          400: '#9ba7b9',
          500: '#73829b',  // Refined gray-blue - Secondary text
          600: '#5a6a7f',
          700: '#455364',
          800: '#323e4c',  // Professional dark gray
          900: '#1f2933',  // Almost black
        },
        accent: {
          50: '#e6f7ff',
          100: '#b3e0ff',
          200: '#80c9ff',
          300: '#4db2ff',
          400: '#1a9bff',
          500: '#0077cc',  // Professional accent blue - Subdued
          600: '#005fa3',  // Deep accent
          700: '#004779',
          800: '#003050',
          900: '#001826',
        },
        neutral: {
          50: '#ffffff',   // Pure white
          100: '#f8f9fa',  // Off-white surface
          200: '#e9ecef',  // Light border
          300: '#dee2e6',
          400: '#ced4da',
          500: '#adb5bd',  // Subtle text
          600: '#6c757d',  // Muted text
          700: '#495057',  // Body text
          800: '#343a40',  // Dark text
          900: '#212529',  // Heading text
        },
        background: '#ffffff',  // Clean white
        surface: '#f8f9fa',     // Subtle off-white for depth
        success: '#28a745',     // Professional green
        warning: '#ffc107',     // Professional amber
        error: '#dc3545',       // Professional red
        info: '#17a2b8'         // Professional info blue
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', ...defaultTheme.fontFamily.sans],
        heading: ['Inter', 'system-ui', ...defaultTheme.fontFamily.sans],
        body: ['Inter', 'system-ui', ...defaultTheme.fontFamily.sans],
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        'corporate': '0.5rem',  // 8px - Professional, not flashy
        'premium': '0.75rem',   // 12px - Enterprise standard
        'hero': '1rem',         // 16px - Subtle hero radius
      },
      spacing: {
        '18': '4.5rem',   // 72px
        '72': '18rem',    // 288px
        '84': '21rem',    // 336px
        '96': '24rem',    // 384px
        '112': '28rem',   // 448px
        '128': '32rem',   // 512px
      },
      boxShadow: {
        'soft': '0 1px 3px 0 rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'corporate': '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'premium': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
