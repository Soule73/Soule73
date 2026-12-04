// The two emails sent by the contact form. Each returns the subject, the
// HTML and the plain-text version.

import type { ContactMessage } from '@/lib/contact'
import { personal } from '@/lib/personal'
import { button, eyebrow, links, paragraph, quote, rows, signature, title } from './blocks'
import { mailto } from './html'
import { layout } from './layout'

export interface Email {
  subject: string
  html: string
  text: string
}

const site = personal.siteUrl.replace('https://', '')

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Europe/Paris' }).format(date)

const firstName = (name: string) => name.trim().split(/\s+/)[0]

// To me: who wrote, when, the message, and a reply button.
export function contactNotification(message: ContactMessage, receivedAt = new Date()): Email {
  const { name, email, subject } = message
  const received = formatDate(receivedAt)
  const html = layout({
    brand: personal.name,
    title: `Nouveau message : ${subject}`,
    preheader: `${name} vous écrit : ${subject}`,
    footnote: `Envoyé depuis le formulaire de ${site}. Répondre à cet e-mail écrit directement à ${name}.`,
    html: [
      eyebrow('Formulaire de contact du portfolio'),
      title(subject),
      rows([
        { label: 'De', value: name },
        { label: 'E-mail', value: email, href: mailto(email) },
        { label: 'Reçu le', value: received },
      ]),
      quote(message.message),
      button(`Répondre à ${firstName(name)}`, mailto(email, `Re: ${subject}`)),
    ].join(''),
  })

  const text = [
    'Nouveau message depuis le portfolio',
    '',
    `De : ${name} <${email}>`,
    `Sujet : ${subject}`,
    `Reçu le : ${received}`,
    '',
    message.message,
  ].join('\n')

  return { subject: `[Portfolio] ${subject}`, html, text }
}

// To the sender: confirms receipt. It never repeats what they wrote, so the
// form cannot be used to send arbitrary text to someone else's address.
export function contactConfirmation(message: Pick<ContactMessage, 'name'>): Email {
  const greeting = `Bonjour ${firstName(message.name)},`
  const body = 'Merci pour votre message. Je le lis personnellement et je vous réponds sous 48 heures, à cette adresse.'
  const role = 'Frontend Engineer chez Opensee, Paris'
  const footnote = `Vous recevez cet e-mail parce que vous avez écrit via le formulaire de ${site}. Aucune inscription, aucun autre envoi.`
  const profileLinks = [
    { label: 'Portfolio', href: personal.siteUrl },
    { label: 'CV', href: `${personal.siteUrl}/cv` },
    { label: 'LinkedIn', href: personal.linkedin.url },
    { label: 'GitHub', href: personal.github.url },
  ]

  const html = layout({
    brand: personal.name,
    title: 'Votre message est bien arrivé',
    preheader: 'Je vous réponds sous 48 heures.',
    footnote,
    html: [
      title('Votre message est bien arrivé'),
      paragraph(greeting),
      paragraph(body),
      '<div style="height:16px;line-height:16px;">&nbsp;</div>',
      signature(personal.name, role),
      links(profileLinks),
    ].join(''),
  })

  const text = [
    greeting,
    '',
    body,
    '',
    personal.name,
    role,
    '',
    ...profileLinks.map(({ label, href }) => `${label} : ${href}`),
    '',
    footnote,
  ].join('\n')

  return { subject: 'Votre message est bien arrivé', html, text }
}
