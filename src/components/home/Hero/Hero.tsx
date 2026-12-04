import { ArrowRight } from '@carbon/icons-react'
import Image from 'next/image'
import portrait from '@/assets/sds.png'
import ButtonLink from '@/components/ui/Button/ButtonLink'
import { hero } from '@/data/story'
import { cx } from '@/lib/cx'
import { personal } from '@/lib/personal'
import styles from './Hero.module.scss'

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.grid}>
        <div className={styles.text}>
          <p className={cx(styles.status, styles.reveal)}>{hero.status}</p>
          <h1 id="hero-title" className={styles.name}>
            {hero.nameLines.map((line) => (
              <span key={line} className={styles.line}><span>{line}</span></span>
            ))}
          </h1>
          <p className={cx(styles.role, styles.reveal)}>{hero.role}</p>
          <p className={cx(styles.intro, styles.reveal)}>{hero.intro}</p>
          <div className={cx(styles.actions, styles.reveal)}>
            <ButtonLink href={hero.primaryAction.href}>
              {hero.primaryAction.label}
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink kind="tertiary" href={hero.secondaryAction.href}>
              {hero.secondaryAction.label}
            </ButtonLink>
          </div>
        </div>
        <figure className={styles.photo}>
          <Image
            className={styles.portrait}
            src={portrait}
            alt={`Portrait de ${personal.name}`}
            sizes="(min-width: 66rem) 40vw, 100vw"
            priority
          />
        </figure>
      </div>
    </section>
  )
}
