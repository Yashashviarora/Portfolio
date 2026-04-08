'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'
import { PROJECTS } from '@/data/portfolioData'
import type { ProjectItem } from '@/types'

function ProjectModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative glass-strong rounded-3xl p-8 w-full max-w-2xl max-h-[85vh] overflow-y-auto z-10"
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      >
        <button
          onClick={onClose}
          data-hover
          className="absolute top-5 right-5 w-8 h-8 rounded-full glass flex items-center justify-center text-sm"
          style={{ color: 'var(--text-muted)' }}
        >
          ×
        </button>

        <p className="text-xs font-mono tracking-widest mb-1" style={{ color: project.color }}>
          {project.subtitle}
        </p>
        <h3 className="text-2xl font-bold mb-1" style={{ color: 'var(--text)' }}>{project.title}</h3>
        <p className="text-xs font-mono mb-5" style={{ color: 'var(--text-muted)' }}>{project.period}</p>

        <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span key={t} className="px-3 py-1 rounded-full text-xs font-mono"
              style={{ background: `${project.color}18`, color: project.color, border: `1px solid ${project.color}33` }}>
              {t}
            </span>
          ))}
        </div>

        <div className="space-y-2.5">
          {project.achievements.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex gap-3 text-sm leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="shrink-0 mt-1" style={{ color: project.color }}>▸</span>
              {a}
            </motion.div>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
            style={{ background: `${project.color}22`, color: project.color, border: `1px solid ${project.color}44` }}
          >
            View Demo →
          </a>
        )}
      </motion.div>
    </motion.div>
  )
}

export default function ProjectsSection() {
  const { activeSection } = useStore()
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  return (
    <section
      id="section-projects"
      className="absolute inset-0 flex items-center justify-center"
      style={{ display: activeSection === 'projects' ? 'flex' : 'none' }}
    >
      <div className="w-full max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-mono tracking-widest mb-1 text-center" style={{ color: 'var(--accent)' }}>PORTFOLIO</p>
          <h2 className="text-4xl font-bold text-center mb-8" style={{ color: 'var(--text)' }}>
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {PROJECTS.map((project, i) => (
              <motion.button
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelected(project)}
                data-hover
                className={`glass rounded-3xl p-6 text-left bg-gradient-to-br ${project.gradient} transition-all`}
                style={{ border: `1px solid ${project.color}22` }}
              >
                <div className="w-10 h-10 rounded-2xl mb-4 flex items-center justify-center text-xl"
                  style={{ background: `${project.color}22` }}>
                  {i === 0 ? '🅿' : i === 1 ? '💰' : '🤖'}
                </div>
                <p className="text-xs font-mono mb-1" style={{ color: project.color }}>{project.subtitle}</p>
                <h3 className="font-bold text-base mb-2" style={{ color: 'var(--text)' }}>{project.title}</h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                  {project.description.slice(0, 80)}...
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-mono"
                      style={{ background: `${project.color}15`, color: project.color }}>
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs mt-4 font-medium" style={{ color: project.color }}>
                  Click to explore →
                </p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
