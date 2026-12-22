// A theme is a starting point. Every colour can then be changed in the Theme panel.
export const THEMES = {
  classic: { name: 'classic', background: 'leopard', page: '#ffffff', stage: '#e3a35f', accent: '#ee6014', panel: '#5e3e0c' },
  light: { name: 'light', background: 'color', page: '#f7e5f6', stage: '#d9c6f2', accent: '#c0c0f2', panel: '#ebd6ee' },
  dark: { name: 'dark', background: 'color', page: '#241a38', stage: '#3f2c6a', accent: '#a41c5e', panel: '#212438' },
};

const brightness = hex => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};
const textOn = hex => (brightness(hex) > 0.55 ? '#111111' : '#f5f0ff');

// Text colours are worked out from the colours behind them, so any choice stays readable.
export function applyTheme(t) {
  const set = (k, v) => document.documentElement.style.setProperty(`--${k}`, v);
  const panel = t.panel ?? '#ffffff', text = textOn(panel);
  set('primary', t.accent); set('ring', t.accent); set('primary-foreground', textOn(t.accent));
  set('stage', t.stage);
  set('card', `color-mix(in srgb, ${panel} 93%, transparent)`);
  set('card-foreground', text); set('foreground', text);
  set('secondary', `color-mix(in srgb, ${panel} 85%, ${text})`); set('secondary-foreground', text);
}
