import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Track the section under the upper third of the viewport, including short end sections.
export function useSections() {
  const [current, setCurrent] = useState('home')
  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    target.scrollIntoView({ behavior: 'instant' })
    let mounted = true
    document.fonts.ready.then(() => {
      if (mounted && location.hash === '#' + target.id)
        target.scrollIntoView({ behavior: 'instant' })
    })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main > section')].reverse()
    const progress = document.querySelector<HTMLElement>('.progress')!
    const navbar = document.querySelector<HTMLElement>('.navbar')!
    const nativeProgress = CSS.supports('animation-timeline: scroll()')
    let frame = 0
    let previous = ''
    function measure() {
      frame = 0
      // Read layout before changing any styles. Keep scroll updates local to the header.
      const y = window.scrollY
      const height = window.innerHeight
      const limit = Math.max(1, document.documentElement.scrollHeight - height)
      const visible = sections.find(
        (section) => section.getBoundingClientRect().top < height * 0.34,
      )
      const active = visible?.id === 'education' ? 'skills' : visible?.id
      const next = y >= limit - 3 ? 'contact' : (active ?? 'home')
      if (!nativeProgress)
        progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, y / limit)) + ')'
      navbar.classList.toggle('scrolled', y > 44)
      if (previous !== next) {
        previous = next
        setCurrent(next)
      }
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    function lighting() {
      const hour = new Date().getHours()
      document.documentElement.style.setProperty(
        '--light',
        hour < 5 || hour >= 21
          ? '#e1e2ff'
          : hour < 12
            ? '#ffefe2'
            : hour < 17
              ? '#e0f1ff'
              : '#f3e4fa',
      )
    }
    lighting()
    const timer = setInterval(lighting, 60000)
    function visibility() {
      document.documentElement.classList.toggle('hidden', document.hidden)
    }
    document.addEventListener('visibilitychange', visibility)
    measure()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    const resize = new ResizeObserver(update)
    resize.observe(document.body)
    const observer =
      window.IntersectionObserver &&
      new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.target.hasAttribute('data-reveal')) {
            if (entry.isIntersecting) {
              entry.target.classList.add('seen')
              observer.unobserve(entry.target)
            }
            continue
          }
          entry.target.classList.toggle('away', !entry.isIntersecting)
        }
      })
    document
      .querySelectorAll('[data-reveal],#home,.ribbon,#about,.projects article')
      .forEach((el) => observer?.observe(el))
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', visibility)
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer?.disconnect()
    }
  }, [])
  return current
}

// Write only to the interacted surface. CSS controls the distance and depth.
export function usePointer<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const enabled = matchMedia(
      '(pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)',
    )
    let frame = 0
    function reset() {
      cancelAnimationFrame(frame)
      el?.style.removeProperty('--x')
      el?.style.removeProperty('--y')
    }
    function move({ clientX, clientY, pointerType }: PointerEvent) {
      if (
        !el ||
        document.documentElement.classList.contains('reduce') ||
        !enabled.matches ||
        pointerType === 'touch'
      )
        return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect()
        el.style.setProperty('--x', String((2 * (clientX - box.left)) / box.width - 1))
        el.style.setProperty('--y', String((2 * (clientY - box.top)) / box.height - 1))
      })
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', reset)
    el.addEventListener('pointercancel', reset)
    enabled.addEventListener('change', reset)
    return () => {
      reset()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', reset)
      el.removeEventListener('pointercancel', reset)
      enabled.removeEventListener('change', reset)
    }
  }, [])
  return ref
}
