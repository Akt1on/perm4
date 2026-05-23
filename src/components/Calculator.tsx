import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, SlidersHorizontal, Loader } from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#F5A623', '#FF6B35', '#888888', '#444444']

function SliderCalc() {
  const [area, setArea] = useState(200)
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

  const data = [
    { name: 'Материалы', value: mat },
    { name: 'Работа', value: work },
    { name: 'Техника', value: tech },
  ]

  const fmt = (n: number) => n.toLocaleString('ru-RU') + ' ₽'

  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div className="space-y-6">
        <div>
          <label className="block text-[#888] text-sm mb-3 font-dm">Тип покрытия</label>
          <div className="flex gap-2">
            {[['asphalt', 'Асфальт'], ['tile', 'Плитка'], ['gravel', 'Щебень']].map(([v, l]) => (
              <button key={v} onClick={() => setType(v)}
                className={`flex-1 py-2 rounded text-sm font-oswald uppercase tracking-wide transition-all ${
                  type === v ? 'bg-amber-400 text-black' : 'bg-[#1A1A1A] text-[#888] hover:text-white border border-[rgba(255,255,255,0.08)]'
                }`}>{l}</button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[#888] text-sm mb-3 font-dm">Площадь: <span className="text-amber-400 font-semibold">{area} м²</span></label>
          <input type="range" min={20} max={5000} value={area} onChange={e => setArea(+e.target.value)}
            className="w-full accent-amber-400" />
          <div className="flex justify-between text-xs text-[#555] mt-1 font-dm"><span>20 м²</span><span>5000 м²</span></div>
        </div>

        <div>
          <label className="block text-[#888] text-sm mb-3 font-dm">Основание</label>
          <div className="flex gap-2">
            {[['new', 'Новое'], ['demolish', 'Со сносом старого']].map(([v, l]) => (
              <button key={v} onClick={() => setBase(v)}
                className={`flex-1 py-2 rounded text-sm transition-all font-dm ${
                  base === v ? 'bg-amber-400 text-black font-medium' : 'bg-[#1A1A1A] text-[#888] border border-[rgba(255,255,255,0.08)]'
                }`}>{l}</button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <div className={`w-11 h-6 rounded-full transition-colors relative ${urgent ? 'bg-amber-400' : 'bg-[#333]'}`}
            onClick={() => setUrgent(!urgent)}>
            <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${urgent ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </div>
          <span className="text-[#888] text-sm font-dm">Срочный заказ <span className="text-amber-400">(+20%)</span></span>
        </label>
      </div>

      <div className="text-center">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" paddingAngle={3}>
              {data.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
            </Pie>
            <Tooltip formatter={(v: number) => fmt(v)} contentStyle={{ background: '#1A1A1A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="space-y-2 mt-2">
          {data.map((d, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="flex items-center gap-2 text-[#888] font-dm">
                <span className="w-3 h-3 rounded-full" style={{ background: COLORS[i] }} />
                {d.name}
              </span>
              <span className="text-white font-dm">{fmt(d.value)}</span>
            </div>
          ))}
          <div className="flex justify-between pt-3 border-t border-[rgba(255,255,255,0.1)] font-semibold">
            <span className="font-oswald text-white uppercase tracking-wide">ИТОГО</span>
            <span className="text-amber-400 font-bebas text-xl">{fmt(total)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function AiCalc() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')

  const calculate = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    setResult('')

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!apiKey) {
      setResult('API ключ не настроен. Позвоните нам: +7 (999) 126-30-70 — рассчитаем бесплатно!')
      setLoading(false)
      return
    }

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 400,
          messages: [{
            role: 'user',
            content: `Ты калькулятор стоимости асфальтирования для компании "Пермь Асфальт 59" в Перми.
Базовые цены: асфальт от 300 руб/м², тротуарная плитка от 450 руб/м², ямочный ремонт от 450 руб/м², земляные работы от 120 руб/м².
Клиент пишет: "${prompt}"
Рассчитай ориентировочную стоимость. Выведи кратко: тип работ, площадь, цена за м², итоговая сумма. Формат: 3-4 строки, без лишних слов.`
          }]
        })
      })
      const data = await res.json()
      setResult(data.content?.[0]?.text || 'Не удалось рассчитать. Позвоните: +7 (999) 126-30-70')
    } catch {
      setResult('Ошибка. Позвоните нам: +7 (999) 126-30-70')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 items-center mb-2">
        <Zap size={16} className="text-amber-400" />
        <span className="text-[#888] text-sm font-dm">Опишите задачу свободным текстом — AI рассчитает смету</span>
      </div>
      <textarea value={prompt} onChange={e => setPrompt(e.target.value)}
        placeholder='Например: "Нужно заасфальтировать парковку 30x20 метров со сносом старого покрытия в Перми"'
        rows={4}
        className="w-full bg-[#111] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white placeholder-[#444] focus:outline-none focus:border-amber-400 transition-colors text-sm font-dm resize-none" />
      <button onClick={calculate} disabled={loading || !prompt.trim()}
        className="btn-amber px-6 py-3 rounded text-sm flex items-center gap-2 disabled:opacity-50">
        {loading ? <><Loader size={16} className="animate-spin" />AI считает...</> : <><Zap size={16} />Рассчитать</>}
      </button>
      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-xl bg-[#111] border border-amber-400/30">
            <p className="text-amber-400 text-xs font-oswald uppercase tracking-widest mb-3 flex items-center gap-2">
              <Zap size={12} /> AI-расчёт
            </p>
            <p className="text-[#ccc] text-sm leading-relaxed font-dm whitespace-pre-line">{result}</p>
            <p className="text-[#555] text-xs mt-3 font-dm">* Точная смета — после бесплатного выезда замерщика</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Calculator() {
  const [mode, setMode] = useState<'slider' | 'ai'>('slider')

  return (
    <section className="py-24 bg-[#0A0A0A]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-amber-400 text-sm font-oswald uppercase tracking-[0.3em] mb-3">Быстро и точно</p>
          <h2 className="font-oswald text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
            Калькулятор стоимости
          </h2>
        </div>

        {/* Mode switch */}
        <div className="flex justify-center mb-10">
          <div className="flex gap-1 p-1 rounded-xl glass">
            <button onClick={() => setMode('slider')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-oswald uppercase tracking-wide transition-all ${
                mode === 'slider' ? 'bg-amber-400 text-black' : 'text-[#888] hover:text-white'
              }`}>
              <SlidersHorizontal size={16} />Ползунки
            </button>
            <button onClick={() => setMode('ai')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-oswald uppercase tracking-wide transition-all ${
                mode === 'ai' ? 'bg-amber-400 text-black' : 'text-[#888] hover:text-white'
              }`}>
              <Zap size={16} />AI-режим
            </button>
          </div>
        </div>

        <motion.div key={mode} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="p-8 rounded-2xl glass">
          {mode === 'slider' ? <SliderCalc /> : <AiCalc />}
        </motion.div>

        <p className="text-center text-[#555] text-sm mt-6 font-dm">
          Точная стоимость — после бесплатного выезда замерщика. Звоните: <a href="tel:+79991263070" className="text-amber-400 hover:underline">+7 (999) 126-30-70</a>
        </p>
      </div>
    </section>
  )
}
