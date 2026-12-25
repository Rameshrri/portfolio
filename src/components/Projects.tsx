import { useRef, useState, useEffect, useLayoutEffect } from 'react'
import { CalendarDays, ArrowUpRight, ChevronRight, X, FileText, MailCheck } from 'lucide-react'
import { projects, type Project } from '../data/portfolio'
import { usePointer } from '../useSections'
import { Heading } from './Section'
import './Projects.css'
function Selector<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly T[]
  value: T
  onChange: (option: T) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!,
      b = el.querySelector<HTMLButtonElement>('[aria-pressed=true]')!
    const obs = new ResizeObserver(() => {
      el.style.setProperty('--left', b.offsetLeft + 'px')
      el.style.setProperty('--top', b.offsetTop + 'px')
      el.style.setProperty('--width', b.offsetWidth + 'px')
    })
    obs.observe(el)
    obs.observe(b)
    return () => obs.disconnect()
  }, [value])
  return (
    <div ref={ref} className="selector" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

const questions = [
  [
    'How large was the dataset?',
    'The study collected 120 documents across three subjects.',
    'The dataset contained 120 documents.',
  ],
  [
    'How many test documents?',
    'Researchers held out 30 documents for testing.',
    '30 documents were reserved for the test set.',
  ],
  [
    'How was relevance checked?',
    'Two reviewers independently labelled each retrieved passage.',
    'Two reviewers assessed the passages independently.',
  ],
]
function Pipeline({ steps }: { steps: string[] }) {
  const [node, select] = useState(0)
  return (
    <div className="pipeline">
      {steps.map((step, i) => (
        <button key={step} aria-pressed={i <= node} onClick={() => select(i)}>
          {i > 0 && (
            <svg viewBox="0 0 40 10" aria-hidden="true">
              <path d="M0 5H38L33 1M38 5L33 9" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          )}
          {step}
        </button>
      ))}
    </div>
  )
}
function ResearchPreview() {
  const [q, ask] = useState(1),
    [step, set] = useState('Question')
  return (
    <div className="research-demo">
      <Selector
        label="Research view"
        options={['Question', 'Evidence', 'Answer']}
        value={step}
        onChange={set}
      />
      <div className="paper">
        <h4>
          <FileText size={18} /> Evaluating document retrieval
        </h4>
        {questions.map(([, source], i) => (
          <p key={source}>
            <mark className={q === i ? 'highlight' : ''}>
              [{i + 1}] {source}
            </mark>
          </p>
        ))}
      </div>
      <div className="chat" key={step}>
        <b>{step === 'Question' ? 'Choose an example question' : step}</b>
        {step === 'Question' ? (
          questions.map(([question], i) => (
            <button key={question} aria-pressed={q === i} onClick={() => ask(i)}>
              {question}
            </button>
          ))
        ) : (
          <p>{step === 'Evidence' ? questions[q][1] : questions[q][0]}</p>
        )}
        <p aria-live="polite" key={q}>
          ✦ {questions[q][2]} <b>[{q + 1}]</b>
        </p>
      </div>
      <Pipeline
        key={q}
        steps={[
          'Document',
          'Processing',
          'Semantic Search',
          'Relevant Evidence',
          'Generated Answer',
        ]}
      />
    </div>
  )
}
function WorkflowPreview() {
  const [domain, choose] = useState('Backend'),
    [date, pick] = useState('2026-06-01'),
    [stage, set] = useState('')
  return (
    <div className="workflow-demo">
      <progress
        value={!stage ? 1 : stage === 'HR review' ? 2 : 3}
        max="3"
        aria-label="Workflow progress"
      />
      <h4>Internship request</h4>
      <p>Sam Lee · Sample applicant</p>
      <label>
        Domain
        <select disabled={!!stage} value={domain} onChange={(e) => choose(e.target.value)}>
          {['Backend', 'AI', 'Web development'].map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </label>
      <label>
        Start date
        <input type="date" disabled={!!stage} value={date} onChange={(e) => pick(e.target.value)} />
      </label>
      {!stage ? (
        <button disabled={!date} onClick={() => set('HR review')}>
          Submit application
        </button>
      ) : (
        <>
          <svg width="24" height="34" aria-hidden="true">
            <path d="M12 1V30L5 23M12 30L19 23" fill="none" stroke="currentColor" pathLength="1" />
          </svg>
          <div key={stage} aria-live="polite">
            {stage === 'HR review' ? (
              <>
                <h4>HR review</h4>
                <button onClick={() => set('Approved')}>Approve</button>
                <button onClick={() => set('Rejected')}>Reject</button>
              </>
            ) : (
              <p>
                <MailCheck /> Notification preview
                <br />
                Hi Sam, your {domain} request for {date} is <b>{stage}</b>.{' '}
                {stage === 'Approved' ? 'A mentor is available.' : 'All places are filled.'}
              </p>
            )}
          </div>
          <button onClick={() => set('')}>Start over</button>
        </>
      )}
    </div>
  )
}
const filters = ['All', 'Workshops', 'Talks'] as const
const events = [
  { title: 'Python basics', type: 'Workshops', date: 14 },
  { title: 'Inside semantic search', type: 'Talks', date: 15 },
  { title: 'Build a web app', type: 'Workshops', date: 16 },
  { title: 'Designing an API', type: 'Talks', date: 16 },
  { title: 'Database design', type: 'Workshops', date: 17 },
  { title: 'Automating workflows', type: 'Talks', date: 18 },
]
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

function EventPreview() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [date, setDate] = useState<number | null>(null)
  const [detail, show] = useState('')
  const filtered = events.filter((event) => filter === 'All' || event.type === filter)
  const visible = filtered.filter((event) => !date || event.date === date)
  return (
    <div className="event-demo">
      <div className="event-title">
        <CalendarDays size={21} />
        July 2025
        <button type="button" onClick={() => setDate(null)} aria-pressed={date === null}>
          All dates
        </button>
      </div>
      <div className="calendar" role="group" aria-label="Filter by sample event date">
        {days.map((day, i) => {
          const d = i + 14
          const count = filtered.filter((e) => e.date === d).length
          return (
            <button
              key={day}
              type="button"
              aria-pressed={date === d}
              onClick={() => setDate(date === d ? null : d)}
            >
              {day} <b>{d}</b>
              <span className="sr-only">
                {' '}
                July, {count} {count === 1 ? 'event' : 'events'}
              </span>
              <span className="day-count" style={{ width: count * 14 }} />
            </button>
          )
        })}
      </div>
      <Selector
        label="Filter sample events"
        options={filters}
        value={filter}
        onChange={setFilter}
      />
      <div aria-live="polite" aria-atomic="true">
        <p className="event-count">
          {visible.length} {visible.length === 1 ? 'event' : 'events'}
        </p>
        <ul tabIndex={0} aria-label="Sample event list">
          {visible.map((event) => (
            <li key={event.title}>
              <b>{event.date}</b>
              <button onClick={() => show(detail === event.title ? '' : event.title)}>
                {event.title}
                {detail === event.title && <span> · Room {event.date} · 10 AM · 30 seats</span>}
              </button>
              <small>{event.type === 'Talks' ? 'Talk' : 'Workshop'}</small>
            </li>
          ))}
          {!visible.length && (
            <li>
              No {filter.toLowerCase()} on July {date}. Try another date.
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}

const previews = { research: ResearchPreview, workflow: WorkflowPreview, events: EventPreview }
const notes = {
  research: [
    'The answer depends on the relevance of the passages retrieved.',
    'Compare retrieved passages against manually reviewed questions.',
  ],
  workflow: [
    'An application still needs an HR decision before a notification can go out.',
    'Add reminders for requests awaiting review.',
  ],
  events: [
    'Session handling connects authentication to account and dashboard access. Session expiry can interrupt an edit.',
    'Test expiry during event creation and offer draft recovery.',
  ],
}
function Notes({ p }: { p: Project }) {
  return (
    <div className="notes">
      <h4>Problem</h4>
      <p>{p.problem}</p>
      <h4>Approach & technology choices</h4>
      <p>{p.approach}</p>
      <h4>Architecture</h4>
      <Pipeline steps={p.architecture} />
      <h4>Implementation</h4>
      <ul>
        {p.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <p>{p.outcome}</p>
      <h4>Limitations</h4>
      <p>{notes[p.id][0]}</p>
      <h4>Potential improvement</h4>
      <p>{notes[p.id][1]}</p>
    </div>
  )
}
function ProjectStory({ p, i, hidden }: { p: Project; i: number; hidden: boolean }) {
  const ref = usePointer<HTMLElement>(),
    modal = useRef<HTMLDialogElement>(null)
  const Demo = previews[p.id]
  function expand(open: boolean) {
    const d = modal.current!
    const update = () => {
      if (open) {
        d.showModal()
        d.scrollTop = 0
      } else d.close()
    }
    if (document.startViewTransition && !document.documentElement.classList.contains('reduce'))
      document.startViewTransition(update)
    else update()
  }
  return (
    <article hidden={hidden} id={p.id}>
      <div className="project-text">
        <span className="eyebrow">
          Project 0{i + 1} {p.year && ' / ' + p.year}
        </span>
        <h3>{p.title}</h3>
        {p.subtitle && <h4>{p.subtitle}</h4>}
        <p>{p.summary}</p>
        <div className="tags">
          {p.stack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <button className="action glass" onClick={() => expand(true)}>
          View case study <ArrowUpRight size={18} />
        </button>
        {p.github && (
          <a href={p.github}>
            GitHub <ChevronRight />
          </a>
        )}
        <details>
          <summary>Behind the implementation</summary>
          <Notes p={p} />
        </details>
      </div>
      <div className="stage">
        <dialog
          className="case"
          ref={modal}
          aria-label={p.title + ' case study'}
          onCancel={(e) => {
            e.preventDefault()
            expand(false)
          }}
          onClick={(e) => {
            if (e.target === modal.current) expand(false)
          }}
        >
          <div>
            <div className="case-title">
              <h4>{p.title}</h4>
              <button aria-label="Close case study" onClick={() => expand(false)}>
                <X />
              </button>
            </div>
            <figure
              className={'preview ' + p.id}
              ref={ref}
              style={{ viewTransitionName: p.id + '-preview' }}
            >
              <figcaption>
                {
                  [
                    'Interactive example · Sample paper · No live AI',
                    'Sample workflow · No emails sent',
                    'Sample events · Select a date or event',
                  ][i]
                }
              </figcaption>
              <Demo />
            </figure>
            <div className="case-body">
              <Notes p={p} />
            </div>
          </div>
        </dialog>
      </div>
    </article>
  )
}
const categories = ['All', 'AI & Python', 'Automation', 'Full Stack']
export function Projects() {
  const [filter, set] = useState('All')
  useEffect(() => {
    function reveal(e: Event) {
      const hash = e.target instanceof Element ? e.target.closest('a')?.hash : location.hash
      if (projects.some((p) => '#' + p.id === hash)) {
        set('All')
        requestAnimationFrame(() => document.getElementById(hash!.slice(1))?.scrollIntoView())
      }
    }
    window.addEventListener('hashchange', reveal)
    document.addEventListener('click', reveal)
    return () => {
      window.removeEventListener('hashchange', reveal)
      document.removeEventListener('click', reveal)
    }
  }, [])
  return (
    <section className="block" id="projects">
      <div className="wrap">
        <Heading label="02 / Selected work">
          Things I've <em>built.</em>
        </Heading>
        <Selector label="Project category" options={categories} value={filter} onChange={set} />
        <div className="projects">
          {projects.map((p, i) => (
            <ProjectStory
              key={p.id}
              i={i}
              p={p}
              hidden={filter !== 'All' && filter !== categories[i + 1]}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
