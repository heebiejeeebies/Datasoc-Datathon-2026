import { useEffect, useState } from 'react'

/**
 * Tracks which section's top has most recently crossed `offset` (the line
 * just below the sticky nav) — the standard scrollspy algorithm. An
 * IntersectionObserver with a wide rootMargin band was tried first, but a
 * section scrolled mostly out of view can still register a sliver of
 * overlap, and sorting by boundingClientRect.top picked that stale section
 * instead of the one actually at the top of the viewport.
 */
export function useScrollSpy(ids: string[], offset = 110): string {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
    if (elements.length === 0) return

    let ticking = false
    const update = () => {
      ticking = false
      let current = elements[0].id
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = el.id
        }
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, offset])

  return activeId
}
