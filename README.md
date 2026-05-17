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

Подробнее про запуск на ПК: [docs/DESKTOP_RUN.md](docs/DESKTOP_RUN.md).

## Мобильные платформы (отдельные инструкции)

- [Android — mobile/android/README.md](mobile/android/README.md)
- [iOS — mobile/ios/README.md](mobile/ios/README.md)

Нативных проектов в репозитории пока нет; файлы описывают PWA, TWA и Capacitor поверх уже задеплоенного сайта.

## Что сделано в первой итерации

См. [docs/FIRST_PROMPT_RESULT_RU.md](docs/FIRST_PROMPT_RESULT_RU.md).

## Монетизация

- Бесплатный тариф: до 5 подписок (`FREE_SUBSCRIPTION_LIMIT` в `src/lib/constants.ts`).
- Pro: поле `plan = pro` в таблице `users` (пока без платёжного провайдера).
- Дальше: Stripe / ЮKassa, вебхуки, напоминания по email.

## Продакшен

SQLite подходит для VPS/Docker. Для serverless (Vercel) замените хранилище на Postgres или Turso (libSQL).
