import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, Send, ArrowRight } from 'lucide-react'

const LINKS = [
  { label: 'Главная', to: '/' },
  { label: 'Услуги', to: '/uslugi' },
  { label: 'Цены 2025', to: '/ceny' },
  { label: 'Объекты', to: '/obekty' },
  { label: 'О компании', to: '/o-nas' },
  { label: 'Отзывы', to: '/otzyvy' },
  { label: 'Контакты', to: '/kontakty' },
]

const SERVICES_LINKS = [
  { label: 'Асфальтирование', to: '/uslugi/asfaltirovanie' },
  { label: 'Ямочный ремонт', to: '/uslugi/yamochnyj-remont' },
  { label: 'Тротуарная плитка', to: '/uslugi/trotuarnaya-plitka' },
  { label: 'Демонтаж асфальта', to: '/uslugi/demontazh-asfalta' },
  { label: 'Земляные работы', to: '/uslugi/zemlyanie-raboty' },
  { label: 'Аренда техники', to: '/uslugi/arenda-tekhniki' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0D0D0D] border-t border-[rgba(255,255,255,0.06)]" itemScope itemType="https://schema.org/Organization">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-10 h-10 bg-amber-400 rounded-lg flex items-center justify-center font-bebas text-black text-xl shadow-md shadow-amber-400/20">
                59
              </div>
              <div>
                <div className="font-oswald text-white text-sm font-semibold uppercase tracking-widest leading-none">
                  Пермь Асфальт
                </div>
                <div className="text-[10px] text-[#555] tracking-widest uppercase mt-0.5">с 2010 года</div>
              </div>
            </Link>
            <p className="text-[#555] text-xs font-dm leading-relaxed mb-5" itemProp="description">
              Профессиональное асфальтирование в Перми и Пермском крае. Гарантия 3 года. Более 500 объектов.
            </p>
            <div className="flex gap-3">
              <a href="tel:+79991263070"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-amber-400 hover:bg-amber-400/10 transition-colors"
                aria-label="Позвонить">
                <Phone size={16} />
              </a>
              <a href="https://wa.me/79991263070"
                target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-[#25D366] hover:bg-green-400/10 transition-colors"
                aria-label="WhatsApp">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-oswald text-white text-sm uppercase tracking-widest font-semibold mb-4">Навигация</h3>
            <ul className="space-y-2">
              {LINKS.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[#555] text-sm font-dm hover:text-amber-400 transition-colors flex items-center gap-1 group">
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-oswald text-white text-sm uppercase tracking-widest font-semibold mb-4">Услуги</h3>
            <ul className="space-y-2">
              {SERVICES_LINKS.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[#555] text-sm font-dm hover:text-amber-400 transition-colors flex items-center gap-1 group">
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-oswald text-white text-sm uppercase tracking-widest font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+79991263070"
                  className="flex items-start gap-3 group"
                  itemProp="telephone">
                  <Phone size={15} className="text-amber-400 mt-0.5 shrink-0" />
                  <span className="text-[#888] text-sm font-dm group-hover:text-amber-400 transition-colors">+7 (999) 126-30-70</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/79991263070"
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-3 group">
                  <Send size={15} className="text-[#25D366] mt-0.5 shrink-0" />
                  <span className="text-[#888] text-sm font-dm group-hover:text-white transition-colors">WhatsApp</span>
                </a>
              </li>
              <li className="flex items-start gap-3" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                <MapPin size={15} className="text-amber-400 mt-0.5 shrink-0" />
                <span className="text-[#888] text-sm font-dm" itemProp="streetAddress">г. Пермь, Шоссе Космонавтов, 328Л</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={15} className="text-amber-400 mt-0.5 shrink-0" />
                <span className="text-[#888] text-sm font-dm">Круглосуточно, без выходных</span>
              </li>
            </ul>

            <a href="/kontakty#zayavka"
              className="mt-5 btn-amber px-5 py-2.5 rounded text-sm inline-flex items-center gap-2 font-oswald uppercase tracking-wide">
              Оставить заявку
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[rgba(255,255,255,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[#333] text-xs font-dm">
            © {year} Пермь Асфальт 59. Все права защищены.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[#222] text-xs font-dm">ИНН: 5906999999</span>
            <Link to="/admin/login" className="text-[#1a1a1a] text-xs font-dm hover:text-[#333] transition-colors">
              Вход
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
