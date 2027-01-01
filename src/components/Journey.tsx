import { history } from '../data/content'
import { useLang } from '../i18n'

/** The story so far, newest first: the period on the left, what happened on the right. */
export function Journey() {
  const { t } = useLang()

  return (
    <ol className="journey" aria-label={t({ pt: 'Trajetória', en: 'Journey' })}>
      {history.map(({ period, current, title, place, items, topics, awards }) => (
        <li key={t(title)}>
          <p className="period" data-current={current}>
            {t(period)}
          </p>
          <div>
            <h3>
              {t(title)} {place && <span>{t(place)}</span>}
            </h3>
            {items && (
              <ul className="points">
                {items.map((item) => (
                  <li key={t(item)}>{t(item)}</li>
                ))}
              </ul>
            )}
            {(topics || awards) && (
              <div className="columns">
              {topics?.map((topic) => (
                <div key={t(topic.title)} className="topic">
                  <h4>{t(topic.title)}</h4>
                  <ul className="points">
                    {topic.items.map((item) => (
                      <li key={t(item)}>{t(item)}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {awards && (
                <div className="awards">
                  <h4>{t({ pt: 'Premiações em 2025', en: 'Awards in 2025' })}</h4>
                  {awards.map(({ prizes, project, summary }) => (
                    <div key={project}>
                      <h5>{project}</h5>
                      <ul className="points">
                        {prizes.map((prize) => (
                          <li key={t(prize)}>{t(prize)}</li>
                        ))}
                        <li>{t(summary)}</li>
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
