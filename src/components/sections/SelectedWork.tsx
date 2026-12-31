import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '../../data/projects'
import { person } from '../../data/personal'
import { TextLink } from '../ui/Elements'
import { ProjectVisual } from '../ui/ProjectVisual'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card" data-reveal={index}>
      <a href={'#work/' + project.slug}>
        <ProjectVisual project={project} />
        <div className="project-title">
          <h3>{project.name}</h3>
          <ArrowUpRight size={30} strokeWidth={1.5} aria-hidden />
        </div>
        <p className="category">{project.category}</p>
        <p className="project-description">{project.description}</p>
        <span className="case-label">View case study</span>
      </a>
    </article>
  )
}

export function SelectedWork() {
  return (
    <section id="work" data-tone="light" aria-labelledby="work-title" className="work wrapper">
      <div className="work-heading flex items-center justify-between gap-4" data-reveal>
        <h2 id="work-title">Selected Work</h2>
        <TextLink href={person.github}>View GitHub</TextLink>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-16">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
      <p className="mock-caption">Interface mockups illustrate the projects.</p>
    </section>
  )
}
