# mediator-monorepo

Монорепо из трёх воркспейсов: Astro (лендинг/SEO), Next.js (динамика/формы), Express API (парсер AISOP + Telegram лиды).

## Структура

```
mediator_monorepo/
├── apps/
│   ├── api/        Express — AISOP парсер, Telegram лиды (порт 3000)
│   ├── web/        Next.js — интерактивные компоненты, /api proxy (порт 3001)
│   └── landing/    Astro — SEO лендинг, статика (порт 4321)
├── packages/
│   └── shared/     Общие типы и i18n (ru/kz)
├── .env.example
└── pnpm-workspace.yaml
```

## Требования

- Node.js >= 18
- pnpm >= 9 (`npm install -g pnpm`)
- Python 3.x (для `aisoip_parser.py` в apps/api)
- Playwright браузеры: после `pnpm install` выполнить:
  ```bash
  pnpm --filter @mediator/api exec playwright install chromium
  ```

## Быстрый старт

```bash
# Установить зависимости
pnpm install

# Установить браузеры для Playwright
pnpm --filter @mediator/api exec playwright install chromium

# Создать .env файлы для каждого приложения
cp .env.example apps/api/.env
cp .env.example apps/web/.env.local
cp .env.example apps/landing/.env
# Заполнить реальными значениями

# Запустить все три сервиса одновременно
pnpm dev

# Или по отдельности
pnpm api      # только API (порт 3000)
pnpm web      # только Next.js (порт 3001)
pnpm landing  # только Astro (порт 4321)

# Сборка продакшена
pnpm build
```

## Переменные окружения

| Файл | Переменная | Описание |
|------|-----------|----------|
| `apps/api/.env` | `PORT` | Порт API (по умолчанию 3000) |
| `apps/api/.env` | `TELEGRAM_BOT_TOKEN` | Токен Telegram-бота для лидов |
| `apps/api/.env` | `TELEGRAM_CHAT_IDS` | ID чатов через запятую |
| `apps/web/.env.local` | `API_URL` | URL Express API (серверная переменная, без NEXT_PUBLIC_) |
| `apps/web/.env.local` | `NEXT_PUBLIC_LANDING_URL` | URL Astro лендинга |
| `apps/web/.env.local` | `NEXT_PUBLIC_SHEETS_WEBAPP_URL` | Google Sheets webhook URL (устаревший, лиды теперь через `/api/lead`) |
| `apps/landing/.env` | `PUBLIC_WEB_URL` | URL Next.js приложения — **обязательно**, сборка упадёт без него |

## API эндпоинты (порт 3000)

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/health` | Проверка работоспособности |
| GET | `/debtor?iin=...` | Поиск должника по ИИН (лимит: 10 req/min, ИИН должен быть 12 цифр) |
| POST | `/lead` | Отправка лида в Telegram (лимит: 5 req/min) |

## Архитектура

- Astro лендинг — витрина/SEO, все CTA-кнопки ведут на Next.js
- Next.js — интерактивные модалки (форма заявки, проверка должника), проксирует `/api/*` до Express
- Express API — парсит AISOP через Playwright, отправляет лиды в Telegram
- `@mediator/shared` — общие TypeScript типы и функция `t(key, lang)` для ru/kz локализации

## Проверка работоспособности

```bash
# API
curl http://localhost:3000/health
# => { "status": "ok" }

# Через Next.js proxy
curl "http://localhost:3001/api/debtor?iin=test"

# Astro HTML с секциями
curl -s http://localhost:4321 | grep -c "<section"
```
