import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X } from 'lucide-react'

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

  const onScroll = useCallback(() => {
    setScrolled(window.scrollY > 50)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [onScroll])

  useEffect(() => {
    setOpen(false)
    // Restore scroll when mobile menu closes
  }, [location])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[rgba(10,10,10,0.95)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]' : 'bg-transparent'
        }`}>
        {/* Promo banner */}
        <div className="bg-amber-400 text-black text-center py-1.5 text-xs sm:text-sm font-medium font-oswald tracking-wide">
          🔥 СКИДКА 15% НА АСФАЛЬТИРОВАНИЕ — ЗВОНИТЕ: +7 (999) 126-30-70
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group shrink-0" aria-label="Пермь Асфальт 59 — на главную">
              <div className="w-9 h-9 bg-amber-400 rounded flex items-center justify-center font-bebas text-black text-lg font-bold shadow-md shadow-amber-400/20">
                59
              </div>
              <div className="hidden sm:block">
                <div className="font-oswald text-white text-sm font-semibold uppercase tracking-widest leading-none">
                  ПЕРМЬ АСФАЛЬТ
                </div>
                <div className="text-[10px] text-[#555] tracking-widest uppercase">с 2010 года</div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Основная навигация">
              {NAV.map(item => (
                <Link key={item.to} to={item.to}
                  className={`px-3 py-2 text-sm font-dm transition-colors relative group ${
                    isActive(item.to) ? 'text-amber-400' : 'text-[#ccc] hover:text-white'
                  }`}>
                  {item.label}
                  {isActive(item.to) && (
                    <motion.div layoutId="nav-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-amber-400" />
                  )}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:+79991263070"
                className="flex items-center gap-2 text-amber-400 font-oswald font-semibold text-sm hover:text-white transition-colors">
                <Phone size={16} />+7 (999) 126-30-70
              </a>
              <Link to="/kontakty#zayavka"
                className="btn-amber px-4 py-2 text-sm rounded font-oswald uppercase tracking-wide">
                Заявка
              </Link>
            </div>

            {/* Mobile phone */}
            <a href="tel:+79991263070"
              className="lg:hidden flex items-center gap-1 text-amber-400 text-sm font-oswald mr-2"
              aria-label="Позвонить">
              <Phone size={18} />
            </a>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden text-white p-2 -mr-2"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={open}>
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-xl flex flex-col lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Мобильное меню">
            <div className="flex-1 flex flex-col items-center justify-center">
              <nav className="flex flex-col items-center gap-5" aria-label="Мобильная навигация">
                {NAV.map((item, i) => (
                  <motion.div key={item.to}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}>
                    <Link to={item.to}
                      className={`font-oswald text-3xl font-semibold uppercase tracking-widest ${
                        isActive(item.to) ? 'text-amber-400' : 'text-white hover:text-amber-400'
                      } transition-colors`}>
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="mt-10 flex flex-col items-center gap-4">
                <a href="tel:+79991263070"
                  className="flex items-center gap-3 text-amber-400 font-oswald text-xl">
                  <Phone size={20} />+7 (999) 126-30-70
                </a>
                <Link to="/kontakty#zayavka"
                  className="btn-amber px-8 py-3 rounded text-sm font-oswald uppercase tracking-wide">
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
