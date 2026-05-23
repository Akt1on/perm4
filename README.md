# Пермь Асфальт 59 — Сайт компании

React + TypeScript + Vite + Tailwind CSS + Supabase

## 🚀 Быстрый старт

```bash
# 1. Установка зависимостей
npm install

# 2. Настройка окружения
cp .env.example .env
# Заполните переменные в .env

# 3. Запуск в режиме разработки
npm run dev

# 4. Сборка для продакшена
npm run build
```

## 📦 Деплой на Vercel

### Способ 1 — через GitHub (рекомендуется)
1. Залейте проект на GitHub
2. Зайдите на [vercel.com](https://vercel.com) → New Project → Import
3. Выберите репозиторий
4. В **Environment Variables** добавьте все переменные из `.env.example`
5. Нажмите **Deploy**

### Способ 2 — Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

## ⚙️ Переменные окружения (обязательно в Vercel!)

| Переменная | Где получить |
|---|---|
| `VITE_SUPABASE_URL` | supabase.com → Settings → API |
| `VITE_SUPABASE_ANON_KEY` | supabase.com → Settings → API |
| `VITE_TELEGRAM_BOT_TOKEN` | @BotFather в Telegram |
| `VITE_TELEGRAM_CHAT_ID` | api.telegram.org/bot{TOKEN}/getUpdates |
| `VITE_ANTHROPIC_API_KEY` | console.anthropic.com (необязательно) |

## 🗄️ Supabase — настройка базы данных

1. Создайте проект на [supabase.com](https://supabase.com)
2. Зайдите в **SQL Editor**
3. Выполните содержимое файла `supabase-migration.sql`
4. В **Authentication** → **Users** создайте пользователя-администратора
5. Скопируйте URL и anon key в переменные окружения

## 📱 Telegram уведомления — пошаговая настройка

1. Откройте Telegram → найдите **@BotFather**
2. Напишите `/newbot` → введите название и username бота
3. Скопируйте **токен** → вставьте в `VITE_TELEGRAM_BOT_TOKEN`
4. Напишите своему боту любое сообщение
5. Откройте: `https://api.telegram.org/bot{ВАШ_ТОКЕН}/getUpdates`
6. Найдите `"chat":{"id":XXXXXX}` → это ваш `VITE_TELEGRAM_CHAT_ID`
7. Для групп/каналов Chat ID начинается с `-100`

## 🔐 Доступ в админку

URL: `ваш-домен.ru/admin/login`

Логин — email пользователя в Supabase Authentication.

## 🏗️ Структура проекта

```
src/
├── components/    # Переиспользуемые компоненты
│   ├── SEO.tsx   # SEO + Schema.org (НОВЫЙ)
│   └── ...
├── lib/
│   ├── supabase.ts   # Supabase клиент
│   └── telegram.ts   # Telegram уведомления (НОВЫЙ)
├── pages/
│   ├── admin/    # Панель управления
│   └── ...
└── data/
    └── services.ts   # Данные об услугах
```

## ✅ Что исправлено в v4

- ✅ Telegram уведомления с retry (3 попытки)
- ✅ Параллельная отправка в Telegram + Supabase
- ✅ Админка с авторизацией (auth guard)
- ✅ Real-time заявки через Supabase Realtime
- ✅ SEO компонент + Schema.org для всех страниц
- ✅ Breadcrumb навигация
- ✅ Sitemap.xml обновлён (все страницы)
- ✅ robots.txt (блокировка /admin/)
- ✅ ScrollToTop при переходе между страницами
- ✅ Мобильное меню блокирует scroll body
- ✅ Phone input с inputMode="tel"
- ✅ ARIA-атрибуты для доступности
- ✅ prefers-reduced-motion
- ✅ ExitPopup с sessionStorage (не показывается повторно)
- ✅ Footer с microdata Schema.org
- ✅ Vercel headers: security + caching
