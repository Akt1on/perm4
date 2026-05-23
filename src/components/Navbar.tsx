import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X, ChevronRight } from 'lucide-react'

const NAV = [
  { label: 'Главная', to: '/' },
  { label: 'Услуги', to: '/uslugi' },
  { label: 'Цены', to: '/ceny' },
  { label: 'Объекты', to: '/obekty' },
  { label: 'О нас', to: '/o-nas' },
  { label: 'Отзывы', to: '/otzyvy' },
  { label: 'Контакты', to: '/kontakty' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const onScroll = useCallback(() => setScrolled(window.scrollY > 60), [])
  useEffect(() => { window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll) }, [onScroll])
  useEffect(() => { setOpen(false) }, [location])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])

  const isActive = (to: string) => to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  return (
    <>
      <header role="banner" className="fixed top-0 left-0 right-0 z-50" style={{ transition: 'all 0.3s' }}>
        {/* Promo strip */}
        <div style={{
          background: 'linear-gradient(90deg, #F0A500 0%, #FFB627 50%, #F0A500 100%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 4s linear infinite',
          color: '#000',
          textAlign: 'center',
          padding: '7px 16px',
          fontSize: 12,
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          🔥 СКИДКА 15% НА АСФАЛЬТИРОВАНИЕ · ЗВОНИТЕ: +7 (999) 126-30-70
        </div>

        {/* Main header */}
        <div style={{
          background: scrolled ? 'rgba(8,8,8,0.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
          transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">

              {/* Logo */}
              <Link to="/" className="flex items-center gap-3 group shrink-0" aria-label="Пермь Асфальт 59">
                <div className="relative">
                  <div className="w-9 h-9 bg-amber-400 rounded-lg flex items-center justify-center font-bebas text-black text-lg font-bold"
                    style={{ boxShadow: '0 4px 16px rgba(240,165,0,0.25)' }}>59</div>
                  <div className="absolute -inset-1 rounded-xl bg-amber-400/20 opacity-0 group-hover:opacity-100 transition-opacity" style={{ filter: 'blur(6px)' }} />
                </div>
                <div className="hidden sm:block">
                  <div className="font-oswald text-white text-sm font-semibold uppercase tracking-widest leading-none">Пермь Асфальт</div>
                  <div className="font-inter text-xs mt-0.5" style={{ color: '#3A3A3A', letterSpacing: '0.2em' }}>с 2010 года</div>
                </div>
              </Link>

              {/* Desktop nav */}
              <nav className="hidden lg:flex items-center gap-0.5" role="navigation" aria-label="Основная навигация">
                {NAV.map(item => (
                  <Link key={item.to} to={item.to}
                    className="relative px-3.5 py-2 text-sm font-inter transition-colors group"
                    style={{ color: isActive(item.to) ? '#F0A500' : '#888', fontWeight: isActive(item.to) ? 500 : 400 }}>
                    <span className="relative z-10 transition-colors group-hover:text-white"
                      style={{ color: isActive(item.to) ? '#F0A500' : undefined }}>{item.label}</span>
                    {isActive(item.to) && (
                      <motion.div layoutId="nav-active"
                        className="absolute bottom-0.5 left-3 right-3 h-px rounded-full"
                        style={{ background: '#F0A500' }} />
                    )}
                  </Link>
                ))}
              </nav>

              {/* Desktop CTA */}
              <div className="hidden lg:flex items-center gap-4">
                <a href="tel:+79991263070"
                  className="flex items-center gap-2 font-inter text-sm font-medium transition-colors hover:text-white"
                  style={{ color: '#888', fontSize: 13 }}>
                  <div className="w-7 h-7 rounded-full glass flex items-center justify-center">
                    <Phone size={13} style={{ color: '#F0A500' }} />
                  </div>
                  +7 (999) 126-30-70
                </a>
                <Link to="/kontakty#zayavka"
                  className="btn-primary rounded-lg font-inter text-xs"
                  style={{ padding: '9px 18px', letterSpacing: '0.06em' }}>
                  Заявка
                </Link>
              </div>

              {/* Mobile phone */}
              <a href="tel:+79991263070" className="lg:hidden w-9 h-9 glass rounded-lg flex items-center justify-center mr-2" aria-label="Позвонить">
                <Phone size={16} style={{ color: '#F0A500' }} />
              </a>

              {/* Burger */}
              <button className="lg:hidden w-9 h-9 glass rounded-lg flex items-center justify-center text-white"
                onClick={() => setOpen(!open)} aria-label={open ? 'Закрыть' : 'Меню'} aria-expanded={open}>
                <AnimatePresence mode="wait">
                  {open
                    ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X size={18} /></motion.div>
                    : <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Menu size={18} /></motion.div>
                  }
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col"
            style={{ background: 'rgba(6,6,6,0.99)', backdropFilter: 'blur(24px)' }}
            role="dialog" aria-modal="true">

            {/* Close area top */}
            <div className="h-[72px]" />

            <div className="flex-1 flex flex-col justify-center px-8">
              <nav className="space-y-1">
                {NAV.map((item, i) => (
                  <motion.div key={item.to}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.055, ease: [0.16,1,0.3,1] }}>
                    <Link to={item.to}
                      className="flex items-center justify-between py-4 group transition-colors"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', color: isActive(item.to) ? '#F0A500' : '#888' }}>
                      <span className="font-oswald text-2xl uppercase tracking-wide group-hover:text-white transition-colors">
                        {item.label}
                      </span>
                      <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: '#F0A500' }} />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}
                className="mt-10 space-y-3">
                <a href="tel:+79991263070"
                  className="flex items-center gap-3 font-inter text-lg" style={{ color: '#F0A500' }}>
                  <div className="w-10 h-10 glass-gold rounded-xl flex items-center justify-center"><Phone size={18} /></div>
                  +7 (999) 126-30-70
                </a>
                <Link to="/kontakty#zayavka"
                  className="btn-primary w-full rounded-xl py-4 text-sm">
                  Оставить заявку
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
