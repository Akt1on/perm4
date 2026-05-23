import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Loader } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { sendTelegramNotification } from '../lib/telegram'
import toast from 'react-hot-toast'
import { SERVICES } from '../data/services'

interface LeadFormProps {
  defaultService?: string
  compact?: boolean
  source?: string
}

export default function LeadForm({ defaultService = '', compact = false, source }: LeadFormProps) {
  const [form, setForm] = useState({ name: '', phone: '', service: defaultService, details: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const formatPhone = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 11)
    if (!digits) return ''
    let out = '+7'
    if (digits.length > 1) out += ' (' + digits.slice(1, 4)
    if (digits.length >= 4) out += ') ' + digits.slice(4, 7)
    if (digits.length >= 7) out += '-' + digits.slice(7, 9)
    if (digits.length >= 9) out += '-' + digits.slice(9, 11)
    return out
  }

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Введите имя (минимум 2 символа)'
    if (form.phone.replace(/\D/g, '').length < 11) e.phone = 'Введите корректный телефон'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)

    const leadData = {
      name: form.name.trim(),
      phone: form.phone,
      service: form.service,
      details: form.details.trim(),
      source: source || window.location.pathname,
    }

    try {
      // Fire both in parallel for speed
      const [telegramSent] = await Promise.allSettled([
        sendTelegramNotification(leadData),
        supabase
          ? supabase.from('leads').insert([{ ...leadData, status: 'new' }])
          : Promise.resolve(null),
      ])

      if (telegramSent.status === 'rejected' || (telegramSent.status === 'fulfilled' && !telegramSent.value)) {
        // Telegram failed but still show success — lead may be in Supabase
        console.warn('Telegram notification failed')
      }

      setSuccess(true)
    } catch (err) {
      console.error('Lead submit error:', err)
      toast.error('Ошибка отправки. Позвоните нам: +7 (999) 126-30-70')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}>
          <CheckCircle size={64} className="text-amber-400 mx-auto mb-4" />
        </motion.div>
        <h3 className="font-oswald text-2xl font-bold text-white mb-2 uppercase tracking-wider">Заявка принята!</h3>
        <p className="text-[#ccc] font-dm">Перезвоним в течение <span className="text-amber-400 font-semibold">15 минут</span></p>
        <p className="text-[#555] text-xs mt-3 font-dm">Или позвоните сами: <a href="tel:+79991263070" className="text-amber-400 hover:underline">+7 (999) 126-30-70</a></p>
      </motion.div>
    )
  }

  const inputClass = "w-full bg-[#111] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white placeholder-[#555] focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20 transition-all text-sm font-dm"

  return (
    <div className="space-y-4">
      <div>
        <input
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder="Ваше имя"
          autoComplete="name"
          className={inputClass + (errors.name ? ' border-red-500' : '')}
        />
        {errors.name && <p className="text-red-400 text-xs mt-1 font-dm">{errors.name}</p>}
      </div>

      <div>
        <input
          value={form.phone}
          onChange={e => setForm({ ...form, phone: formatPhone(e.target.value) })}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder="+7 (___) ___-__-__"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          className={inputClass + (errors.phone ? ' border-red-500' : '')}
        />
        {errors.phone && <p className="text-red-400 text-xs mt-1 font-dm">{errors.phone}</p>}
      </div>

      <select
        value={form.service}
        onChange={e => setForm({ ...form, service: e.target.value })}
        className={inputClass + ' appearance-none cursor-pointer'}
      >
        <option value="">— Выберите услугу —</option>
        {SERVICES.map(s => <option key={s.slug} value={s.title}>{s.title}</option>)}
      </select>

      {!compact && (
        <textarea
          value={form.details}
          onChange={e => setForm({ ...form, details: e.target.value })}
          placeholder="Площадь, адрес объекта или описание задачи"
          rows={3}
          className={inputClass + ' resize-none'}
        />
      )}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="btn-amber w-full py-3.5 rounded-lg text-sm flex items-center justify-center gap-2 disabled:opacity-60 font-oswald uppercase tracking-wide"
      >
        {loading
          ? <><Loader size={18} className="animate-spin" /> Отправляем...</>
          : 'Получить расчёт бесплатно'
        }
      </button>

      <p className="text-[#444] text-xs text-center font-dm">
        Нажимая кнопку, вы соглашаетесь с{' '}
        <span className="text-[#666]">обработкой персональных данных</span>
      </p>
    </div>
  )
}
