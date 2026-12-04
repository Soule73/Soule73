import { cx } from '@/lib/cx'
import styles from './TagList.module.scss'

export default function TagList({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <ul className={cx(styles.list, className)}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>{tag}</li>
      ))}
    </ul>
  )
}
