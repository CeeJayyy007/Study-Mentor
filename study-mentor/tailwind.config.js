/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Design System Background Colors
        'bg-primary': '#fafafa',
        'bg-secondary': '#f5f5f5',
        'bg-tertiary': '#ffffff',
        'bg-dark': '#1a1a1a',

        // Design System Accent Colors - Soft Pastels
        'accent-blue': '#e3f2fd',
        'accent-green': '#e8f5e8',
        'accent-purple': '#f3e5f5',
        'accent-yellow': '#fff8e1',
        'accent-pink': '#fce4ec',
        'accent-orange': '#fff3e0',

        // Design System Interactive Colors
        primary: {
          50: '#e3f2fd',
          100: '#bbdefb',
          500: '#4fc3f7',
          600: '#29b6f6',
          700: '#0288d1',
        },
        'primary-hover': '#29b6f6',
        success: {
          50: '#e8f5e8',
          100: '#c8e6c9',
          500: '#81c784',
          600: '#66bb6a',
        },
        warning: {
          50: '#fff8e1',
          100: '#ffecb3',
          500: '#ffb74d',
          600: '#ffa726',
        },
        error: {
          50: '#ffebee',
          100: '#ffcdd2',
          500: '#e57373',
          600: '#ef5350',
        },
        info: {
          50: '#e3f2fd',
          100: '#bbdefb',
          500: '#64b5f6',
          600: '#42a5f5',
        },

        // Design System Text Colors
        'text-primary': '#1a1a1a',
        'text-secondary': '#666666',
        'text-tertiary': '#999999',
        'text-inverse': '#ffffff',
        'text-muted': '#cccccc',

        // Design System Border Colors
        'border-light': '#e0e0e0',
        'border-medium': '#bdbdbd',
        'border-dark': '#757575',

        // Shadcn UI Colors (for theme system compatibility)
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: 'hsl(var(--card))',
        'card-foreground': 'hsl(var(--card-foreground))',
        popover: 'hsl(var(--popover))',
        'popover-foreground': 'hsl(var(--popover-foreground))',
        muted: 'hsl(var(--muted))',
        'muted-foreground': 'hsl(var(--muted-foreground))',
        accent: 'hsl(var(--accent))',
        'accent-foreground': 'hsl(var(--accent-foreground))',
        destructive: 'hsl(var(--destructive))',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          1: 'hsl(var(--chart-1))',
          2: 'hsl(var(--chart-2))',
          3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))',
          5: 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        full: '9999px',
      },
      spacing: {
        // Design System Spacing Scale
        1: '4px', // Very small spacing
        2: '8px', // Small spacing
        3: '12px', // Small-medium spacing
        4: '16px', // Medium spacing
        5: '20px', // Medium-large spacing
        6: '24px', // Large spacing
        8: '32px', // Extra large spacing
        10: '40px', // Very large spacing
        12: '48px', // Huge spacing
        16: '64px', // Massive spacing
        18: '4.5rem',
        88: '22rem',
      },
      boxShadow: {
        // Design System Shadow Scale
        sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
        soft: '0 2px 8px rgba(0, 0, 0, 0.1)',
        medium: '0 4px 16px rgba(0, 0, 0, 0.15)',
        large: '0 8px 32px rgba(0, 0, 0, 0.2)',
      },
      fontFamily: {
        // Design System Font Stack
        sans: [
          'Inter',
          'Poppins',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      fontSize: {
        // Design System Type Scale
        '4xl': ['36px', { lineHeight: '1.2' }], // Page titles
        '3xl': ['30px', { lineHeight: '1.3' }], // Section headings
        '2xl': ['24px', { lineHeight: '1.3' }], // Subsection headings
        xl: ['20px', { lineHeight: '1.4' }], // Card titles
        lg: ['18px', { lineHeight: '1.5' }], // Large body text
        base: ['16px', { lineHeight: '1.6' }], // Default body text
        sm: ['14px', { lineHeight: '1.5' }], // Small text, captions
        xs: ['12px', { lineHeight: '1.4' }], // Very small text, labels
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        tight: '1.2',
        snug: '1.3',
        normal: '1.4',
        relaxed: '1.5',
        loose: '1.6',
      },
      screens: {
        // Design System Breakpoints
        sm: '640px', // Small devices
        md: '768px', // Medium devices
        lg: '1024px', // Large devices
        xl: '1280px', // Extra large devices
      },
      maxWidth: {
        // Container sizes
        'container-sm': '640px',
        'container-md': '768px',
        'container-lg': '1024px',
        'container-xl': '1280px',
        'container-2xl': '1400px',
      },
      animation: {
        // Design System Animations
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-soft': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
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
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
