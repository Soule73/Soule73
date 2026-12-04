import Chapter from '@/components/ui/Chapter/Chapter'
import { chapters, contact } from '@/data/story'
import { personal } from '@/lib/personal'
import ContactForm from './ContactForm'
import styles from './Contact.module.scss'

const links = [
  { label: 'LinkedIn', href: personal.linkedin.url },
  { label: 'GitHub', href: personal.github.url },
  ...(personal.email ? [{ label: personal.email, href: `mailto:${personal.email}` }] : []),
]

export default function Contact() {
  return (
    <Chapter chapter={chapters.contact} layer>
      <div className={styles.layout}>
        <div className={styles.text}>
          <p>{contact.intro}</p>
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.label}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </div>
        <ContactForm className={styles.form} />
      </div>
    </Chapter>
  )
}
