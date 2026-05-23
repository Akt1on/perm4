import Layout from '../components/Layout'
import Hero from '../components/Hero'
import ServicesSection from '../components/ServicesSection'
import Calculator from '../components/Calculator'
import { WhyUs } from '../components/WhyUs'
import ReviewsSection from '../components/ReviewsSection'
import FaqSection from '../components/FaqSection'
import LeadForm from '../components/LeadForm'
import Ticker from '../components/Ticker'
import { motion } from 'framer-motion'
import SEO, { LocalBusinessSchema, FAQSchema } from '../components/SEO'
import { ArrowUpRight, CheckCircle } from 'lucide-react'

const FAQ_ITEMS = [
  { question: 'Сколько стоит асфальтирование в Перми?', answer: 'Стоимость укладки горячего асфальта от 300 ₽/м². Тротуарная плитка — от 450 ₽/м², ямочный ремонт — от 450 ₽/м².' },
  { question: 'Как долго укладывается асфальт?', answer: 'Небольшой участок (до 500 м²) укладывается за 1–2 дня.' },
  { question: 'Какую гарантию вы даёте?', answer: 'Письменная гарантия 3 года на все виды работ.' },
  { question: 'Работаете ли вы по 44-ФЗ?', answer: 'Да, работаем по 44-ФЗ и 223-ФЗ с полным пакетом документов.' },
  { question: 'В каких районах Перми работаете?', answer: 'Все районы Перми и Пермский край.' },
]

export default function Home() {
  return (
    <Layout>
      <SEO
        title="Асфальтирование в Перми от 300 ₽/м² | Пермь Асфальт 59 — Гарантия 3 года"
        description="Профессиональное асфальтирование в Перми. Укладка асфальта, тротуарной плитки, ямочный ремонт. Гарантия 3 года. Выезд бесплатно. ☎ +7 (999) 126-30-70"
        canonical="/"
        keywords="асфальтирование Пермь, укладка асфальта Пермь, ямочный ремонт, тротуарная плитка Пермь, цены асфальт 2025"
        schema={[LocalBusinessSchema, FAQSchema(FAQ_ITEMS)]}
      />

      <Hero />
      <Ticker />
      <ServicesSection />
      <WhyUs />
      <Calculator />
      <ReviewsSection />
      <FaqSection />

      {/* SEO Text */}
      <section className="py-20" style={{ background: '#0A0A0A' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="font-oswald text-xl font-bold text-white uppercase tracking-tight mb-4">
                Асфальтирование в Перми — профессионально и с гарантией
              </h2>
              <div className="space-y-3 font-dm leading-relaxed" style={{ fontSize: 13, color: '#444' }}>
                <p>Компания «Пермь Асфальт 59» специализируется на асфальтировании в Перми с 2010 года. За это время сдано более 500 объектов — от частных дворов до промышленных территорий.</p>
                <p>Собственный асфальтобетонный завод, техника Vögele/JCB/Wirtgen в собственности. Работаем по 44-ФЗ и 223-ФЗ с полным пакетом закрывающих документов.</p>
              </div>
            </div>
            <div>
              <h3 className="font-oswald text-lg font-semibold text-white uppercase tracking-wide mb-4">
                Районы обслуживания
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {['Дзержинский', 'Индустриальный', 'Кировский', 'Ленинский', 'Мотовилихинский', 'Орджоникидзевский', 'Свердловский', 'Краснокамск', 'Березники', 'Соликамск'].map(r => (
                  <div key={r} className="flex items-center gap-2 font-inter text-xs" style={{ color: '#444' }}>
                    <CheckCircle size={11} style={{ color: '#F0A500', flexShrink: 0 }} />
                    {r}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead form section */}
      <section id="zayavka" className="py-28" style={{ background: '#080808', position: 'relative', overflow: 'hidden' }}>
        {/* Bg glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(240,165,0,0.04) 0%, transparent 70%)' }} />

        <div className="relative max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-10">
            <span className="section-label mb-4 block justify-center">Бесплатно и быстро</span>
            <h2 className="font-oswald text-white uppercase font-bold mb-3"
              style={{ fontSize: 'clamp(28px, 5vw, 44px)', lineHeight: 1 }}>
              Получить смету<br />
              <span className="gradient-text">за 24 часа</span>
            </h2>
            <p className="font-dm text-sm" style={{ color: '#555' }}>
              Перезвоним через 15 минут. Выезд замерщика бесплатно и без обязательств.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="p-7 rounded-2xl" style={{ background: '#0E0E0E', border: '1px solid rgba(240,165,0,0.1)' }}>
            <LeadForm source="Главная страница — форма внизу" />
          </motion.div>

          <div className="flex items-center justify-center gap-6 mt-6">
            {[
              { icon: '🔒', text: 'Данные защищены' },
              { icon: '⚡', text: 'Ответ за 15 мин' },
              { icon: '🆓', text: 'Замер бесплатно' },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-1.5 font-inter text-xs" style={{ color: '#333' }}>
                <span>{t.icon}</span>
                {t.text}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}
