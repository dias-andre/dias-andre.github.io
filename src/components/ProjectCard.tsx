import type { Project } from '../data/content'
import github from '../data/github.json'
import { useLang, type Lang } from '../i18n'
import { Arrow } from './Icon'

type Repo = { url: string; stars: number; createdAt: string; pushedAt: string; languages: Record<string, number> }
const repos = github as unknown as Record<string, Repo>

// Written by hand so the server and the browser render exactly the same text.
const months: Record<Lang, string[]> = {
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

function percent(share: number, lang: Lang) {
  const value = (share * 100).toFixed(1).replace('.0', '')
  return `${lang === 'pt' ? value.replace('.', ',') : value}%`
}

function formatMonth(iso: string, lang: Lang) {
  const date = new Date(iso)
  return `${months[lang][date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

function Languages({ languages }: { languages: Repo['languages'] }) {
  const { lang } = useLang()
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
            {name} {percent(share, lang)}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const { lang, t } = useLang()
  const repo = repos[project.repo]
  const title = t(project.title)
  const facts: [string, string][] = [
    [t({ pt: 'Criado em', en: 'Created' }), formatMonth(repo.createdAt, lang)],
    [t({ pt: 'Último push', en: 'Last push' }), formatMonth(repo.pushedAt, lang)],
  ]
  if (repo.stars > 0) facts.push([t({ pt: 'Estrelas', en: 'Stars' }), String(repo.stars)])

  return (
    <article className="sheet project">
      <div className="window-bar">
        <span>~/projetos/{project.repo}</span>
        {project.stamp && <span className="badge">[{t(project.stamp).toLowerCase()}]</span>}
      </div>
      <div className="project-main">
        <h3>{title}</h3>
        <p>{t(project.description)}</p>
        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={t(tag)}>{t(tag)}</li>
          ))}
        </ul>
        <a className="project-link" href={repo.url} aria-label={t({ pt: `Ver código de ${title}`, en: `View the code of ${title}` })}>
          {t({ pt: 'Ver código', en: 'View code' })} <Arrow />
        </a>
      </div>
      <div className="spec">
        <h4 className="prompt">git log --stat</h4>
        <Languages languages={repo.languages} />
        <dl>
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {project.details && (
        <details className="more">
          <summary>
            <span className="closed">{t({ pt: 'Ler mais', en: 'Read more' })}</span>
            <span className="opened">{t({ pt: 'Ler menos', en: 'Read less' })}</span>
          </summary>
          <dl>
            {project.details.map((topic) => (
              <div key={t(topic.title)}>
                <dt>{t(topic.title)}</dt>
                <dd>{t(topic.text)}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </article>
  )
}
