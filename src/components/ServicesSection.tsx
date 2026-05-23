import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../data/services'

const ICONS: Record<string, string> = {
  'asfaltirovanie': '🛣️',
  'yamochnyj-remont': '🔧',
  'trotuarnaya-plitka': '🏗️',
  'zemlyanye-raboty': '⛏️',
  'vyvoz-musora': '🚛',
  'arenda-spetstekhniki': '🚜',
}

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section className="py-28" style={{ background: '#0A0A0A' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 reveal">
          <div>
            <span className="section-label mb-4 block">Что мы делаем</span>
            <h2 className="font-oswald font-bold text-white uppercase"
              style={{ fontSize: 'clamp(32px, 5vw, 52px)', lineHeight: 1, letterSpacing: '-0.01em' }}>
              Полный комплекс<br />
              <span className="gradient-text">строительных работ</span>
            </h2>
          </div>
          <p className="font-dm max-w-xs leading-relaxed" style={{ fontSize: 14, color: '#555' }}>
            От замера до сдачи объекта — своя техника, штатная бригада, без субподряда
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SERVICES.slice(0, 6).map((s, i) => (
            <motion.div key={s.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.55, ease: [0.16,1,0.3,1] }}>
              <Link to={`/uslugi/${s.slug}`}
                className="group flex flex-col h-full p-6 rounded-xl card relative overflow-hidden"
                style={{ minHeight: 200 }}>

                {/* Number */}
                <div className="font-bebas absolute top-5 right-6 text-5xl leading-none pointer-events-none select-none"
                  style={{ color: 'rgba(240,165,0,0.05)', transition: 'color 0.3s' }}>
                  0{i + 1}
                </div>

                {/* Icon */}
                <div className="text-3xl mb-5 group-hover:scale-110 transition-transform duration-300 w-fit">{s.icon}</div>

                <h3 className="font-oswald text-base font-semibold text-white uppercase tracking-wide mb-2 group-hover:text-amber-400 transition-colors duration-200">
                  {s.title}
                </h3>
                <p className="font-dm text-sm flex-1 mb-5 leading-relaxed" style={{ color: '#555' }}>{s.shortDesc}</p>

                <div className="flex items-center justify-between">
                  <span className="font-bebas gradient-text-cool" style={{ fontSize: 17, letterSpacing: '0.03em' }}>{s.price}</span>
                  <div className="w-8 h-8 rounded-lg glass flex items-center justify-center transition-all duration-200 group-hover:bg-amber-400/10 group-hover:border-amber-400/25">
                    <ArrowUpRight size={14} className="transition-all duration-200 group-hover:text-amber-400" style={{ color: '#444' }} />
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-350 origin-left rounded-full"
                  style={{ background: 'linear-gradient(90deg, #F0A500, #FF5722)' }} />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10 reveal">
          <Link to="/uslugi"
            className="btn-outline rounded-xl inline-flex items-center gap-2 font-inter text-sm"
            style={{ padding: '13px 28px' }}>
            Все услуги
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
