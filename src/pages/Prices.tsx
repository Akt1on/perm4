import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import LeadForm from '../components/LeadForm'
import { SERVICES } from '../data/services'
import SEO, { BreadcrumbSchema } from '../components/SEO'
import { Link } from 'react-router-dom'

const PRICE_TABLE = [
  { cat: 'Асфальтирование', rows: [
    ['Асфальт горячий (площадь до 500 м²)', '350–420 ₽/м²'],
    ['Асфальт горячий (площадь от 500 м²)', '300–350 ₽/м²'],
    ['Ямочный ремонт асфальта', 'от 450 ₽/м²'],
    ['Срочный ямочный ремонт', 'от 600 ₽/м²'],
    ['Асфальтирование с демонтажем', 'от 500 ₽/м²'],
  ]},
  { cat: 'Тротуарная плитка', rows: [
    ['Плитка вибропрессованная', 'от 450 ₽/м²'],
    ['Брусчатка гранитная', 'от 1200 ₽/м²'],
    ['Снятие старой плитки', 'от 150 ₽/м²'],
    ['Установка бордюра', 'от 300 ₽/пм'],
  ]},
  { cat: 'Земляные работы', rows: [
    ['Планировка территории', 'от 80 ₽/м²'],
    ['Разработка грунта', 'от 120 ₽/м³'],
    ['Вывоз грунта', 'от 800 ₽/рейс'],
    ['Устройство щебёночного основания', 'от 180 ₽/м²'],
  ]},
  { cat: 'Аренда техники', rows: [
    ['Асфальтоукладчик Vögele', 'от 8 000 ₽/час'],
    ['Каток BOMAG', 'от 3 500 ₽/час'],
    ['Экскаватор JCB', 'от 3 000 ₽/час'],
    ['Самосвал 20 т', 'от 2 500 ₽/час'],
  ]},
]

const priceSchema = {
  "@context": "https://schema.org",
  "@type": "PriceSpecification",
  "name": "Цены на асфальтирование в Перми 2025",
  "priceCurrency": "RUB",
  "description": "Актуальные цены на асфальтирование и благоустройство",
  "url": "https://permasfalt.ru/ceny"
}

export default function Prices() {
  return (
    <Layout>
      <SEO
        title="Цены на асфальтирование в Перми 2025 | Пермь Асфальт 59"
        description="Актуальные цены на асфальтирование в Перми 2025. Укладка горячего асфальта от 300 ₽/м², тротуарная плитка от 450 ₽/м², ямочный ремонт от 450 ₽/м². Бесплатный выезд замерщика."
        canonical="/ceny"
        keywords="цены асфальтирование Пермь 2025, стоимость укладки асфальта, цена тротуарная плитка Пермь, ямочный ремонт стоимость"
        schema={[
          BreadcrumbSchema([{ name: 'Главная', url: '/' }, { name: 'Цены', url: '/ceny' }]),
          priceSchema,
        ]}
      />

      <div className="pt-28 pb-16 sm:pb-24 bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 mb-8 text-sm text-[#555] font-dm" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-amber-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-[#888]">Цены</span>
          </nav>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14">
            <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">Прозрачно и честно</p>
            <h1 className="font-oswald text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Цены 2025</h1>
            <p className="text-[#888] mt-4 font-dm max-w-xl">
              Указаны базовые цены. Точная стоимость рассчитывается после бесплатного выезда замерщика с учётом всех условий объекта.
            </p>
          </motion.div>

          <div className="space-y-8">
            {PRICE_TABLE.map((block, bi) => (
              <motion.div key={bi} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: bi * 0.08 }}>
                <h2 className="font-oswald text-lg font-semibold text-amber-400 uppercase tracking-widest mb-3">{block.cat}</h2>
                <div className="rounded-xl overflow-hidden glass">
                  {block.rows.map(([name, price], ri) => (
                    <div key={ri} className={`flex justify-between items-center px-5 py-4 ${
                      ri < block.rows.length - 1 ? 'border-b border-[rgba(255,255,255,0.05)]' : ''
                    } hover:bg-white/[0.02] transition-colors`}>
                      <span className="text-[#ccc] text-sm font-dm">{name}</span>
                      <span className="text-amber-400 font-bebas text-base tracking-wide shrink-0 ml-4">{price}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 p-5 rounded-xl glass border border-amber-400/20">
            <p className="text-[#888] font-dm text-sm leading-relaxed">
              <span className="text-amber-400 font-semibold">Важно:</span> итоговая стоимость зависит от площади объекта, состояния основания, удалённости от Перми и сезонности. Для больших объёмов (от 1000 м²) действуют специальные цены. Работаем по договору с гарантийными обязательствами.
            </p>
          </div>

          <div className="mt-16 p-8 rounded-2xl glass text-center">
            <p className="text-[#888] font-dm text-sm mb-2">Нужна точная смета?</p>
            <p className="text-white font-oswald text-lg uppercase tracking-wide mb-6">Выезд замерщика — бесплатно!</p>
            <div className="max-w-sm mx-auto">
              <LeadForm compact source="Страница цен" />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
