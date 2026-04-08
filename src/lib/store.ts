import { create } from 'zustand'
import type { SectionId } from '@/types'

interface Store {
  // Navigation
  activeSection: SectionId
  setActiveSection: (s: SectionId) => void
  previousSection: SectionId | null

  // Panel / detail view
  expandedItem: string | null
  setExpandedItem: (id: string | null) => void

  // Theme
  theme: 'dark' | 'light'
  toggleTheme: () => void

  // Loading
  isLoaded: boolean
  loadProgress: number
  setLoaded: (v: boolean) => void
  setLoadProgress: (v: number) => void

  // Cursor
  cursorHovering: boolean
  setCursorHovering: (v: boolean) => void

  // Transition
  isTransitioning: boolean
  setTransitioning: (v: boolean) => void
}

export const useStore = create<Store>((set, get) => ({
  activeSection: 'home',
  previousSection: null,
  setActiveSection: (s) => {
    if (s === get().activeSection || get().isTransitioning) return
    set({ previousSection: get().activeSection, activeSection: s, isTransitioning: true })
    setTimeout(() => set({ isTransitioning: false }), 900)
  },

  expandedItem: null,
  setExpandedItem: (id) => set({ expandedItem: id }),

  theme: 'dark',
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    set({ theme: next })
    document.documentElement.setAttribute('data-theme', next)
  },

  isLoaded: false,
  loadProgress: 0,
  setLoaded: (v) => set({ isLoaded: v }),
  setLoadProgress: (v) => set({ loadProgress: v }),

  cursorHovering: false,
  setCursorHovering: (v) => set({ cursorHovering: v }),

  isTransitioning: false,
  setTransitioning: (v) => set({ isTransitioning: v }),
}))
