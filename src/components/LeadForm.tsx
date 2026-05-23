import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Loader, Send, User, Phone as PhoneIcon } from 'lucide-react'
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
    const leadData = { name: form.name.trim(), phone: form.phone, service: form.service, details: form.details.trim(), source: source || window.location.pathname }
    try {
      await Promise.allSettled([
        sendTelegramNotification(leadData),
        supabase ? supabase.from('leads').insert([{ ...leadData, status: 'new' }]) : Promise.resolve(null),
      ])
      setSuccess(true)
    } catch {
      toast.error('Ошибка. Позвоните: +7 (999) 126-30-70')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="text-center py-10 px-4">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: 'spring', stiffness: 180 }}>
          <div className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center"
            style={{ background: 'rgba(240,165,0,0.1)', border: '1px solid rgba(240,165,0,0.2)' }}>
            <CheckCircle size={32} style={{ color: '#F0A500' }} />
          </div>
        </motion.div>
        <h3 className="font-oswald text-xl font-semibold text-white uppercase tracking-wide mb-2">Заявка принята!</h3>
        <p className="font-dm text-sm" style={{ color: '#666' }}>Перезвоним в течение 15 минут в рабочее время</p>
      </motion.div>
    )
  }

  return (
    <div className={compact ? '' : ''}>
      <div className="space-y-3">
        {/* Name */}
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <User size={15} style={{ color: '#444' }} />
          </div>
          <input
            type="text"
            placeholder="Ваше имя"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            className={`input-field pl-11 ${errors.name ? 'error' : ''}`} />
          {errors.name && <p className="font-inter text-xs text-red-500 mt-1 pl-1">{errors.name}</p>}
        </div>

        {/* Phone */}
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <PhoneIcon size={15} style={{ color: '#444' }} />
          </div>
          <input
            type="tel"
            placeholder="+7 (___) ___-__-__"
            value={form.phone}
            onChange={e => setForm(f => ({ ...f, phone: formatPhone(e.target.value) }))}
            className={`input-field pl-11 ${errors.phone ? 'error' : ''}`} />
          {errors.phone && <p className="font-inter text-xs text-red-500 mt-1 pl-1">{errors.phone}</p>}
        </div>

        {/* Service */}
        {!compact && (
          <select value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}>
            <option value="">Услуга (необязательно)</option>
            {SERVICES.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          </select>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="btn-primary w-full rounded-xl font-inter gap-2"
          style={{ padding: '15px 24px', fontSize: 14 }}>
          {loading ? <Loader size={16} className="animate-spin" /> : <Send size={15} />}
          {loading ? 'Отправка...' : 'Получить смету бесплатно'}
        </button>

        <p className="font-inter text-xs text-center" style={{ color: '#333' }}>
          Нажимая кнопку, вы соглашаетесь с{' '}
          <a href="/privacy" className="hover:text-amber-400 transition-colors" style={{ color: '#444' }}>политикой конфиденциальности</a>
        </p>
      </div>
    </div>
  )
}
