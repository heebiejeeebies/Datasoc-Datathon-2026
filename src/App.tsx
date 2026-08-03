import { MotionConfig } from 'motion/react'
import { AppShell } from './components/layout/AppShell'
import { HeroSection } from './components/sections/HeroSection'
import { DepartmentSection } from './components/sections/DepartmentSection'
import { PipSection } from './components/sections/PipSection'
import { FastTrackSection } from './components/sections/FastTrackSection'
import { AcquisitionSection } from './components/sections/AcquisitionSection'
import { CaseStudiesSection } from './components/sections/CaseStudiesSection'
import { AssumptionsSection } from './components/sections/AssumptionsSection'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppShell>
        <HeroSection />
        <DepartmentSection />
        <PipSection />
        <FastTrackSection />
        <AcquisitionSection />
        <CaseStudiesSection />
        <AssumptionsSection />
      </AppShell>
    </MotionConfig>
  )
}

export default App
