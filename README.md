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

## Быстрый старт

```bash
# Установить зависимости
pnpm install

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

Скопировать `.env.example` в нужные места и заполнить значениями:

| Файл | Переменные |
|------|-----------|
| `apps/api/.env` | `PORT`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_IDS` |
| `apps/web/.env.local` | `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_LANDING_URL`, `NEXT_PUBLIC_SHEETS_WEBAPP_URL` |
| `apps/landing/.env` | `PUBLIC_WEB_URL` |

```bash
cp .env.example apps/api/.env
# Заполнить apps/api/.env реальными токенами Telegram
```

## API эндпоинты (порт 3000)

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/health` | Проверка работоспособности |
| GET | `/debtor?iin=...` | Поиск должника по ИИН (лимит: 10 req/min) |
| POST | `/lead` | Отправка лида в Telegram |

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
