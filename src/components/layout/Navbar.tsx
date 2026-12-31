import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react'
import { Brand } from '../ui/Elements'
import { nav } from '../../data/personal'
const loadMenu = () => import('./MenuOverlay')
const MenuLayer = lazy(loadMenu)

export function Navbar({ page }: { page?: string }) {
  const [open, setOpen] = useState<boolean | null>(null)
  const header = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const el = header.current!
    const sections = [...document.querySelectorAll<HTMLElement>('[data-tone]')]
    const update = () => {
      const compact = window.scrollY > 72
      el.classList.toggle('compact', compact)
      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect()
        return rect.top <= 40 && rect.bottom > 40
      })
      el.classList.toggle('on-light', current?.dataset.tone === 'light')
      el.querySelector<HTMLElement>('.nav-center')!.inert = compact
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [page])
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="site-header" ref={header}>
        <div className="wrapper nav-row">
          <Brand />
          <nav className="nav-center" aria-label="Primary">
            {nav.map(([name, id]) => (
              <a key={id} href={'#' + id}>
                {name}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <a href="#contact" className="contact-link">
              <i aria-hidden="true" />
              Contact
            </a>
            <button
              className="menu-toggle"
              aria-haspopup="dialog"
              aria-expanded={!!open}
              onPointerEnter={loadMenu}
              onFocus={loadMenu}
              onClick={() => setOpen(true)}
            >
              Menu <span aria-hidden className="hamburger" />
            </button>
          </div>
        </div>
      </header>
      {open !== null && (
        <Suspense fallback={null}>
          <MenuLayer open={open} close={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
