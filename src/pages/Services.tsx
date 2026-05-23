import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Layout from '../components/Layout'
import { SERVICES } from '../data/services'
import SEO, { BreadcrumbSchema } from '../components/SEO'

const schema = [
  BreadcrumbSchema([
    { name: 'Главная', url: '/' },
    { name: 'Услуги', url: '/uslugi' },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Услуги асфальтирования в Перми",
    "itemListElement": SERVICES.map((s, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": s.title,
      "url": `https://permasfalt.ru/uslugi/${s.slug}`
    }))
  }
]

export default function Services() {
  return (
    <Layout>
      <SEO
        title="Услуги асфальтирования в Перми — Пермь Асфальт 59"
        description="Полный перечень услуг по асфальтированию и благоустройству в Перми. Асфальт от 300 ₽/м², тротуарная плитка, ямочный ремонт, демонтаж, земляные работы. Гарантия 3 года."
        canonical="/uslugi"
        keywords="услуги асфальтирования Пермь, укладка асфальта, тротуарная плитка, ямочный ремонт, земляные работы Пермь"
        schema={schema}
      />

      <div className="pt-28 pb-16 sm:pb-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-8 text-sm text-[#555] font-dm" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-amber-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-[#888]">Услуги</span>
          </nav>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14">
            <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">Что мы делаем</p>
            <h1 className="font-oswald text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Все услуги</h1>
            <p className="text-[#888] mt-4 max-w-xl font-dm">
              Полный комплекс работ по асфальтированию, благоустройству и земляным работам в Перми и регионе. Гарантия 3 года на все виды работ.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s, i) => (
              <motion.article key={s.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -6 }}
                className="group">
                <Link to={`/uslugi/${s.slug}`}
                  className="flex flex-col h-full p-7 rounded-xl glass hover:border-amber-400/30 transition-all duration-300 relative overflow-hidden">
                  <div className="text-4xl mb-5" aria-hidden="true">{s.icon}</div>
                  <h2 className="font-oswald text-xl font-bold text-white uppercase tracking-wide mb-3 group-hover:text-amber-400 transition-colors">
                    {s.title}
                  </h2>
                  <p className="text-[#666] text-sm font-dm leading-relaxed flex-1 mb-5">
                    {s.description.slice(0, 100)}...
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-amber-400 font-bebas text-xl">{s.price}</span>
                    <span className="flex items-center gap-1 text-[#555] text-sm group-hover:text-amber-400 transition-colors font-dm">
                      Подробнее <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </Link>
              </motion.article>
            ))}
          </div>

          {/* SEO text */}
          <div className="mt-16 p-8 rounded-2xl glass">
            <h2 className="font-oswald text-xl font-bold text-white uppercase tracking-wide mb-4">
              Профессиональное асфальтирование в Перми
            </h2>
            <p className="text-[#666] text-sm font-dm leading-relaxed">
              Компания «Пермь Асфальт 59» предоставляет полный комплекс услуг по укладке и ремонту дорожных покрытий в Перми с 2010 года. Наш парк техники включает асфальтоукладчики Vögele, катки Wirtgen и экскаваторы JCB. Работаем без субподрядчиков, что гарантирует качество и соблюдение сроков. Выезд замерщика и составление сметы — бесплатно.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}
