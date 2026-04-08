'use client'

import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { PROFILE } from '@/data/portfolioData'

const stats = [
  { label: 'Experience', value: '1+ yr' },
  { label: 'Projects',   value: '3+' },
  { label: 'Tech Stack', value: '12+' },
  { label: 'Rank',       value: '#6' },
]

export default function AboutSection() {
  const { activeSection } = useStore()

  return (
    <section
      id="section-about"
      className="absolute inset-0 flex items-center justify-center"
      style={{ display: activeSection === 'about' ? 'flex' : 'none' }}
    >
      <div className="w-full max-w-4xl px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* Left — avatar / visual */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="flex justify-center"
        >
          <div className="relative">
            <div
              className="w-56 h-56 rounded-3xl glass flex items-center justify-center text-8xl animate-float"
              style={{ boxShadow: '0 0 60px var(--glow)' }}
            >
              👨‍💻
            </div>
            <div className="absolute -bottom-3 -right-3 glass rounded-2xl px-4 py-2 text-xs font-mono" style={{ color: 'var(--accent)' }}>
              RHCSA Certified
            </div>
          </div>
        </motion.div>

        {/* Right — text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
          className="space-y-5"
        >
          <div>
            <p className="text-xs font-mono tracking-widest mb-2" style={{ color: 'var(--accent)' }}>ABOUT ME</p>
            <h2 className="text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
              Building things<br />
              <span className="gradient-text">that matter</span>
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Full Stack Developer with 1+ year of professional experience building production-grade web applications.
              Passionate about clean architecture, scalable systems, and immersive user experiences.
            </p>
          </div>

          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {PROFILE.education}. RHCSA Certified Linux administrator. Ranked 6th nationally in E-Yantra Robotics at IIT Bombay.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3 pt-2">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-3 text-center">
                <p className="text-xl font-bold gradient-text">{s.value}</p>
                <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
