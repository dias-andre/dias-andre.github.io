import type { Project } from '../data/content'
import github from '../data/github.json'
import { Arrow } from './Icon'

type Repo = { url: string; stars: number; createdAt: string; pushedAt: string; languages: Record<string, number> }
const repos = github as unknown as Record<string, Repo>

const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const percent = (share: number) => `${(share * 100).toFixed(1).replace('.0', '').replace('.', ',')}%`

function formatMonth(iso: string) {
  const date = new Date(iso)
  return `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

function Languages({ languages }: { languages: Repo['languages'] }) {
  const total = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0)
  const shares = Object.entries(languages)
    .map(([name, bytes]) => ({ name, share: bytes / total }))
    .sort((a, b) => b.share - a.share)
    .slice(0, 3)

  return (
    <div className="languages">
      <div className="bar" aria-hidden="true">
        {shares.map(({ name, share }) => (
          <i key={name} style={{ flexGrow: share }} />
        ))}
      </div>
      <ul>
        {shares.map(({ name, share }) => (
          <li key={name}>
            {name} {percent(share)}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProjectCard({ project, number }: { project: Project; number: number }) {
  const repo = project.repo ? repos[project.repo] : undefined
  const facts: [string, string][] = project.facts ? [...project.facts] : []
  if (repo) {
    facts.push(['Criado em', formatMonth(repo.createdAt)], ['Último push', formatMonth(repo.pushedAt)])
    if (repo.stars > 0) facts.push(['Estrelas', String(repo.stars)])
  }

  return (
    <article className="sheet project">
      <div className="project-main">
        <div className="project-top">
          <span className="outline-number" aria-hidden="true">
            {String(number).padStart(2, '0')}
          </span>
          {project.stamp && <span className="stamp">{project.stamp}</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {repo && (
          <a className="project-link" href={repo.url} aria-label={`Ver código de ${project.title}`}>
            Ver código <Arrow />
          </a>
        )}
      </div>
      <div className="spec">
        <h4>{repo ? 'Dados do GitHub' : 'Ficha do projeto'}</h4>
        {repo && <Languages languages={repo.languages} />}
        <dl>
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}
