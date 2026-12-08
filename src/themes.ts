export const themeNames = {
  default: 'Charcoal',
  contrast: 'Contrast',
  macchiato: 'Macchiato',
  parchment: 'Parchment',
  ledger: 'Ledger',
  onedark: 'One Dark',
  boardroom: 'Boardroom',
  sybil: 'Sybil',
  crimson: 'Crimson'
} as const;

export type ThemeName = keyof typeof themeNames;
