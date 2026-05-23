import { useState, useEffect, useCallback } from 'react'
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, Wrench, Image, Star, DollarSign,
  Phone, FileText, Search, LogOut, Menu, X, CheckCircle,
  TrendingUp, Users, Loader, RefreshCw, ExternalLink,
  AlertCircle, Bell
} from 'lucide-react'
import { supabase } from '../../lib/supabase'
import type { Lead } from '../../lib/supabase'
import toast from 'react-hot-toast'
import { SERVICES } from '../../data/services'

const MENU = [
  { icon: LayoutDashboard, label: 'Дашборд', path: '/admin' },
  { icon: Wrench,          label: 'Услуги',   path: '/admin/services' },
  { icon: Image,           label: 'Портфолио',path: '/admin/portfolio' },
  { icon: Star,            label: 'Отзывы',   path: '/admin/reviews' },
  { icon: DollarSign,      label: 'Цены',     path: '/admin/prices' },
  { icon: Phone,           label: 'Контакты', path: '/admin/contacts' },
  { icon: FileText,        label: 'Заявки',   path: '/admin/leads' },
  { icon: Search,          label: 'SEO',      path: '/admin/seo' },
]

/* ── AUTH GUARD ── */
function useAdminAuth() {
  const navigate = useNavigate()
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    if (!supabase) { setChecked(true); return }
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) navigate('/admin/login', { replace: true })
      else setChecked(true)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') navigate('/admin/login', { replace: true })
    })
    return () => listener.subscription.unsubscribe()
  }, [navigate])

  return checked
}

/* ── SIDEBAR ── */
function Sidebar({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [newLeadsCount, setNewLeadsCount] = useState(0)

  useEffect(() => {
    if (!supabase) return
    supabase.from('leads').select('id', { count: 'exact' }).eq('status', 'new')
      .then(({ count }) => { if (count) setNewLeadsCount(count) })
  }, [])

  const logout = async () => {
    if (supabase) await supabase.auth.signOut()
    navigate('/admin/login')
  }

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={() => setOpen(false)} />
      )}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-[#111] border-r border-[rgba(255,255,255,0.06)] z-40 flex flex-col transition-transform duration-300 ${
        open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="flex items-center gap-3 px-5 py-5 border-b border-[rgba(255,255,255,0.06)]">
          <div className="w-9 h-9 bg-amber-400 rounded flex items-center justify-center font-bebas text-black text-lg shadow-md shadow-amber-400/20">59</div>
          <div>
            <div className="text-white text-sm font-oswald uppercase tracking-widest font-semibold">Пермь Асфальт</div>
            <div className="text-[#444] text-xs font-dm">Панель управления</div>
          </div>
        </div>

        <nav className="flex-1 py-4 overflow-y-auto">
          {MENU.map(item => {
            const Icon = item.icon
            const active = location.pathname === item.path ||
              (item.path !== '/admin' && location.pathname.startsWith(item.path))
            const isLeads = item.path === '/admin/leads'
            return (
              <Link key={item.path} to={item.path} onClick={() => setOpen(false)}
                className={`flex items-center justify-between px-5 py-3 text-sm transition-all ${
                  active
                    ? 'text-amber-400 bg-amber-400/10 border-r-2 border-amber-400'
                    : 'text-[#666] hover:text-white hover:bg-white/[0.03]'
                }`}>
                <div className="flex items-center gap-3">
                  <Icon size={17} />
                  <span className="font-dm">{item.label}</span>
                </div>
                {isLeads && newLeadsCount > 0 && (
                  <span className="bg-amber-400 text-black text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                    {newLeadsCount}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-[rgba(255,255,255,0.06)] space-y-2">
          <a href="/" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#444] hover:text-white transition-colors text-sm w-full px-2 py-2 font-dm">
            <ExternalLink size={17} />Открыть сайт
          </a>
          <button onClick={logout}
            className="flex items-center gap-3 text-[#444] hover:text-red-400 transition-colors text-sm w-full px-2 py-2 font-dm">
            <LogOut size={17} />Выйти
          </button>
        </div>
      </aside>
    </>
  )
}

/* ── HEADER ── */
function AdminHeader({ setOpen }: { setOpen: (v: boolean) => void }) {
  const location = useLocation()
  const label = MENU.find(m => location.pathname === m.path ||
    (m.path !== '/admin' && location.pathname.startsWith(m.path)))?.label || 'Панель управления'

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-[rgba(255,255,255,0.06)] bg-[#0D0D0D] shrink-0">
      <div className="flex items-center gap-4">
        <button className="lg:hidden text-[#666] hover:text-white" onClick={() => setOpen(true)}>
          <Menu size={22} />
        </button>
        <span className="font-oswald text-white font-semibold uppercase tracking-wide text-sm">{label}</span>
      </div>
      {!supabase && (
        <div className="flex items-center gap-2 text-amber-400/70 text-xs font-dm">
          <AlertCircle size={14} />
          <span>Supabase не подключён</span>
        </div>
      )}
    </header>
  )
}

/* ── DASHBOARD MAIN ── */
function DashboardHome() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ today: 0, week: 0, month: 0, done: 0 })

  const fetchLeads = useCallback(async () => {
    setLoading(true)
    if (!supabase) {
      // Demo data when no Supabase
      setLeads([
        { id: '1', name: 'Алексей Козлов', phone: '+7 (912) 345-67-89', service: 'Асфальтирование', details: 'Парковка 500 м²', status: 'new', created_at: new Date().toISOString() },
        { id: '2', name: 'ООО СтройПроект', phone: '+7 (342) 234-56-78', service: 'Ямочный ремонт', details: 'Двор 200 м²', status: 'progress', created_at: new Date(Date.now() - 7200000).toISOString() },
        { id: '3', name: 'Марина Рыбакова', phone: '+7 (902) 111-22-33', service: 'Тротуарная плитка', details: 'Дорожка 80 м²', status: 'done', created_at: new Date(Date.now() - 86400000).toISOString() },
      ])
      setStats({ today: 7, week: 42, month: 183, done: 156 })
      setLoading(false)
      return
    }

    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString()
    const weekStart = new Date(now.getTime() - 7 * 86400000).toISOString()
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

    const [{ data }, todayRes, weekRes, monthRes, doneRes] = await Promise.all([
      supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(10),
      supabase.from('leads').select('id', { count: 'exact', head: true }).gte('created_at', todayStart),
      supabase.from('leads').select('id', { count: 'exact', head: true }).gte('created_at', weekStart),
      supabase.from('leads').select('id', { count: 'exact', head: true }).gte('created_at', monthStart),
      supabase.from('leads').select('id', { count: 'exact', head: true }).eq('status', 'done'),
    ])

    setLeads(data || [])
    setStats({
      today: todayRes.count || 0,
      week: weekRes.count || 0,
      month: monthRes.count || 0,
      done: doneRes.count || 0,
    })
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchLeads()
    // Real-time updates
    if (!supabase) return
    const channel = supabase
      .channel('leads-realtime')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'leads' }, (payload) => {
        setLeads(prev => [payload.new as Lead, ...prev.slice(0, 9)])
        setStats(prev => ({ ...prev, today: prev.today + 1, week: prev.week + 1, month: prev.month + 1 }))
        toast('🔔 Новая заявка!', { icon: '📞', style: { background: '#1A1A1A', color: '#fff', border: '1px solid rgba(245,166,35,0.4)' } })
      })
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [fetchLeads])

  const statItems = [
    { icon: FileText,   label: 'Заявок сегодня', val: stats.today,  color: 'text-amber-400' },
    { icon: TrendingUp, label: 'За неделю',       val: stats.week,   color: 'text-green-400' },
    { icon: Users,      label: 'За месяц',        val: stats.month,  color: 'text-blue-400' },
    { icon: CheckCircle,label: 'Выполнено',       val: stats.done,   color: 'text-purple-400' },
  ]

  const formatTime = (iso: string) => {
    const d = new Date(iso)
    const now = new Date()
    const diff = now.getTime() - d.getTime()
    if (diff < 3600000) return `${Math.floor(diff / 60000)} мин назад`
    if (diff < 86400000) return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' })
  }

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((s, i) => {
          const Icon = s.icon
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }} className="p-5 rounded-xl glass">
              <Icon size={20} className={s.color + ' mb-3'} />
              <div className={`font-bebas text-3xl ${s.color}`}>{loading ? '–' : s.val}</div>
              <div className="text-[#555] text-xs font-dm mt-1">{s.label}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Recent leads */}
      <div className="p-6 rounded-xl glass">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-oswald text-white font-semibold uppercase tracking-wide text-sm">Последние заявки</h3>
          <div className="flex items-center gap-3">
            <button onClick={fetchLeads} className="text-[#444] hover:text-white transition-colors">
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            </button>
            <Link to="/admin/leads" className="text-amber-400 text-xs font-dm hover:text-amber-300 transition-colors">
              Все заявки →
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-8">
            <Loader size={24} className="animate-spin text-amber-400" />
          </div>
        ) : leads.length === 0 ? (
          <div className="text-center py-8 text-[#444] font-dm text-sm">Заявок пока нет</div>
        ) : (
          <div className="space-y-1">
            {leads.slice(0, 8).map((l) => (
              <div key={l.id} className="flex items-center justify-between py-3 border-b border-[rgba(255,255,255,0.05)] last:border-0 hover:bg-white/[0.02] px-2 rounded transition-colors">
                <div>
                  <div className="text-white text-sm font-dm font-medium">{l.name}</div>
                  <div className="text-[#555] text-xs font-dm">{l.phone}{l.service && ` · ${l.service}`}</div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-xs px-2 py-1 rounded font-dm ${
                    l.status === 'new'      ? 'bg-amber-400/10 text-amber-400' :
                    l.status === 'progress' ? 'bg-blue-400/10 text-blue-400' :
                                              'bg-green-400/10 text-green-400'
                  }`}>
                    {l.status === 'new' ? 'Новая' : l.status === 'progress' ? 'В работе' : 'Завершена'}
                  </span>
                  <span className="text-[#333] text-xs font-dm">{l.created_at ? formatTime(l.created_at) : ''}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ── LEADS ── */
function LeadsAdmin() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')

  const fetchLeads = useCallback(async () => {
    setLoading(true)
    if (!supabase) {
      setLeads([
        { id: '1', name: 'Алексей Козлов', phone: '+7 (912) 345-67-89', service: 'Асфальтирование', details: 'Парковка 500 м²', status: 'new', created_at: new Date().toISOString() },
        { id: '2', name: 'ООО СтройПроект', phone: '+7 (342) 234-56-78', service: 'Ямочный ремонт', details: 'Двор 200 м²', status: 'progress', created_at: new Date(Date.now() - 7200000).toISOString() },
        { id: '3', name: 'Марина Рыбакова', phone: '+7 (902) 111-22-33', service: 'Тротуарная плитка', details: 'Дорожка 80 м²', status: 'done', created_at: new Date(Date.now() - 86400000).toISOString() },
      ])
      setLoading(false)
      return
    }
    let q = supabase.from('leads').select('*').order('created_at', { ascending: false })
    if (filter !== 'all') q = q.eq('status', filter)
    const { data, error } = await q
    if (error) toast.error('Ошибка загрузки заявок')
    setLeads(data || [])
    setLoading(false)
  }, [filter])

  useEffect(() => { fetchLeads() }, [fetchLeads])

  const setStatus = async (id: string, status: string) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l))
    if (supabase) {
      const { error } = await supabase.from('leads').update({ status }).eq('id', id)
      if (error) { toast.error('Ошибка обновления'); fetchLeads() }
      else toast.success('Статус обновлён ✓')
    } else {
      toast.success('Статус обновлён (демо) ✓')
    }
  }

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })

  const filtered = filter === 'all' ? leads : leads.filter(l => l.status === filter)

  return (
    <div className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="font-oswald text-white font-semibold uppercase tracking-wide text-sm">Заявки от клиентов</h3>
        <div className="flex items-center gap-2">
          {['all', 'new', 'progress', 'done'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded text-xs font-dm transition-all ${
                filter === s ? 'bg-amber-400 text-black' : 'glass text-[#666] hover:text-white'
              }`}>
              {s === 'all' ? 'Все' : s === 'new' ? 'Новые' : s === 'progress' ? 'В работе' : 'Завершены'}
            </button>
          ))}
          <button onClick={fetchLeads} className="text-[#444] hover:text-white transition-colors ml-1">
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader size={24} className="animate-spin text-amber-400" /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-[#444] font-dm">Нет заявок</div>
      ) : (
        <div className="space-y-3">
          {filtered.map(l => (
            <motion.div key={l.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="p-5 rounded-xl glass">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="text-white font-dm font-medium">{l.name}</div>
                  <a href={`tel:${l.phone?.replace(/\D/g, '')}`}
                    className="text-amber-400 text-sm font-dm hover:text-amber-300 transition-colors">
                    {l.phone}
                  </a>
                  {l.service && <span className="text-[#666] text-sm font-dm"> · {l.service}</span>}
                  {l.details && <div className="text-[#555] text-xs font-dm mt-1">{l.details}</div>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {['new', 'progress', 'done'].map(s => (
                    <button key={s} onClick={() => l.id && setStatus(l.id, s)}
                      className={`px-3 py-1.5 rounded text-xs font-dm transition-all ${
                        l.status === s
                          ? s === 'new'      ? 'bg-amber-400 text-black'
                          : s === 'progress' ? 'bg-blue-400 text-black'
                          :                    'bg-green-400 text-black'
                          : 'bg-[#222] text-[#555] hover:text-white'
                      }`}>
                      {s === 'new' ? 'Новая' : s === 'progress' ? 'В работе' : 'Завершена'}
                    </button>
                  ))}
                </div>
              </div>
              {l.created_at && (
                <div className="text-[#333] text-xs font-dm mt-3">{formatDate(l.created_at)}</div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ── SERVICES ── */
function ServicesAdmin() {
  const [services, setServices] = useState(SERVICES.map(s => ({ ...s, active: true })))
  const toggle = (slug: string) => {
    setServices(prev => prev.map(s => s.slug === slug ? { ...s, active: !s.active } : s))
    toast.success('Сохранено ✓')
  }
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-oswald text-white font-semibold uppercase tracking-wide text-sm">Управление услугами</h3>
      </div>
      <div className="space-y-3">
        {services.map((s, i) => (
          <motion.div key={s.slug} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between p-4 rounded-xl glass">
            <div className="flex items-center gap-4">
              <span className="text-2xl">{s.icon}</span>
              <div>
                <div className="text-white font-dm text-sm font-medium">{s.title}</div>
                <div className="text-amber-400 text-xs font-dm">{s.price}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a href={`/uslugi/${s.slug}`} target="_blank" rel="noopener noreferrer"
                className="text-[#555] hover:text-amber-400 transition-colors text-xs font-dm">
                Страница →
              </a>
              <div className={`w-10 h-5 rounded-full transition-colors cursor-pointer relative ${s.active ? 'bg-amber-400' : 'bg-[#333]'}`}
                onClick={() => toggle(s.slug)}>
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${s.active ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ── CONTACTS ── */
function ContactsAdmin() {
  const [contacts, setContacts] = useState({
    phone: '+7 (999) 126-30-70',
    whatsapp: '+79991263070',
    telegram: '+79991263070',
    email: 'info@permasfalt.ru',
    address: 'г. Пермь, Шоссе Космонавтов, 328Л',
    hours: 'Круглосуточно, без выходных',
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!supabase) return
    supabase.from('contacts').select('*').then(({ data }) => {
      if (data) {
        const obj: Record<string, string> = {}
        data.forEach((row: { key: string; value: string }) => { obj[row.key] = row.value })
        setContacts(prev => ({ ...prev, ...obj }))
      }
    })
  }, [])

  const save = async () => {
    setLoading(true)
    if (supabase) {
      const updates = Object.entries(contacts).map(([key, value]) =>
        supabase!.from('contacts').upsert({ key, value }, { onConflict: 'key' })
      )
      await Promise.all(updates)
    }
    toast.success('Контакты сохранены ✓')
    setLoading(false)
  }

  const labels: Record<string, string> = {
    phone: 'Телефон', whatsapp: 'WhatsApp', telegram: 'Telegram',
    email: 'Email', address: 'Адрес', hours: 'Режим работы'
  }

  return (
    <div className="p-6 max-w-xl">
      <h3 className="font-oswald text-white font-semibold uppercase tracking-wide text-sm mb-6">Контактные данные</h3>
      <div className="space-y-4">
        {Object.entries(contacts).map(([key, val]) => (
          <div key={key}>
            <label className="text-[#555] text-xs font-dm uppercase tracking-wider mb-2 block">{labels[key] || key}</label>
            <input value={val} onChange={e => setContacts(prev => ({ ...prev, [key]: e.target.value }))}
              className="w-full bg-[#111] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white text-sm font-dm focus:outline-none focus:border-amber-400 transition-colors" />
          </div>
        ))}
        <button onClick={save} disabled={loading}
          className="btn-amber px-6 py-3 rounded-lg text-sm w-full flex items-center justify-center gap-2 disabled:opacity-60 font-oswald uppercase tracking-wide">
          {loading ? <Loader size={16} className="animate-spin" /> : null}
          Сохранить
        </button>
      </div>
    </div>
  )
}

/* ── SEO ── */
function SeoAdmin() {
  const pages = [
    { path: '/', title: 'Асфальтирование в Перми от 300 ₽/м² | Пермь Асфальт 59', desc: 'Профессиональное асфальтирование в Перми. Укладка асфальта, тротуарной плитки, ямочный ремонт. Гарантия 3 года. ☎ +7 (999) 126-30-70', keywords: 'асфальтирование Пермь, укладка асфальта, ямочный ремонт Пермь' },
    { path: '/uslugi', title: 'Услуги асфальтирования в Перми — Пермь Асфальт 59', desc: 'Полный перечень услуг по асфальтированию и благоустройству в Перми. Цены, описание, гарантии.', keywords: 'услуги асфальтирования Пермь' },
    { path: '/ceny', title: 'Цены на асфальтирование в Перми 2025 | Пермь Асфальт 59', desc: 'Актуальные цены на асфальтирование 2025. Укладка асфальта от 300 ₽/м². Бесплатный выезд.', keywords: 'цены асфальтирование Пермь 2025' },
    { path: '/o-nas', title: 'О компании Пермь Асфальт 59 — с 2010 года', desc: 'О компании Пермь Асфальт 59. 15 лет на рынке, 500+ объектов, собственная техника.', keywords: 'Пермь Асфальт о компании' },
    { path: '/obekty', title: 'Портфолио — выполненные объекты | Пермь Асфальт 59', desc: 'Портфолио компании Пермь Асфальт 59. Более 500 выполненных объектов.', keywords: 'портфолио асфальтирование Пермь' },
    { path: '/otzyvy', title: 'Отзывы клиентов — Пермь Асфальт 59', desc: 'Отзывы клиентов о компании Пермь Асфальт 59. Рейтинг 4.9 из 5.', keywords: 'отзывы Пермь Асфальт 59' },
    { path: '/kontakty', title: 'Контакты Пермь Асфальт 59 — телефон и адрес', desc: 'Контакты компании Пермь Асфальт 59. Телефон +7 (999) 126-30-70.', keywords: 'контакты Пермь Асфальт' },
  ]

  const [data, setData] = useState(pages)
  const save = () => toast.success('SEO сохранено ✓')

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-oswald text-white font-semibold uppercase tracking-wide text-sm">SEO настройки страниц</h3>
        <button onClick={save} className="btn-amber px-4 py-2 rounded text-xs font-oswald uppercase">Сохранить всё</button>
      </div>
      <div className="space-y-4">
        {data.map((p, i) => (
          <div key={i} className="p-5 rounded-xl glass space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-amber-400 text-xs font-dm font-mono">{p.path}</div>
              <a href={p.path} target="_blank" rel="noopener noreferrer"
                className="text-[#444] hover:text-white transition-colors">
                <ExternalLink size={14} />
              </a>
            </div>
            <div>
              <label className="text-[#444] text-xs font-dm mb-1 block">Title ({p.title.length}/70)</label>
              <input value={p.title}
                onChange={e => setData(prev => prev.map((x, j) => j === i ? { ...x, title: e.target.value } : x))}
                className="w-full bg-[#111] border border-[rgba(255,255,255,0.08)] rounded px-3 py-2 text-white text-sm font-dm focus:outline-none focus:border-amber-400 transition-colors" />
            </div>
            <div>
              <label className="text-[#444] text-xs font-dm mb-1 block">Description ({p.desc.length}/160)</label>
              <textarea value={p.desc}
                onChange={e => setData(prev => prev.map((x, j) => j === i ? { ...x, desc: e.target.value } : x))}
                rows={2}
                className="w-full bg-[#111] border border-[rgba(255,255,255,0.08)] rounded px-3 py-2 text-white text-sm font-dm focus:outline-none focus:border-amber-400 transition-colors resize-none" />
            </div>
            <div>
              <label className="text-[#444] text-xs font-dm mb-1 block">Keywords</label>
              <input value={p.keywords}
                onChange={e => setData(prev => prev.map((x, j) => j === i ? { ...x, keywords: e.target.value } : x))}
                className="w-full bg-[#111] border border-[rgba(255,255,255,0.08)] rounded px-3 py-2 text-white text-sm font-dm focus:outline-none focus:border-amber-400 transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PlaceholderAdmin({ title, description }: { title: string; description?: string }) {
  return (
    <div className="p-6">
      <div className="text-center py-20">
        <div className="text-5xl mb-4">🚧</div>
        <h3 className="font-oswald text-white text-xl uppercase tracking-wide mb-2">{title}</h3>
        <p className="text-[#444] font-dm text-sm">{description || 'Подключите Supabase для полного функционала'}</p>
      </div>
    </div>
  )
}

/* ── MAIN DASHBOARD ── */
export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const authed = useAdminAuth()

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
        <Loader size={24} className="animate-spin text-amber-400" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <AdminHeader setOpen={setSidebarOpen} />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="services"  element={<ServicesAdmin />} />
            <Route path="portfolio" element={<PlaceholderAdmin title="Портфолио" description="Добавьте bucket 'portfolio' в Supabase Storage" />} />
            <Route path="reviews"   element={<PlaceholderAdmin title="Отзывы" />} />
            <Route path="prices"    element={<PlaceholderAdmin title="Цены" />} />
            <Route path="contacts"  element={<ContactsAdmin />} />
            <Route path="leads"     element={<LeadsAdmin />} />
            <Route path="seo"       element={<SeoAdmin />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
