import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-black/5 bg-surface-card/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <span className="text-lg font-semibold tracking-tight text-ink">
            Podpiski
          </span>
          <nav className="flex items-center gap-3 text-sm">
            <Link
              href="/pricing"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Тарифы
            </Link>
            <Link
              href="/login"
              className="rounded-full px-4 py-2 text-ink-muted transition-colors hover:bg-black/5"
            >
              Войти
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-brand px-4 py-2 font-medium text-white shadow-sm transition hover:bg-brand-hover"
            >
              Начать бесплатно
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <p className="mb-4 inline-flex rounded-full bg-brand-soft/60 px-3 py-1 text-xs font-medium text-brand-hover">
            Для тех, кто устал от «незаметных» списаний
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Все подписки и автоплатежи — на одном экране
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted">
            Netflix, облако, спортзал, VPN, донаты — фиксируйте суммы и даты
            продления. Видите, сколько уходит в месяц, и ничего не забываете
            отключить вовремя.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="rounded-full bg-brand px-6 py-3 font-medium text-white shadow-md transition hover:bg-brand-hover"
            >
              Создать аккаунт
            </Link>
            <Link
              href="/pricing"
              className="rounded-full border border-black/10 bg-surface-card px-6 py-3 font-medium text-ink transition hover:border-black/20"
            >
              Смотреть тарифы
            </Link>
          </div>
        </section>

        <section className="border-y border-black/5 bg-surface-card py-16">
          <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:grid-cols-3 sm:px-6">
            {[
              {
                title: "Сумма в месяц",
                text: "Годовые подписки автоматически делятся на 12 — сразу видно нагрузку на бюджет.",
              },
              {
                title: "Даты продлений",
                text: "Список по дате следующего списания. Скоро — email и push-напоминания (точка роста для Pro).",
              },
              {
                title: "Freemium",
                text: "Бесплатно до пяти позиций. Pro — без лимита и с приоритетом новых функций.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h2 className="text-lg font-semibold text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-semibold text-ink">Почему это можно продавать</h2>
          <ul className="mt-6 space-y-3 text-ink-muted">
            <li>
              — <strong className="text-ink">Реальная боль</strong>: люди теряют
              деньги на забытых триалах и дублях сервисов.
            </li>
            <li>
              — <strong className="text-ink">Подписка на продукт</strong>: лимит в
              бесплатном тарифе уже заложен — остаётся подключить Stripe / ЮKassa.
            </li>
            <li>
              — <strong className="text-ink">Развитие</strong>: банковские выписки,
              семейный доступ, категории, экспорт — естественные платные фичи.
            </li>
          </ul>
        </section>
      </main>

      <footer className="border-t border-black/5 py-8 text-center text-sm text-ink-muted">
        Podpiski — демо SaaS. Код открыт для вашего бренда и домена.
      </footer>
    </div>
  );
}
