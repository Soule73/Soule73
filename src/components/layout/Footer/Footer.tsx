import { personal } from '@/lib/personal'
import styles from './Footer.module.scss'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <p className={styles.copy}>© {new Date().getFullYear()} {personal.name}</p>
      </div>
    </footer>
  )
}
