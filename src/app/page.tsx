'use client'

import { useEffect } from 'react'
import { useStore } from '@/lib/store'
import { useCursor } from '@/hooks/useCursor'
import { useSectionTransition } from '@/hooks/useSectionTransition'
import Preloader from '@/components/ui/Preloader'
import Navbar from '@/components/ui/Navbar'
import ThemeToggle from '@/components/ui/ThemeToggle'
import HomeSection from '@/components/sections/HomeSection'
import AboutSection from '@/components/sections/AboutSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ContactSection from '@/components/sections/ContactSection'
import Background3D from '@/components/3d/Background3D'

export default function HomePage() {
  const { isLoaded, activeSection, setLoaded, setLoadProgress } = useStore()

  useCursor()
  useSectionTransition(activeSection)

  // Simulate load
  useEffect(() => {
    let p = 0
    const t = setInterval(() => {
      p += Math.random() * 18 + 8
      if (p >= 100) {
        p = 100
        clearInterval(t)
        setLoadProgress(100)
        setTimeout(() => setLoaded(true), 500)
      } else {
        setLoadProgress(p)
      }
    }, 120)
    return () => clearInterval(t)
  }, [setLoaded, setLoadProgress])

  return (
    <>
      {/* Custom cursor */}
      <div id="cursor" />
      <div id="cursor-ring" />

      <Preloader />

      {isLoaded && (
        <main className="fixed inset-0 overflow-hidden">
          {/* Ambient 3D background */}
          <Background3D />

          {/* UI Layer */}
          <div className="relative z-10 w-full h-full">
            <Navbar />
            <ThemeToggle />

            {/* Sections */}
            <div className="absolute inset-0 flex items-center justify-center">
              <HomeSection />
              <AboutSection />
              <SkillsSection />
              <ExperienceSection />
              <ProjectsSection />
              <ContactSection />
            </div>
          </div>
        </main>
      )}
    </>
  )
}
