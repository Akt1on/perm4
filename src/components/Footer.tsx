import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, Send, ArrowUpRight, Mail } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Главная', to: '/' },
  { label: 'Услуги', to: '/uslugi' },
  { label: 'Цены 2025', to: '/ceny' },
  { label: 'Объекты', to: '/obekty' },
  { label: 'О компании', to: '/o-nas' },
  { label: 'Отзывы', to: '/otzyvy' },
  { label: 'Контакты', to: '/kontakty' },
]

const SERVICE_LINKS = [
  { label: 'Асфальтирование', to: '/uslugi/asfaltirovanie' },
  { label: 'Ямочный ремонт', to: '/uslugi/yamochnyj-remont' },
  { label: 'Тротуарная плитка', to: '/uslugi/trotuarnaya-plitka' },
  { label: 'Демонтаж асфальта', to: '/uslugi/demontazh-asfalta' },
  { label: 'Земляные работы', to: '/uslugi/zemlyanye-raboty' },
  { label: 'Аренда техники', to: '/uslugi/arenda-spetstekhniki' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: '#060606', borderTop: '1px solid rgba(255,255,255,0.05)' }}
      itemScope itemType="https://schema.org/Organization">

      {/* CTA Band */}
      <div style={{ background: 'linear-gradient(135deg, #0C0C0C 0%, #111 50%, #0C0C0C 100%)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <p className="section-label mb-3">Готовы начать?</p>
              <h3 className="font-oswald text-white uppercase font-bold"
                style={{ fontSize: 'clamp(24px, 4vw, 42px)', lineHeight: 1 }}>
                Получите смету<br />
                <span className="gradient-text">бесплатно и за 24 часа</span>
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="/kontakty#zayavka"
                className="btn-primary rounded-xl inline-flex items-center gap-2 font-inter"
                style={{ padding: '14px 24px', fontSize: 13 }}>
                Оставить заявку
                <ArrowUpRight size={15} />
              </a>
              <a href="tel:+79991263070"
                className="btn-outline rounded-xl inline-flex items-center gap-2 font-inter"
                style={{ padding: '14px 24px', fontSize: 13 }}>
                <Phone size={14} />
                +7 (999) 126-30-70
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5 group w-fit">
              <div className="w-9 h-9 bg-amber-400 rounded-lg flex items-center justify-center font-bebas text-black text-lg"
                style={{ boxShadow: '0 4px 16px rgba(240,165,0,0.2)' }}>59</div>
              <div>
                <div className="font-oswald text-white text-sm font-semibold uppercase tracking-widest">Пермь Асфальт</div>
                <div className="font-inter text-xs mt-0.5" style={{ color: '#333', letterSpacing: '0.15em' }}>с 2010 года</div>
              </div>
            </Link>
            <p className="font-dm text-xs leading-relaxed mb-6" style={{ color: '#444' }} itemProp="description">
              Профессиональное асфальтирование в Перми и Пермском крае. Гарантия 3 года. Более 500 объектов. Своя техника.
            </p>
            <div className="flex gap-2">
              <a href="tel:+79991263070"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center transition-colors hover:bg-amber-400/10 hover:border-amber-400/25"
                aria-label="Телефон">
                <Phone size={14} style={{ color: '#F0A500' }} />
              </a>
              <a href="https://wa.me/79991263070" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center transition-colors hover:bg-green-400/10 hover:border-green-400/25"
                aria-label="WhatsApp">
                <svg className="w-3.5 h-3.5" fill="#25D366" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a href="https://t.me/permasfalt" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center transition-colors hover:bg-blue-400/10 hover:border-blue-400/25"
                aria-label="Telegram">
                <Send size={13} style={{ color: '#229ED9' }} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-oswald text-white text-xs uppercase tracking-[0.2em] font-semibold mb-5">Навигация</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(l => (
                <li key={l.to}>
                  <Link to={l.to}
                    className="font-inter text-xs transition-colors hover:text-amber-400 flex items-center gap-1.5 group"
                    style={{ color: '#444' }}>
                    <span className="w-3 h-px bg-current opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-oswald text-white text-xs uppercase tracking-[0.2em] font-semibold mb-5">Услуги</h4>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map(l => (
                <li key={l.to}>
                  <Link to={l.to}
                    className="font-inter text-xs transition-colors hover:text-amber-400 flex items-center gap-1.5 group"
                    style={{ color: '#444' }}>
                    <span className="w-3 h-px bg-current opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-oswald text-white text-xs uppercase tracking-[0.2em] font-semibold mb-5">Контакты</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+79991263070" className="flex items-start gap-3 group">
                  <div className="w-7 h-7 rounded-lg glass flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone size={12} style={{ color: '#F0A500' }} />
                  </div>
                  <div>
                    <div className="font-inter text-xs font-medium text-white group-hover:text-amber-400 transition-colors">+7 (999) 126-30-70</div>
                    <div className="font-inter text-xs mt-0.5" style={{ color: '#333' }}>Звонки и WhatsApp</div>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg glass flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={12} style={{ color: '#F0A500' }} />
                </div>
                <div>
                  <div className="font-inter text-xs font-medium text-white">г. Пермь</div>
                  <div className="font-inter text-xs mt-0.5" style={{ color: '#333' }}>и Пермский край</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg glass flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock size={12} style={{ color: '#F0A500' }} />
                </div>
                <div>
                  <div className="font-inter text-xs font-medium text-white">Пн–Сб 8:00–20:00</div>
                  <div className="font-inter text-xs mt-0.5" style={{ color: '#333' }}>Вс по договорённости</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-inter text-xs" style={{ color: '#2A2A2A' }}>
            © {year} Пермь Асфальт 59. Все права защищены.
          </span>
          <div className="flex gap-5">
            {[
              { label: 'Политика конфиденциальности', to: '/privacy' },
              { label: 'Карта сайта', to: '/sitemap.xml' },
            ].map(l => (
              <Link key={l.to} to={l.to}
                className="font-inter text-xs transition-colors hover:text-amber-400"
                style={{ color: '#2A2A2A' }}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
