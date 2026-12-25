import { useEffect, useState, useRef } from 'react'
import { Copy, Mail, ArrowDown, MapPin, Pause, Play } from 'lucide-react'
import { portfolio, technologies } from '../data/portfolio'
import { usePointer } from '../useSections'
import small from '../assets/portrait-480.webp'
import large from '../assets/portrait-776.webp'
import { Action, Star, TechIcon } from './Section'
import './Introduction.css'

function Orbits({ front = false }) {
  return (
    <svg className={front ? 'orbit front' : 'orbit'} viewBox="0 0 600 600" aria-hidden="true">
      {front ? (
        <>
          <defs>
            <linearGradient id="silk" x2="0.15" y2="1">
              <stop stopColor="#8087ff" stopOpacity=".2" />
              <stop offset=".45" stopColor="#d5ebff" stopOpacity=".86" />
              <stop offset=".77" stopColor="#9baaff" />
              <stop offset="1" stopColor="#6862ef" />
            </linearGradient>
          </defs>
          <path d="M27 425 C26 616 604 397 579 195 C672 370 15 694 27 425" fill="url(#silk)" />
          <path d="M27 425 C26 616 604 397 579 195" stroke="white" strokeWidth="2" fill="none" />
        </>
      ) : (
        <>
          <g fill="none" stroke="#939efa">
            <ellipse
              pathLength="1"
              cx="300"
              cy="305"
              rx="311"
              ry="116"
              transform="rotate(-24 300 305)"
            />
            <ellipse
              pathLength="1"
              cx="300"
              cy="305"
              rx="311"
              ry="183"
              transform="rotate(34 300 305)"
              opacity=".65"
            />
            <circle pathLength="1" cx="300" cy="305" r="273" strokeDasharray="2 6" opacity=".55" />
          </g>
          <path
            fill="#91afff"
            opacity=".6"
            d="M27 425 C-6 277 544 39 579 195 C531 91 31 296 27 425"
          />
        </>
      )}
    </svg>
  )
}
function Portrait() {
  const ref = usePointer<HTMLDivElement>()
  const [pulse, set] = useState(0)
  return (
    <div className="art" ref={ref}>
      <div className="disc" />
      <Orbits />
      <div className="photo">
        <img
          src={large}
          srcSet={small + ' 480w, ' + large + ' 776w'}
          sizes="(max-width: 740px) min(66vw, 361px), (max-width: 1640px) 34vw, 558px"
          fetchPriority="high"
          width="776"
          height="984"
          alt="Ramesh R in a blue shirt"
        />
      </div>
      <Orbits front />
      <div className="float python glass">
        <TechIcon name="Python" size={52} />
      </div>
      <button
        className="float neural glass"
        aria-label="Animate neural network"
        onClick={() => set(pulse + 1)}
      >
        <svg key={pulse} viewBox="0 0 60 60" aria-hidden="true">
          {[8, 30, 52].map((x) =>
            [12, 30, 48].map((y, i) => (
              <g key={x + y}>
                {x !== 52 &&
                  [12, 30, 48].map((v) => (
                    <line
                      key={v}
                      x1={x}
                      y1={y}
                      x2={x + 22}
                      y2={v}
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  ))}
                <circle
                  cx={x}
                  cy={y}
                  r={4.5}
                  fill="currentColor"
                  style={{ animationDelay: (i + x) * 8 + 'ms' }}
                />
              </g>
            )),
          )}
        </svg>
      </button>
      <div className="float code glass">
        <div>
          <i />
          <i />
          <i />
        </div>
        <code>
          <b>def</b> build_ideas():
          <br />　<b>return</b> <strong>"AI + Software"</strong>
        </code>
      </div>
      <span className="glint">
        <Star />
        <Star />
      </span>
      <span className="glint second">
        <Star />
      </span>
    </div>
  )
}
const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  hour: 'numeric',
  minute: '2-digit',
})
function Time() {
  const [time, set] = useState(() => clock.format())
  useEffect(() => {
    const id = setInterval(() => set(clock.format()), 10000)
    return () => clearInterval(id)
  }, [])
  return (
    <small>
      <MapPin size={16} /> India <span>·</span> {time} IST
    </small>
  )
}
export function Introduction({ copy }: { copy: () => void }) {
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="lead">
          <div className="badge glass">
            <i />
            Open to opportunities
          </div>
          <h1>
            <span>
              <span>Hello, I'm</span>
            </span>
            <span>
              <span>
                Ramesh R<span className="dot">.</span>
              </span>
            </span>
          </h1>
          <div className="role">
            Software Developer
            <br />
            &amp; <em>AI Enthusiast.</em>
          </div>
          <p>{portfolio.introduction}</p>
          <div className="actions">
            <Action href="#projects">Explore my work</Action>
            {portfolio.resume ? (
              <Action className="glass" download href={portfolio.resume} icon={<ArrowDown />}>
                Download résumé
              </Action>
            ) : (
              <Action className="glass" href="#contact" icon={<Mail size={18} />}>
                Get in touch
              </Action>
            )}
          </div>
          <div className="social">
            <a aria-label="GitHub profile" href={portfolio.github}>
              <TechIcon name="GitHub" size={21} />
            </a>
            <a aria-label="Email Ramesh" href={'mailto:' + portfolio.email}>
              <Mail size={21} />
            </a>
            <button title="Copy email" aria-label="Copy email" onClick={copy}>
              <Copy size={19} />
            </button>
            <Time />
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  )
}
export function TechnologyRibbon() {
  const [paused, set] = useState(false)
  const track = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = track.current!
    let animation: Animation | undefined
    let lastUpdate = 0
    let last = scrollY,
      timer = 0
    function speed() {
      if (!el.getAnimations || el.parentElement?.classList.contains('away')) return
      const now = performance.now()
      if (now - lastUpdate < 90) return
      lastUpdate = now
      if (!animation || animation.playState === 'idle') animation = el.getAnimations()[0]
      const a = animation
      if (!a?.updatePlaybackRate) return
      a.updatePlaybackRate(1 + Math.min(1.5, Math.abs(scrollY - last) / 280))
      last = scrollY
      clearTimeout(timer)
      timer = window.setTimeout(() => a.updatePlaybackRate(1), 160)
    }
    window.addEventListener('scroll', speed, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', speed)
    }
  }, [])
  return (
    <div className="ribbon">
      <svg className="wave" preserveAspectRatio="none" viewBox="0 0 1440 120" aria-hidden="true">
        <defs>
          <linearGradient id="r">
            <stop stopColor="#e8e4ff" />
            <stop offset=".58" stopColor="#e4f3ff" />
            <stop offset="1" stopColor="#ede7ff" />
          </linearGradient>
        </defs>
        <path
          d="M-5 4Q360 42 720 20T1445 18V104Q1080 84 720 106T-5 90Z"
          fill="url(#r)"
          stroke="#c6ceff"
        />
      </svg>
      <div className={'track' + (paused ? ' paused' : '')} ref={track}>
        {[0, 1].map((n) => (
          <div key={n} aria-hidden={!!n}>
            {technologies.map((t) => (
              <span key={t} data-tech={t}>
                <TechIcon name={t} size={28} />
                {t}
                <Star />
              </span>
            ))}
          </div>
        ))}
      </div>
      <button
        className="glass"
        aria-label={paused ? 'Play ribbon' : 'Pause ribbon'}
        onClick={() => set(!paused)}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  )
}
