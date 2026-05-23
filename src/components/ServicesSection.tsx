import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../data/services'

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
    <section className="py-24 bg-[#0D0D0D]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">Что мы делаем</p>
          <h2 className="font-oswald text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
            Полный комплекс работ
          </h2>
          <p className="text-[#888] mt-4 max-w-xl mx-auto font-dm">
            От ямочного ремонта до строительства дорог. Своя техника и команда профессионалов.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <motion.div key={s.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="group relative">
              <Link to={`/uslugi/${s.slug}`}
                className="flex flex-col h-full p-6 rounded-xl glass transition-all duration-300 group-hover:border-amber-400/30"
                style={{ borderBottom: '2px solid transparent' }}>
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="font-oswald text-lg font-semibold text-white uppercase tracking-wide mb-2 group-hover:text-amber-400 transition-colors">
                  {s.title}
                </h3>
                <p className="text-[#888] text-sm font-dm flex-1 mb-4">{s.shortDesc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-bebas text-lg tracking-wide">{s.price}</span>
                  <ArrowRight size={16} className="text-[#555] group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                </div>
                <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10 reveal">
          <Link to="/uslugi" className="btn-outline px-8 py-3 rounded inline-flex items-center gap-2 text-sm">
            Все услуги <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
