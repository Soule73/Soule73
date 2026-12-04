// Shared frame of every email: brand line, white card, small print.
// g10 colors are inline; the g100 overrides apply in clients that support
// prefers-color-scheme (Apple Mail, iOS, Outlook.com).

import { escapeHtml } from './html'
import { dark, fonts, light, type } from './palette'

interface LayoutOptions {
  /** Document title, shown by some clients. */
  title: string
  /** Inbox preview line. */
  preheader: string
  /** Card content, built from blocks. */
  html: string
  /** Small print under the card. */
  footnote: string
  brand: string
}

const styles = `
  body { margin: 0; padding: 0; background: ${light.background}; }
  @media (max-width: 600px) {
    .card { padding: 24px 16px !important; }
    .title { ${type.titleSmall.replace(/;/g, ' !important;')} }
    .rows td, .links td { display: block !important; width: auto !important; }
    .rows .label { padding-bottom: 0 !important; border-bottom: 0 !important; }
    .rows .value { padding-top: 4px !important; border-top: 0 !important; }
    .links td { padding: 8px 0 0 !important; }
  }
  @media (prefers-color-scheme: dark) {
    body, .page { background: ${dark.background} !important; }
    .card { background: ${dark.layer} !important; }
    .text { color: ${dark.textPrimary} !important; }
    .muted { color: ${dark.textSecondary} !important; }
    .helper { color: ${dark.textHelper} !important; }
    .rule, .rule td { border-color: ${dark.borderSubtle} !important; }
    .quote { background: ${dark.layerAccent} !important; }
    a.link { color: ${dark.linkPrimary} !important; }
  }`

export function layout({ title, preheader, html, footnote, brand }: LayoutOptions) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${escapeHtml(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Serif:wght@300;400&display=swap" rel="stylesheet">
<style>${styles}</style>
</head>
<body>
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(preheader)}</div>
<table role="presentation" class="page" width="100%" cellpadding="0" cellspacing="0" style="background:${light.background};">
  <tr><td align="center" style="padding:32px 16px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
      <tr><td class="text" style="padding:0 0 16px;font-family:${fonts.serif};${type.body}color:${light.textPrimary};">${escapeHtml(brand)}</td></tr>
      <tr><td class="card" style="background:${light.layer};padding:40px 32px;">${html}</td></tr>
      <tr><td class="helper" style="padding:16px 0 0;font-family:${fonts.sans};${type.label}color:${light.textHelper};">${escapeHtml(footnote)}</td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`
}
