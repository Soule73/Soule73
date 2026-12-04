import type { ContactField } from '@/lib/contact'
import styles from './ContactForm.module.scss'

interface FieldProps {
  name: ContactField
  label: string
  error?: string
  multiline?: boolean
  type?: string
  autoComplete?: string
}

// Labelled input or textarea with its error message wired for assistive tech.
export default function Field({ name, label, error, multiline = false, type = 'text', autoComplete }: FieldProps) {
  const id = `contact-${name}`
  const errorId = `${id}-error`
  const shared = {
    id,
    name,
    required: true,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div>
      <label className={styles.label} htmlFor={id}>{label}</label>
      {multiline
        ? <textarea className={styles.textarea} {...shared} />
        : <input className={styles.input} type={type} autoComplete={autoComplete} {...shared} />}
      {error && <p id={errorId} className={styles.error}>{error}</p>}
    </div>
  )
}
