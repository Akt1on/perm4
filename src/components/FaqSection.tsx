import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

const FAQ = [
  { q: 'Сколько стоит асфальтирование в Перми?', a: 'Укладка горячего асфальта — от 300 ₽/м² при объёме от 500 м² и от 350 ₽/м² при меньших площадях. Тротуарная плитка — от 450 ₽/м², ямочный ремонт — от 450 ₽/м². Точная цена рассчитывается после бесплатного выезда замерщика. Звоните: +7 (999) 126-30-70.' },
  { q: 'Как долго укладывается асфальт?', a: 'Небольшой участок (до 500 м²) укладывается за 1–2 дня. Крупные объекты планируются индивидуально. Выезд замерщика возможен в день обращения.' },
  { q: 'Какую гарантию вы даёте?', a: 'Мы даём письменную гарантию 3 года на все виды работ. Если покрытие разрушится в гарантийный срок — устраним за свой счёт без лишних слов.' },
  { q: 'Работаете ли вы по 44-ФЗ?', a: 'Да, мы официальные участники государственных закупок по 44-ФЗ и 223-ФЗ. Предоставляем полный пакет закрывающих документов: акты КС-2/КС-3, исполнительную документацию, паспорта качества.' },
  { q: 'В каких районах Перми работаете?', a: 'Работаем по всему городу Перми (все районы) и Пермскому краю. Выезжаем в Краснокамск, Березники, Соликамск, Чайковский и другие города региона.' },
  { q: 'Можно ли уложить асфальт зимой?', a: 'Стандартная укладка горячего асфальта при температуре от +5°C. При необходимости срочного ремонта зимой используем специальные холодные асфальтовые смеси.' },
  { q: 'Нужно ли вывозить мусор перед асфальтированием?', a: 'Нет, мы берём на себя весь комплекс: демонтаж старого покрытия, вывоз мусора, планировку основания и укладку асфальта под ключ.' },
]

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-28" style={{ background: '#080808' }} id="faq" aria-label="Частые вопросы">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">

          {/* Left heading */}
          <div className="lg:col-span-2">
            <span className="section-label mb-5 block">Частые вопросы</span>
            <h2 className="font-oswald font-bold text-white uppercase mb-6"
              style={{ fontSize: 'clamp(28px, 4vw, 46px)', lineHeight: 1.05 }}>
              Ответы на<br />
              <span className="gradient-text">ваши вопросы</span>
            </h2>
            <p className="font-dm leading-relaxed mb-8" style={{ fontSize: 14, color: '#555' }}>
              Не нашли ответ? Позвоните нам — ответим на любой вопрос об асфальтировании.
            </p>
            <a href="tel:+79991263070"
              className="btn-outline rounded-xl inline-flex items-center gap-2 font-inter text-sm"
              style={{ padding: '12px 22px' }}>
              <HelpCircle size={15} />
              Задать вопрос
            </a>
          </div>

          {/* Right FAQ */}
          <div className="lg:col-span-3 space-y-2">
            {FAQ.map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="rounded-xl overflow-hidden"
                style={{ background: '#0E0E0E', border: open === i ? '1px solid rgba(240,165,0,0.15)' : '1px solid rgba(255,255,255,0.05)', transition: 'border-color 0.2s' }}
                itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-start justify-between px-5 py-4 text-left hover:bg-white/[0.015] transition-colors"
                  aria-expanded={open === i}>
                  <span className="font-inter text-sm font-medium pr-6 leading-snug" style={{ color: open === i ? '#F0F0F0' : '#888' }} itemProp="name">
                    {item.q}
                  </span>
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-200"
                    style={{ background: open === i ? 'rgba(240,165,0,0.12)' : 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <ChevronDown size={14}
                      className="transition-transform duration-300"
                      style={{ color: open === i ? '#F0A500' : '#555', transform: open === i ? 'rotate(180deg)' : 'rotate(0)' }} />
                  </div>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.4,0,0.2,1] }}
                      itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                      <div className="px-5 pb-5 font-dm text-sm leading-relaxed" style={{ color: '#666', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 14 }} itemProp="text">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
