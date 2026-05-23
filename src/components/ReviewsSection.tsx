import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { REVIEWS } from '../data/services'

export default function ReviewsSection() {
  const [idx, setIdx] = useState(0)
  const [count, setCount] = useState(4)
  const timer = useRef<ReturnType<typeof setInterval>>()

  const start = () => {
    timer.current = setInterval(() => setIdx(i => (i + 1) % REVIEWS.length), 4000)
  }
  useEffect(() => { start(); return () => clearInterval(timer.current) }, [])

  const go = (dir: number) => {
    clearInterval(timer.current)
    setIdx(i => (i + dir + REVIEWS.length) % REVIEWS.length)
    start()
  }

  // Social proof counter
  useEffect(() => {
    const iv = setInterval(() => setCount(Math.floor(Math.random() * 8) + 3), 120000)
    return () => clearInterval(iv)
  }, [])

  const r = REVIEWS[idx]

  return (
    <section className="py-24 bg-[#0D0D0D]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Social proof */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-12 px-5 py-3 rounded-full glass w-fit mx-auto">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm text-[#ccc] font-dm">
            Сегодня поступило <span className="text-amber-400 font-semibold">{count}</span> заявки
          </span>
        </motion.div>

        <div className="text-center mb-14">
          <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">Нам доверяют</p>
          <h2 className="font-oswald text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
            Отзывы клиентов
          </h2>
        </div>

        {/* Slider */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div key={idx}
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
              className="p-8 rounded-2xl glass text-center max-w-2xl mx-auto">
              <div className="flex justify-center gap-1 mb-5">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={20} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-[#ccc] text-lg leading-relaxed font-dm mb-6 italic">«{r.text}»</p>
              <div>
                <div className="font-oswald text-white font-semibold uppercase tracking-wide">{r.author}</div>
                <div className="text-[#555] text-sm font-dm mt-1">{r.company} · {r.date}</div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center gap-3 mt-8">
            <button onClick={() => go(-1)}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-[#888] hover:text-amber-400 hover:border-amber-400/30 transition-colors">
              <ChevronLeft size={18} />
            </button>
            {REVIEWS.map((_, i) => (
              <button key={i} onClick={() => { clearInterval(timer.current); setIdx(i); start() }}
                className={`w-2 h-2 rounded-full transition-all mt-4 ${i === idx ? 'bg-amber-400 w-6' : 'bg-[#333]'}`} />
            ))}
            <button onClick={() => go(1)}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-[#888] hover:text-amber-400 hover:border-amber-400/30 transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Rating summary */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-14 grid grid-cols-3 gap-6 text-center">
          {[
            { num: '4.9', label: 'Рейтинг в Яндексе', icon: '⭐' },
            { num: '127', label: 'Отзывов на картах', icon: '📍' },
            { num: '98%', label: 'Рекомендуют нас', icon: '👍' },
          ].map((s, i) => (
            <div key={i} className="p-5 rounded-xl glass">
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="font-bebas text-3xl text-amber-400">{s.num}</div>
              <div className="text-[#666] text-xs font-dm mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
