import { useCallback, useEffect, useReducer } from 'react'

const WORKERS = 3
const VISIBLE_ITEMS = 12

type State = { next: number; buffer: number[]; workers: (number | null)[]; done: number }
type Action = { type: 'push'; count: number } | { type: 'finish'; worker: number }

const initial: State = { next: 1, buffer: [], workers: Array(WORKERS).fill(null), done: 0 }

function reducer(state: State, action: Action): State {
  const buffer = [...state.buffer]
  const workers = [...state.workers]
  let { next, done } = state

  if (action.type === 'push') {
    for (let i = 0; i < action.count; i++) buffer.push(next++)
  } else {
    workers[action.worker] = null
    done++
  }
  // The dispatcher: every idle worker takes the oldest waiting item.
  for (let i = 0; i < workers.length; i++) {
    if (workers[i] === null) workers[i] = buffer.shift() ?? null
  }
  return { next, buffer, workers, done }
}

type WorkerProps = { index: number; job: number | null; onFinish: (worker: number) => void }

function Worker({ index, job, onFinish }: WorkerProps) {
  // Workers have different speeds, so they do not finish in lockstep.
  const duration = 1100 + index * 350

  useEffect(() => {
    if (job === null) return
    const timer = setTimeout(() => onFinish(index), duration)
    return () => clearTimeout(timer)
  }, [job, index, duration, onFinish])

  return (
    <div className="node worker" data-busy={job !== null || undefined}>
      <strong>worker {index + 1}</strong>
      <span>{job === null ? 'livre' : `item ${job}`}</span>
      {job !== null && <i key={job} style={{ animationDuration: `${duration}ms` }} />}
    </div>
  )
}

export function GardenFigure() {
  const [state, dispatch] = useReducer(reducer, initial)
  const finish = useCallback((worker: number) => dispatch({ type: 'finish', worker }), [])
  const hidden = state.buffer.length - VISIBLE_ITEMS

  return (
    <figure className="sheet figure">
      <span className="stamp figure-stamp">Pode clicar</span>
      <figcaption className="figure-head">
        <span>Fig. 1: garden</span>
        <span>Worker pool em Go</span>
      </figcaption>

      <div className="figure-actions">
        <button className="button button-solid" type="button" onClick={() => dispatch({ type: 'push', count: 1 })}>
          Push(item)
        </button>
        <button className="button" type="button" onClick={() => dispatch({ type: 'push', count: 10 })}>
          Push de 10 itens
        </button>
      </div>
      <div className="wire" />

      <div className="node buffer">
        <strong>buffer []T</strong>
        <div className="slots" role="img" aria-label={`${state.buffer.length} itens na fila`}>
          {Array.from({ length: VISIBLE_ITEMS }, (_, i) => (
            <b key={i} data-full={i < state.buffer.length || undefined} />
          ))}
          <span>{hidden > 0 ? `+${hidden}` : ''}</span>
        </div>
      </div>
      <div className="wire" />
      <div className="fan" />

      <div className="workers">
        {state.workers.map((job, index) => (
          <Worker key={index} index={index} job={job} onFinish={finish} />
        ))}
      </div>

      <p className="figure-note">
        Push nunca bloqueia: o buffer absorve a rajada e os três workers seguem no próprio ritmo.
      </p>
      <p className="figure-foot">
        <span>Itens processados: {state.done}</span>
        <span>Simulação no navegador</span>
      </p>
    </figure>
  )
}
