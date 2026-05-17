import { auth } from "@/auth";
import { FREE_SUBSCRIPTION_LIMIT } from "@/lib/constants";
import { db } from "@/lib/db";
import { formatRubFromKopeks, monthlyKopeksEquivalent } from "@/lib/money";
import { subscriptions, users } from "@/lib/schema";
import { asc, count, eq } from "drizzle-orm";
import Link from "next/link";
import {
  createSubscription,
  deleteSubscription,
  updateSubscriptionFromForm,
} from "./actions";

function formatInputDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDisplayDate(d: Date) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) return null;

  const { error } = await searchParams;

  const list = db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.userId, session.user.id))
    .orderBy(asc(subscriptions.nextRenewal))
    .all();

  const userRow = db.select().from(users).where(eq(users.id, session.user.id)).get();
  const plan = userRow?.plan ?? "free";

  const cnt = db
    .select({ n: count() })
    .from(subscriptions)
    .where(eq(subscriptions.userId, session.user.id))
    .get();
  const totalCount = cnt?.n ?? 0;

  const monthlyTotalKopeks = list.reduce(
    (sum, s) => sum + monthlyKopeksEquivalent(s.amountKopeks, s.cycle),
    0,
  );

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const horizon = new Date(startOfToday);
  horizon.setDate(horizon.getDate() + 14);

  const upcoming = list.filter((s) => {
    const t = s.nextRenewal.getTime();
    return t >= startOfToday.getTime() && t <= horizon.getTime();
  });

  const atLimit = plan === "free" && totalCount >= FREE_SUBSCRIPTION_LIMIT;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold text-ink">Дашборд</h1>
      <p className="mt-1 text-sm text-ink-muted">
        Эквивалент в месяц и ближайшие продления.
      </p>

      {error ? (
        <div
          className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
          role="alert"
        >
          {error}
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-black/10 bg-surface-card p-5 shadow-sm">
          <p className="text-sm text-ink-muted">В месяц (оценка)</p>
          <p className="mt-1 text-2xl font-semibold text-ink">
            {formatRubFromKopeks(monthlyTotalKopeks)}
          </p>
        </div>
        <div className="rounded-2xl border border-black/10 bg-surface-card p-5 shadow-sm">
          <p className="text-sm text-ink-muted">Подписок</p>
          <p className="mt-1 text-2xl font-semibold text-ink">
            {totalCount}
            {plan === "free" ? (
              <span className="text-base font-normal text-ink-muted">
                {" "}
                / {FREE_SUBSCRIPTION_LIMIT} бесплатно
              </span>
            ) : null}
          </p>
        </div>
      </div>

      {atLimit ? (
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          Достигнут лимит бесплатного тарифа.{" "}
          <Link href="/pricing" className="font-medium underline">
            Смотреть Pro
          </Link>
        </div>
      ) : null}

      {upcoming.length > 0 ? (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-ink">
            В ближайшие 14 дней
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            {upcoming.map((s) => (
              <li key={s.id} className="flex justify-between gap-4">
                <span className="font-medium text-ink">{s.name}</span>
                <span>{formatDisplayDate(s.nextRenewal)}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-ink">Добавить подписку</h2>
        <form
          action={createSubscription}
          className="mt-4 grid max-w-xl gap-3 rounded-2xl border border-black/10 bg-surface-card p-5 shadow-sm"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              <span className="text-ink-muted">Название</span>
              <input
                name="name"
                required
                placeholder="Netflix"
                className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
              />
            </label>
            <label className="text-sm">
              <span className="text-ink-muted">Сумма, ₽ за период</span>
              <input
                name="amountRub"
                type="number"
                step="0.01"
                min="0.01"
                required
                placeholder="599"
                className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
              />
            </label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              <span className="text-ink-muted">Период</span>
              <select
                name="cycle"
                className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
                defaultValue="monthly"
              >
                <option value="monthly">Ежемесячно</option>
                <option value="yearly">Раз в год</option>
              </select>
            </label>
            <label className="text-sm">
              <span className="text-ink-muted">Следующее списание</span>
              <input
                name="nextRenewal"
                type="date"
                required
                className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
              />
            </label>
          </div>
          <label className="text-sm">
            <span className="text-ink-muted">Заметка (необязательно)</span>
            <input
              name="notes"
              maxLength={500}
              placeholder="Семейный тариф"
              className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
            />
          </label>
          <button
            type="submit"
            disabled={atLimit}
            className="rounded-full bg-brand py-2.5 font-medium text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Сохранить
          </button>
        </form>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold text-ink">Все подписки</h2>
        {list.length === 0 ? (
          <p className="mt-4 text-sm text-ink-muted">
            Пока пусто — добавьте первую строку выше.
          </p>
        ) : (
          <ul className="mt-4 space-y-4">
            {list.map((s) => {
              const monthly = monthlyKopeksEquivalent(s.amountKopeks, s.cycle);
              const rubPerPeriod = s.amountKopeks / 100;
              return (
                <li
                  key={s.id}
                  className="rounded-2xl border border-black/10 bg-surface-card p-4 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-ink">{s.name}</p>
                      <p className="mt-1 text-sm text-ink-muted">
                        {formatRubFromKopeks(s.amountKopeks)} за{" "}
                        {s.cycle === "monthly" ? "месяц" : "год"} → в месяц{" "}
                        {formatRubFromKopeks(monthly)}
                      </p>
                      <p className="mt-1 text-sm text-ink-muted">
                        След. списание: {formatDisplayDate(s.nextRenewal)}
                      </p>
                      {s.notes ? (
                        <p className="mt-2 text-xs text-ink-muted">{s.notes}</p>
                      ) : null}
                    </div>
                    <form action={deleteSubscription.bind(null, s.id)}>
                      <button
                        type="submit"
                        className="text-sm text-red-600 hover:underline"
                      >
                        Удалить
                      </button>
                    </form>
                  </div>

                  <details className="mt-4 border-t border-black/5 pt-4">
                    <summary className="cursor-pointer text-sm font-medium text-brand">
                      Изменить
                    </summary>
                    <form
                      action={updateSubscriptionFromForm}
                      className="mt-4 grid gap-3 sm:grid-cols-2"
                    >
                      <input type="hidden" name="id" value={s.id} />
                      <label className="text-sm sm:col-span-2">
                        <span className="text-ink-muted">Название</span>
                        <input
                          name="name"
                          required
                          defaultValue={s.name}
                          className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
                        />
                      </label>
                      <label className="text-sm">
                        <span className="text-ink-muted">Сумма, ₽</span>
                        <input
                          name="amountRub"
                          type="number"
                          step="0.01"
                          min="0.01"
                          required
                          defaultValue={rubPerPeriod}
                          className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
                        />
                      </label>
                      <label className="text-sm">
                        <span className="text-ink-muted">Период</span>
                        <select
                          name="cycle"
                          defaultValue={s.cycle}
                          className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
                        >
                          <option value="monthly">Ежемесячно</option>
                          <option value="yearly">Раз в год</option>
                        </select>
                      </label>
                      <label className="text-sm sm:col-span-2">
                        <span className="text-ink-muted">Следующее списание</span>
                        <input
                          name="nextRenewal"
                          type="date"
                          required
                          defaultValue={formatInputDate(s.nextRenewal)}
                          className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
                        />
                      </label>
                      <label className="text-sm sm:col-span-2">
                        <span className="text-ink-muted">Заметка</span>
                        <input
                          name="notes"
                          maxLength={500}
                          defaultValue={s.notes ?? ""}
                          className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
                        />
                      </label>
                      <button
                        type="submit"
                        className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover sm:col-span-2"
                      >
                        Обновить
                      </button>
                    </form>
                  </details>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
