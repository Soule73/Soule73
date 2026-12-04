// Contact form rules, shared by the form (instant feedback) and the API route
// (the source of truth).

export interface ContactMessage {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactField = keyof ContactMessage

export type ContactErrors = Partial<Record<ContactField, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Lengths keep the emails readable and limit what a bot can push through.
const between = (value: string, min: number, max: number) => {
  const length = value.trim().length
  return length >= min && length <= max
}

const rules: Record<ContactField, { test: (value: string) => boolean; error: string }> = {
  name: { test: (value) => between(value, 2, 80), error: 'Indiquez un nom de 2 à 80 caractères.' },
  email: { test: (value) => value.length <= 254 && EMAIL_PATTERN.test(value.trim()), error: 'Indiquez une adresse e-mail valide, par exemple nom@domaine.fr.' },
  subject: { test: (value) => between(value, 3, 120), error: 'Indiquez un sujet de 3 à 120 caractères.' },
  message: { test: (value) => between(value, 10, 5000), error: 'Écrivez un message de 10 à 5 000 caractères.' },
}

/**
 * Hidden field that people never see nor fill. Bots that fill every input
 * give themselves away: the API then answers as if it sent the message.
 */
export const HONEYPOT_FIELD = 'website'

export const contactFields = Object.keys(rules) as ContactField[]

export function validateContact(data: Partial<Record<ContactField, unknown>>): ContactErrors {
  const errors: ContactErrors = {}
  for (const field of contactFields) {
    const value = data[field]
    if (typeof value !== 'string' || !rules[field].test(value)) errors[field] = rules[field].error
  }
  return errors
}
