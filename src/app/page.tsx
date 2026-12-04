import Career from '@/components/home/Career/Career'
import Contact from '@/components/home/Contact/Contact'
import Expertise from '@/components/home/Expertise/Expertise'
import Hero from '@/components/home/Hero/Hero'
import Method from '@/components/home/Method/Method'
import Projects from '@/components/home/Projects/Projects'

// The home page reads as a story: who, path, method, work, skills, contact.
export default function Home() {
  return (
    <>
      <Hero />
      <Career />
      <Method />
      <Projects />
      <Expertise />
      <Contact />
    </>
  )
}
