// Carbon colors for emails. Email clients do not support CSS custom
// properties, so the semantic tokens are resolved here, once, from the
// values in src/styles/tokens (_palette.scss, _themes.scss).

export const light = {
  background: '#f4f4f4', // g10 background (gray-10)
  layer: '#ffffff', // g10 layer-01 (white)
  layerAccent: '#f4f4f4', // g10 layer-02 (gray-10)
  borderSubtle: '#e0e0e0', // g10 border-subtle-01 (gray-20)
  textPrimary: '#161616', // gray-100
  textSecondary: '#525252', // gray-70
  textHelper: '#6f6f6f', // gray-60
  textOnColor: '#ffffff',
  linkPrimary: '#0f62fe', // blue-60
  buttonPrimary: '#0f62fe', // blue-60
  accent: '#0f62fe', // blue-60, the one accent color
} as const

export const dark = {
  background: '#161616', // g100 background (gray-100)
  layer: '#262626', // g100 layer-01 (gray-90)
  layerAccent: '#161616',
  borderSubtle: '#393939', // g100 border-subtle-01 (gray-80)
  textPrimary: '#f4f4f4', // gray-10
  textSecondary: '#c6c6c6', // gray-30
  textHelper: '#a8a8a8', // gray-40
  linkPrimary: '#78a9ff', // blue-40
} as const

export const fonts = {
  sans: "'IBM Plex Sans', Helvetica, Arial, sans-serif",
  serif: "'IBM Plex Serif', Georgia, serif",
} as const

// Carbon type styles used in emails, in px (email clients and rem do not mix).
export const type = {
  label: 'font-size:12px;line-height:16px;letter-spacing:0.32px;',
  bodyCompact: 'font-size:14px;line-height:20px;letter-spacing:0.16px;',
  body: 'font-size:16px;line-height:24px;',
  title: 'font-size:32px;line-height:40px;font-weight:300;',
  titleSmall: 'font-size:28px;line-height:36px;',
} as const
