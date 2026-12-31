import { useState } from 'react'
import { Check, Fingerprint, Pause, Play, Plus, Terminal } from 'lucide-react'
import { skills, technologies } from '../../data/skills'
import { SectionHeading } from '../ui/Elements'
import { publicAsset } from '../../utils/assets'

type Discipline = (typeof skills)[number]

function SkillVisual({ id }: { id: Discipline['id'] }) {
  switch (id) {
    case 'ai':
      return (
        <img
          loading="lazy"
          width="900"
          height="900"
          alt=""
          src={publicAsset('images/intelligence-900.webp')}
          srcSet={`${publicAsset('images/intelligence-480.webp')} 480w, ${publicAsset('images/intelligence-900.webp')} 900w`}
          sizes="(max-width: 740px) 90vw, 29vw"
        />
      )
    case 'frontend':
      return (
        <div className="ui-exhibit">
          <div className="web-preview">
            <span>Form &amp; Field</span>
            <span>Index &nbsp; &nbsp; Studio</span>
            <img
              loading="lazy"
              width="480"
              height="320"
              alt=""
              src={publicAsset('images/architecture-480.webp')}
            />
            <em>Living spaces</em>
          </div>
          <div className="mobile-preview">
            <span>Studio</span>
            <em>
              In the
              <br />
              light.
            </em>
            <div
              aria-hidden
              className="mobile-preview-image"
              style={{
                backgroundImage: `url("${publicAsset('images/architecture-480.webp')}")`,
              }}
            />
          </div>
        </div>
      )
    case 'backend':
      return (
        <div className="terminal">
          <div>
            <Terminal /> api.py
          </div>
          <pre>
            <b>from</b> django.http <b>import</b> JsonResponse
            <br />
            <br />
            <b>def</b> <em>status</em>(request):
            <br />
            {'    '}
            <b>return</b> JsonResponse({'{'}
            <br />
            {'        '}
            <i>"status"</i>: <i>"ok"</i>
            <br />
            {'    '}
            {'}'})
          </pre>
        </div>
      )
    case 'data':
      return (
        <div className="database-art">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} style={{ top: i * 15 + '%' }} />
          ))}
        </div>
      )
    case 'security':
      return (
        <div className="security-art">
          <Fingerprint strokeWidth={0.75} />
          <span>
            <Check />
          </span>
        </div>
      )
    case 'tools':
      return (
        <div className="tools-art">
          <div>
            <b>⌘</b>
          </div>
          <div>
            <b>&lt;/&gt;</b>
          </div>
          <div>
            <Terminal />
          </div>
        </div>
      )
  }
}

function SkillCard({ item, delay }: { item: Discipline; delay: number }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <article className={'skill-card ' + item.id} id={'skill-' + item.id} data-reveal={delay}>
      <div aria-hidden className="skill-art">
        <SkillVisual id={item.id} />
      </div>
      <h3>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={'list-' + item.id}
          onClick={() => setExpanded(!expanded)}
        >
          <span>{item.name}</span>
          <span className="toggle-icon">
            <Plus size={20} strokeWidth={1.5} aria-hidden />
          </span>
        </button>
      </h3>
      {item.id === 'ai' && <p className="learning">Training &amp; learning</p>}
      <ul id={'list-' + item.id} aria-hidden={!expanded} className="skill-list">
        {item.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  )
}

export function Expertise() {
  return (
    <section
      id="expertise"
      className="expertise"
      data-tone="light"
      aria-labelledby="expertise-title"
    >
      <div className="wrapper">
        <SectionHeading id="expertise-title" className="text-center">
          Intelligence across
          <br />
          every layer.
        </SectionHeading>
        <div className="skill-grid">
          {[0, 2, 4].map((start, i) => (
            <div key={start}>
              {skills.slice(start, start + 2).map((item) => (
                <SkillCard item={item} delay={i} key={item.id} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TechMarquee({ reduced }: { reduced: boolean }) {
  const [paused, setPaused] = useState(false)
  return (
    <section className="marquee" data-tone="light" aria-label="Technologies">
      <div className={'tech-track ' + (paused ? 'paused' : '')}>
        {[0, 1].map((index) => (
          <ul key={index} aria-hidden={index === 1}>
            {technologies.map(([title, Icon]) => (
              <li key={title}>
                <Icon aria-hidden />
                {title}
              </li>
            ))}
          </ul>
        ))}
      </div>
      {!reduced && (
        <button
          aria-label={paused ? 'Play technology marquee' : 'Pause technology marquee'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      )}
    </section>
  )
}
