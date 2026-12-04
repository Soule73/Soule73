import Chapter from '@/components/ui/Chapter/Chapter'
import { career, chapters } from '@/data/story'
import Timeline from './Timeline'

export default function Career() {
  return (
    <Chapter chapter={chapters.parcours} layer>
      <Timeline steps={career} />
    </Chapter>
  )
}
