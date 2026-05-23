import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Layout from '../components/Layout'
import SEO, { BreadcrumbSchema } from '../components/SEO'
import { Link } from 'react-router-dom'

const CATS = ['Все', 'Асфальт', 'Плитка', 'Демонтаж', 'Спецтехника']

const PORTFOLIO = [
  { id: 1, title: 'Парковка ТЦ «Колизей»', cat: 'Асфальт', year: '2024', area: '2400 м²', color: '#1a1a2e' },
  { id: 2, title: 'Двор жилого комплекса', cat: 'Плитка', year: '2024', area: '850 м²', color: '#16213e' },
  { id: 3, title: 'Промзона завода', cat: 'Асфальт', year: '2023', area: '5200 м²', color: '#0f3460' },
  { id: 4, title: 'Пешеходная зона', cat: 'Плитка', year: '2024', area: '1100 м²', color: '#533483' },
  { id: 5, title: 'Демонтаж старого асфальта', cat: 'Демонтаж', year: '2023', area: '3000 м²', color: '#2d4739' },
  { id: 6, title: 'Дорога на предприятии', cat: 'Асфальт', year: '2025', area: '1800 м²', color: '#1a1a2e' },
  { id: 7, title: 'Укладка плитки у офиса', cat: 'Плитка', year: '2025', area: '400 м²', color: '#16213e' },
  { id: 8, title: 'Работа асфальтоукладчика', cat: 'Спецтехника', year: '2024', area: null, color: '#0f3460' },
  { id: 9, title: 'Ямочный ремонт дороги', cat: 'Асфальт', year: '2025', area: '650 м²', color: '#533483' },
]

export default function Portfolio() {
  const [cat, setCat] = useState('Все')
  const filtered = cat === 'Все' ? PORTFOLIO : PORTFOLIO.filter(p => p.cat === cat)

  return (
    <Layout>
      <SEO
        title="Портфолио — выполненные объекты асфальтирования | Пермь Асфальт 59"
        description="Портфолио компании Пермь Асфальт 59. Более 500 выполненных объектов по асфальтированию и благоустройству в Перми: парковки, дворы, промзоны, дороги."
        canonical="/obekty"
        keywords="портфолио асфальтирование Пермь, объекты асфальт Пермь, примеры работ асфальтирование"
        schema={BreadcrumbSchema([{ name: 'Главная', url: '/' }, { name: 'Объекты', url: '/obekty' }])}
      />
      <div className="pt-28 pb-16 sm:pb-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 mb-8 text-sm text-[#555] font-dm" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-amber-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-[#888]">Объекты</span>
          </nav>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">500+ объектов</p>
            <h1 className="font-oswald text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Наши работы</h1>
            <p className="text-[#888] mt-4 max-w-xl font-dm">Реализованные проекты по асфальтированию, укладке плитки и благоустройству в Перми и крае.</p>
          </motion.div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Фильтр объектов">
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`px-5 py-2 rounded-full text-sm font-oswald uppercase tracking-wide transition-all ${
                  cat === c ? 'bg-amber-400 text-black' : 'glass text-[#888] hover:text-white'
                }`}>{c}</button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            <AnimatePresence>
              {filtered.map(p => (
                <motion.article key={p.id} layout
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  className="break-inside-avoid group relative rounded-xl overflow-hidden cursor-pointer"
                  style={{ height: `${200 + (p.id % 3) * 80}px`, background: p.color }}>
                  <div className="absolute inset-0 flex items-end p-5 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div>
                      <div className="text-white font-oswald font-semibold uppercase tracking-wide text-sm">{p.title}</div>
                      <div className="text-amber-400 text-xs font-dm">{p.year}{p.area && ` · ${p.area}`}</div>
                    </div>
                  </div>
                  <div className="w-full h-full shimmer opacity-30" />
                  <div className="absolute top-3 right-3 px-2 py-1 rounded text-xs font-dm text-white/70"
                    style={{ background: 'rgba(0,0,0,0.5)' }}>{p.cat}</div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </Layout>
  )
}
