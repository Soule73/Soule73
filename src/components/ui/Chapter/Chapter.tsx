import type { ReactNode } from 'react'
import type { Chapter as ChapterData } from '@/data/story'
import { cx } from '@/lib/cx'
import styles from './Chapter.module.scss'

interface ChapterProps {
  chapter: ChapterData
  /** Alternates the background so consecutive chapters stay distinct. */
  layer?: boolean
  children: ReactNode
}

export default function Chapter({ chapter, layer = false, children }: ChapterProps) {
  const headingId = `${chapter.id}-title`
  return (
    <section
      id={chapter.id}
      aria-labelledby={headingId}
      className={cx(styles.chapter, layer && styles.layer)}
    >
      <div className={styles.grid}>
        <header className={styles.head}>
          <h2 id={headingId} className={styles.title}>{chapter.title}</h2>
          {chapter.intro && <p className={styles.intro}>{chapter.intro}</p>}
        </header>
        <div className={styles.body}>{children}</div>
      </div>
    </section>
  )
}
