import type { ReactNode } from 'react'
import { StickyNav } from './StickyNav'
import { Footer } from './Footer'

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <StickyNav />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
