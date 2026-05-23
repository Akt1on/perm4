import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const FAQ = [
  { q: 'Сколько стоит асфальтирование в Перми?', a: 'Стоимость укладки горячего асфальта от 300 ₽/м² при объёме от 500 м² и от 350 ₽/м² при меньших площадях. Тротуарная плитка — от 450 ₽/м², ямочный ремонт — от 450 ₽/м². Точная цена рассчитывается после бесплатного выезда замерщика. Звоните: +7 (999) 126-30-70.' },
  { q: 'Как долго укладывается асфальт?', a: 'Небольшой участок (до 500 м²) укладывается за 1–2 дня. Крупные объекты планируются индивидуально. Выезд замерщика возможен в день обращения.' },
  { q: 'Какую гарантию вы даёте?', a: 'Мы даём письменную гарантию 3 года на все виды работ. Если покрытие разрушится в гарантийный срок — устраним за свой счёт без лишних слов.' },
  { q: 'Работаете ли вы по 44-ФЗ?', a: 'Да, мы официальные участники государственных закупок по 44-ФЗ и 223-ФЗ. Предоставляем полный пакет закрывающих документов: акты КС-2/КС-3, исполнительную документацию, паспорта качества.' },
  { q: 'В каких районах Перми работаете?', a: 'Работаем по всему городу Перми (все районы) и Пермскому краю. Выезжаем в Краснокамск, Березники, Соликамск, Чайковский и другие города региона.' },
  { q: 'Можно ли уложить асфальт зимой?', a: 'Стандартная укладка горячего асфальта производится при температуре от +5°C. При необходимости срочного ремонта зимой используем специальные холодные асфальтовые смеси. Обратитесь за консультацией.' },
  { q: 'Нужно ли вывозить мусор перед асфальтированием?', a: 'Нет, мы берём на себя весь комплекс работ: демонтаж старого покрытия, вывоз мусора, планировку основания и укладку асфальта. Выезжаем «под ключ».' },
]

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-24 bg-[#0A0A0A]" id="faq" aria-label="Частые вопросы">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="text-center mb-14">
          <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">Частые вопросы</p>
          <h2 className="font-oswald text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">FAQ</h2>
          <p className="text-[#666] mt-4 font-dm">Ответы на популярные вопросы об асфальтировании</p>
        </motion.div>

        <div className="space-y-3">
          {FAQ.map((item, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl glass overflow-hidden"
              itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/[0.02] transition-colors"
                aria-expanded={open === i}>
                <span className="font-dm text-sm font-medium text-white pr-4" itemProp="name">
                  {item.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-amber-400 shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                    <div className="px-6 pb-5 text-[#888] text-sm font-dm leading-relaxed border-t border-[rgba(255,255,255,0.05)] pt-4" itemProp="text">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
