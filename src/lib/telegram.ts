// Telegram notifications — instant delivery with retry
const MAX_RETRIES = 3
const RETRY_DELAY = 1000

async function sleep(ms: number) {
  return new Promise(r => setTimeout(r, ms))
}

export interface TelegramLeadData {
  name: string
  phone: string
  service: string
  details: string
  source?: string
}

export async function sendTelegramNotification(data: TelegramLeadData): Promise<boolean> {
  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID

  if (!token || !chatId) {
    console.warn('[Telegram] Bot token or chat ID not configured')
    return false
  }

  const now = new Date()
  const timeStr = now.toLocaleString('ru-RU', {
    timeZone: 'Asia/Yekaterinburg',
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  })

  const source = data.source || 'Форма на сайте'

  const text = [
    `🔔 <b>НОВАЯ ЗАЯВКА!</b>`,
    ``,
    `👤 <b>Имя:</b> ${escapeHtml(data.name)}`,
    `📞 <b>Телефон:</b> <a href="tel:${data.phone.replace(/\D/g, '')}">${escapeHtml(data.phone)}</a>`,
    data.service ? `🔧 <b>Услуга:</b> ${escapeHtml(data.service)}` : null,
    data.details ? `📐 <b>Описание:</b> ${escapeHtml(data.details)}` : null,
    ``,
    `🕐 <b>Время:</b> ${timeStr} (Екб)`,
    `📍 <b>Источник:</b> ${escapeHtml(source)}`,
    `🌐 <b>Сайт:</b> permasfalt.ru`,
    ``,
    `<i>⚡ Перезвоните в течение 15 минут!</i>`,
  ].filter(Boolean).join('\n')

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(8000),
      })

      if (res.ok) {
        console.log(`[Telegram] Message sent successfully (attempt ${attempt})`)
        return true
      }

      const errData = await res.json().catch(() => ({}))
      console.warn(`[Telegram] API error (attempt ${attempt}):`, errData)

      if (attempt < MAX_RETRIES) await sleep(RETRY_DELAY * attempt)
    } catch (err) {
      console.warn(`[Telegram] Network error (attempt ${attempt}):`, err)
      if (attempt < MAX_RETRIES) await sleep(RETRY_DELAY * attempt)
    }
  }

  console.error('[Telegram] Failed to send after', MAX_RETRIES, 'attempts')
  return false
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
