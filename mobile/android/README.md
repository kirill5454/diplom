# Мобильная версия для Android

Приложение **Podpiski** — это серверный веб‑сайт на Next.js. Отдельного нативного репозитория под Android здесь нет: мобильный клиент — это **оболочка вокруг уже задеплоенного URL** (или локальной сети для отладки).

## Варианты публикации в Google Play

### 1. PWA / «Добавить на главный экран» (самый быстрый старт)

После деплоя на HTTPS откройте сайт в Chrome на телефоне → меню → **Добавить на главный экран**. Иконка на рабочем столе, почти как приложение, без магазина.

### 2. Trusted Web Activity (TWA) — полноэкранное веб‑приложение в магазине

Подходит, если хотите листинг в Google Play без переписывания UI на Kotlin.

- Нужен **HTTPS**‑домен с рабочим сайтом.
- В Android Studio создаётся проект **TWA** (шаблон из документации Chrome «Using Trusted Web Activity»), в манифесте указывается `host` вашего домена и Digital Asset Links на сервере.
- Сборка `.aab` и загрузка в Play Console.

Официальные материалы: [Trusted Web Activity](https://developer.chrome.com/docs/android/trusted-web-activity/).

### 3. Capacitor (WebView + нативная оболочка)

Удобно, если нужны пуши, файловая система, плагины.

1. На машине с Node.js: `npm i -g @capacitor/cli`, в отдельной папке (например `mobile/capacitor-shell/`) выполнить `npm init` и `npx cap init` с именем приложения.
2. В `capacitor.config` указать **`server.url`** = URL вашего продакшена (Next.js с серверными действиями **не** работает из `file://`; нужен живой сервер).
3. `npx cap add android` → `npx cap open android` → сборка в Android Studio.

Документация: [Capacitor Android](https://capacitorjs.com/docs/android).

## Ограничения текущего стека

- Авторизация и формы завязаны на **сервер** (NextAuth, Server Actions). Мобильная «оболочка» всегда открывает **ваш URL**, а не локальный HTML без бэкенда.
- Для теста с телефона в той же Wi‑Fi сети можно поднять `npm run dev -- --hostname 0.0.0.0` и открыть `http://<IP_ПК>:3000` (для OAuth/Cookies иногда удобнее туннель вроде ngrok с HTTPS).

## Что положить в этот каталог позже

Сюда имеет смысл перенести **готовый Android Studio проект** (TWA или Capacitor), когда вы его сгенерируете — репозиторий станет монорепо «веб + android».
