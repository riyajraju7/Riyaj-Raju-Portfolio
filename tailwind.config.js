/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          DEFAULT: '#ff4b1e',
          hover: '#e63e14',
          glow: 'rgba(255, 75, 30, 0.4)',
          subtle: 'rgba(255, 75, 30, 0.12)',
        },
        dark: {
          DEFAULT: '#121214',
          pure: '#000000',
          black: '#0c0c0e',
          secondary: '#4a4a52',
          muted: '#80808a',
          card: '#d8d8dc',
          cardHover: '#ceced5',
        },
        canvas: '#f2f2f2',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        bageba: ['Bageba', 'Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        'full': '9999px',
        '20': '20px',
        '16': '16px',
        '12': '12px',
      },
      boxShadow: {
        'nav': '0 8px 30px rgba(0, 0, 0, 0.04)',
        'nav-hover': '0 12px 35px rgba(255, 75, 30, 0.15)',
        'contact': '0 4px 15px rgba(0, 0, 0, 0.15)',
        'contact-hover': '0 8px 25px rgba(255, 75, 30, 0.4)',
        'dual-btn': '0 10px 30px rgba(0, 0, 0, 0.14)',
        'dual-btn-hover': '0 16px 45px rgba(255, 75, 30, 0.28)',
        'pill': '0 4px 15px rgba(0, 0, 0, 0.08)',
        'pill-hover': '0 8px 24px rgba(0, 0, 0, 0.16)',
        'pill-orange': '0 4px 15px rgba(255, 75, 30, 0.4)',
        'modal': '0 25px 60px rgba(0, 0, 0, 0.25)',
        'card': '0 8px 24px rgba(0, 0, 0, 0.08)',
        'card-expanded': '0 20px 50px rgba(0, 0, 0, 0.22)',
      },
      transitionTimingFunction: {
        'expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        navSlideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        heroSlideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        heroSlideInRight: {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        heroFadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        portraitEntrance: {
          '0%': { opacity: '0', transform: 'translateY(28px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        dualBtnEntrance: {
          '0%': { opacity: '0', transform: 'translateX(-50%) translateY(22px) scale(0.9)' },
          '100%': { opacity: '1', transform: 'translateX(-50%) translateY(0) scale(1)' },
        },
        ambientGlowBreathe: {
          '0%': { opacity: '0.88' },
          '100%': { opacity: '1' },
        },
        marqueeScroll: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-33.333333%)' },
        },
        modalBackdropFade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        modalScaleUp: {
          '0%': { opacity: '0', transform: 'scale(0.92) translateY(16px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(8px, -16px, 0) rotate(6deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(-10px, 14px, 0) rotate(-7deg)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        spinSlowReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(0.96)' },
          '50%': { opacity: '0.95', transform: 'scale(1.06)' },
        },
        dashFlow: {
          '0%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-120' },
        },
        pendulumSway: {
          '0%, 100%': { transform: 'rotate(-0.85deg)' },
          '50%': { transform: 'rotate(0.85deg)' },
        },
        projectFadeUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        navSlideDown: 'navSlideDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        slideDown: 'slideDown 0.25s ease-out',
        heroSlideInLeft: 'heroSlideInLeft 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both',
        heroSlideInRight: 'heroSlideInRight 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both',
        heroFadeInUp: 'heroFadeInUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both',
        portraitEntrance: 'portraitEntrance 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both',
        dualBtnEntrance: 'dualBtnEntrance 1s cubic-bezier(0.34, 1.56, 0.64, 1) 0.35s both',
        ambientGlowBreathe: 'ambientGlowBreathe 6s ease-in-out infinite alternate',
        marqueeScroll: 'marqueeScroll 24s linear infinite',
        modalBackdropFade: 'modalBackdropFade 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        modalScaleUp: 'modalScaleUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        floatSlow: 'floatSlow 7s ease-in-out infinite',
        floatReverse: 'floatReverse 8.5s ease-in-out infinite',
        spinSlow: 'spinSlow 22s linear infinite',
        spinSlowReverse: 'spinSlowReverse 28s linear infinite',
        pulseSoft: 'pulseSoft 4.5s ease-in-out infinite',
        dashFlow: 'dashFlow 8s linear infinite',
        pendulumSway: 'pendulumSway 5.5s ease-in-out infinite',
        projectFadeUp: 'projectFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
};

