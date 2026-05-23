import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Страница не найдена — Пермь Асфальт 59</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center text-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="font-bebas text-[120px] sm:text-[160px] leading-none select-none"
            style={{ color: '#1a1a1a', textShadow: '0 0 80px rgba(245,166,35,0.05)' }}>404</div>
          <h1 className="font-oswald text-3xl font-bold text-white uppercase tracking-tight -mt-6 mb-4">
            Страница не найдена
          </h1>
          <p className="text-[#555] font-dm mb-8 max-w-sm">
            Возможно, страница была удалена или вы перешли по неверной ссылке.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/" className="btn-amber px-8 py-3 rounded text-sm inline-block font-oswald uppercase tracking-wide">
              На главную
            </Link>
            <Link to="/kontakty" className="px-8 py-3 rounded text-sm inline-block font-oswald uppercase tracking-wide glass text-[#888] hover:text-white transition-colors">
              Контакты
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  )
}
