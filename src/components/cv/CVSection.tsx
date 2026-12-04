import type { ReactNode } from 'react'
import styles from './CVDocument.module.scss'

// Standard CV section: plain heading names that parsers recognise.
export default function CVSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {children}
    </section>
  )
}
