import { useState, useEffect } from 'react'
import { Phone, Send, MessageCircle, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FloatingButtons() {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const CONTACTS = [
    { icon: Phone, label: 'Позвонить', href: 'tel:+79991263070', color: '#F0A500', bg: 'rgba(240,165,0,0.12)', border: 'rgba(240,165,0,0.25)' },
    { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/79991263070', color: '#25D366', bg: 'rgba(37,211,102,0.1)', border: 'rgba(37,211,102,0.2)' },
    { icon: Send, label: 'Telegram', href: 'https://t.me/permasfalt', color: '#229ED9', bg: 'rgba(34,158,217,0.1)', border: 'rgba(34,158,217,0.2)' },
  ]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end gap-2 safe-bottom">
          <AnimatePresence>
            {open && CONTACTS.map((c, i) => {
              const Icon = c.icon
              return (
                <motion.a key={i}
                  href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 16, scale: 0.85 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 16, scale: 0.85 }}
                  transition={{ delay: (CONTACTS.length - 1 - i) * 0.05 }}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-2xl backdrop-blur-xl"
                  style={{ background: 'rgba(8,8,8,0.95)', border: `1px solid ${c.border}` }}>
                  <Icon size={16} style={{ color: c.color }} />
                  <span className="font-inter text-xs font-medium" style={{ color: '#B0B0B0' }}>{c.label}</span>
                </motion.a>
              )
            })}
          </AnimatePresence>

          <button
            onClick={() => setOpen(!open)}
            className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300"
            style={{
              background: open ? '#1A1A1A' : 'linear-gradient(135deg, #F0A500, #FF5722)',
              border: open ? '1px solid rgba(255,255,255,0.1)' : 'none',
              boxShadow: open ? 'none' : '0 8px 24px rgba(240,165,0,0.35)',
              color: open ? '#666' : '#000'
            }}>
            <AnimatePresence mode="wait">
              {open
                ? <motion.div key="x" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90 }}><X size={18} /></motion.div>
                : <motion.div key="p" initial={{ rotate: 90 }} animate={{ rotate: 0 }} exit={{ rotate: -90 }}><Phone size={18} /></motion.div>
              }
            </AnimatePresence>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
