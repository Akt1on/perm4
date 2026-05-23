import Layout from '../components/Layout'
import Hero from '../components/Hero'
import ServicesSection from '../components/ServicesSection'
import Calculator from '../components/Calculator'
import { WhyUs, Process } from '../components/WhyUs'
import ReviewsSection from '../components/ReviewsSection'
import FaqSection from '../components/FaqSection'
import LeadForm from '../components/LeadForm'
import { motion } from 'framer-motion'
import SEO, { LocalBusinessSchema, FAQSchema } from '../components/SEO'

const FAQ_ITEMS = [
  { question: 'Сколько стоит асфальтирование в Перми?', answer: 'Стоимость укладки горячего асфальта от 300 ₽/м² при объёме от 500 м² и от 350 ₽/м² при меньших площадях. Тротуарная плитка — от 450 ₽/м², ямочный ремонт — от 450 ₽/м². Точная цена рассчитывается после бесплатного выезда замерщика.' },
  { question: 'Как долго укладывается асфальт?', answer: 'Небольшой участок (до 500 м²) укладывается за 1–2 дня. Крупные объекты планируются индивидуально. Выезд замерщика возможен в день обращения.' },
  { question: 'Какую гарантию вы даёте?', answer: 'Мы даём письменную гарантию 3 года на все виды работ. Если покрытие разрушится в гарантийный срок — устраним за свой счёт.' },
  { question: 'Работаете ли вы по 44-ФЗ?', answer: 'Да, мы официальные участники государственных закупок по 44-ФЗ и 223-ФЗ. Предоставляем полный пакет закрывающих документов: акты КС-2/КС-3, исполнительную документацию, паспорта качества.' },
  { question: 'В каких районах Перми работаете?', answer: 'Работаем по всему городу Перми и Пермскому краю. Выезд в Краснокамск, Березники, Соликамск, Чайковский и другие города региона.' },
]

const combinedSchema = [
  LocalBusinessSchema,
  FAQSchema(FAQ_ITEMS),
]

export default function Home() {
  return (
    <Layout>
      <SEO
        title="Асфальтирование в Перми от 300 ₽/м² | Пермь Асфальт 59 — Гарантия 3 года"
        description="Профессиональное асфальтирование в Перми. Укладка асфальта, тротуарной плитки, ямочный ремонт. Гарантия 3 года. Выезд бесплатно. ☎ +7 (999) 126-30-70"
        canonical="/"
        keywords="асфальтирование Пермь, укладка асфальта Пермь, ямочный ремонт, тротуарная плитка Пермь, цены асфальт 2025"
        schema={combinedSchema}
      />

      <Hero />
      <ServicesSection />
      <WhyUs />
      <Calculator />
      <Process />
      <ReviewsSection />
      <FaqSection />

      {/* SEO Text Block */}
      <section className="py-16 bg-[#0D0D0D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-oswald text-2xl font-bold text-white uppercase tracking-tight mb-6">
            Асфальтирование в Перми — профессионально и с гарантией
          </h2>
          <div className="space-y-4 text-[#666] text-sm font-dm leading-relaxed">
            <p>Компания «Пермь Асфальт 59» специализируется на асфальтировании и благоустройстве в Перми и Пермском крае с 2010 года. За это время мы сдали более 500 объектов: от частных дворов до крупных промышленных территорий и дорог регионального значения.</p>
            <h3 className="font-oswald text-white text-lg uppercase tracking-wide">Сколько стоит асфальтирование в Перми в 2025 году?</h3>
            <p>Стоимость укладки асфальта зависит от типа покрытия, объёма работ и состояния основания. Базовые цены: горячий асфальт от 300 ₽/м², тротуарная плитка от 450 ₽/м², ямочный ремонт от 450 ₽/м². Для получения точной сметы выезд замерщика — бесплатно.</p>
            <h3 className="font-oswald text-white text-lg uppercase tracking-wide">Почему выбирают Пермь Асфальт 59?</h3>
            <p>Мы работаем полным циклом: собственный асфальтобетонный завод, своя техника (асфальтоукладчики Vögele, катки Wirtgen, экскаваторы JCB), штатные бригады без субподрядчиков. Работаем по государственным контрактам по 44-ФЗ и 223-ФЗ. Письменная гарантия 3 года на все виды работ.</p>
            <h3 className="font-oswald text-white text-lg uppercase tracking-wide">Районы обслуживания</h3>
            <p>Выполняем работы во всех районах Перми: Дзержинский, Индустриальный, Кировский, Ленинский, Мотовилихинский, Орджоникидзевский, Свердловский. Также выезжаем в Краснокамск, Березники, Соликамск, Чайковский и другие города Пермского края.</p>
          </div>
        </div>
      </section>

      {/* Lead form */}
      <section id="zayavka" className="py-24 bg-[#0A0A0A]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-10">
            <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">Бесплатно и быстро</p>
            <h2 className="font-oswald text-4xl font-bold text-white uppercase tracking-tight">Получить смету</h2>
            <p className="text-[#888] mt-3 font-dm">Перезвоним через 15 минут. Выезд замерщика бесплатно.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="p-8 rounded-2xl glass">
            <LeadForm source="Главная страница — форма внизу" />
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}
