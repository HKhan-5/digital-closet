// A theme is a starting point. Every colour can then be changed in the Theme panel.
export const THEMES = {
  classic: { name: 'classic', background: 'leopard', page: '#f0cda8', stage: '#e9e4fb', accent: '#2b2be0', panel: '#ffffff' },
  light: { name: 'light', background: 'color', page: '#f4f1ea', stage: '#ffffff', accent: '#2b2be0', panel: '#ffffff' },
  dark: { name: 'dark', background: 'color', page: '#241a38', stage: '#4a3d66', accent: '#d6247a', panel: '#2a2040' },
};

const brightness = hex => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};
const textOn = hex => (brightness(hex) > 0.55 ? '#111111' : '#f5f0ff');

// Text colours are worked out from the colours behind them, so any choice stays readable.
export function applyTheme(t) {
  const set = (k, v) => document.documentElement.style.setProperty(`--${k}`, v);
  const panel = t.panel ?? '#ffffff';
  const text = textOn(panel);
  const card = `color-mix(in srgb, ${panel} 93%, transparent)`;
  const soft = `color-mix(in srgb, ${panel} 85%, ${text})`;

  set('primary', t.accent);
  set('ring', t.accent);
  set('primary-foreground', textOn(t.accent));
  set('stage', t.stage);

  set('card', card);
  set('popover', card);
  set('card-foreground', text);
  set('popover-foreground', text);
  set('foreground', text);

  set('secondary', soft);
  set('muted', soft);
  set('accent', soft);
  set('secondary-foreground', text);
  set('accent-foreground', text);
  set('muted-foreground', `color-mix(in srgb, ${text} 65%, ${panel})`);
}