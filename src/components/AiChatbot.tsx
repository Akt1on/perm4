import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Bot, Minimize2 } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const SYSTEM_PROMPT = `Ты AI-консультант компании "Пермь Асфальт 59". Отвечай кратко (2-4 предложения), по-деловому, на русском языке.

Ключевые факты:
- Асфальтирование от 300 руб/м², ямочный ремонт от 450 руб/м², тротуарная плитка от 450 руб/м²
- Работаем с 2010 года, более 500 объектов
- Гарантия 3 года, выезд и замер бесплатно
- Телефон: +7 (999) 126-30-70
- Работаем по всему Пермскому краю
- Своя техника: Vögele, JCB
- Работаем по 44-ФЗ и 223-ФЗ

В конце каждого ответа предлагай оставить заявку или позвонить.`

// Статичные ответы — используются когда API ключ не задан
const FALLBACK_ANSWERS: Record<string, string> = {
  default: 'Для получения точной информации позвоните нам: +7 (999) 126-30-70. Выезд замерщика — бесплатно!',
  цена: 'Асфальтирование от 300 ₽/м², тротуарная плитка от 450 ₽/м², ямочный ремонт от 450 ₽/м². Точную смету рассчитаем бесплатно — позвоните +7 (999) 126-30-70.',
  стоимость: 'Асфальтирование от 300 ₽/м², тротуарная плитка от 450 ₽/м², ямочный ремонт от 450 ₽/м². Точную смету рассчитаем бесплатно — позвоните +7 (999) 126-30-70.',
  сколько: 'Асфальтирование от 300 ₽/м², тротуарная плитка от 450 ₽/м², ямочный ремонт от 450 ₽/м². Точную смету рассчитаем бесплатно — позвоните +7 (999) 126-30-70.',
  гарантия: 'Мы даём письменную гарантию 3 года на все виды работ. Работаем с 2010 года — более 500 объектов по Перми и краю. Звоните: +7 (999) 126-30-70.',
  срок: 'Сроки зависят от объёма: небольшие участки — 1–2 дня, крупные объекты — от 3 дней. Выезд замерщика в день обращения, бесплатно. Звоните: +7 (999) 126-30-70.',
  привет: 'Здравствуйте! Я помогу с вопросами об асфальтировании. Расскажу о ценах, сроках и технологиях. Звоните: +7 (999) 126-30-70.',
}

function getFallbackAnswer(text: string): string {
  const lower = text.toLowerCase()
  for (const key of Object.keys(FALLBACK_ANSWERS)) {
    if (key !== 'default' && lower.includes(key)) return FALLBACK_ANSWERS[key]
  }
  return FALLBACK_ANSWERS.default
}

export default function AiChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Привет! Я AI-консультант Пермь Асфальт 59. Помогу рассчитать стоимость, расскажу о технологиях и сроках. Чем могу помочь?' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const typewriterEffect = (text: string) => {
    setMessages(prev => [...prev, { role: 'assistant', content: '' }])
    let i = 0
    const timer = setInterval(() => {
      if (i < text.length) {
        setMessages(prev => {
          const updated = [...prev]
          updated[updated.length - 1] = { role: 'assistant', content: text.slice(0, i + 1) }
          return updated
        })
        i++
      } else {
        clearInterval(timer)
      }
    }, 15)
  }

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

      // Если ключ не задан — используем статичные ответы
      if (!apiKey) {
        await new Promise(r => setTimeout(r, 600))
        typewriterEffect(getFallbackAnswer(userMsg))
        setLoading(false)
        return
      }

      // ВАЖНО: прямой вызов Anthropic API из браузера раскрывает ключ.
      // В продакшене используйте Vercel Edge Functions / API Routes.
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 300,
          system: SYSTEM_PROMPT,
          messages: [...messages, { role: 'user', content: userMsg }].map(m => ({
            role: m.role, content: m.content
          }))
        })
      })

      if (!res.ok) {
        typewriterEffect(getFallbackAnswer(userMsg))
        setLoading(false)
        return
      }

      const data = await res.json()
      const text = data.content?.[0]?.text || getFallbackAnswer(userMsg)
      typewriterEffect(text)
    } catch {
      typewriterEffect('Технические неполадки. Позвоните: +7 (999) 126-30-70')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #F5A623, #FF6B35)' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}>
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X size={24} className="text-black" /></motion.div>
            : <motion.div key="bot" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><Bot size={24} className="text-black" /></motion.div>
          }
        </AnimatePresence>
        {!open && <span className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-[#0A0A0A]" />}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-28 right-6 z-50 w-80 sm:w-96 flex flex-col rounded-2xl overflow-hidden shadow-2xl"
            style={{ maxHeight: '500px', border: '1px solid rgba(255,255,255,0.1)' }}>

            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-[#111]"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, #F5A623, #FF6B35)' }}>
                <Bot size={18} className="text-black" />
              </div>
              <div className="flex-1">
                <div className="text-white font-semibold text-sm font-oswald tracking-wide">AI-консультант</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-green-400 text-xs">Онлайн</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-[#666] hover:text-white transition-colors">
                <Minimize2 size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0D0D0D]" style={{ maxHeight: '340px' }}>
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-amber-400 text-black font-medium'
                      : 'bg-[#1A1A1A] text-[#ccc] border border-[rgba(255,255,255,0.06)]'
                  }`}>
                    {msg.content}
                    {loading && i === messages.length - 1 && msg.role === 'assistant' && msg.content === '' && (
                      <span className="inline-flex gap-1 mt-1">
                        {[0,1,2].map(j => <span key={j} className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: `${j*0.15}s` }} />)}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex gap-2 p-3 bg-[#111]" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Спросите о ценах, сроках..."
                className="flex-1 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded-lg px-3 py-2 text-white text-sm placeholder-[#555] focus:outline-none focus:border-amber-400 transition-colors" />
              <button onClick={sendMessage} disabled={loading || !input.trim()}
                className="w-9 h-9 rounded-lg bg-amber-400 flex items-center justify-center hover:bg-amber-500 transition-colors disabled:opacity-50 shrink-0">
                <Send size={16} className="text-black" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
