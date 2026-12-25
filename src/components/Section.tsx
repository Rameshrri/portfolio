import { Children, Fragment, type ReactNode, type ComponentProps } from 'react'
import {
  ArrowUpRight,
  Blocks,
  BrainCircuit,
  CodeXml,
  Database,
  FileSearch,
  Network,
  PanelsTopLeft,
  Workflow,
} from 'lucide-react'
import {
  siReact,
  siCss,
  siFastapi,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siNodedotjs,
  siGooglegemini,
} from 'simple-icons'
import { usePointer } from '../useSections'

const brands: Record<string, string> = {
  React: siReact.path,
  JavaScript: siJavascript.path,
  FastAPI: siFastapi.path,
  'Node.js': siNodedotjs.path,
  MySQL: siMysql.path,
  Git: siGit.path,
  GitHub: siGithub.path,
  HTML: siHtml5.path,
  CSS: siCss.path,
  'Gemini API': siGooglegemini.path,
}

const symbols: Record<string, typeof CodeXml> = {
  'REST APIs': Network,
  'Power Automate': Workflow,
  'Power Apps': Blocks,
  'Power Pages': PanelsTopLeft,
  'Semantic Search': FileSearch,
  SharePoint: Database,
  RAG: BrainCircuit,
}

export function TechIcon({ name, size = 24 }: { name: string; size?: number }) {
  if (name === 'Python')
    return (
      <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24">
        {['#3477ab', '#ffca35'].map((color, i) => (
          <path
            key={color}
            fill={color}
            fillRule="evenodd"
            transform={i ? 'rotate(180 12 12)' : undefined}
            d="M6.4 6V3.7Q6.4 .5 12 .5T17.6 4V8.6Q17.6 11.6 14.5 11.6H9Q5.6 11.6 5.6 15.3V17H4Q.5 17 .5 12T4 6.8H12V6ZM9 2.5a1 1 0 1 0 .01 2A1 1 0 1 0 9 2.5"
          />
        ))}
      </svg>
    )
  const Icon = symbols[name] ?? CodeXml
  if (!brands[name]) return <Icon size={size} aria-hidden="true" />
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={brands[name]} />
    </svg>
  )
}

export function Star() {
  return (
    <svg viewBox="0 0 32 32" width="20" fill="currentColor" aria-hidden="true">
      <path d="M16 0Q18 14 32 16Q18 18 16 32Q14 18 0 16Q14 14 16 0" />
    </svg>
  )
}

export function Action({
  children,
  className = '',
  icon,
  ...props
}: ComponentProps<'a'> & { icon?: ReactNode }) {
  const ref = usePointer<HTMLAnchorElement>()
  return (
    <a {...props} ref={ref} className={'action ' + className}>
      <span>
        {children}
        {icon ?? <ArrowUpRight aria-hidden="true" size={20} />}
      </span>
    </a>
  )
}

export function Heading({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="section-heading" data-reveal>
      <p className="eyebrow">{label}</p>
      <h2>
        {Children.map(children, (child) =>
          typeof child === 'string'
            ? child
                .trim()
                .split(' ')
                .map((word, i) => (
                  <Fragment key={i}>
                    <span style={{ animationDelay: i * 65 + 'ms' }}>{word}</span>{' '}
                  </Fragment>
                ))
            : child,
        )}
      </h2>
    </div>
  )
}
