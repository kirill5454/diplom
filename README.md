# Podpiski

Веб-приложение для учёта подписок и регулярных платежей (Next.js, SQLite, NextAuth).

## Запуск локально

```bash
mkdir -p data
npm install
npx drizzle-kit push --force
echo 'AUTH_SECRET='$(openssl rand -base64 32) > .env.local
npm run dev
```

Откройте http://localhost:3000 — регистрация, затем дашборд.

## Монетизация

- Бесплатный тариф: до 5 подписок (`FREE_SUBSCRIPTION_LIMIT` в `src/lib/constants.ts`).
- Pro: поле `plan = pro` в таблице `users` (пока без платёжного провайдера).
- Дальше: Stripe / ЮKassa, вебхуки, напоминания по email.

## Продакшен

SQLite подходит для VPS/Docker. Для serverless (Vercel) замените хранилище на Postgres или Turso (libSQL).
