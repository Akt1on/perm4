const items = [
  '🏆 Более 500 реализованных объектов',
  '✅ Гарантия 3 года на все работы',
  '⚡ Своя техника Vögele и JCB',
  '📋 Работаем по 44-ФЗ и 223-ФЗ',
  '🔧 Собственный асфальтобетонный завод',
  '📍 Пермь и Пермский край',
  '⭐ Рейтинг 4.9 на Яндекс.Картах',
  '🆓 Замер и смета — бесплатно',
]

export default function Ticker() {
  const repeated = [...items, ...items]
  return (
    <div className="ticker-wrap py-4 overflow-hidden" style={{ background: '#0A0A0A', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="inline-flex gap-0 animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 font-inter text-xs px-8"
            style={{ color: i % 2 === 0 ? '#444' : '#333', fontSize: 11, letterSpacing: '0.05em' }}>
            {item}
            <span style={{ color: 'rgba(240,165,0,0.2)', marginLeft: 16 }}>·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
