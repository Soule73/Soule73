import Chapter from '@/components/ui/Chapter/Chapter'
import { projects } from '@/components/projects/projectsData'
import { chapters } from '@/data/story'
import ProjectIndex from './ProjectIndex'
import type { IndexEntry } from './types'

const entries: IndexEntry[] = projects.map((project) => ({
  name: project.name,
  kind: project.kind,
  role: project.details?.role,
  stack: project.stack,
  href: (project.urls.find((url) => url.type === 'primary') ?? project.urls[0]).url,
  image: project.image,
}))

export default function Projects() {
  return (
    <Chapter chapter={chapters.projets} layer>
      <ProjectIndex entries={entries} />
    </Chapter>
  )
}
