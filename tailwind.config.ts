import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        arabic: ['Cairo', 'sans-serif'],
        roboto: ['var(--font-roboto)', 'Roboto', 'sans-serif'],
        cairo: ['var(--font-cairo)', 'Cairo', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        // Brand Colors - Matching Home Page Theme
        brand: {
          purple: '#8C52FF',
          purpleLight: '#AB80FF',
          purpleDark: '#7b2fbe',
          lime: '#b5cc00',
          limeDark: '#a3b800',
          limeLight: '#c4d92e',
        },
        // Primary Colors
        navy: '#0D1B3E',
        electric: '#1E6FD9',
        sky: '#4DAAFF',
        steel: '#A8B8CC',
        storm: '#6B7F99',
        charcoal: '#111827',
        
        // Status & Accents
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        innovation: '#8B5CF6',
        cyan: '#06B6D4',
        
        // Grays
        ghost: '#F4F7FB',
        cool: '#9CA3AF',
        darkgray: '#374151',
        
        primary: {
          DEFAULT: '#8C52FF',
          dark: '#7b2fbe',
          light: '#AB80FF',
        },
        secondary: {
          DEFAULT: '#b5cc00',
          dark: '#a3b800',
          light: '#c4d92e',
        },
        accent: {
          DEFAULT: '#b5cc00',
          dark: '#a3b800',
          light: '#c4d92e',
        },
        dark: '#111827',
        light: '#F4F7FB',
        gray: {
          50: '#F4F7FB',
          100: '#E8EDF3',
          200: '#A8B8CC',
          300: '#6B7F99',
          400: '#4B5563',
          500: '#374151',
          600: '#2D3748',
          700: '#1F2937',
          800: '#111827',
          900: '#0D1B3E',
        },
      },
      spacing: {
        'section': '5rem',
        'section-lg': '7.5rem',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '20px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '300ms',
        'slow': '500ms',
      },
    },
  },
  plugins: [],
};
export default config;