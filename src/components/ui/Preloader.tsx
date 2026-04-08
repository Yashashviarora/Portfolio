'use client'

import { useStore } from '@/lib/store'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader() {
  const { isLoaded, loadProgress } = useStore()

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: 'var(--bg)' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold tracking-tight gradient-text mb-2">
              YASHASHVI ARORA
            </h1>
            <p className="text-sm tracking-[0.3em] uppercase" style={{ color: 'var(--text-muted)' }}>
              Full Stack Developer
            </p>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-80 h-px mt-12 relative overflow-hidden"
            style={{ background: 'var(--border)' }}
          >
            <motion.div
              className="absolute inset-0 origin-left"
              style={{
                background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
                scaleX: loadProgress / 100,
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          <motion.p
            className="mt-4 text-xs font-mono tracking-widest"
            style={{ color: 'var(--text-muted)' }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {Math.round(loadProgress)}%
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
