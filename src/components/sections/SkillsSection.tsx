'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'
import { SKILLS } from '@/data/portfolioData'

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Language', 'Database', 'DevOps', 'AI/Vision']

export default function SkillsSection() {
  const { activeSection } = useStore()
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<string | null>(null)

  const filtered = filter === 'All' ? SKILLS : SKILLS.filter((s) => s.category === filter)
  const selectedSkill = SKILLS.find((s) => s.name === selected)

  return (
    <section
      id="section-skills"
      className="absolute inset-0 flex items-center justify-center"
      style={{ display: activeSection === 'skills' ? 'flex' : 'none' }}
    >
      <div className="w-full max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-mono tracking-widest mb-1 text-center" style={{ color: 'var(--accent)' }}>TECH ARSENAL</p>
          <h2 className="text-4xl font-bold text-center mb-6" style={{ color: 'var(--text)' }}>
            Skills & <span className="gradient-text">Expertise</span>
          </h2>

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                data-hover
                className="px-3 py-1 rounded-full text-xs font-mono transition-all"
                style={{
                  background: filter === cat ? 'var(--accent)' : 'transparent',
                  color: filter === cat ? '#fff' : 'var(--text-muted)',
                  border: `1px solid ${filter === cat ? 'var(--accent)' : 'var(--border)'}`,
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Skill grid */}
          <motion.div layout className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((skill) => (
                <motion.button
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelected(selected === skill.name ? null : skill.name)}
                  data-hover
                  className="glass rounded-2xl p-3 flex flex-col items-center gap-2 transition-all"
                  style={{
                    border: selected === skill.name ? `1px solid ${skill.color}` : '1px solid var(--border)',
                    boxShadow: selected === skill.name ? `0 0 20px ${skill.color}33` : 'none',
                  }}
                >
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="text-[10px] font-medium text-center leading-tight" style={{ color: 'var(--text)' }}>
                    {skill.name}
                  </span>
                  <div className="w-full h-0.5 rounded-full" style={{ background: 'var(--border)' }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: skill.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                    />
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      {/* Detail popup */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 glass-strong rounded-2xl px-6 py-4 flex items-center gap-5 min-w-72"
          >
            <span className="text-3xl">{selectedSkill.icon}</span>
            <div className="flex-1">
              <p className="font-semibold" style={{ color: 'var(--text)' }}>{selectedSkill.name}</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{selectedSkill.category} · {selectedSkill.level}% proficiency</p>
              <div className="mt-2 h-1.5 rounded-full" style={{ background: 'var(--border)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: selectedSkill.color, width: `${selectedSkill.level}%` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${selectedSkill.level}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
            </div>
            <button onClick={() => setSelected(null)} data-hover className="text-lg" style={{ color: 'var(--text-muted)' }}>×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
