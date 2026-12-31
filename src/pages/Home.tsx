import { Hero, Philosophy } from '../components/sections/Hero'
import { EngineeringShowcase } from '../components/sections/EngineeringShowcase'
import { Expertise, TechMarquee } from '../components/sections/Expertise'
import { SelectedWork } from '../components/sections/SelectedWork'
import { Approach } from '../components/sections/Approach'
import { About } from '../components/sections/About'
import { Education, Opportunities, Contact } from '../components/sections/Development'

export function Home({ reduced }: { reduced: boolean }) {
  return (
    <>
      <Hero />
      <Philosophy />
      <EngineeringShowcase reduced={reduced} />
      <Expertise />
      <TechMarquee reduced={reduced} />
      <SelectedWork />
      <Approach />
      <About />
      <Education />
      <Opportunities />
      <Contact />
    </>
  )
}
