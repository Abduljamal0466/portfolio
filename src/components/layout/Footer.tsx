import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { emailLink, person, phoneLink } from '../../data/personal'
import { Brand, TextLink } from '../ui/Elements'

export function Footer() {
  return (
    <footer className="footer" id="contact" data-tone="dark">
      <div className="wrapper">
        <div className="footer-head">
          <div>
            <h2>
              <span>Let's talk.</span> Let's build something great.
            </h2>
            <TextLink href={emailLink()}>Contact</TextLink>
          </div>
          <div className="direct">
            <a href={emailLink()}>{person.email}</a>
            <a href={phoneLink}>{person.phone}</a>
            <div className="socials flex gap-3">
              <a aria-label="Email Abdul" href={emailLink()}>
                <Mail />
              </a>
              <a aria-label="Call Abdul" href={phoneLink}>
                <Phone />
              </a>
              <a aria-label="GitHub profile" href={person.github} target="_blank" rel="noreferrer">
                <Github />
              </a>
              <a
                aria-label="LinkedIn profile"
                href={person.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin />
              </a>
            </div>
          </div>
        </div>
        <nav className="footer-columns" aria-label="Footer">
          <div>
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#work">Selected Work</a>
            <a href="#expertise">Expertise</a>
            <a href="#approach">Approach</a>
            <a href="#about">About</a>
          </div>
          <div>
            <h3>Connect</h3>
            <a href={emailLink()}>Email</a>
            <a href={person.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={person.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <div>
            <h3>Expertise</h3>
            <a href="#skill-ai">Artificial Intelligence</a>
            <a href="#skill-frontend">Full-Stack Development</a>
            <a href="#skill-backend">Backend Engineering</a>
            <a href="#education">Agentic AI</a>
          </div>
          <div>
            <h3>Information</h3>
            <span>{person.location}</span>
            <a href="#education">AI &amp; Data Science</a>
            {person.resume && (
              <a download href={person.resume}>
                Download resume
              </a>
            )}
          </div>
        </nav>
        <div className="footer-bottom">
          <Brand />
          <span>{person.title}</span>
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {person.name}
          </span>
          <a className="inline-flex items-center gap-3" href="#home">
            Back to top <ArrowUp size={18} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
