import styles from './CVDocument.module.scss'

interface CVEntryProps {
  title: string
  period: string
  place: string
  bullets?: string[]
}

// One dated entry: a job or a degree.
export default function CVEntry({ title, period, place, bullets }: CVEntryProps) {
  return (
    <li className={styles.entry}>
      <div className={styles.entryHead}>
        <h3 className={styles.entryTitle}>{title}</h3>
        <span className={styles.period}>{period}</span>
      </div>
      <p className={styles.place}>{place}</p>
      {bullets && bullets.length > 0 && (
        <ul className={styles.bullets}>
          {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
      )}
    </li>
  )
}
