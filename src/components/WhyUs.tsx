import { motion } from 'framer-motion'
import { Shield, Clock, Truck, FileCheck, Award, Users } from 'lucide-react'

const WHY = [
  { icon: Shield, title: 'Гарантия 3 года', desc: 'Письменная гарантия на все виды работ. Бесплатный гарантийный ремонт.' },
  { icon: Clock, title: 'Точно в срок', desc: 'Соблюдаем сроки договора. Работаем в выходные и ночью при необходимости.' },
  { icon: Truck, title: 'Своя техника', desc: 'Асфальтоукладчики Vögele, экскаваторы JCB, катки Wirtgen — всё в собственности.' },
  { icon: FileCheck, title: 'Полный пакет', desc: 'Договор, смета, акты, счета-фактуры. Работаем по 44-ФЗ и 223-ФЗ.' },
  { icon: Award, title: 'Собственный завод', desc: 'Производим асфальтобетон марки II и III на собственном предприятии.' },
  { icon: Users, title: 'Штатная бригада', desc: 'Только штатные работники, не субподряд. Квалификация подтверждена.' },
]

const PROCESS = [
  { num: '01', title: 'Заявка и замер', desc: 'Оставляете заявку. В удобное время приезжает замерщик, делает обмеры объекта.' },
  { num: '02', title: 'Смета и договор', desc: 'Рассчитываем точную стоимость. Подписываем договор с фиксированной ценой.' },
  { num: '03', title: 'Подготовка', desc: 'Подвозим материалы, подготавливаем основание. Геодезический контроль уклонов.' },
  { num: '04', title: 'Укладка', desc: 'Укладываем асфальт асфальтоукладчиком. Уплотняем катком по технологии.' },
  { num: '05', title: 'Сдача объекта', desc: 'Уборка территории. Подписание актов. Передача гарантийного талона.' },
]

export function WhyUs() {
  return (
    <section className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">Наши преимущества</p>
          <h2 className="font-oswald text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
            Почему выбирают нас
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group p-6 rounded-xl glass hover:border-amber-400/20 transition-all duration-300">
                <div className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center transition-all duration-300 group-hover:bg-amber-400/10"
                  style={{ background: 'rgba(245,166,35,0.06)', border: '1px solid rgba(245,166,35,0.1)' }}>
                  <Icon size={22} className="text-amber-400" />
                </div>
                <h3 className="font-oswald text-base font-semibold text-white uppercase tracking-wide mb-2">
                  {item.title}
                </h3>
                <p className="text-[#666] text-sm font-dm leading-relaxed">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="py-24 bg-[#0D0D0D]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">Прозрачно и понятно</p>
          <h2 className="font-oswald text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
            Как мы работаем
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-amber-400 via-amber-400/30 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {PROCESS.map((step, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 items-start sm:pl-0">
                <div className="shrink-0 w-16 h-16 rounded-full flex items-center justify-center z-10"
                  style={{ background: 'linear-gradient(135deg, #F5A623, #FF6B35)' }}>
                  <span className="font-bebas text-black text-xl">{step.num}</span>
                </div>
                <div className="flex-1 pt-3 pb-4">
                  <h3 className="font-oswald text-lg font-semibold text-white uppercase tracking-wide mb-1">
                    {step.title}
                  </h3>
                  <p className="text-[#666] text-sm font-dm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-14 text-center">
          <a href="/kontakty#zayavka" className="btn-amber px-10 py-4 rounded text-base inline-block">
            Начать проект
          </a>
        </motion.div>
      </div>
    </section>
  )
}
