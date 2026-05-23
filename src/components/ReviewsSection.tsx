import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { REVIEWS } from '../data/services'

export default function ReviewsSection() {
  const [idx, setIdx] = useState(0)
  const [count, setCount] = useState(4)
  const timer = useRef<ReturnType<typeof setInterval>>()

  const start = () => { timer.current = setInterval(() => setIdx(i => (i + 1) % REVIEWS.length), 5000) }
  useEffect(() => { start(); return () => clearInterval(timer.current) }, [])
  const go = (dir: number) => { clearInterval(timer.current); setIdx(i => (i + dir + REVIEWS.length) % REVIEWS.length); start() }

  const r = REVIEWS[idx]

  return (
    <section className="py-28" style={{ background: '#0A0A0A' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <span className="section-label mb-4 block">Нам доверяют</span>
            <h2 className="font-oswald font-bold text-white uppercase"
              style={{ fontSize: 'clamp(30px, 4.5vw, 50px)', lineHeight: 1 }}>
              Отзывы <span className="gradient-text">клиентов</span>
            </h2>
          </div>
          {/* Social proof badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-gold self-start sm:self-auto">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="font-inter text-xs" style={{ color: '#B0B0B0' }}>
              Сегодня <span className="font-semibold" style={{ color: '#F0A500' }}>{count}</span> новых заявки
            </span>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 items-center">
          {/* Ratings sidebar */}
          <div className="lg:col-span-2 space-y-4">
            {[
              { platform: 'Яндекс Карты', rating: '4.9', count: '127 отзывов', color: '#FC3F1D' },
              { platform: '2ГИС', rating: '4.8', count: '89 отзывов', color: '#00B259' },
              { platform: 'Google Maps', rating: '4.7', count: '64 отзыва', color: '#4285F4' },
            ].map((p) => (
              <motion.div key={p.platform}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="p-4 rounded-xl card flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bebas"
                  style={{ background: `${p.color}15`, border: `1px solid ${p.color}25`, color: p.color, fontSize: 18 }}>
                  {p.rating}
                </div>
                <div>
                  <div className="font-inter text-sm font-medium text-white">{p.platform}</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} size={9} fill="#F0A500" stroke="none" />)}
                    </div>
                    <span className="font-inter text-xs" style={{ color: '#555' }}>{p.count}</span>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="p-4 rounded-xl glass-gold text-center">
              <div className="font-bebas gradient-text text-5xl">98%</div>
              <div className="font-inter text-xs mt-1" style={{ color: '#888' }}>клиентов рекомендуют нас</div>
            </motion.div>
          </div>

          {/* Review card */}
          <div className="lg:col-span-3">
            <div className="relative p-8 rounded-2xl" style={{ background: '#0E0E0E', border: '1px solid rgba(255,255,255,0.06)' }}>
              {/* Quote icon */}
              <Quote size={40} className="absolute top-6 right-6 opacity-5" style={{ color: '#F0A500' }} />

              <AnimatePresence mode="wait">
                <motion.div key={idx}
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.16,1,0.3,1] }}>
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} size={18} fill="#F0A500" stroke="none" />
                    ))}
                  </div>
                  <p className="font-dm text-base leading-relaxed mb-8 italic" style={{ color: '#A0A0A0' }}>
                    «{r.text}»
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-oswald font-bold text-sm"
                      style={{ background: 'linear-gradient(135deg, #F0A500, #FF5722)', color: '#000' }}>
                      {r.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-oswald text-white font-semibold uppercase tracking-wide text-sm">{r.author}</div>
                      <div className="font-inter text-xs mt-0.5" style={{ color: '#444' }}>{r.company} · {r.date}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3 mt-5">
              <button onClick={() => go(-1)}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center transition-colors hover:border-amber-400/25"
                style={{ color: '#555' }}>
                <ChevronLeft size={16} />
              </button>
              <div className="flex gap-1.5">
                {REVIEWS.map((_, i) => (
                  <button key={i} onClick={() => { clearInterval(timer.current); setIdx(i); start() }}
                    className="rounded-full transition-all duration-300"
                    style={{ width: i === idx ? 20 : 6, height: 6, background: i === idx ? '#F0A500' : '#2A2A2A' }} />
                ))}
              </div>
              <button onClick={() => go(1)}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center transition-colors hover:border-amber-400/25"
                style={{ color: '#555' }}>
                <ChevronRight size={16} />
              </button>
              <span className="font-inter text-xs ml-auto" style={{ color: '#444' }}>{idx + 1} / {REVIEWS.length}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
