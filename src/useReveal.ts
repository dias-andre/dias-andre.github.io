import { useEffect } from 'react'

const targets = '.section-head, .about, .journey > li, .stack, .project, .contacts'

/**
 * Fades blocks in as they are scrolled to. Only blocks still below the screen are
 * hidden, so the prerendered page stays complete without JavaScript.
 */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          target.setAttribute('data-reveal', 'in')
          observer.unobserve(target)
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )

    const below = [...document.querySelectorAll(targets)].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    )
    for (const element of below) {
      element.setAttribute('data-reveal', 'wait')
      observer.observe(element)
    }

    return () => {
      observer.disconnect()
      for (const element of below) element.removeAttribute('data-reveal')
    }
  }, [])
}
