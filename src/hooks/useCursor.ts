'use client'

import { useEffect, useRef } from 'react'
import { useStore } from '@/lib/store'

export function useCursor() {
  const setCursorHovering = useStore((s) => s.setCursorHovering)
  const pos = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const raf = useRef<number>(0)

  useEffect(() => {
    const dot = document.getElementById('cursor')
    const ring = document.getElementById('cursor-ring')
    if (!dot || !ring) return

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
    }

    const loop = () => {
      current.current.x += (pos.current.x - current.current.x) * 0.12
      current.current.y += (pos.current.y - current.current.y) * 0.12
      dot.style.left = `${pos.current.x}px`
      dot.style.top  = `${pos.current.y}px`
      ring.style.left = `${current.current.x}px`
      ring.style.top  = `${current.current.y}px`
      raf.current = requestAnimationFrame(loop)
    }

    const onEnter = () => {
      setCursorHovering(true)
      dot.classList.add('hovering')
      ring.classList.add('hovering')
    }
    const onLeave = () => {
      setCursorHovering(false)
      dot.classList.remove('hovering')
      ring.classList.remove('hovering')
    }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a,button,[data-hover]').forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    raf.current = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf.current)
      document.removeEventListener('mousemove', onMove)
    }
  }, [setCursorHovering])
}
