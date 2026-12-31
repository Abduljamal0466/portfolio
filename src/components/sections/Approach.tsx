import { useEffect, useRef } from 'react'
import { principles } from '../../data/skills'
import { SectionHeading } from '../ui/Elements'

// Draw the miniature code, dashboard and network tiles once per size.
// Seeded positions keep the pattern still during scroll and re-entry.
function Mosaic() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const element = canvas.current!
    const ctx = element.getContext('2d')
    if (!ctx) return
    const draw = () => {
      const width = element.clientWidth,
        height = element.clientHeight
      const scale = Math.min(devicePixelRatio, 1.5)
      element.width = width * scale
      element.height = height * scale
      ctx.scale(scale, scale)
      let seed = 19
      const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      const size = Math.max(24, width / 46)
      const palette = ['#a3d0df', '#f2f8ed', '#78b9cd', '#c0daca', '#5088ac', '#d09c76']
      for (let x = 0; x < width; x += size) {
        const t = x / width
        const amplitude = 0.31 * Math.exp(-(((t - 0.81) / 0.17) ** 2))
        const band = amplitude * (0.55 + 0.45 * Math.sin(t * 74))
        for (let y = 0; y < height; y += size * 0.74) {
          const bright = Math.abs(y / height - 0.48) < band + (random() - 0.5) * 0.085
          ctx.save()
          ctx.translate(x + 1, y + 1)
          ctx.scale((size - 3) / 40, (size - 3) / 40)
          ctx.globalAlpha = bright ? 0.42 + random() * 0.55 : 0.04 + random() * 0.095
          const hue = palette[Math.floor(random() * palette.length)]
          ctx.fillStyle = random() < 0.65 ? '#344750' : hue
          ctx.fillRect(0, 0, 40, 28)
          ctx.fillStyle = random() > 0.5 ? hue : '#13232d'
          ctx.strokeStyle = hue
          const type = random()
          if (type < 0.35) {
            for (let i = 0; i < 6; i++)
              ctx.fillRect(3 + random() * 5, 3 + i * 4, 6 + random() * 21, 1.7)
          } else if (type < 0.7) {
            ctx.fillRect(2, 2, 36, 3)
            ctx.fillRect(2, 7, 9, 19)
            ctx.fillRect(13, 7, 25, 7)
            for (let i = 0; i < 5; i++) ctx.fillRect(13 + i * 5, 26, 4, -random() * 10)
          } else {
            ctx.beginPath()
            for (let i = 0; i < 6; i++) {
              const px = 3 + random() * 33,
                py = 3 + random() * 21
              ctx.lineTo(px, py)
              ctx.fillRect(px - 2, py - 2, 5, 5)
            }
            ctx.stroke()
          }
          ctx.restore()
        }
      }
    }
    const observer = new ResizeObserver(draw)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <canvas aria-hidden ref={canvas} />
}

export function Approach() {
  return (
    <section className="approach" id="approach" data-tone="dark" aria-labelledby="approach-title">
      <Mosaic />
      <div className="wrapper relative">
        <p className="label" data-reveal>
          Approach
        </p>
        <SectionHeading id="approach-title">
          Turning complex ideas
          <br />
          into intelligent systems.
        </SectionHeading>
        <p className="approach-copy" data-reveal>
          My approach combines problem-solving, structured development, AI integration, and
          continuous improvement to build software that is functional, reliable, and meaningful.
        </p>
        <ol>
          {principles.map((label, i) => (
            <li key={label} data-reveal={i}>
              <span>0{i + 1}</span>
              {label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
