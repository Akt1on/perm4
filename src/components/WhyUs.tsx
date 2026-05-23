import { motion } from 'framer-motion'
import { Shield, Clock, Truck, FileCheck, Award, Users, CheckCircle } from 'lucide-react'

const WHY = [
  { icon: Shield, title: 'Гарантия 3 года', desc: 'Письменная гарантия на все виды работ. Бесплатный гарантийный ремонт без вопросов.' },
  { icon: Clock, title: 'Точно в срок', desc: 'Соблюдаем сроки договора. Работаем в выходные и ночью при необходимости.' },
  { icon: Truck, title: 'Своя техника', desc: 'Асфальтоукладчики Vögele, экскаваторы JCB, катки Wirtgen — всё в собственности.' },
  { icon: FileCheck, title: 'Полный пакет', desc: 'Договор, смета, акты, счета-фактуры. Работаем по 44-ФЗ и 223-ФЗ.' },
  { icon: Award, title: 'Собственный завод', desc: 'Производим асфальтобетон марки II и III на собственном предприятии.' },
  { icon: Users, title: 'Штатная бригада', desc: 'Только штатные работники, не субподряд. Квалификация подтверждена.' },
]

const PROCESS = [
  { num: '01', title: 'Заявка и замер', desc: 'Оставляете заявку. В удобное время приезжает замерщик — бесплатно и без обязательств.' },
  { num: '02', title: 'Смета и договор', desc: 'Рассчитываем точную стоимость. Фиксированная цена без скрытых доплат.' },
  { num: '03', title: 'Подготовка основания', desc: 'Подвозим материалы, подготавливаем основание. Геодезический контроль уклонов.' },
  { num: '04', title: 'Укладка асфальта', desc: 'Асфальтоукладчик Vögele + уплотнение катком Wirtgen по технологии ГОСТ.' },
  { num: '05', title: 'Сдача объекта', desc: 'Уборка территории. Подписание актов. Передача гарантийного талона на 3 года.' },
]

export function WhyUs() {
  return (
    <section className="py-28" style={{ background: '#080808' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: heading + cards */}
          <div>
            <span className="section-label mb-5 block">Наши преимущества</span>
            <h2 className="font-oswald font-bold text-white uppercase mb-12"
              style={{ fontSize: 'clamp(30px, 4.5vw, 50px)', lineHeight: 1.05 }}>
              Почему выбирают<br />
              <span className="gradient-text">именно нас</span>
            </h2>

            <div className="space-y-3">
              {WHY.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16,1,0.3,1] }}
                    className="group flex gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/[0.02] cursor-default"
                    style={{ border: '1px solid transparent', transition: 'border-color 0.3s, background 0.3s' }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(240,165,0,0.12)')}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = 'transparent')}>
                    <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center transition-colors duration-300"
                      style={{ background: 'rgba(240,165,0,0.06)', border: '1px solid rgba(240,165,0,0.1)' }}>
                      <Icon size={18} style={{ color: '#F0A500' }} />
                    </div>
                    <div>
                      <h3 className="font-oswald text-sm font-semibold text-white uppercase tracking-wide mb-1">{item.title}</h3>
                      <p className="font-dm text-xs leading-relaxed" style={{ color: '#555' }}>{item.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Right: process */}
          <div>
            <span className="section-label mb-5 block">Прозрачно и понятно</span>
            <h2 className="font-oswald font-bold text-white uppercase mb-12"
              style={{ fontSize: 'clamp(30px, 4.5vw, 50px)', lineHeight: 1.05 }}>
              Как мы работаем
            </h2>

            <div className="space-y-0 relative">
              {PROCESS.map((step, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.09, duration: 0.5, ease: [0.16,1,0.3,1] }}
                  className="flex gap-5 pb-7 relative">

                  {/* Left connector */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bebas text-black text-base z-10"
                      style={{ background: 'linear-gradient(135deg, #F0A500, #FF5722)', boxShadow: '0 4px 16px rgba(240,165,0,0.25)' }}>
                      {step.num}
                    </div>
                    {i < PROCESS.length - 1 && (
                      <div className="flex-1 w-px mt-2" style={{ background: 'linear-gradient(to bottom, rgba(240,165,0,0.3), transparent)', minHeight: 24 }} />
                    )}
                  </div>

                  <div className="pb-2 pt-1.5">
                    <h3 className="font-oswald text-sm font-semibold text-white uppercase tracking-wide mb-1.5">{step.title}</h3>
                    <p className="font-dm text-xs leading-relaxed" style={{ color: '#555' }}>{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              href="/kontakty#zayavka"
              className="btn-primary rounded-xl inline-flex items-center gap-2 mt-4 font-inter"
              style={{ padding: '14px 28px', fontSize: 13 }}>
              <CheckCircle size={16} />
              Начать проект бесплатно
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Process() {
  return null // integrated above
}
