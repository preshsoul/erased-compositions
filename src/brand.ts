export const ERASED_BRAND = {
  colors: {
    background: '#0A0A0A',
    backgroundSecondary: '#111111',
    accent: '#C0392B',
    accentDark: '#922B21',
    textPrimary: '#F5F5F0',
    textSecondary: '#A8A8A0',
    textMuted: '#5C5C58',
  },
  fonts: {
    serif: 'IBM Plex Serif',
    condensed: 'IBM Plex Sans Condensed',
  },
  motion: {
    springConfig: { tension: 0.7, friction: 0.85 },
    minDuration: 200,
    maxDuration: 400,
  },
  accentUses: [
    'title-card',
    'figure-callout',
    'dollar-six-strikethrough',
    'lost-quote',
    'timeline-bell-nodes',
    'congressional-quote-text',
    'split-frame-meucci-x',
  ],
} as const;
