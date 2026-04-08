'use client'

import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { PROFILE } from '@/data/portfolioData'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] } },
}

export default function HomeSection() {
  const { activeSection, setActiveSection } = useStore()

  return (
    <section
      id="section-home"
      className="absolute inset-0 flex items-center justify-center"
      style={{ display: activeSection === 'home' ? 'flex' : 'none' }}
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="text-center max-w-3xl px-6"
      >
        {/* Badge */}
        <motion.div variants={item} className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-accent3 animate-pulse-slow" />
          <span className="text-xs font-mono tracking-widest" style={{ color: 'var(--text-muted)' }}>
            {PROFILE.certification} · {PROFILE.experience}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1 variants={item} className="text-6xl md:text-8xl font-bold tracking-tight mb-4 leading-none">
          <span className="gradient-text">{PROFILE.name.split(' ')[0]}</span>
          <br />
          <span style={{ color: 'var(--text)' }}>{PROFILE.name.split(' ')[1]}</span>
        </motion.h1>

        {/* Role */}
        <motion.p variants={item} className="text-xl md:text-2xl font-light mb-3" style={{ color: 'var(--text-muted)' }}>
          {PROFILE.role}
        </motion.p>

        {/* Tagline */}
        <motion.p variants={item} className="text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {PROFILE.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex items-center justify-center gap-4 flex-wrap">
          <button
            onClick={() => setActiveSection('projects')}
            data-hover
            className="px-7 py-3 rounded-full text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', boxShadow: '0 0 30px var(--glow)' }}
          >
            View Projects
          </button>
          <button
            onClick={() => setActiveSection('contact')}
            data-hover
            className="px-7 py-3 rounded-full text-sm font-semibold glass transition-all hover:scale-105"
            style={{ color: 'var(--text)' }}
          >
            Get in Touch
          </button>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          variants={item}
          className="mt-16 flex flex-col items-center gap-2"
          style={{ color: 'var(--text-muted)' }}
        >
          <span className="text-xs font-mono tracking-widest">EXPLORE</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8"
            style={{ background: 'linear-gradient(to bottom, var(--accent), transparent)' }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
