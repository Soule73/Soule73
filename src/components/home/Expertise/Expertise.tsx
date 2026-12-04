import Chapter from '@/components/ui/Chapter/Chapter'
import { chapters, education, skills } from '@/data/story'
import styles from './Expertise.module.scss'

export default function Expertise() {
  return (
    <Chapter chapter={chapters.competences}>
      <div className={styles.split}>
        <div>
          <h3 className={styles.heading}>Compétences</h3>
          <dl className={styles.skills}>
            {skills.map((skill) => (
              <div key={skill.area} className={styles.skill}>
                <dt>{skill.area}</dt>
                <dd>{skill.tools}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className={styles.heading}>Formation</h3>
          {education.map((item) => (
            <div key={item.degree} className={styles.degree}>
              <h4>{item.degree}</h4>
              <p>{item.school}</p>
            </div>
          ))}
        </div>
      </div>
    </Chapter>
  )
}
