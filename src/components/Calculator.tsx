import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, Zap, ArrowRight } from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#F0A500', '#FF5722', '#555555']

function SliderCalc() {
  const [area, setArea] = useState(300)
  const [type, setType] = useState('asphalt')
  const [base, setBase] = useState('new')
  const [urgent, setUrgent] = useState(false)

  const prices: Record<string, number> = { asphalt: 350, tile: 500, gravel: 200 }
  const baseCoef = base === 'demolish' ? 1.25 : 1
  const urgentCoef = urgent ? 1.2 : 1
  const mat = Math.round(area * prices[type] * 0.45 * baseCoef * urgentCoef)
  const work = Math.round(area * prices[type] * 0.4 * baseCoef * urgentCoef)
  const tech = Math.round(area * prices[type] * 0.15 * baseCoef * urgentCoef)
  const total = mat + work + tech
  const data = [{ name: 'Материалы', value: mat }, { name: 'Работа', value: work }, { name: 'Техника', value: tech }]
  const fmt = (n: number) => n.toLocaleString('ru-RU') + ' ₽'

  const TYPE_OPTS = [['asphalt', 'Асфальт'], ['tile', 'Плитка'], ['gravel', 'Щебень']] as const
  const BASE_OPTS = [['new', 'Новое основание'], ['demolish', 'Со сносом старого']] as const

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
      {/* Controls */}
      <div className="space-y-7">
        <div>
          <label className="font-inter text-xs uppercase tracking-widest mb-3 block" style={{ color: '#555' }}>Тип покрытия</label>
          <div className="flex gap-2">
            {TYPE_OPTS.map(([v, l]) => (
              <button key={v} onClick={() => setType(v)}
                className="flex-1 py-2.5 rounded-xl text-xs font-inter font-medium transition-all duration-200"
                style={{
                  background: type === v ? '#F0A500' : '#141414',
                  color: type === v ? '#000' : '#666',
                  border: type === v ? 'none' : '1px solid rgba(255,255,255,0.06)',
                  fontWeight: type === v ? 600 : 400
                }}>{l}</button>
            ))}
          </div>
        </div>

        <div>
          <label className="font-inter text-xs uppercase tracking-widest mb-3 flex items-center justify-between" style={{ color: '#555' }}>
            <span>Площадь</span>
            <span className="font-bebas gradient-text" style={{ fontSize: 22, letterSpacing: '0.03em' }}>{area.toLocaleString('ru-RU')} м²</span>
          </label>
          <input type="range" min={20} max={5000} value={area} onChange={e => setArea(+e.target.value)}
            style={{ background: `linear-gradient(to right, #F0A500 ${(area - 20) / 4980 * 100}%, rgba(255,255,255,0.08) ${(area - 20) / 4980 * 100}%)` }} />
          <div className="flex justify-between font-inter text-xs mt-1.5" style={{ color: '#333' }}>
            <span>20 м²</span><span>5 000 м²</span>
          </div>
        </div>

        <div>
          <label className="font-inter text-xs uppercase tracking-widest mb-3 block" style={{ color: '#555' }}>Состояние основания</label>
          <div className="grid grid-cols-2 gap-2">
            {BASE_OPTS.map(([v, l]) => (
              <button key={v} onClick={() => setBase(v)}
                className="py-2.5 rounded-xl text-xs font-inter transition-all duration-200"
                style={{
                  background: base === v ? 'rgba(240,165,0,0.1)' : '#141414',
                  color: base === v ? '#F0A500' : '#666',
                  border: base === v ? '1px solid rgba(240,165,0,0.2)' : '1px solid rgba(255,255,255,0.06)'
                }}>{l}</button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl" style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <div className="font-inter text-sm font-medium text-white">Срочное выполнение</div>
            <div className="font-inter text-xs mt-0.5" style={{ color: '#555' }}>+20% к стоимости</div>
          </div>
          <button onClick={() => setUrgent(!urgent)}
            className="relative w-11 h-6 rounded-full transition-colors duration-200"
            style={{ background: urgent ? '#F0A500' : '#2A2A2A' }}>
            <div className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-200"
              style={{ left: urgent ? '22px' : '2px' }} />
          </button>
        </div>
      </div>

      {/* Result */}
      <div>
        <div className="p-6 rounded-2xl" style={{ background: '#0E0E0E', border: '1px solid rgba(240,165,0,0.1)' }}>
          <div className="text-center mb-6">
            <div className="font-inter text-xs uppercase tracking-widest mb-2" style={{ color: '#555' }}>Примерная стоимость</div>
            <div className="font-bebas gradient-text" style={{ fontSize: 52 }}>{fmt(total)}</div>
            <div className="font-inter text-xs mt-1" style={{ color: '#444' }}>Окончательная цена после замера</div>
          </div>

          <div className="h-36 mb-5">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" innerRadius={40} outerRadius={64} paddingAngle={3} dataKey="value" stroke="none">
                  {data.map((_, index) => <Cell key={index} fill={COLORS[index]} />)}
                </Pie>
                <Tooltip formatter={(v: number) => fmt(v)} contentStyle={{ background: '#0E0E0E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontFamily: 'Inter', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 mb-5">
            {data.map((d, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                  <span className="font-inter text-xs" style={{ color: '#666' }}>{d.name}</span>
                </div>
                <span className="font-inter text-xs font-medium" style={{ color: '#B0B0B0' }}>{fmt(d.value)}</span>
              </div>
            ))}
          </div>

          <a href="/kontakty#zayavka"
            className="btn-primary w-full rounded-xl font-inter text-sm flex items-center justify-center gap-2"
            style={{ padding: '13px 20px' }}>
            Уточнить цену
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Calculator() {
  return (
    <section className="py-28" style={{ background: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="section-label mb-4 block">Онлайн-калькулятор</span>
            <h2 className="font-oswald font-bold text-white uppercase"
              style={{ fontSize: 'clamp(28px, 4vw, 46px)', lineHeight: 1 }}>
              Рассчитайте стоимость<br />
              <span className="gradient-text">за 30 секунд</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-gold self-start sm:self-auto">
            <Zap size={14} style={{ color: '#F0A500' }} />
            <span className="font-inter text-xs" style={{ color: '#888' }}>Расчёт ориентировочный. Точная цена — после замера</span>
          </div>
        </div>

        <SliderCalc />
      </div>
    </section>
  )
}
