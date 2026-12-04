import { cvData, cvLabels } from '@/data/cvData'
import CVEntry from './CVEntry'
import CVHeader from './CVHeader'
import CVRows from './CVRows'
import CVSection from './CVSection'
import styles from './CVDocument.module.scss'

const { sections } = cvLabels

export default function CVDocument() {
  return (
    <article className={styles.sheet} data-theme="g10" aria-label="Curriculum vitae">
      <CVHeader />

      <CVSection title={sections.profile}>
        <p className={styles.text}>{cvData.profile}</p>
      </CVSection>

      <CVSection title={sections.experience}>
        <ul className={styles.entries}>
          {cvData.experience.map((job) => (
            <CVEntry
              key={`${job.company}-${job.period}`}
              title={job.jobTitle}
              period={job.period}
              place={`${job.company}, ${job.location}`}
              bullets={job.description}
            />
          ))}
        </ul>
      </CVSection>

      <CVSection title={sections.education}>
        <ul className={styles.entries}>
          {cvData.education.map((degree) => (
            <CVEntry
              key={degree.degree}
              title={degree.degree}
              period={degree.period}
              place={`${degree.school}, ${degree.location}`}
            />
          ))}
        </ul>
      </CVSection>

      <CVSection title={sections.skills}>
        <CVRows rows={[
          ...cvData.skills.map((group) => ({ label: group.area, value: group.items })),
          ...cvData.languages.map((language) => ({ label: language.name, value: language.level })),
          { label: sections.qualities, value: cvData.qualities.join(', ') },
        ]} />
      </CVSection>
    </article>
  )
}
