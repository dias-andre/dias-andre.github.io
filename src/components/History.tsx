import type { CSSProperties } from 'react'
import { history } from '../data/content'
import { useLang } from '../i18n'

/** The journey so far, oldest first, drawn as a commit graph in a terminal. */
export function History() {
  const { t } = useLang()
  const command = t({ pt: 'git log --reverse trajetoria', en: 'git log --reverse journey' })

  return (
    <figure className="sheet history term">
      <figcaption className="window-bar">
        <span>{t({ pt: '~/trajetoria', en: '~/journey' })}</span>
        <span>{t({ pt: 'minha história até aqui', en: 'my story so far' })}</span>
      </figcaption>

      <p className="prompt" aria-hidden="true">
        <span className="typed" style={{ '--chars': command.length } as CSSProperties}>
          {command}
        </span>
      </p>

      <ol>
        {history.map(({ year, title, detail }, index) => (
          <li key={year} style={{ '--i': index } as CSSProperties}>
            <time dateTime={year}>{year}</time>
            <div>
              <h3>{t(title)}</h3>
              <p>{t(detail)}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}
