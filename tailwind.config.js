const c = name => `var(--${name})`;
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      border: c('border'), input: c('input'), ring: c('ring'), foreground: c('foreground'), stage: c('stage'),
      primary: { DEFAULT: c('primary'), foreground: c('primary-foreground') },
      secondary: { DEFAULT: c('secondary'), foreground: c('secondary-foreground') },
      destructive: c('destructive'),
      card: { DEFAULT: c('card'), foreground: c('card-foreground') },
      popover: { DEFAULT: c('popover'), foreground: c('popover-foreground') },
    },
    keyframes: { slide: { from: { transform: 'translateX(30px)', opacity: 0 } } },
    animation: { slide: 'slide .2s ease-out' },
  } },
};
