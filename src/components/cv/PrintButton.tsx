'use client'

import { Download } from '@carbon/icons-react'
import { cvLabels } from '@/data/cvData'
import styles from './CVPage.module.scss'

// Prints the page; the print styles reduce it to the A4 sheet. The document
// title becomes the suggested PDF file name while the dialog is open.
export default function PrintButton({ describedBy }: { describedBy?: string }) {
  const printSheet = () => {
    const title = document.title
    document.title = cvLabels.pdfTitle
    addEventListener('afterprint', () => { document.title = title }, { once: true })
    window.print()
  }

  return (
    <button type="button" className={styles.primary} onClick={printSheet} aria-describedby={describedBy}>
      {cvLabels.buttons.exportPDF}
      <Download size={16} aria-hidden="true" />
    </button>
  )
}
