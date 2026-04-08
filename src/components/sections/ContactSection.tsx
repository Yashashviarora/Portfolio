'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { CONTACTS, PROFILE } from '@/data/portfolioData'

export default function ContactSection() {
  const { activeSection } = useStore()
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard.writeText(value)
    setCopied(label)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section
      id="section-contact"
      className="absolute inset-0 flex items-center justify-center"
      style={{ display: activeSection === 'contact' ? 'flex' : 'none' }}
    >
      <div className="w-full max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-mono tracking-widest mb-1" style={{ color: 'var(--accent)' }}>LET'S CONNECT</p>
          <h2 className="text-4xl font-bold" style={{ color: 'var(--text)' }}>
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}>
            Open to full-time roles, freelance projects, and collaborations.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {CONTACTS.map((contact, i) => (
            <motion.div
              key={contact.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              {contact.link ? (
                <a
                  href={contact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover
                  className="glass rounded-2xl p-5 flex items-center gap-4 transition-all hover:scale-[1.02] block"
                  style={{ border: `1px solid ${contact.color}22` }}
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ background: `${contact.color}18` }}>
                    {contact.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono mb-0.5" style={{ color: contact.color }}>{contact.label}</p>
                    <p className="text-sm font-medium truncate" style={{ color: 'var(--text)' }}>{contact.value}</p>
                  </div>
                  <span className="ml-auto text-xs shrink-0" style={{ color: 'var(--text-muted)' }}>↗</span>
                </a>
              ) : (
                <button
                  onClick={() => handleCopy(contact.value, contact.label)}
                  data-hover
                  className="glass rounded-2xl p-5 flex items-center gap-4 w-full text-left transition-all hover:scale-[1.02]"
                  style={{ border: `1px solid ${contact.color}22` }}
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ background: `${contact.color}18` }}>
                    {contact.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono mb-0.5" style={{ color: contact.color }}>{contact.label}</p>
                    <p className="text-sm font-medium truncate" style={{ color: 'var(--text)' }}>{contact.value}</p>
                  </div>
                  <span className="ml-auto text-xs shrink-0" style={{ color: copied === contact.label ? '#34d399' : 'var(--text-muted)' }}>
                    {copied === contact.label ? '✓' : '⎘'}
                  </span>
                </button>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <a
            href="mailto:yashashviarora11@gmail.com"
            data-hover
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', boxShadow: '0 0 30px var(--glow)' }}
          >
            Send me an email ✉
          </a>
        </motion.div>
      </div>
    </section>
  )
}
