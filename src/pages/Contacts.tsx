import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, Send } from 'lucide-react'
import Layout from '../components/Layout'
import LeadForm from '../components/LeadForm'
import SEO, { BreadcrumbSchema } from '../components/SEO'
import { Link } from 'react-router-dom'

export default function Contacts() {
  return (
    <Layout>
      <SEO
        title="Контакты Пермь Асфальт 59 — телефон +7 (999) 126-30-70"
        description="Контакты компании Пермь Асфальт 59. Телефон +7 (999) 126-30-70. Адрес: Пермь, Шоссе Космонавтов, 328Л. Работаем круглосуточно, без выходных."
        canonical="/kontakty"
        keywords="контакты Пермь Асфальт 59, телефон асфальтирование Пермь, адрес асфальт Пермь"
        schema={BreadcrumbSchema([{ name: 'Главная', url: '/' }, { name: 'Контакты', url: '/kontakty' }])}
      />
      <div className="pt-28 pb-16 sm:pb-24 bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 mb-8 text-sm text-[#555] font-dm" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-amber-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-[#888]">Контакты</span>
          </nav>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14">
            <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">Свяжитесь с нами</p>
            <h1 className="font-oswald text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Контакты</h1>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="space-y-4 mb-10">
                {[
                  { icon: Phone, label: 'Телефон', val: '+7 (999) 126-30-70', href: 'tel:+79991263070' },
                  { icon: Send, label: 'WhatsApp', val: '+7 (999) 126-30-70', href: 'https://wa.me/79991263070?text=Здравствуйте! Хочу узнать стоимость.' },
                  { icon: MapPin, label: 'Адрес', val: 'г. Пермь, Шоссе Космонавтов, 328Л', href: 'https://yandex.ru/maps/-/CCUIhxQG' },
                  { icon: Clock, label: 'Режим работы', val: 'Круглосуточно, без выходных', href: null },
                ].map((c, i) => {
                  const Icon = c.icon
                  return (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-4 p-5 rounded-xl glass">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(245,166,35,0.1)' }}>
                        <Icon size={18} className="text-amber-400" />
                      </div>
                      <div>
                        <div className="text-[#555] text-xs font-dm uppercase tracking-wider mb-1">{c.label}</div>
                        {c.href ? (
                          <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined}
                            rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-white font-dm hover:text-amber-400 transition-colors">{c.val}</a>
                        ) : (
                          <div className="text-white font-dm">{c.val}</div>
                        )}
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Yandex Map placeholder */}
              <div className="rounded-xl overflow-hidden" style={{ height: '220px', background: '#111', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="w-full h-full flex flex-col items-center justify-center text-[#333] font-dm text-sm text-center p-4 gap-2">
                  <MapPin size={28} className="text-[#222]" />
                  <span>Шоссе Космонавтов, 328Л, Пермь</span>
                  <a href="https://yandex.ru/maps/-/CCUIhxQG" target="_blank" rel="noopener noreferrer"
                    className="text-amber-400/50 text-xs hover:text-amber-400 transition-colors mt-1">
                    Открыть на Яндекс.Картах →
                  </a>
                </div>
              </div>
            </div>

            <motion.div id="zayavka" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }} className="p-8 rounded-2xl glass">
              <h2 className="font-oswald text-2xl font-bold text-white uppercase tracking-wide mb-2">Оставить заявку</h2>
              <p className="text-[#666] text-sm font-dm mb-6">Перезвоним через 15 минут. Выезд и замер — бесплатно.</p>
              <LeadForm source="Страница контактов" />
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
