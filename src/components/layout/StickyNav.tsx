import { motion } from 'motion/react'
import { useScrollSpy } from '../../lib/useScrollSpy'
import { springSmooth } from '../../design/tokens'

const sections = [
  { id: 'hero', label: 'Overview' },
  { id: 'departments', label: 'Departments' },
  { id: 'pip', label: 'PIP' },
  { id: 'fast-track', label: 'Fast-Track' },
  { id: 'acquisition', label: 'Acquisition' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'assumptions', label: 'Assumptions' },
]

export function StickyNav() {
  const activeId = useScrollSpy(sections.map((s) => s.id))

  const handleClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="sticky top-4 z-40 mx-auto mb-8 w-fit max-w-full px-4">
      <nav className="clay-raised flex max-w-full gap-1 overflow-x-auto rounded-clay-pill p-1.5" aria-label="Section navigation">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={handleClick(s.id)}
            className="relative shrink-0 rounded-clay-pill px-3.5 py-2 text-sm font-medium whitespace-nowrap"
          >
            {activeId === s.id && (
              <motion.span
                layoutId="nav-active-pill"
                className="clay-sunken absolute inset-0 rounded-clay-pill"
                transition={springSmooth}
              />
            )}
            <span
              className={`relative z-10 ${activeId === s.id ? 'text-[var(--color-ink)]' : 'text-[var(--color-ink-muted)]'}`}
            >
              {s.label}
            </span>
          </a>
        ))}
      </nav>
    </div>
  )
}
