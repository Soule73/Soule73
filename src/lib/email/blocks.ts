// Building blocks of the emails, as inline-styled tables that every client
// renders. Text arguments are plain text and are escaped here; `html`
// arguments must come from other blocks.

import { escapeHtml } from './html'
import { fonts, light, type } from './palette'

const sans = `font-family:${fonts.sans};`

export const eyebrow = (text: string) =>
  `<p class="helper" style="margin:0 0 8px;${sans}${type.label}color:${light.textHelper};">${escapeHtml(text)}</p>`

export const title = (text: string) =>
  `<h1 class="title text" style="margin:0 0 24px;font-family:${fonts.serif};${type.title}color:${light.textPrimary};">${escapeHtml(text)}</h1>`

export const paragraph = (text: string, { muted = false, compact = false, last = false } = {}) =>
  `<p class="${muted ? 'muted' : 'text'}" style="margin:0 0 ${last ? 0 : 16}px;${sans}${compact ? type.bodyCompact : type.body}color:${muted ? light.textSecondary : light.textPrimary};">${escapeHtml(text)}</p>`

// Label / value rows; stacked on small screens.
export const rows = (items: { label: string; value: string; href?: string }[]) => {
  const cell = (extra: string) => `padding:12px 0;border-top:1px solid ${light.borderSubtle};${extra}`
  const body = items.map(({ label, value, href }, index) => {
    const bottom = index === items.length - 1 ? `border-bottom:1px solid ${light.borderSubtle};` : ''
    const content = href
      ? `<a class="link" href="${escapeHtml(href)}" style="color:${light.linkPrimary};text-decoration:none;">${escapeHtml(value)}</a>`
      : escapeHtml(value)
    return `<tr>
      <td class="label muted rule" width="120" style="${cell(bottom)}color:${light.textSecondary};vertical-align:top;">${escapeHtml(label)}</td>
      <td class="value text rule" style="${cell(bottom)}color:${light.textPrimary};">${content}</td>
    </tr>`
  }).join('')
  return `<table role="presentation" class="rows" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 32px;${sans}${type.bodyCompact}">${body}</table>`
}

// Long text set off with the accent bar; line breaks are kept.
export const quote = (text: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 32px;">
    <tr><td class="quote" style="background:${light.layerAccent};border-left:3px solid ${light.accent};padding:24px;">
      <p class="text" style="margin:0;white-space:pre-wrap;${sans}${type.body}color:${light.textPrimary};">${escapeHtml(text)}</p>
    </td></tr>
  </table>`

// Carbon primary button: square corners, label left, room for the icon space.
export const button = (label: string, href: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0">
    <tr><td style="background:${light.buttonPrimary};">
      <a href="${escapeHtml(href)}" style="display:inline-block;padding:15px 64px 15px 16px;${sans}${type.bodyCompact}color:${light.textOnColor};text-decoration:none;">${escapeHtml(label)}</a>
    </td></tr>
  </table>`

export const signature = (name: string, role: string) =>
  `<p class="text" style="margin:0;${sans}${type.body}color:${light.textPrimary};">${escapeHtml(name)}</p>
  <p class="muted" style="margin:0 0 24px;${sans}${type.bodyCompact}color:${light.textSecondary};">${escapeHtml(role)}</p>`

export const links = (items: { label: string; href: string }[]) =>
  `<table role="presentation" class="links rule" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${light.borderSubtle};${sans}${type.bodyCompact}">
    <tr>${items.map(({ label, href }, index) => `<td${index === items.length - 1 ? ' width="100%"' : ''} style="padding:16px 24px 0 0;"><a class="link" href="${escapeHtml(href)}" style="color:${light.linkPrimary};text-decoration:none;">${escapeHtml(label)}</a></td>`).join('')}</tr>
  </table>`
