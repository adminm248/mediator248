# mediator-monorepo

Монорепо из двух воркспейсов: Next.js (лендинг + интерактивные компоненты), Express API (парсер AISOP + Telegram лиды).

## Структура

```
mediator_monorepo/
├── apps/
│   ├── api/        Express — AISOP парсер, Telegram лиды (порт 3000)
│   └── web/        Next.js — лендинг + интерактивные компоненты (порт 3001)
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

# Создать .env файлы
cp .env.example apps/api/.env
cp .env.example apps/web/.env.local
# Заполнить реальными значениями

# Запустить оба сервиса одновременно
pnpm dev

# Или по отдельности
pnpm api      # только API (порт 3000)
pnpm web      # только Next.js (порт 3001)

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

## Роуты Next.js (порт 3001)

| Путь | Описание |
|------|----------|
| `/` | RU лендинг |
| `/kz` | KZ лендинг (казахский язык) |
| `/offer` | Публичная оферта |
| `/privacy` | Политика конфиденциальности |
| `/terms` | Пользовательское соглашение |
| `?action=modal` | Открыть форму заявки |
| `?action=debtor` | Открыть форму проверки долгов |
| `?action=consult` | Открыть форму консультации |

## API эндпоинты (порт 3000)

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/health` | Проверка работоспособности |
| GET | `/debtor?iin=...` | Поиск должника по ИИН (лимит: 10 req/min, ИИН должен быть 12 цифр) |
| POST | `/lead` | Отправка лида в Telegram (лимит: 5 req/min) |

## Архитектура

- Next.js — лендинг (SEO, ru/kz), модальные окна (форма заявки, проверка должника), проксирует `/api/*` до Express
- Express API — парсит AISOP через Playwright, отправляет лиды в Telegram
- `@mediator/shared` — общие TypeScript типы и функция `t(key, lang)` для ru/kz локализации

## Проверка работоспособности

```bash
# API
curl http://localhost:3000/health
# => { "status": "ok" }

# Next.js через proxy
curl "http://localhost:3001/api/debtor?iin=test"
```
