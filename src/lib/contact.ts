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

const rules: Record<ContactField, { test: (value: string) => boolean; error: string }> = {
  name: { test: (value) => value.trim().length >= 2, error: 'Indiquez un nom d’au moins 2 caractères.' },
  email: { test: (value) => EMAIL_PATTERN.test(value.trim()), error: 'Indiquez une adresse e-mail valide, par exemple nom@domaine.fr.' },
  subject: { test: (value) => value.trim().length >= 3, error: 'Indiquez un sujet d’au moins 3 caractères.' },
  message: { test: (value) => value.trim().length >= 10, error: 'Écrivez un message d’au moins 10 caractères.' },
}

export const contactFields = Object.keys(rules) as ContactField[]

export function validateContact(data: Partial<Record<ContactField, unknown>>): ContactErrors {
  const errors: ContactErrors = {}
  for (const field of contactFields) {
    const value = data[field]
    if (typeof value !== 'string' || !rules[field].test(value)) errors[field] = rules[field].error
  }
  return errors
}
