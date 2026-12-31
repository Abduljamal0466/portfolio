import { useState } from 'react'
import { ArrowRight, ArrowUp, MousePointer2 } from 'lucide-react'
import { magnetic } from '../ui/Elements'
import { publicAsset } from '../../utils/assets'

const labels = [
  ['AI Engineering', '#bcdcff', '#447db9'],
  ['Python', '#c8f2dc', '#459d67'],
  ['Problem Solving', '#ffe8aa', '#b58d37'],
  ['Full-Stack', '#f9cdc2', '#d16c56'],
  ['Agentic AI', '#dcd6ff', '#8678d9'],
  ['Innovation', '#b5edef', '#45979f'],
]

export function About() {
  const [expanded, setExpanded] = useState(false)
  return (
    <section className="about wrapper" id="about" data-tone="light" aria-labelledby="about-title">
      <div aria-hidden className="cursor-field">
        {labels.map(([label, color, edge], i) => (
          <span
            key={label}
            style={{ backgroundColor: color, borderColor: edge, animationDelay: -i * 1.7 + 's' }}
          >
            <MousePointer2 size={21} fill={color} stroke={edge} />
            {label}
          </span>
        ))}
      </div>
      <div className="about-content" data-reveal>
        <p className="label">About</p>
        <img
          src={publicAsset('images/abdul-jamal-220.webp')}
          srcSet={`${publicAsset('images/abdul-jamal-220.webp')} 1x, ${publicAsset('images/abdul-jamal-460.webp')} 2x`}
          width="160"
          height="160"
          alt="Portrait of Abdul Jamal PA"
          loading="lazy"
        />
        <h2 id="about-title">I'm Abdul Jamal.</h2>
        <div className="bio">
          <p>
            I'm a B.Tech student specializing in Artificial Intelligence and Data Science, with
            hands-on experience in full-stack development and AI-powered applications.
          </p>
          <div id="more-bio" hidden={!expanded}>
            <p>
              My interests include Agentic AI, intelligent automation, scalable web applications,
              and building technology that solves real-world problems.
            </p>
            <p>
              I enjoy working across the complete development lifecycle, from designing responsive
              interfaces to developing APIs, integrating AI capabilities, and managing
              database-driven systems.
            </p>
          </div>
        </div>
        <button
          className="pill-button"
          {...magnetic}
          aria-expanded={expanded}
          aria-controls="more-bio"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? (
            <>
              Show less <ArrowUp size={17} />
            </>
          ) : (
            <>
              More about me <ArrowRight size={17} />
            </>
          )}
        </button>
      </div>
    </section>
  )
}
