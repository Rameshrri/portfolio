import { useCallback, useEffect, useState, useRef } from 'react'
import { Navigation } from './components/Navigation'
import { Intro, Palette } from './components/Studio'
import { Introduction, TechnologyRibbon } from './components/Introduction'
import { About, Experience, Skills, Education } from './components/Resume'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { portfolio } from './data/portfolio'
import './motion.css'

const system = matchMedia('(prefers-reduced-motion: reduce)')
function reduced() {
  try {
    return system.matches || localStorage.motion === 'reduce'
  } catch {
    return system.matches
  }
}
function firstVisit() {
  try {
    return !location.hash && !sessionStorage.rr && !reduced()
  } catch {
    return false
  }
}

export default function App() {
  const [intro, play] = useState(firstVisit)
  const [delayedEntrance, delay] = useState(intro)
  const [reduce, set] = useState(reduced)
  const [message, show] = useState('')
  const timer = useRef(0)
  const end = useCallback((skipped = false) => {
    if (skipped) delay(false)
    play(false)
  }, [])
  useEffect(() => {
    try {
      sessionStorage.rr = '1'
    } catch {
      /* storage unavailable */
    }
    const update = () => {
      set(reduced())
      end()
    }
    system.addEventListener('change', update)
    return () => system.removeEventListener('change', update)
  }, [end])
  useEffect(() => {
    document.documentElement.classList.toggle('reduce', reduce)
  }, [reduce])
  function notify(s: string) {
    clearTimeout(timer.current)
    show(s)
    timer.current = window.setTimeout(() => show(''), 3000)
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(portfolio.email)
      notify('Email copied.')
    } catch {
      window.prompt('Copy email address', portfolio.email)
    }
  }
  function toggle() {
    if (system.matches) return notify('Motion is reduced in your device settings.')
    try {
      localStorage.motion = reduce ? 'full' : 'reduce'
    } catch {
      /* session only */
    }
    set(!reduce)
  }
  const egg = () => notify('Built with Python curiosity and a lot of CSS.')
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation egg={egg}>
        <Palette
          reduce={reduce}
          toggle={toggle}
          copy={copy}
          replay={() => (reduce ? notify('Restore motion to replay the intro.') : play(true))}
        />
      </Navigation>
      <main className={delayedEntrance ? 'opening' : undefined} id="main" tabIndex={-1}>
        <Introduction copy={copy} />
        <TechnologyRibbon />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact copy={copy} egg={egg} toggle={toggle} reduce={reduce} />
      </main>
      <div role="status" className="toast glass">
        {message}
      </div>
      {intro && !reduce && <Intro end={end} />}
    </>
  )
}
