import { emailLink } from '../../data/personal'
import { training } from '../../data/skills'
import { SectionHeading, TextLink } from '../ui/Elements'
import { publicAsset } from '../../utils/assets'

function List({ items }: { items: readonly string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function Education() {
  return (
    <section
      id="education"
      className="paired wrapper"
      data-tone="light"
      aria-labelledby="education-title"
    >
      <SectionHeading id="education-title">
        Always learning.
        <br />
        Always building.
      </SectionHeading>
      <div className="pair-grid">
        <article className="panel dark-panel" data-reveal>
          <p className="label">Education</p>
          <h3>Bachelor of Technology</h3>
          <p className="specialization">
            Artificial Intelligence
            <br />
            &amp; Data Science
          </p>
          <p className="panel-copy">
            My studies focus on how data and algorithms can help software make sense of information.
            I’m especially interested in bringing those ideas into applications people use every
            day.
          </p>
        </article>
        <article className="panel" data-reveal="1">
          <div className="flex gap-3 items-center flex-wrap">
            <p className="label">Professional development</p>
            <span className="badge">Continuous Learning</span>
          </div>
          <h3>Agentic AI Engineering</h3>
          <List items={training} />
        </article>
      </div>
    </section>
  )
}

export function Opportunities() {
  return (
    <section
      id="opportunities"
      className="paired wrapper"
      data-tone="light"
      aria-labelledby="opportunities-title"
    >
      <SectionHeading id="opportunities-title">
        Let's build something
        <br />
        meaningful.
      </SectionHeading>
      <div className="pair-grid">
        <article className="panel dark-panel" data-reveal>
          <h3>AI Engineering</h3>
          <p className="panel-copy">Interested in opportunities involving</p>
          <List
            items={[
              'AI-powered applications',
              'Agentic systems',
              'Intelligent automation',
              'AI integration',
            ]}
          />
          <TextLink href={emailLink('AI engineering opportunity')}>Discuss an opportunity</TextLink>
        </article>
        <article className="panel" data-reveal="1">
          <h3>Full-Stack Development</h3>
          <p className="panel-copy">Interested in opportunities involving</p>
          <List
            items={[
              'Responsive web applications',
              'Backend engineering',
              'RESTful APIs',
              'Database-driven applications',
            ]}
          />
          <TextLink href={emailLink('Full-stack development collaboration')}>
            Let's collaborate
          </TextLink>
        </article>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="next-steps wrapper" data-tone="light" aria-labelledby="next-title">
      <SectionHeading id="next-title">
        Good ideas
        <span
          aria-hidden
          className="inline-visual"
          style={{ backgroundImage: `url("${publicAsset('images/atmosphere-1024.webp')}")` }}
        />{' '}
        deserve
        <br />
        intelligent execution.
      </SectionHeading>
      <div className="editorial">
        <p className="label" data-reveal>
          Next steps
        </p>
        <div data-reveal="1">
          <p>
            Whether it's an AI-powered application, a full-stack platform, or an opportunity to
            solve something meaningful, I'd love to be part of the conversation.
          </p>
          <TextLink href="#contact">Get in touch</TextLink>
        </div>
      </div>
    </section>
  )
}
