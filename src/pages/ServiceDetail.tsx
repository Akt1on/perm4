import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowLeft, Phone } from 'lucide-react'
import Layout from '../components/Layout'
import LeadForm from '../components/LeadForm'
import { SERVICES } from '../data/services'
import NotFound from './NotFound'
import SEO, { BreadcrumbSchema, ServiceSchema } from '../components/SEO'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = SERVICES.find(s => s.slug === slug)
  if (!service) return <NotFound />

  const schema = [
    BreadcrumbSchema([
      { name: 'Главная', url: '/' },
      { name: 'Услуги', url: '/uslugi' },
      { name: service.title, url: `/uslugi/${service.slug}` },
    ]),
    ServiceSchema(service),
  ]

  return (
    <Layout>
      <SEO
        title={`${service.title} в Перми — цена ${service.price} | Пермь Асфальт 59`}
        description={`${service.title} в Перми. ${service.description.slice(0, 130)}. Гарантия 3 года. Бесплатный выезд замерщика. ☎ +7 (999) 126-30-70`}
        canonical={`/uslugi/${service.slug}`}
        keywords={`${service.title} Пермь, ${service.title.toLowerCase()} цена Пермь, ${service.title.toLowerCase()} заказать`}
        schema={schema}
      />

      <div className="pt-28 pb-16 sm:pb-24 bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-10 text-sm text-[#555] font-dm flex-wrap" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-amber-400 transition-colors">Главная</Link>
            <span>/</span>
            <Link to="/uslugi" className="hover:text-amber-400 transition-colors">Услуги</Link>
            <span>/</span>
            <span className="text-[#888]">{service.title}</span>
          </nav>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="text-5xl mb-4" aria-hidden="true">{service.icon}</div>
                <h1 className="font-oswald text-4xl sm:text-5xl font-bold text-white uppercase tracking-tight mb-4">
                  {service.title} в Перми
                </h1>
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <span className="font-bebas text-2xl text-amber-400">{service.price}</span>
                  <span className="text-[#555] text-sm font-dm">· Гарантия 3 года · Бесплатный замер</span>
                </div>
                <p className="text-[#aaa] text-base font-dm leading-relaxed mb-10">{service.description}</p>

                <h2 className="font-oswald text-xl font-semibold text-white uppercase tracking-wide mb-5">
                  Что входит в стоимость
                </h2>
                <ul className="space-y-3 mb-10">
                  {service.features.map((f, i) => (
                    <motion.li key={i}
                      initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                      className="flex items-center gap-3 text-[#ccc] font-dm text-sm">
                      <CheckCircle size={16} className="text-amber-400 shrink-0" />
                      {f}
                    </motion.li>
                  ))}
                </ul>

                {/* Mobile form */}
                <div className="lg:hidden mb-10 p-6 rounded-2xl glass">
                  <h3 className="font-oswald text-xl font-bold text-white uppercase tracking-wide mb-2">Получить смету</h3>
                  <p className="text-[#666] text-sm font-dm mb-5">Бесплатный выезд. Перезвоним через 15 минут.</p>
                  <LeadForm defaultService={service.title} source={`Услуга: ${service.title} (мобильная форма)`} />
                </div>

                <div className="p-5 rounded-xl glass">
                  <p className="text-[#666] text-sm font-dm leading-relaxed">{service.seoText}</p>
                </div>

                {/* Call to action block */}
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="tel:+79991263070"
                    className="flex items-center gap-2 px-6 py-3 bg-amber-400 text-black rounded-lg font-oswald uppercase tracking-wide text-sm hover:bg-amber-300 transition-colors">
                    <Phone size={16} />
                    Позвонить
                  </a>
                  <a href="#zayavka"
                    className="flex items-center gap-2 px-6 py-3 glass border border-amber-400/30 text-amber-400 rounded-lg font-oswald uppercase tracking-wide text-sm hover:border-amber-400 transition-colors">
                    Оставить заявку
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Desktop Sidebar form */}
            <div className="hidden lg:block lg:col-span-1">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                id="zayavka"
                className="sticky top-24 p-7 rounded-2xl glass">
                <h3 className="font-oswald text-xl font-bold text-white uppercase tracking-wide mb-2">Получить смету</h3>
                <p className="text-[#666] text-sm font-dm mb-6">Бесплатный выезд. Перезвоним через 15 минут.</p>
                <LeadForm defaultService={service.title} source={`Услуга: ${service.title}`} />
              </motion.div>
            </div>
          </div>

          <Link to="/uslugi" className="inline-flex items-center gap-2 text-[#555] hover:text-amber-400 transition-colors mt-14 font-dm text-sm">
            <ArrowLeft size={16} />Все услуги
          </Link>
        </div>
      </div>
    </Layout>
  )
}
