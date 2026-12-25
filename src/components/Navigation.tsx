import { useSections } from '../useSections'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { portfolio, sections } from '../data/portfolio'
import { Action } from './Section'
import { Mark } from './Studio'
import type { ReactNode } from 'react'
import './Navigation.css'

export function Brand({ egg }: { egg: () => void }) {
  const clicks = useRef<number[]>([])
  return (
    <a
      className="brand"
      href="#home"
      aria-label="Ramesh R home"
      onClick={() => {
        clicks.current = [...clicks.current.filter((x) => Date.now() - x < 1400), Date.now()]
        if (clicks.current.length === 3) {
          egg()
          clicks.current = []
        }
      }}
    >
      <Mark />
      <span>{portfolio.name}.</span>
    </a>
  )
}

export function Navigation({ children, egg }: { children: ReactNode; egg: () => void }) {
  const current = useSections()
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState('')
  const toggle = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)
  const header = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const menu = nav.current!
    const active = menu.querySelector<HTMLAnchorElement>('a[href="#' + (hover || current) + '"]')!
    const size = new ResizeObserver(() => {
      menu.style.setProperty('--left', active.offsetLeft + 'px')
      menu.style.setProperty('--width', active.offsetWidth + 'px')
    })
    size.observe(menu)
    size.observe(active)
    return () => size.disconnect()
  }, [current, hover])

  useEffect(() => {
    if (!open) return
    const desktop = matchMedia('(min-width: 1000px)')
    const close = () => setOpen(false)
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close()
    }
    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  return (
    <header
      ref={header}
      className="navbar glass"
      onClick={(e) => {
        if ((e.target as Element).closest('a,.command')) {
          setOpen(false)
          setHover('')
        }
      }}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <Brand egg={egg} />
      <button
        className="toggle"
        ref={toggle}
        aria-controls="navigation"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="navigation"
        ref={nav}
        aria-label="Main"
        onMouseLeave={() => setHover('')}
        onBlur={() => setHover('')}
      >
        {sections.map(({ id, title }) => (
          <a
            key={id}
            aria-label={title}
            style={{ animationDelay: sections.findIndex((x) => x.id === id) * 50 + 'ms' }}
            href={'#' + id}
            aria-current={current === id ? 'location' : undefined}
            onMouseEnter={() => setHover(id)}
          >
            <span>
              <span data-text={title}>{title}</span>
            </span>
          </a>
        ))}
      </nav>
      <div className="controls">
        {children}
        <Action href="#contact" className="light">
          Let's Talk
        </Action>
      </div>
      <i className="progress" />
    </header>
  )
}
