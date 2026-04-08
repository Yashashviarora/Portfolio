'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'
import { EXPERIENCE } from '@/data/portfolioData'

export default function ExperienceSection() {
  const { activeSection } = useStore()
  const [expanded, setExpanded] = useState<number | null>(0)

  return (
    <section
      id="section-experience"
      className="absolute inset-0 flex items-center justify-center"
      style={{ display: activeSection === 'experience' ? 'flex' : 'none' }}
    >
      <div className="w-full max-w-2xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-mono tracking-widest mb-1 text-center" style={{ color: 'var(--accent)' }}>JOURNEY</p>
          <h2 className="text-4xl font-bold text-center mb-8" style={{ color: 'var(--text)' }}>
            <span className="gradient-text">Experience</span>
          </h2>

          <div className="space-y-3">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <button
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  data-hover
                  className="w-full glass rounded-2xl p-5 text-left transition-all hover:scale-[1.01]"
                  style={{
                    border: expanded === i ? `1px solid ${exp.color}44` : '1px solid var(--border)',
                    boxShadow: expanded === i ? `0 0 30px ${exp.color}22` : 'none',
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0 mt-1" style={{ background: exp.color, boxShadow: `0 0 8px ${exp.color}` }} />
                      <div>
                        <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{exp.role}</p>
                        <p className="text-xs mt-0.5" style={{ color: exp.color }}>{exp.company}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{exp.period}</span>
                      <motion.span
                        animate={{ rotate: expanded === i ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ color: 'var(--text-muted)' }}
                        className="text-xs"
                      >
                        ▾
                      </motion.span>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expanded === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm mt-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {exp.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-0.5 rounded-full text-xs font-mono"
                              style={{ background: `${exp.color}18`, color: exp.color, border: `1px solid ${exp.color}33` }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
