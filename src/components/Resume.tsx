import repositories from '../data/github.json'
import { useState, useRef, useEffect } from 'react'
import {
  Award,
  BookOpen,
  GraduationCap,
  UsersRound,
  RotateCcw,
  GripHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react'
import { usage, about, focus, internships, projects, portfolio } from '../data/portfolio'
import { Heading, TechIcon } from './Section'
import { usePointer } from '../useSections'
import './Resume.css'
const { degree, school, certification, leadership } = about
const answers: Record<string, string> = {
  whoami: 'Ramesh R\nComputer Science Engineering Student\nSoftware Developer & AI Enthusiast',
  about: about.bio,
  skills: about.skills.flatMap((g) => g.items).join(' · '),
  projects: projects.map((x) => x.title).join('\n'),
  experience: internships.map((x) => x.role + ' at ' + x.employer + ' · ' + x.dates).join('\n'),
  education: degree.title + ' · ' + degree.institution + ' · ' + degree.dates,
  contact: portfolio.email,
  resume: portfolio.resume || 'Email me for my résumé at ' + portfolio.email,
  clear: '',
  help: '',
}
const commands = Object.keys(answers)
answers.help = commands.join(' · ')
function Terminal() {
  const [log, set] = useState(['whoami'])
  const [input, type] = useState('')
  const history = useRef<string[]>([]),
    index = useRef(0)
  const output = useRef<HTMLDivElement>(null)
  const win = useRef<HTMLDivElement>(null)
  const drag = useRef<number[]>([])
  function run(value: string) {
    const key = value.toLowerCase().trim()
    if (!key) return
    history.current.push(key)
    index.current = history.current.length
    set(key === 'clear' ? [] : [...log.slice(-18), key])
    type('')
  }
  useEffect(() => {
    const el = output.current!
    el.scrollTop = el.scrollHeight
  }, [log])
  function reset() {
    win.current!.style.translate = ''
  }
  useEffect(() => {
    window.addEventListener('resize', reset)
    return () => window.removeEventListener('resize', reset)
  }, [])
  return (
    <div className="terminal glass" ref={win}>
      <div
        className="handle"
        onPointerDown={(e) => {
          if (innerWidth < 1000 || (e.target instanceof Element && e.target.closest('button')))
            return
          const el = win.current!,
            b = el.getBoundingClientRect(),
            area = el.parentElement!.getBoundingClientRect()
          drag.current = [
            e.clientX,
            e.clientY,
            b.x - area.x,
            b.y - area.y,
            area.width - b.width,
            area.height - b.height,
          ]
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId) || !drag.current.length) return
          const [x, y, l, t, w, h] = drag.current
          const dx = Math.min(w - l, Math.max(-l, e.clientX - x)),
            dy = Math.min(h - t, Math.max(-t, e.clientY - y))
          const el = win.current!
          el.style.translate = dx + l - el.offsetLeft + 'px ' + (dy + t - el.offsetTop) + 'px'
        }}
      >
        <span className="lights">
          <i />
          <i />
          <i />
        </span>
        <GripHorizontal />
        <button aria-label="Reset window position" onClick={reset}>
          <RotateCcw size={17} />
        </button>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          run(input)
        }}
      >
        <b>ramesh@portfolio ~ %</b>
        <div className="log" role="log" ref={output} tabIndex={0}>
          {log.map((key, i) => (
            <div key={i}>
              <b>&gt; {key}</b>
              {Object.hasOwn(answers, key) ? answers[key] : 'Unknown command. Try help.'}
            </div>
          ))}
        </div>
        <label>
          &gt;{' '}
          <input
            aria-label="Local terminal command"
            placeholder="Type help"
            autoComplete="off"
            value={input}
            onChange={(e) => type(e.target.value)}
            onKeyDown={(e) => {
              if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
                e.preventDefault()
                index.current = Math.min(
                  history.current.length,
                  Math.max(0, index.current + (e.key === 'ArrowUp' ? -1 : 1)),
                )
                type(history.current[index.current] || '')
              }
            }}
          />
        </label>
        <div>
          {commands.slice(1).map((c) => (
            <button type="button" key={c} onClick={() => run(c)}>
              {c}
            </button>
          ))}
        </div>
      </form>
    </div>
  )
}
export function About() {
  return (
    <section id="about" className="block">
      <div className="wrap">
        <div className="split">
          <div>
            <Heading label="01 / Behind the code">
              A developer driven by <em>curiosity.</em>
            </Heading>
            <p data-reveal>
              {about.bio.split(' ').map((w, i) => (
                <span
                  className={['Python,', 'backend', 'AI'].includes(w) ? 'keyword' : ''}
                  style={{ animationDelay: i * 18 + 'ms' }}
                  key={i}
                >
                  {w}{' '}
                </span>
              ))}
            </p>
            <p>{about.interests}</p>
            <a href="#education">
              Education & leadership <ArrowUpRight />
            </a>
          </div>
          <Terminal />
        </div>
        <h3>
          <i className="status" /> What I'm <em>exploring.</em>
        </h3>
        <div className="focus">
          {focus.map(([title, value], i) => (
            <a key={title} href={['#projects', '#skills', '#research', '#contact'][i]}>
              <b>
                {title} <ArrowUpRight size={16} />
              </b>
              {value}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

const pages = [
  ['Ramesh R', 'Engineering Journal', '2025 – 2026', 'Software development · AI · Automation'],
  ...internships
    .slice()
    .reverse()
    .flatMap((x, i) => [
      [
        x.dates,
        x.employer,
        x.role + (x.location ? ' · ' + x.location : ''),
        x.description + ' ' + x.details,
      ],
      ...(!i
        ? [
            [
              'Workflow notes',
              projects[1].title,
              'Application → Review → Decision',
              projects[1].approach,
            ],
          ]
        : []),
    ]),
  [
    degree.dates,
    'Education & leadership',
    degree.institution,
    degree.title + '. ' + leadership.description,
  ],
]
function Entry({ n }: { n: number }) {
  const [date, title, line, body] = pages[n]
  return (
    <div className="entry">
      <small>{date}</small>
      <h3>{title}</h3>
      <b>{line}</b>
      <p>{body}</p>
      <small>— 0{n} —</small>
    </div>
  )
}
export function Experience() {
  const [page, set] = useState(0),
    [timeline, view] = useState(false)
  const start = useRef(0),
    [direction, setDirection] = useState(1)
  function turn(n: number) {
    setDirection(n > page ? 1 : -1)
    set(Math.min(4, Math.max(0, n)))
  }
  return (
    <section id="experience" className="block wrap">
      <Heading label="03 / My journey">
        My engineering <em>journal.</em>
      </Heading>
      <div className="summary">
        {internships.map((x, i) => (
          <button
            key={x.employer}
            onClick={() => {
              view(false)
              turn(i ? 1 : 3)
              document.getElementById('journal')?.scrollIntoView()
            }}
          >
            <small>{x.dates}</small>
            <strong>
              {x.employer} <ArrowUpRight />
            </strong>
            {x.role}
          </button>
        ))}
      </div>
      <div id="journal" className={timeline ? 'timeline' : ''}>
        <button className="view" onClick={() => view(!timeline)}>
          View as {timeline ? 'journal' : 'timeline'}
        </button>
        <div className="entries">
          {pages.slice(1).map((p, i) => (
            <Entry key={p[1]} n={i + 1} />
          ))}
        </div>
        <div
          className="journal"
          tabIndex={0}
          role="region"
          aria-label="Journal, use left and right arrows to turn pages"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') turn(page + 1)
            if (e.key === 'ArrowLeft') turn(page - 1)
          }}
        >
          <div
            className="book"
            data-reveal
            onPointerDown={(e) => {
              start.current = e.clientX
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerUp={(e) => {
              const d = start.current - e.clientX
              if (Math.abs(d) > 45) turn(page + Math.sign(d))
            }}
          >
            <div className="sketch">
              <em>
                {['Field notes', 'Interfaces', 'Approval flow', 'Backend', 'Community'][page]}
              </em>
              <svg viewBox="0 0 290 130" aria-hidden="true">
                <g fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 23Q80 20 82 24L81 100L11 102Z M112 23L181 22L183 101L110 99Z M210 21L280 23L281 98L211 101Z M82 62H110l-8 -7m8 7l-8 7M182 62H210l-8 -7m8 7l-8 7" />
                  {[0, 1, 2].map((i) => (
                    <path
                      key={i}
                      transform={'translate(' + i * 100 + ')'}
                      d="M21 38l50 1M21 48h24M21 81l34 1"
                    />
                  ))}
                </g>
              </svg>
              {
                [
                  'Idea → Code → Product',
                  'Power Apps → Power Pages → Dashboard',
                  'Power Apps → SharePoint → Power Automate',
                  'Services → Pipelines → Records',
                  'Plan → Coordinate → Host',
                ][page]
              }
            </div>
            <div aria-live="polite" key={page} className={direction > 0 ? 'leaf' : 'leaf reverse'}>
              <Entry n={page} />
            </div>
          </div>
          <div className="pager">
            <button disabled={!page} onClick={() => turn(page - 1)} aria-label="Previous page">
              <ChevronLeft />
            </button>
            {pages.map((p, n) => (
              <button key={p[1]} onClick={() => turn(n)} aria-pressed={n === page}>
                {n || 'Cover'}
              </button>
            ))}
            <button disabled={page === 4} onClick={() => turn(page + 1)} aria-label="Next page">
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Tile({
  name,
  choose,
  active,
  i,
}: {
  name: string
  choose: () => void
  active: boolean
  i: number
}) {
  const ref = usePointer<HTMLButtonElement>()
  return (
    <button
      className="tile"
      ref={ref}
      data-tech={name}
      aria-pressed={active}
      onClick={choose}
      style={{ animationDelay: i * 52 + 'ms' }}
    >
      <TechIcon name={name} size={29} />
      {name}
      <small className="glass">{about.skills.find((x) => x.items.includes(name))?.group}</small>
    </button>
  )
}
export function Skills() {
  const [group, filter] = useState('All'),
    [skill, select] = useState('Python')
  const items = about.skills
    .filter((s) => group === 'All' || s.group === group)
    .flatMap((s) => s.items)
  const related = projects.find((p) => p.stack.some((t) => t === skill || t === 'Google ' + skill))
  return (
    <section id="skills" className="block">
      <div className="wrap">
        <Heading label="04 / Toolkit">
          Tools behind my <em>work.</em>
        </Heading>
        <div className="selector">
          {['All', ...about.skills.map((g) => g.group)].map((g) => (
            <button
              aria-pressed={group === g}
              key={g}
              onClick={() => {
                filter(g)
                select(about.skills.find((s) => s.group === g)?.items[0] || 'Python')
              }}
            >
              {g}
            </button>
          ))}
        </div>
        <div className="tiles" data-reveal>
          {items.map((t, i) => (
            <Tile key={t} i={i} name={t} choose={() => select(t)} active={skill === t} />
          ))}
        </div>
        <div className="usage glass" aria-live="polite">
          <h3>{skill}</h3>
          {related ? (
            <>
              <p>{usage[skill] || related.approach}</p>
              <a href={'#' + related.id}>
                {related.title} <ArrowUpRight />
              </a>
            </>
          ) : skill === 'Power Pages' ? (
            <a href="#experience">
              Used during my iAGNI internship <ArrowUpRight />
            </a>
          ) : (
            about.skills.find((g) => g.items.includes(skill))?.group + ' · My development toolkit'
          )}
        </div>
        <a className="github" href={portfolio.github}>
          <TechIcon name="GitHub" /> Rameshrri on GitHub <ArrowUpRight />
        </a>
        <div className="repos">
          {repositories.map((repo) => (
            <a key={repo.name} href={portfolio.github + '/' + repo.name}>
              {repo.name} <small>Last push · {repo.pushed}</small>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
const milestones = [
  {
    icon: GraduationCap,
    year: degree.dates,
    name: degree.institution,
    line: degree.title + ' · ' + degree.status,
    note: 'CGPA ' + degree.cgpa + '/10 through semester ' + degree.semester,
  },
  {
    icon: BookOpen,
    year: school.dates,
    name: school.institution,
    line: school.location,
    note: school.result,
  },
  {
    icon: Award,
    year: certification.year,
    name: certification.program,
    line: certification.subject,
    note: 'Certification',
  },
]

export function Education() {
  return (
    <section id="education" className="wrap block education" aria-label="Education and leadership">
      <div>
        <Heading label="05 / Education & leadership">
          Beyond the <em>code.</em>
        </Heading>
        <article className="leadership" data-reveal>
          <UsersRound size={34} />
          <h3>{leadership.role}</h3>
          <b>{leadership.event}</b>
          <p>{leadership.description}</p>
        </article>
      </div>
      <ol className="milestones">
        {milestones.map(({ icon: Icon, year, name, line, note }) => (
          <li key={name} data-reveal>
            <Icon size={24} />
            <div>
              <span>{year}</span>
              <h3>{name}</h3>
              <p>{line}</p>
              <small>{note}</small>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
