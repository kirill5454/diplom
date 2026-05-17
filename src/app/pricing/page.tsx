import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-surface px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-sm text-ink-muted hover:text-ink transition-colors"
        >
          ← На главную
        </Link>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight text-ink">
          Тарифы
        </h1>
        <p className="mt-3 text-ink-muted">
          Цены ориентировочные — подключение оплаты (Stripe / ЮKassa) вы добавите
          под свой юрлицо и налоги.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-black/10 bg-surface-card p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-ink">Бесплатно</h2>
            <p className="mt-2 text-3xl font-semibold text-ink">0 ₽</p>
            <ul className="mt-6 space-y-2 text-sm text-ink-muted">
              <li>✓ До 5 подписок</li>
              <li>✓ Сумма в месяц</li>
              <li>✓ Даты продлений</li>
            </ul>
            <Link
              href="/register"
              className="mt-8 inline-block rounded-full border border-black/15 px-5 py-2.5 text-sm font-medium transition hover:bg-black/5"
            >
              Зарегистрироваться
            </Link>
          </div>

          <div className="rounded-2xl border-2 border-brand bg-surface-accent/40 p-6 shadow-md">
            <h2 className="text-lg font-semibold text-ink">Pro</h2>
            <p className="mt-2 text-3xl font-semibold text-ink">
              от 299 ₽{" "}
              <span className="text-base font-normal text-ink-muted">/ мес</span>
            </p>
            <ul className="mt-6 space-y-2 text-sm text-ink-muted">
              <li>✓ Безлимит подписок</li>
              <li>✓ Приоритет новых функций</li>
              <li>○ Напоминания (в разработке)</li>
              <li>○ Экспорт CSV (в разработке)</li>
            </ul>
            <p className="mt-6 text-xs text-ink-muted">
              Сейчас Pro можно выдать вручную в БД (поле <code>plan</code> у
              пользователя) для тестов. Позже — оплата и вебхуки.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
