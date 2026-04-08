'use client'

import { useStore } from '@/lib/store'
import { motion } from 'framer-motion'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useStore()

  return (
    <motion.button
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
      onClick={toggleTheme}
      data-hover
      className="fixed top-6 right-6 z-40 w-10 h-10 rounded-full glass flex items-center justify-center text-lg transition-transform hover:scale-110"
      title="Toggle theme"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </motion.button>
  )
}
