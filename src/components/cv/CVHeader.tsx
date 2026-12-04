import Image from 'next/image'
import { Fragment } from 'react'
import portrait from '@/assets/sds.png'
import { cvData, type Contact } from '@/data/cvData'
import styles from './CVDocument.module.scss'

const hrefs: Partial<Record<Contact['kind'], (value: string) => string>> = {
  email: (value) => `mailto:${value}`,
  phone: (value) => `tel:${value.replace(/\s/g, '')}`,
  website: (value) => `https://${value}`,
}

function ContactValue({ item }: { item: Contact }) {
  const href = hrefs[item.kind]?.(item.value)
  return href ? <a href={href}>{item.value}</a> : <>{item.value}</>
}

// Name, title and contact details as plain text in the page body (not in a
// print header), where applicant tracking systems look for them.
export default function CVHeader() {
  return (
    <header className={styles.header}>
      <div>
        <h1 className={styles.name}>{cvData.name}</h1>
        <p className={styles.title}>{cvData.title}</p>
        <ul className={styles.contact}>
          {cvData.contact.map((item, index) => (
            <Fragment key={item.label}>
              {index > 0 && <li className={styles.separator} aria-hidden="true">|</li>}
              <li><ContactValue item={item} /></li>
            </Fragment>
          ))}
        </ul>
      </div>
      <Image className={styles.photo} src={portrait} alt={`Photo de ${cvData.name}`} sizes="80px" priority />
    </header>
  )
}
