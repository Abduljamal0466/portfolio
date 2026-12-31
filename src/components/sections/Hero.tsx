import { ArrowDown } from 'lucide-react'
import { Grain, SectionHeading, TextLink } from '../ui/Elements'
import { person } from '../../data/personal'
import { publicAsset } from '../../utils/assets'

export function Hero() {
  return (
    <section id="home" data-tone="dark" className="hero" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden>
        <img
          src={publicAsset('images/atmosphere-1672.webp')}
          width="1672"
          height="941"
          alt=""
          srcSet={`${publicAsset('images/atmosphere-1024.webp')} 1024w, ${publicAsset('images/atmosphere-1672.webp')} 1672w`}
          sizes="(max-width: 680px) 135vw, 100vw"
          fetchPriority="high"
        />
        <div className="hero-light" />
        <Grain />
      </div>
      <div className="wrapper hero-inner">
        <div className="hero-copy">
          <p className="label hero-label">{person.title}</p>
          <h1 id="hero-title">
            <span>
              <span>I build intelligent</span>
            </span>{' '}
            <span>
              <span>digital experiences.</span>
            </span>
          </h1>
          <p className="hero-description">
            Combining artificial intelligence, full-stack engineering, and thoughtful development to
            create intelligent, scalable, and user-focused digital solutions.
          </p>
          <div className="hero-links flex flex-wrap">
            <TextLink href="#work">Explore my work</TextLink>
            <TextLink href="#contact">Let's connect</TextLink>
          </div>
        </div>
        <a className="explore-link" href="#philosophy">
          Explore <ArrowDown aria-hidden size={19} strokeWidth={1.55} />
        </a>
      </div>
    </section>
  )
}

export function Philosophy() {
  return (
    <section
      id="philosophy"
      data-tone="dark"
      aria-labelledby="philosophy-title"
      className="philosophy"
    >
      <div className="wrapper">
        <SectionHeading id="philosophy-title">
          Engineering intelligence.
          <br />
          Building experiences.
        </SectionHeading>
        <div className="editorial">
          <p data-reveal className="label">
            Why it matters
          </p>
          <div data-reveal="1">
            <p>
              Technology should do more than function. It should solve meaningful problems, simplify
              complex workflows, and create experiences that feel intuitive. I combine AI and
              software engineering to turn ideas into practical digital solutions.
            </p>
            <div className="mt-10 flex flex-col items-start gap-6">
              <TextLink href="#approach">Explore my approach</TextLink>
              <TextLink href="#expertise">Discover my expertise</TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
