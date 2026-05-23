import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { WhyUs } from '../components/WhyUs'
import SEO, { BreadcrumbSchema, LocalBusinessSchema } from '../components/SEO'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <Layout>
      <SEO
        title="О компании Пермь Асфальт 59 — асфальтирование с 2010 года"
        description="О компании Пермь Асфальт 59. 15 лет на рынке, более 500 объектов, собственная техника Vögele и JCB, завод асфальтобетона. Работаем по 44-ФЗ и 223-ФЗ."
        canonical="/o-nas"
        keywords="Пермь Асфальт 59 о компании, асфальтирование Пермь история, асфальт завод Пермь"
        schema={[
          BreadcrumbSchema([{ name: 'Главная', url: '/' }, { name: 'О компании', url: '/o-nas' }]),
          LocalBusinessSchema
        ]}
      />
      <div className="pt-28 pb-12 bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 mb-8 text-sm text-[#555] font-dm" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-amber-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-[#888]">О компании</span>
          </nav>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14">
            <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">С 2010 года</p>
            <h1 className="font-oswald text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">О компании</h1>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 items-start mb-16">
            <div>
              <p className="text-[#aaa] font-dm leading-relaxed mb-4">«Пермь Асфальт 59» — ведущая компания по асфальтированию и благоустройству в Перми и Пермском крае с 2010 года. За это время мы сдали более 500 объектов различной сложности.</p>
              <p className="text-[#aaa] font-dm leading-relaxed mb-4">В нашем распоряжении собственный асфальтобетонный завод, парк современной спецтехники (Vögele, JCB, Wirtgen) и штат квалифицированных специалистов. Не работаем через субподрядчиков.</p>
              <p className="text-[#aaa] font-dm leading-relaxed mb-6">Официальный участник государственных закупок по 44-ФЗ и 223-ФЗ. Предоставляем полный пакет закрывающих документов.</p>
              <a href="/kontakty#zayavka"
                className="inline-flex items-center gap-2 btn-amber px-6 py-3 rounded-lg text-sm font-oswald uppercase tracking-wide">
                Получить расчёт
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: '15+', label: 'лет на рынке' },
                { num: '500+', label: 'объектов сдано' },
                { num: '3', label: 'года гарантии' },
                { num: '44-ФЗ', label: 'госзакупки' },
              ].map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="p-5 rounded-xl glass text-center">
                  <div className="font-bebas text-4xl text-amber-400">{s.num}</div>
                  <div className="text-[#555] text-xs font-dm mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Техника */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mb-16">
            <h2 className="font-oswald text-2xl font-bold text-white uppercase tracking-tight mb-6">Собственная техника</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Асфальтоукладчик Vögele', desc: 'Укладка полосой до 8 м' },
                { name: 'Каток Wirtgen', desc: 'Уплотнение до 120 т нагрузки' },
                { name: 'Экскаватор JCB', desc: 'Земляные и демонтажные работы' },
                { name: 'Самосвалы 20–25 т', desc: 'Доставка материалов' },
                { name: 'Фрезерная машина', desc: 'Снятие старого асфальта' },
                { name: 'АБЗ — собственный завод', desc: 'Горячий асфальтобетон' },
              ].map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="flex gap-4 p-4 rounded-xl glass">
                  <div className="w-8 h-8 rounded-lg bg-amber-400/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-amber-400 text-xs font-bold font-oswald">{i + 1}</span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-dm font-medium">{t.name}</div>
                    <div className="text-[#555] text-xs font-dm mt-0.5">{t.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <WhyUs />
    </Layout>
  )
}
