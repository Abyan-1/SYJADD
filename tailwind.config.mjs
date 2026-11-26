// Tokens from syjadd_design_system.md (Google Stitch export).
// Class names match the Stitch HTML so exported markup works unchanged.
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'sandstone-cream': '#F7F1E3',
        linen: '#FBF8F1',
        'forest-green': '#2F6B4F',
        'on-forest-green': '#FBF8F1',
        'deep-canopy': '#1F4A37',
        'on-deep-canopy': '#FBF8F1',
        'sage-mist': '#CFE0C8',
        'on-sage-mist': '#1F4A37',
        'charcoal-bark': '#2E2F2C',
        'stone-gray': '#5F5E57',
        pebble: '#D9D5CA',
        'terracotta-clay': '#A9552A',
        'on-terracotta-clay': '#FBF8F1',
        'lagoon-teal': '#256D7E',
        'on-lagoon-teal': '#FBF8F1',
        'harvest-sun': '#E3AC45',
        'on-harvest-sun': '#1F4A37',
        'fresh-leaf': '#7FA65A',
        'ember-red': '#A63D32',
      },
      borderRadius: {
        sm: '8px',
        DEFAULT: '12px',
        md: '16px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        '2xl': '48px',
        '3xl': '64px',
        section: '80px',
        'page-margin': '24px',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        headline: ['Fraunces', 'Georgia', 'serif'],
        title: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        label: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['52px', { lineHeight: '58px', letterSpacing: '-0.5px', fontWeight: '600' }],
        'display-lg-mobile': ['32px', { lineHeight: '38px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-lg': ['40px', { lineHeight: '48px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.15px', fontWeight: '600' }],
        'headline-md': ['30px', { lineHeight: '38px', fontWeight: '600' }],
        'headline-sm': ['22px', { lineHeight: '30px', fontWeight: '600' }],
        'title-md': ['19px', { lineHeight: '28px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '30px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '26px', fontWeight: '400' }],
        'label-lg': ['16px', { lineHeight: '22px', fontWeight: '600' }],
        'label-sm': ['14px', { lineHeight: '20px', letterSpacing: '0.2px', fontWeight: '500' }],
      },
      boxShadow: {
        soft: '0 8px 24px -6px rgba(31, 74, 55, 0.08)',
        'soft-lg': '0 8px 24px -6px rgba(31, 74, 55, 0.12)',
      },
      transitionDuration: { 'state-change': '180ms', 'surface-enter': '280ms', 'surface-exit': '160ms' },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
      maxWidth: { prose: '65ch', article: '720px' },
    },
  },
  plugins: [forms],
};
