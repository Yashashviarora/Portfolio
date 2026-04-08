'use client'

import { useStore } from '@/lib/store'
import { NAV_ITEMS } from '@/data/portfolioData'
import { motion } from 'framer-motion'

export default function Navbar() {
  const { activeSection, setActiveSection } = useStore()

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-40">
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 22 }}
        className="glass rounded-full px-2 py-2 flex items-center gap-1"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              data-hover
              className="relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200"
              style={{ color: isActive ? '#fff' : 'var(--text-muted)' }}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          )
        })}
      </motion.div>
    </nav>
  )
}
