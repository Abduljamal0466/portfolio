import { useLayoutEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { keywords, orbit } from '../../data/skills'

export function EngineeringShowcase({ reduced }: { reduced: boolean }) {
  const stage = useRef<HTMLElement>(null)
  const text = useRef<HTMLSpanElement>(null)
  const cards = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const phrase = text.current!
    const group = cards.current!
    const update = (progress: number) => {
      // Each word sequence has a typing, hold, and erase interval.
      const step = Math.min((progress / 0.68) * keywords.length, keywords.length - 0.0001)
      const word = keywords[Math.floor(step)]
      const local = step % 1
      const length = Math.max(0, Math.min(1, local * 2.2, (1 - local) * 4.5))
      phrase.textContent = word.slice(0, Math.round(word.length * length))
      const reveal = Math.min(1, Math.max(0, (progress - 0.68) / 0.12))
      phrase.parentElement!.style.opacity = String(1 - reveal)
      group.style.opacity = String(reveal)
      const angle = Math.max(0, progress - 0.68) * Math.PI * 1.12
      Array.from(group.children)
        .slice(1)
        .forEach((child, i) => {
          const theta = (i * Math.PI) / 4 + angle
          const card = child as HTMLElement
          card.style.left = 50 + Math.cos(theta) * 38 * reveal + '%'
          card.style.top = 50 + Math.sin(theta) * 33 * reveal + '%'
          card.style.transform =
            'translate(-50%, -50%) rotate(' +
            Math.cos(theta) * 4 +
            'deg) scale(' +
            (0.84 + Math.sin(theta) * 0.08) +
            ')'
        })
    }
    if (reduced) {
      update(1)
      return
    }
    const trigger = ScrollTrigger.create({
      trigger: stage.current,
      start: 'top 32%',
      end: 'bottom 74%',
      onUpdate: (self) => update(self.progress),
      onRefresh: (self) => update(self.progress),
    })
    update(trigger.progress)
    return () => trigger.kill()
  }, [reduced])
  return (
    <section
      aria-label="Engineering capabilities"
      data-tone="dark"
      className="showcase"
      ref={stage}
    >
      <div className="showcase-sticky">
        <div className="presentation">
          <div aria-hidden className="typing">
            <span ref={text} />
            <i />
          </div>
          <p className="sr-only">{keywords.join(', ')}</p>
          <div ref={cards} className="orbit">
            <div className="core" aria-hidden>
              {Array.from({ length: 16 }, (_, i) => (
                <i key={i} style={{ rotate: i * 11.25 + 'deg' }} />
              ))}
            </div>
            {orbit.map(([name, Icon]) => (
              <div key={name} className="orbit-card">
                <Icon aria-hidden />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
