import { ArrowRight } from 'lucide-react'
import type { ComponentProps, MouseEvent } from 'react'
import { person } from '../../data/personal'

export function Monogram() {
  return (
    <svg aria-hidden="true" className="aj" viewBox="0 0 52 35" fill="currentColor">
      <path d="M0 34 20 0h9L9 34Z" />
      <path d="M13 34 28 9l5.1 25h-8.7l-1.5-8-4.7 8Z" />
      <path d="M35.5 34 34 26h1.4q3.2 0 4-4.1L43.5 0H52l-4.6 24.2Q45.5 34 35.5 34Z" />
    </svg>
  )
}

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label={person.name + ', home'}>
      <Monogram />
      <span>{person.brand}</span>
    </a>
  )
}

function magnet(e: MouseEvent<HTMLElement>) {
  if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches)
    return
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.translate =
    (e.clientX - box.left - box.width / 2) * 0.065 +
    'px ' +
    (e.clientY - box.top - box.height / 2) * 0.18 +
    'px'
}

export const magnetic = {
  onMouseMove: magnet,
  onMouseLeave: (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.translate = ''
  },
}

export function TextLink({ children, className = '', ...props }: ComponentProps<'a'>) {
  const external = props.href?.startsWith('https:')
  return (
    <a
      className={'line-link ' + className}
      {...magnetic}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    >
      {children}
      <ArrowRight size={21} strokeWidth={1.5} aria-hidden="true" />
    </a>
  )
}

export function SectionHeading({ children, className = '', ...props }: ComponentProps<'h2'>) {
  return (
    <h2 data-reveal className={'display ' + className} {...props}>
      {children}
    </h2>
  )
}

export function Grain() {
  return <div className="grain" aria-hidden="true" />
}
