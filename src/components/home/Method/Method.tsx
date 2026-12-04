import Chapter from '@/components/ui/Chapter/Chapter'
import { chapters, method } from '@/data/story'
import Pipeline from './Pipeline'

export default function Method() {
  return (
    <Chapter chapter={chapters.methode}>
      <Pipeline stages={method} />
    </Chapter>
  )
}
