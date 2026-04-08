'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import type { SectionId } from '@/types'

export function useSectionTransition(activeSection: SectionId) {
  const prevSection = useRef<SectionId | null>(null)

  useEffect(() => {
    if (prevSection.current === activeSection) return

    const outEl = prevSection.current
      ? document.getElementById(`section-${prevSection.current}`)
      : null
    const inEl = document.getElementById(`section-${activeSection}`)

    if (outEl) {
      gsap.to(outEl, {
        opacity: 0,
        y: -30,
        scale: 0.97,
        duration: 0.4,
        ease: 'power2.in',
        onComplete: () => { outEl.style.display = 'none' },
      })
    }

    if (inEl) {
      inEl.style.display = 'flex'
      gsap.fromTo(
        inEl,
        { opacity: 0, y: 40, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out', delay: outEl ? 0.25 : 0 }
      )
    }

    prevSection.current = activeSection
  }, [activeSection])
}
