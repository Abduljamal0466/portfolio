import { useLayoutEffect, useRef } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { X } from 'lucide-react'
import { emailLink, person, nav } from '../../data/personal'
import { lockScroll } from '../../hooks/usePortfolio'
import { Brand } from '../ui/Elements'

function MenuOverlay({ close }: { close: () => void }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    lockScroll(true)
    dialog.showModal()
    return () => {
      dialog.close()
      lockScroll(false)
    }
  }, [])
  const links = [
    ...nav,
    ['Education', 'education'],
    ['Opportunities', 'opportunities'],
    ['Contact', 'contact'],
  ]
  return (
    <m.dialog
      ref={ref}
      aria-label="Site menu"
      className="site-menu"
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) {
          lockScroll(false)
          close()
        }
      }}
      initial={{ opacity: 0, y: '-5%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '-4%' }}
      transition={{ duration: reduced ? 0 : 0.32, ease: [0.23, 1, 0.32, 1] }}
    >
      <div className="wrapper">
        <div className="nav-row flex items-center justify-between">
          <Brand />
          <button className="menu-toggle" onClick={close} autoFocus>
            Close <X aria-hidden size={22} />
          </button>
        </div>
        <div className="menu-body">
          <nav aria-label="All sections">
            {links.map(([name, id], i) => (
              <m.a
                key={id}
                href={'#' + id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.04 * i }}
              >
                {name}
              </m.a>
            ))}
          </nav>
          <div className="menu-aside">
            <p>{person.location}</p>
            <a href={emailLink()}>{person.email}</a>
          </div>
        </div>
      </div>
    </m.dialog>
  )
}

export default function MenuLayer({ open, close }: { open: boolean; close: () => void }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>{open && <MenuOverlay close={close} />}</AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  )
}
