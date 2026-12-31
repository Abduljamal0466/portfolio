import { useLayoutEffect, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'
import { person } from '../data/personal'

gsap.registerPlugin(ScrollTrigger)

const findProject = () =>
  typeof location === 'undefined'
    ? undefined
    : projects.find(({ slug }) => location.hash === '#work/' + slug)
let smooth: Lenis | undefined

// Hash routes keep project pages deep-linkable on a plain static host.
export function usePortfolio(reduced: boolean) {
  const [project, setProject] = useState(findProject)
  useLayoutEffect(() => {
    if (reduced) return
    const instance = new Lenis({ duration: 1.05, autoRaf: false, smoothWheel: true })
    smooth = instance
    instance.on('scroll', ScrollTrigger.update)
    const tick = (s: number) => instance.raf(s * 1000)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      smooth = undefined
    }
  }, [reduced])

  useLayoutEffect(() => {
    history.scrollRestoration = 'manual'
    let frame = 0
    const visit = (instant: boolean) => {
      cancelAnimationFrame(frame)
      const next = findProject()
      if (next !== project) {
        setProject(next)
        return
      }
      const id = project ? 'case-study' : location.hash.slice(1) || 'home'
      const target = document.getElementById(id) ?? document.querySelector('main')!
      const jump = () => {
        smooth?.resize()
        if (smooth) smooth.scrollTo(target, { immediate: instant, force: true })
        else target.scrollIntoView({ block: 'start' })
        if (!instant || location.hash) {
          if (!target.hasAttribute('tabindex')) target.tabIndex = -1
          target.focus({ preventScroll: true })
        }
      }
      if (instant) jump()
      else frame = requestAnimationFrame(jump)
    }
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.shiftKey
      )
        return
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
          : null
      if (!link) return
      event.preventDefault()
      if (link.hash === '#main') {
        document.querySelector('main')!.focus()
        return
      }
      const hash = link.hash
      if (hash !== location.hash) {
        // Return to the selected-work grid after reading a case study.
        if (hash.startsWith('#work/') && !project) history.replaceState(null, '', '#work')
        history.pushState(null, '', hash)
      }
      visit(false)
    }
    const onRoute = () => visit(true)
    const homeTitle = person.name + ' — ' + person.title
    document.title = project ? project.name + ' — ' + person.name : homeTitle
    document.addEventListener('click', onClick)
    window.addEventListener('popstate', onRoute)
    window.addEventListener('hashchange', onRoute)
    visit(true)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('click', onClick)
      window.removeEventListener('popstate', onRoute)
      window.removeEventListener('hashchange', onRoute)
    }
  }, [project, reduced])

  useLayoutEffect(() => {
    if (reduced) return
    const frames = gsap.utils.toArray<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          observer.unobserve(el)
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            delay: Number(el.dataset.reveal) * 0.075,
            clearProps: 'transform,opacity',
          })
        }
      },
      { rootMargin: '0px 0px -4% 0px' },
    )
    const scope = gsap.context(() => {
      gsap.set(frames, { y: 26, opacity: 0 })
      frames.forEach((el) => observer.observe(el))
      if (!project) {
        gsap.to('.hero-art', {
          '--fade': 1,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 70%', scrub: true },
        })
      }
      if (matchMedia('(min-width: 800px)').matches) {
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -3 },
            {
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        })
      }
    })
    const resize = new ResizeObserver(() => {
      ScrollTrigger.refresh()
    })
    resize.observe(document.querySelector('main')!)
    return () => {
      observer.disconnect()
      resize.disconnect()
      gsap.killTweensOf(frames)
      scope.revert()
    }
  }, [project, reduced])
  return project
}

export function lockScroll(locked: boolean) {
  if (locked) smooth?.stop()
  else smooth?.start()
  document.documentElement.classList.toggle('menu-open', locked)
}
