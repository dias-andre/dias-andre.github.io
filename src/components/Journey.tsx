import { history } from '../data/content'
import { useLang } from '../i18n'

/** The story so far, oldest first: blocks on alternating sides of one line. */
export function Journey() {
  const { t } = useLang()

  return (
    <ol className="journey" aria-label={t({ pt: 'Trajetória', en: 'Journey' })}>
      {history.map(({ year, title, detail, awards }) => (
        <li key={year}>
          <time dateTime={year}>{year}</time>
          <div className="sheet milestone">
            <h3>{t(title)}</h3>
            {detail && <p>{t(detail)}</p>}
            {awards?.map(({ prizes, project, summary }) => (
              <div key={project} className="award">
                <ul>
                  {prizes.map((prize) => (
                    <li key={t(prize)}>{t(prize)}</li>
                  ))}
                </ul>
                <h4>{project}</h4>
                <p>{t(summary)}</p>
              </div>
            ))}
          </div>
        </li>
      ))}
    </ol>
  )
}
