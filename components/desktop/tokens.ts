export const ACCENT_PRESETS = {
  cyan:    { hex: '#0ea5e9', rgb: '14,165,233' },
  blue:    { hex: '#6366f1', rgb: '99,102,241' },
  violet:  { hex: '#a855f7', rgb: '168,85,247' },
  magenta: { hex: '#ec4899', rgb: '236,72,153' },
  amber:   { hex: '#f59e0b', rgb: '245,158,11' },
  red:     { hex: '#ef4444', rgb: '239,68,68' },
} as const;

export type AccentKey = keyof typeof ACCENT_PRESETS;
export const DEFAULT_ACCENT: AccentKey = 'cyan';

export const DARK = {
  bg:           '#0a0a0f',
  bgSurface:    'rgba(12,12,18,0.96)',
  bgHover:      'rgba(22,22,32,0.98)',
  bgWindow:     'rgba(10,10,15,0.97)',
  fgPrimary:    '#e8e8f0',
  fgSecondary:  '#8888a0',
  fgMuted:      '#55556a',
  borderSubtle: 'rgba(255,255,255,0.06)',
  borderDim:    'rgba(255,255,255,0.10)',
  borderMid:    'rgba(255,255,255,0.18)',
} as const;

export const LIGHT = {
  bg:           '#f0f0f5',
  bgSurface:    'rgba(245,245,250,0.97)',
  bgHover:      'rgba(235,235,245,0.98)',
  bgWindow:     'rgba(248,248,253,0.98)',
  fgPrimary:    '#1a1a2e',
  fgSecondary:  '#55557a',
  fgMuted:      '#9898b0',
  borderSubtle: 'rgba(0,0,0,0.06)',
  borderDim:    'rgba(0,0,0,0.10)',
  borderMid:    'rgba(0,0,0,0.18)',
} as const;

export type Theme = {
  bg: string;
  bgSurface: string;
  bgHover: string;
  bgWindow: string;
  fgPrimary: string;
  fgSecondary: string;
  fgMuted: string;
  borderSubtle: string;
  borderDim: string;
  borderMid: string;
};

export const SHADOW = {
  window: '0 24px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06)',
  icon:   '0 4px 16px rgba(0,0,0,0.4)',
  panel:  '0 16px 48px rgba(0,0,0,0.5)',
} as const;

export const FONT = {
  syne:  'var(--font-syne)',
  mono:  'var(--font-mono)',
  body:  'var(--font-dm-sans)',
  noto:  'var(--font-noto)',
} as const;

export const RADIUS = { sm: 4, md: 8, lg: 12 } as const;

export const WIN_TITLE_H  = 36;
export const WIN_DOT_SIZE = 12;
export const WIN_DEFAULT_W = 740;
export const WIN_DEFAULT_H = 520;

export const SYSBAR_H  = 28;
export const TASKBAR_H = 44;

export const STATUS_COLORS = {
  completed:    { bg: 'rgba(16,185,129,0.15)',  text: '#34d399', border: 'rgba(52,211,153,0.3)'  },
  'in-progress':{ bg: 'rgba(245,158,11,0.15)',  text: '#fbbf24', border: 'rgba(251,191,36,0.3)'  },
  planned:      { bg: 'rgba(99,102,241,0.15)',   text: '#818cf8', border: 'rgba(129,140,248,0.3)' },
  draft:        { bg: 'rgba(148,163,184,0.10)',  text: '#94a3b8', border: 'rgba(148,163,184,0.2)' },
  current:      { bg: 'rgba(16,185,129,0.12)',   text: '#6ee7b7', border: 'rgba(110,231,183,0.25)'},
} as const;

export function getTheme(mode: 'dark' | 'light'): Theme {
  return mode === 'dark' ? DARK : LIGHT;
}
