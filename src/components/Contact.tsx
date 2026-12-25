import { ArrowUp, Copy, Download, Mail } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Brand } from './Navigation'
import { Action, TechIcon } from './Section'
import './Contact.css'

const year = new Date().getFullYear()
export function Contact({
  copy,
  egg,
  toggle,
  reduce,
}: {
  copy: () => void
  egg: () => void
  toggle: () => void
  reduce: boolean
}) {
  return (
    <section id="contact" className="block">
      <div className="wrap">
        <p className="eyebrow">06 / Contact</p>
        <h2 data-reveal>
          Have an idea?
          <br />
          Let's build it{' '}
          <em>
            together.
            <svg viewBox="0 0 240 60" aria-hidden="true">
              <path pathLength="1" d="M218 5Q110 -2 12 19Q-14 24 62 45L47 30M62 45L39 52" />
            </svg>
          </em>
        </h2>
        <div className="actions">
          <Action href={'mailto:' + portfolio.email} icon={<Mail />}>
            Send Email
          </Action>
          <button className="action glass" onClick={copy}>
            Copy Email <Copy />
          </button>
        </div>
        <a href={'mailto:' + portfolio.email}>{portfolio.email}</a>
        <div className="links">
          <a href={portfolio.github}>
            <TechIcon name="GitHub" />
            GitHub
          </a>
          {portfolio.resume && (
            <a download href={portfolio.resume}>
              Download résumé <Download />
            </a>
          )}
          <button onClick={toggle}>{reduce ? 'Restore' : 'Reduce'} motion</button>
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
        <footer>
          <Brand egg={egg} />
          <small>© {year} · Designed and developed with care.</small>
        </footer>
      </div>
    </section>
  )
}
