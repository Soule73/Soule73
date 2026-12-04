'use client'

import { Send } from '@carbon/icons-react'
import { useState, type FormEvent } from 'react'
import { contactFields, HONEYPOT_FIELD, validateContact, type ContactErrors } from '@/lib/contact'
import { cx } from '@/lib/cx'
import Field from './Field'
import styles from './ContactForm.module.scss'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

const notices: Partial<Record<Status, { text: string; tone: 'success' | 'failure' }>> = {
  sent: { text: 'Message envoyé. Je vous réponds par e-mail.', tone: 'success' },
  failed: { text: "Le message n'est pas parti. Réessayez dans un instant ou écrivez-moi directement par e-mail.", tone: 'failure' },
}

export default function ContactForm({ className }: { className?: string }) {
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const data = Object.fromEntries(
      [...contactFields, HONEYPOT_FIELD].map((field) => [field, String(formData.get(field) ?? '')]),
    )

    const found = validateContact(data)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = contactFields.find((field) => found[field])
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error(`Contact API answered ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const notice = notices[status]

  return (
    <form className={cx(styles.form, className)} onSubmit={submit} noValidate>
      <Field name="name" label="Nom" autoComplete="name" error={errors.name} />
      <Field name="email" label="E-mail" type="email" autoComplete="email" error={errors.email} />
      <Field name="subject" label="Sujet" error={errors.subject} />
      <Field name="message" label="Message" multiline error={errors.message} />
      {/* Left empty by people (hidden from view and assistive tech); see HONEYPOT_FIELD. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">Site web</label>
        <input id="contact-website" name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className={styles.submit} type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Envoi en cours' : 'Envoyer le message'}
        <Send size={16} aria-hidden="true" />
      </button>
      <div role="status">
        {notice && <p className={cx(styles.notice, styles[notice.tone])}>{notice.text}</p>}
      </div>
    </form>
  )
}
