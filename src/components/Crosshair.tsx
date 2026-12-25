import { useEffect, useRef } from 'react'

/** Drafting guides that follow the mouse. CSS hides them on touch screens. */
export function Crosshair() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = (event: PointerEvent) => {
      const element = ref.current
      if (!element || event.pointerType !== 'mouse') return
      element.style.setProperty('--x', `${event.clientX}px`)
      element.style.setProperty('--y', `${event.clientY}px`)
      element.dataset.on = ''
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return <div className="crosshair" ref={ref} aria-hidden="true" />
}
