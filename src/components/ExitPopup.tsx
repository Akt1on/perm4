import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Gift } from 'lucide-react'
import LeadForm from './LeadForm'

export default function ExitPopup() {
  const [show, setShow] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  const handleMouseLeave = useCallback((e: MouseEvent) => {
    if (dismissed) return
    if (e.clientY <= 5) {
      setShow(true)
      setDismissed(true)
    }
  }, [dismissed])

  useEffect(() => {
    // Check if already shown this session
    if (sessionStorage.getItem('exitPopupShown')) return

    const timer = setTimeout(() => {
      document.addEventListener('mouseleave', handleMouseLeave)
    }, 15000) // Show intent after 15s

    return () => {
      clearTimeout(timer)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [handleMouseLeave])

  const close = () => {
    setShow(false)
    sessionStorage.setItem('exitPopupShown', '1')
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
          style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(6px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) close() }}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="w-full max-w-md p-8 rounded-2xl glass relative"
            style={{ border: '1px solid rgba(245,166,35,0.2)' }}>
            <button
              onClick={close}
              className="absolute top-4 right-4 text-[#444] hover:text-white transition-colors p-1"
              aria-label="Закрыть">
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center">
                <Gift size={20} className="text-amber-400" />
              </div>
              <div>
                <p className="text-amber-400 text-xs font-oswald uppercase tracking-widest">Подождите!</p>
                <h2 className="font-oswald text-xl font-bold text-white uppercase tracking-tight">
                  Скидка 10% для вас
                </h2>
              </div>
            </div>

            <p className="text-[#888] text-sm font-dm mb-6 leading-relaxed">
              Оставьте заявку прямо сейчас и получите скидку 10% на асфальтирование. Предложение действует до конца дня.
            </p>

            <LeadForm compact source="Exit Popup" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
