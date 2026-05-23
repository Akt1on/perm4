import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Phone, Star, ArrowRight, MapPin, Clock } from 'lucide-react'

/* ── Particle field ── */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (window.innerWidth < 1024) return
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    let mouse = { x: W / 2, y: H / 2, active: false }

    const dots = Array.from({ length: 70 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.2 + 0.3,
      opacity: Math.random() * 0.5 + 0.2
    }))

    const onMouseMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true }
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
        ctx.fillStyle = `rgba(240,165,0,${d.opacity})`; ctx.fill()
      })
      dots.forEach((a, i) => {
        dots.slice(i + 1).forEach(b => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 120) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(240,165,0,${0.09 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5; ctx.stroke()
          }
        })
        if (mouse.active) {
          const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y)
          if (dm < 200) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(240,165,0,${0.22 * (1 - dm / 200)})`
            ctx.lineWidth = 0.7; ctx.stroke()
          }
        }
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', onMouseMove); window.removeEventListener('resize', onResize) }
  }, [])
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0.4, zIndex: 2 }} />
}

/* ── Counter ── */
function Counter({ num, suffix, prefix = '' }: { num: number; suffix: string; prefix?: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        let cur = 0
        const dur = 1400
        const start = performance.now()
        const step = (now: number) => {
          const p = Math.min((now - start) / dur, 1)
          const ease = 1 - Math.pow(1 - p, 3)
          cur = Math.round(ease * num)
          setVal(cur)
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
        obs.disconnect()
      }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [num])
  return (
    <div ref={ref} className="font-bebas leading-none gradient-text" style={{ fontSize: 'clamp(40px, 5vw, 60px)' }}>
      {prefix}{val.toLocaleString('ru-RU')}{suffix}
    </div>
  )
}

const STATS = [
  { num: 15, suffix: '+', label: 'Лет на рынке' },
  { num: 500, suffix: '+', label: 'Объектов сдано' },
  { num: 3, suffix: '', label: 'Года гарантия' },
  { num: 0, suffix: '', prefix: '', label: 'Замер — бесплатно', text: '0 ₽' },
]

export default function Hero() {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden noise"
      style={{ minHeight: '100svh', background: 'linear-gradient(160deg, #060606 0%, #0C0C0C 50%, #080808 100%)' }}>

      {/* Bg grid */}
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: 'linear-gradient(rgba(240,165,0,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(240,165,0,0.8) 1px, transparent 1px)',
        backgroundSize: '80px 80px', opacity: 0.018
      }} />

      <ParticleField />

      {/* Ambient glows */}
      <div className="absolute pointer-events-none" style={{ top: '-5%', left: '-10%', width: 700, height: 700, background: 'radial-gradient(circle, rgba(240,165,0,0.06) 0%, transparent 65%)', zIndex: 1 }} />
      <div className="absolute pointer-events-none" style={{ bottom: '0%', right: '-5%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(255,87,34,0.05) 0%, transparent 65%)', zIndex: 1 }} />
      <div className="absolute pointer-events-none" style={{ top: '40%', left: '55%', width: 300, height: 300, background: 'radial-gradient(circle, rgba(240,165,0,0.04) 0%, transparent 65%)', zIndex: 1 }} />

      {/* Scan line */}
      <div className="absolute left-0 right-0 h-px animate-scan pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, rgba(240,165,0,0.15), transparent)', zIndex: 3 }} />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ paddingTop: 'clamp(120px, 18vw, 150px)', paddingBottom: 'clamp(70px, 8vw, 100px)' }}>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div>
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.55, ease: [0.16,1,0.3,1] }}
              className="inline-flex items-center gap-3 mb-7 px-4 py-2 rounded-full glass">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="font-inter text-xs font-medium" style={{ color: '#B0B0B0' }}>
                Принимаем заявки · Работаем по 44-ФЗ
              </span>
              <div className="flex gap-0.5 ml-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="#F0A500" stroke="none" />)}
              </div>
            </motion.div>

            {/* Main heading */}
            <div className="mb-2 overflow-hidden">
              <motion.h1
                initial={{ y: '115%' }} animate={{ y: 0 }}
                transition={{ delay: 0.25, duration: 0.7, ease: [0.16,1,0.3,1] }}
                className="font-oswald font-bold text-white uppercase"
                style={{ fontSize: 'clamp(42px, 9vw, 112px)', lineHeight: 0.92, letterSpacing: '-0.01em' }}>
                АСФАЛЬТИ
              </motion.h1>
            </div>
            <div className="mb-2 overflow-hidden">
              <motion.h1
                initial={{ y: '115%' }} animate={{ y: 0 }}
                transition={{ delay: 0.35, duration: 0.7, ease: [0.16,1,0.3,1] }}
                className="font-oswald font-bold uppercase gradient-text"
                style={{ fontSize: 'clamp(42px, 9vw, 112px)', lineHeight: 0.92, letterSpacing: '-0.01em' }}>
                РОВАНИЕ
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-1">
              <motion.div
                initial={{ y: '115%' }} animate={{ y: 0 }}
                transition={{ delay: 0.43, duration: 0.7, ease: [0.16,1,0.3,1] }}
                className="flex items-baseline gap-4">
                <h2 className="font-oswald font-light text-white uppercase"
                  style={{ fontSize: 'clamp(26px, 4.5vw, 56px)', letterSpacing: '0.12em', color: '#606060' }}>
                  В ПЕРМИ
                </h2>
                <div className="flex items-center gap-2" style={{ color: '#404040' }}>
                  <MapPin size={14} />
                  <span className="font-inter text-xs">Пермский край</span>
                </div>
              </motion.div>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.55 }}
              className="font-dm leading-relaxed mb-8 max-w-md"
              style={{ fontSize: 'clamp(14px, 1.6vw, 17px)', color: '#707070', marginTop: 20 }}>
              Профессиональная укладка асфальта и тротуарной плитки. Vögele и JCB в собственности. Работаем от 20 м². Гарантия 3 года.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.68, duration: 0.5 }}
              className="flex flex-wrap gap-3 mb-10">
              <a href="/kontakty#zayavka"
                className="btn-primary rounded-lg inline-flex items-center gap-2"
                style={{ padding: 'clamp(13px,1.8vw,16px) clamp(22px,2.8vw,30px)', fontSize: 'clamp(12px,1.2vw,14px)' }}>
                Получить смету — бесплатно
                <ArrowRight size={16} />
              </a>
              <a href="tel:+79991263070"
                className="btn-outline rounded-lg inline-flex items-center gap-2"
                style={{ padding: 'clamp(13px,1.8vw,16px) clamp(22px,2.8vw,30px)', fontSize: 'clamp(12px,1.2vw,14px)' }}>
                <Phone size={15} />
                +7 (999) 126-30-70
              </a>
            </motion.div>

            {/* Service pills */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-2 mb-10">
              {[
                { label: 'Асфальтирование', price: 'от 300 ₽/м²' },
                { label: 'Ямочный ремонт', price: 'от 450 ₽/м²' },
                { label: 'Плитка', price: 'от 450 ₽/м²' },
              ].map((p) => (
                <div key={p.label} className="glass rounded-lg inline-flex items-center gap-2 transition-all hover:border-amber-400/20"
                  style={{ padding: '7px 13px', fontSize: 12 }}>
                  <span style={{ color: '#606060' }}>{p.label}</span>
                  <span className="w-px h-3" style={{ background: 'rgba(255,255,255,0.1)' }} />
                  <span className="font-oswald font-semibold gradient-text-cool" style={{ fontSize: 13 }}>{p.price}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Stats panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: [0.16,1,0.3,1] }}
            className="hidden lg:block">
            <div className="glass rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(240,165,0,0.1)' }}>
              {/* Header */}
              <div className="px-6 py-4 flex items-center gap-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(240,165,0,0.03)' }}>
                <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center font-bebas text-black text-lg shadow-lg shadow-amber-400/20">59</div>
                <div>
                  <div className="font-oswald text-white text-sm uppercase tracking-widest font-semibold">Пермь Асфальт</div>
                  <div className="text-xs font-inter" style={{ color: '#444' }}>с 2010 года · г. Пермь</div>
                </div>
                <div className="ml-auto flex items-center gap-1.5 text-green-400">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  <span className="font-inter text-xs">Работаем</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-px" style={{ background: 'rgba(255,255,255,0.05)' }}>
                {[
                  { label: 'Лет на рынке', val: '15+', sub: 'Основана в 2010' },
                  { label: 'Объектов сдано', val: '500+', sub: 'Гарантированно' },
                  { label: 'Гарантия', val: '3 года', sub: 'Письменная' },
                  { label: 'Замер', val: '0 ₽', sub: 'Бесплатный выезд' },
                ].map((s, i) => (
                  <div key={i} className="px-6 py-5" style={{ background: '#0C0C0C' }}>
                    <div className="font-bebas gradient-text" style={{ fontSize: 38 }}>{s.val}</div>
                    <div className="font-oswald text-xs uppercase tracking-wider font-medium" style={{ color: '#888', marginBottom: 2 }}>{s.label}</div>
                    <div className="font-inter text-xs" style={{ color: '#444' }}>{s.sub}</div>
                  </div>
                ))}
              </div>

              {/* Bottom CTA */}
              <div className="px-6 py-5 flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="flex items-center gap-2 font-inter text-xs" style={{ color: '#555' }}>
                  <Clock size={12} />
                  Пн–Сб 8:00–20:00
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={11} fill="#F0A500" stroke="none" />)}
                  <span className="font-inter text-xs ml-1" style={{ color: '#888' }}>4.9 / 127 отзывов</span>
                </div>
              </div>
            </div>

            {/* Trust logos row */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: 'Vögele', sub: 'Укладчики' },
                { label: 'JCB', sub: 'Экскаваторы' },
                { label: 'Wirtgen', sub: 'Катки' },
              ].map((t) => (
                <div key={t.label} className="glass rounded-lg px-4 py-3 text-center hover:border-amber-400/20 transition-all">
                  <div className="font-bebas text-white" style={{ fontSize: 20, letterSpacing: '0.05em' }}>{t.label}</div>
                  <div className="font-inter text-xs" style={{ color: '#444' }}>{t.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom stats (mobile) */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
          className="lg:hidden grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10 mt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {[
            { val: '15+', label: 'Лет на рынке' },
            { val: '500+', label: 'Объектов' },
            { val: '3 г.', label: 'Гарантия' },
            { val: '0 ₽', label: 'Замер' },
          ].map((s, i) => (
            <div key={i}>
              <div className="font-bebas gradient-text" style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}>{s.val}</div>
              <div className="font-inter text-xs mt-1" style={{ color: '#555' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        style={{ color: '#333' }}>
        <span className="font-inter text-xs tracking-[0.2em] uppercase" style={{ fontSize: 10 }}>Смотреть</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  )
}
