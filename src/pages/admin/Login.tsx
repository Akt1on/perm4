import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, Eye, EyeOff, Loader, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // If already logged in — redirect
  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate('/admin', { replace: true })
    })
  }, [navigate])

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      setError('Введите email и пароль')
      return
    }
    setLoading(true)
    setError('')
    try {
      if (!supabase) throw new Error('Supabase не настроен. Добавьте переменные окружения.')
      const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (err) {
        if (err.message.includes('Invalid login')) throw new Error('Неверный email или пароль')
        throw new Error(err.message)
      }
      navigate('/admin', { replace: true })
    } catch (e: any) {
      setError(e.message || 'Ошибка входа')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = "w-full bg-[#111] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white placeholder-[#444] focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20 transition-all text-sm font-dm"

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm">

        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-amber-400 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-400/20">
            <span className="font-bebas text-black text-2xl">59</span>
          </div>
          <h1 className="font-oswald text-2xl font-bold text-white uppercase tracking-wider">Панель управления</h1>
          <p className="text-[#555] text-sm font-dm mt-1">Пермь Асфальт 59</p>
        </div>

        <div className="p-7 rounded-2xl glass space-y-4">
          <div>
            <label className="text-[#555] text-xs font-dm uppercase tracking-wider mb-2 block">Email</label>
            <input
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              type="email"
              autoComplete="email"
              placeholder="admin@permasfalt.ru"
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-[#555] text-xs font-dm uppercase tracking-wider mb-2 block">Пароль</label>
            <div className="relative">
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="••••••••"
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                className={inputClass + ' pr-12'}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#444] hover:text-[#888] transition-colors">
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
              <AlertCircle size={16} className="text-red-400 shrink-0" />
              <p className="text-red-400 text-sm font-dm">{error}</p>
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="btn-amber w-full py-3 rounded-lg text-sm flex items-center justify-center gap-2 disabled:opacity-60 font-oswald uppercase tracking-wide">
            {loading ? <Loader size={18} className="animate-spin" /> : <Lock size={16} />}
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </div>

        {!supabase && (
          <div className="mt-6 p-4 rounded-xl border border-amber-400/20 bg-amber-400/5">
            <p className="text-amber-400/80 text-xs font-dm text-center leading-relaxed">
              ⚠️ Supabase не подключён.<br />
              Добавьте <code className="text-amber-400">VITE_SUPABASE_URL</code> и <code className="text-amber-400">VITE_SUPABASE_ANON_KEY</code> в переменные окружения Vercel.
            </p>
          </div>
        )}

        <p className="text-center text-[#222] text-xs font-dm mt-4">
          <a href="/" className="hover:text-[#444] transition-colors">← Вернуться на сайт</a>
        </p>
      </motion.div>
    </div>
  )
}
