import { ArrowLeft } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { ProjectVisual } from '../components/ui/ProjectVisual'
import { TextLink } from '../components/ui/Elements'

export function ProjectDetails({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <article id="case-study" className="case-page" data-tone="light">
      <div className="wrapper">
        <a className="back-link inline-flex items-center gap-3" href="#work">
          <ArrowLeft size={20} aria-hidden /> Selected Work
        </a>
        <header className="case-header">
          <p className="label">{project.category}</p>
          <h1>{project.name}</h1>
          <div className="editorial">
            <p className="label">{project.role}</p>
            <p>{project.description}</p>
          </div>
        </header>
        <figure>
          <ProjectVisual project={project} />
          <figcaption>Interface concept · Illustrative mockup</figcaption>
        </figure>
        <div className="case-copy">
          <section data-reveal>
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </section>
          <section data-reveal>
            <h2>Technical implementation</h2>
            <p>{project.implementation}</p>
          </section>
          {project.focus.map((item) => (
            <section data-reveal key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.copy}</p>
            </section>
          ))}
          <section data-reveal>
            <h2>Technology stack</h2>
            <ul>
              {project.layers.map((layer) => (
                <li key={layer}>{layer}</li>
              ))}
            </ul>
          </section>
          {(project.github || project.demo) && (
            <div className="flex gap-8">
              {project.github && <TextLink href={project.github}>GitHub</TextLink>}
              {project.demo && <TextLink href={project.demo}>Live demo</TextLink>}
            </div>
          )}
        </div>
        <figure>
          <ProjectVisual project={project} detail />
          <figcaption>
            {project.visual === 'resume' ? 'Writing assistant' : 'Article layout'} · Illustrative
            mockup
          </figcaption>
        </figure>
        {next && next !== project && (
          <div className="next-project">
            <p className="label">Next case study</p>
            <TextLink href={'#work/' + next.slug}>{next.name}</TextLink>
          </div>
        )}
      </div>
    </article>
  )
}
