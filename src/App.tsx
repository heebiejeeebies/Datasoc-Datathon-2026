import { MotionConfig } from 'motion/react'
import { AppShell } from './components/layout/AppShell'
import { HeroSection } from './components/sections/HeroSection'
import { DepartmentSection } from './components/sections/DepartmentSection'
import { PipSection } from './components/sections/PipSection'
import { LaunchpadSection } from './components/sections/LaunchpadSection'
import { CaseStudiesSection } from './components/sections/CaseStudiesSection'
import { AssumptionsSection } from './components/sections/AssumptionsSection'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppShell>
        <HeroSection />
        <DepartmentSection />
        <PipSection />
        <LaunchpadSection />
        <CaseStudiesSection />
        <AssumptionsSection />
      </AppShell>
    </MotionConfig>
  )
}

export default App
