-- Пермь Асфальт 59 — SQL миграции для Supabase
-- Выполните в SQL Editor вашего проекта Supabase

-- Заявки от клиентов
CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  service TEXT DEFAULT '',
  details TEXT DEFAULT '',
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'progress', 'done')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Услуги
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT DEFAULT '',
  short_desc TEXT DEFAULT '',
  price TEXT DEFAULT '',
  price_num INTEGER DEFAULT 0,
  icon TEXT DEFAULT '🏗️',
  active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Портфолио
CREATE TABLE IF NOT EXISTS portfolio (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT DEFAULT 'Асфальт',
  year TEXT DEFAULT '',
  area TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Отзывы
CREATE TABLE IF NOT EXISTS reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  author TEXT NOT NULL,
  company TEXT DEFAULT '',
  text TEXT NOT NULL,
  rating INTEGER DEFAULT 5,
  review_date TEXT DEFAULT '',
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Контакты (key-value)
CREATE TABLE IF NOT EXISTS contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT DEFAULT ''
);

-- SEO настройки
CREATE TABLE IF NOT EXISTS seo_pages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  page TEXT UNIQUE NOT NULL,
  title TEXT DEFAULT '',
  description TEXT DEFAULT '',
  keywords TEXT DEFAULT ''
);

-- RLS (Row Level Security) — включаем
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_pages ENABLE ROW LEVEL SECURITY;

-- Публичный доступ на чтение (для отображения на сайте)
CREATE POLICY "Public read services" ON services FOR SELECT USING (active = true);
CREATE POLICY "Public read portfolio" ON portfolio FOR SELECT USING (true);
CREATE POLICY "Public read reviews" ON reviews FOR SELECT USING (active = true);
CREATE POLICY "Public read contacts" ON contacts FOR SELECT USING (true);

-- Публичная вставка заявок (форма на сайте)
CREATE POLICY "Public insert leads" ON leads FOR INSERT WITH CHECK (true);

-- Администратор — полный доступ (только авторизованные)
CREATE POLICY "Admin all leads" ON leads FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all services" ON services FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all portfolio" ON portfolio FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all reviews" ON reviews FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all contacts" ON contacts FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all seo" ON seo_pages FOR ALL USING (auth.role() = 'authenticated');

-- Начальные данные контактов
INSERT INTO contacts (key, value) VALUES
  ('phone', '+7 (999) 126-30-70'),
  ('whatsapp', '+79991263070'),
  ('telegram', '+79991263070'),
  ('email', 'info@permasfalt.ru'),
  ('address', 'г. Пермь, Шоссе Космонавтов, 328Л'),
  ('hours', 'Круглосуточно, без выходных')
ON CONFLICT (key) DO NOTHING;

-- Supabase Storage bucket для фото портфолио
-- Выполните отдельно в Storage:
-- Создайте bucket "portfolio" с публичным доступом
