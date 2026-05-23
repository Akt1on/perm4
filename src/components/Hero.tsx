import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Zap, Phone, Star } from 'lucide-react'

/* ── Neural canvas (desktop only) ── */
function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (window.innerWidth < 1024) return
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    let mouse = { x: W / 2, y: H / 2 }
    const dots = Array.from({ length: 55 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.5 + 0.5
    }))
    const onMouseMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('resize', onResize)
    let raf: number
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy
        if (d.x < 0 || d.x > W) d.vx *= -1
        if (d.y < 0 || d.y > H) d.vy *= -1
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(245,166,35,0.55)'; ctx.fill()
      })
      dots.forEach((a, i) => {
        dots.slice(i + 1).forEach(b => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 140) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(245,166,35,${0.13 * (1 - dist / 140)})`
            ctx.lineWidth = 0.5; ctx.stroke()
          }
        })
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        if (dm < 180) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(245,166,35,${0.28 * (1 - dm / 180)})`
          ctx.lineWidth = 0.8; ctx.stroke()
        }
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0.3, zIndex: 2 }} />
}

/* ── Animated counter ── */
function Counter({ num, suffix }: { num: number; suffix: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        let cur = 0
        const step = () => {
          cur += Math.ceil(num / 45)
          if (cur >= num) { setVal(num); return }
          setVal(cur); requestAnimationFrame(step)
        }
        requestAnimationFrame(step); obs.disconnect()
      }
    })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [num])
  return (
    <div ref={ref} className="font-bebas leading-none" style={{ fontSize: 'clamp(36px, 5vw, 56px)', color: '#F5A623' }}>
      {val}{suffix}
    </div>
  )
}

const STATS = [
  { num: 15, suffix: '+', label: 'лет на рынке' },
  { num: 500, suffix: '+', label: 'объектов' },
  { num: 3, suffix: '', label: 'года гарантия' },
  { num: 0, suffix: '₽', label: 'замер' },
]

/* ── Main component ── */
export default function Hero() {
  // Navbar height: promo bar ~36px + header 64px = ~100px
  // We use pt that accounts for navbar on all screen sizes
  return (
    <section className="relative flex flex-col justify-center overflow-hidden noise"
      style={{ minHeight: '100svh' }}>

      {/* Background */}
      <div className="absolute inset-0 z-0"
        style={{ background: 'linear-gradient(135deg, #080808 0%, #111111 50%, #0D0D0D 100%)' }}>
        {/* Grid */}
        <div className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(245,166,35,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            opacity: 0.025
          }} />
      </div>

      <NeuralCanvas />

      {/* Ambient glows */}
      <div className="absolute pointer-events-none" style={{
        top: '20%', left: '5%', width: 600, height: 600,
        background: 'radial-gradient(circle, rgba(245,166,35,0.07) 0%, transparent 70%)', zIndex: 1
      }} />
      <div className="absolute pointer-events-none" style={{
        bottom: '10%', right: '5%', width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(255,107,53,0.05) 0%, transparent 70%)', zIndex: 1
      }} />

      {/* Content */}
      {/* pt accounts for: promo bar (~36px) + navbar (64px) + extra breathing room */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ paddingTop: 'clamp(110px, 16vw, 140px)', paddingBottom: 'clamp(60px, 8vw, 100px)' }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full glass">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0" />
          <span className="font-dm text-sm" style={{ color: '#ccc' }}>
            Бесплатный выезд и замер · Работаем по 44-ФЗ
          </span>
          <div className="flex gap-0.5 flex-shrink-0">
            {[...Array(5)].map((_, i) => <Star key={i} size={11} fill="#F5A623" stroke="none" />)}
          </div>
        </motion.div>

        {/* Heading — fixed clamp so it never overflows on mobile */}
        <div className="overflow-hidden mb-1">
          <motion.h1
            initial={{ y: '110%' }} animate={{ y: 0 }}
            transition={{ delay: 0.3, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-oswald font-bold text-white uppercase m-0 p-0"
            style={{
              fontSize: 'clamp(38px, 8.5vw, 108px)',
              lineHeight: 1,
              letterSpacing: '0.02em',
            }}>
            АСФАЛЬТИРОВАНИЕ
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: '110%' }} animate={{ y: 0 }}
            transition={{ delay: 0.42, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-oswald font-bold uppercase gradient-text m-0 p-0"
            style={{
              fontSize: 'clamp(38px, 8.5vw, 108px)',
              lineHeight: 1,
              letterSpacing: '0.02em',
            }}>
            В ПЕРМИ
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.58, duration: 0.5 }}
          className="font-dm mb-8 max-w-lg leading-relaxed"
          style={{ fontSize: 'clamp(15px, 1.8vw, 19px)', color: '#999', marginTop: '14px' }}>
          Профессиональная укладка асфальта и тротуарной плитки. Своя техника Vögele и JCB. Гарантия 3 года.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.72, duration: 0.5 }}
          className="flex flex-col xs:flex-row gap-3 mb-12"
          style={{ flexWrap: 'wrap' }}>
          <a href="/kontakty#zayavka"
            className="btn-amber inline-flex items-center justify-center gap-2 rounded"
            style={{ padding: 'clamp(12px,2vw,16px) clamp(20px,3vw,32px)', fontSize: 'clamp(13px,1.3vw,15px)' }}>
            <Zap size={17} />
            Получить смету бесплатно
          </a>
          <a href="tel:+79991263070"
            className="btn-outline inline-flex items-center justify-center gap-2 rounded"
            style={{ padding: 'clamp(12px,2vw,16px) clamp(20px,3vw,32px)', fontSize: 'clamp(13px,1.3vw,15px)' }}>
            <Phone size={17} />
            +7 (999) 126-30-70
          </a>
        </motion.div>

        {/* Price pills */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.82 }}
          className="flex flex-wrap gap-2 mb-10">
          {[
            { label: 'Асфальтирование', price: 'от 300 ₽/м²' },
            { label: 'Ямочный ремонт', price: 'от 450 ₽/м²' },
            { label: 'Плитка', price: 'от 450 ₽/м²' },
          ].map((p) => (
            <div key={p.label} className="glass rounded-full inline-flex items-center gap-2"
              style={{ padding: '6px 14px', fontSize: 13 }}>
              <span style={{ color: '#888' }}>{p.label}</span>
              <span className="font-oswald font-semibold" style={{ color: '#F5A623', fontSize: 14 }}>{p.price}</span>
            </div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.92 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          {STATS.map((s, i) => (
            <div key={i}>
              <Counter num={s.num} suffix={s.suffix} />
              <div className="font-dm text-sm mt-1" style={{ color: '#666' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 9, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
        style={{ color: '#444' }}>
        <span className="font-dm text-xs tracking-widest uppercase">Скролл</span>
        <ChevronDown size={18} />
      </motion.div>
    </section>
  )
}
