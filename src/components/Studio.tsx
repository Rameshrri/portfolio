import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import { Search, CornerDownLeft, Command } from 'lucide-react'
import { portfolio, sections } from '../data/portfolio'

const stroke = 'M7 33V8H16C26 8 26 21 16 21H10L23 33'
export function Mark() {
  return (
    <svg
      aria-hidden="true"
      className="mark"
      viewBox="0 0 48 42"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.8"
      strokeLinejoin="round"
    >
      <path pathLength="1" d={stroke} />
      <path pathLength="1" d={stroke} transform="translate(18)" />
    </svg>
  )
}

export function Intro({ end }: { end: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const box = document.querySelector('.navbar .mark')!.getBoundingClientRect()
    const el = ref.current!
    const header = document.querySelector('.navbar')!
    const offset = new DOMMatrix(getComputedStyle(header).transform).m42
    el.style.setProperty('--dx', box.left + box.width / 2 - innerWidth / 2 + 'px')
    el.style.setProperty('--dy', box.top - offset + box.height / 2 - innerHeight / 2 + 'px')
    const timer = setTimeout(end, 1100)
    const events = ['keydown', 'pointerdown', 'wheel', 'touchstart']
    events.forEach((e) => window.addEventListener(e, end, true))
    return () => {
      clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, end, true))
    }
  }, [end])
  return (
    <div className="intro" ref={ref} aria-hidden="true">
      <div className="fly">
        <Mark />
        <i style={{ offsetPath: 'path("' + stroke + '")' }} />
      </div>
      <div className="signature">
        <div>
          Ramesh R.<small>Software Developer & AI Enthusiast</small>
        </div>
      </div>
    </div>
  )
}

export function Palette({
  replay,
  reduce,
  toggle,
  copy,
}: {
  replay: () => void
  reduce: boolean
  toggle: () => void
  copy: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, set] = useState('')
  const [index, select] = useState(0)
  const open = () => {
    set('')
    select(0)
    dialog.current?.showModal()
    dialog.current?.querySelector('input')?.focus()
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (dialog.current?.open) dialog.current.close()
        else if (!document.querySelector('dialog[open]')) open()
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  const link = (label: string, url: string) => ({
    label,
    run: () => {
      const anchor = document.createElement('a')
      anchor.href = url
      if (url === portfolio.resume) anchor.download = ''
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
    },
  })
  const items = [
    ...sections.map((s) => link('Go to ' + s.title, '#' + s.id)),
    link('Open GitHub', portfolio.github),
    { label: 'Copy Email', run: copy },
    ...(portfolio.resume ? [link('Download Resume', portfolio.resume)] : []),
    link('View Research AI', '#research'),
    link('Open Internship Journal', '#experience'),
    { label: 'Replay Intro', run: replay },
    { label: reduce ? 'Restore Motion' : 'Reduce Motion', run: toggle },
  ].filter(({ label }) => {
    let i = 0
    for (const c of label.toLowerCase()) if (c === query.toLowerCase().trim()[i]) i++
    return i === query.trim().length
  })
  function choose(i: number) {
    if (items[i]) {
      dialog.current?.close()
      items[i].run()
    }
  }
  return (
    <>
      <button
        className="command"
        aria-label={
          'Open command palette ' + (navigator.platform.includes('Mac') ? '⌘' : 'Ctrl') + ' K'
        }
        onClick={open}
      >
        <Command size={17} />
        <span>{navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'} K</span>
      </button>
      <dialog
        ref={dialog}
        className="palette glass"
        aria-label="Commands"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && e.target instanceof HTMLInputElement) {
            e.preventDefault()
            choose(index)
          }
          if (['ArrowUp', 'ArrowDown'].includes(e.key) && items.length) {
            e.preventDefault()
            const next = (index + (e.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length
            select(next)
            document.getElementById('option' + next)?.scrollIntoView({ block: 'nearest' })
          }
        }}
      >
        <div>
          <label>
            <Search />
            <input
              aria-label="Search commands"
              role="combobox"
              aria-expanded="true"
              aria-controls="commands"
              aria-activedescendant={items.length ? 'option' + index : undefined}
              value={query}
              onChange={(e) => {
                set(e.target.value)
                select(0)
                document.getElementById('commands')!.scrollTop = 0
              }}
              placeholder="Search commands…"
            />
            <button onClick={() => dialog.current?.close()}>Esc</button>
          </label>
          <div id="commands" role="listbox" aria-label="Available commands">
            {items.map(({ label }, i) => (
              <button
                role="option"
                id={'option' + i}
                aria-selected={i === index}
                tabIndex={-1}
                key={label}
                onPointerMove={() => select(i)}
                onClick={() => choose(i)}
              >
                {label}
                <CornerDownLeft size={16} />
              </button>
            ))}
            {!items.length && <p>No matching commands</p>}
          </div>
          <small>↑ ↓ Navigate　 ↵ Select　 Esc Close</small>
        </div>
      </dialog>
    </>
  )
}
