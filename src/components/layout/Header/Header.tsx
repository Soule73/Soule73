import Link from 'next/link'
import { personal } from '@/lib/personal'
import ChapterNav from './ChapterNav'
import ReadingProgress from './ReadingProgress'
import ThemeToggle from './ThemeToggle'
import styles from './Header.module.scss'

export default function Header() {
  return (
    <header className={styles.shell}>
      <div className={styles.grid}>
        <Link className={styles.name} href="/">{personal.name}</Link>
        <div className={styles.actions}>
          <ChapterNav />
          <ThemeToggle />
        </div>
      </div>
      <ReadingProgress />
    </header>
  )
}
