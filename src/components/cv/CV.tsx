import ButtonLink from '@/components/ui/Button/ButtonLink'
import { cvLabels } from '@/data/cvData'
import CVDocument from './CVDocument'
import PrintButton from './PrintButton'
import styles from './CVPage.module.scss'

export default function CV() {
  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        <header className={styles.head}>
          <h1 className={styles.heading}>Curriculum Vitae</h1>
          <p className={styles.lead}>Une page A4, prête à imprimer ou à enregistrer en PDF.</p>
          <div className={styles.actions}>
            <PrintButton describedBy="print-hint" />
            <ButtonLink kind="tertiary" href="/">Retour au portfolio</ButtonLink>
          </div>
          <p id="print-hint" className={styles.hint}>{cvLabels.printHint}</p>
        </header>
      </div>
      <div className={styles.document}>
        <CVDocument />
      </div>
    </div>
  )
}
