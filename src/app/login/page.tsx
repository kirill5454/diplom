"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const email = String(fd.get("email") ?? "");
    const password = String(fd.get("password") ?? "");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setPending(false);
    if (res?.error) {
      setError("Неверный email или пароль.");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4">
      <div className="w-full max-w-md rounded-2xl border border-black/10 bg-surface-card p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-ink">Вход</h1>
        <p className="mt-1 text-sm text-ink-muted">Podpiski — учёт подписок</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="email" className="text-sm font-medium text-ink">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
            />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium text-ink">
              Пароль
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="mt-1 w-full rounded-lg border border-black/10 bg-surface px-3 py-2 text-ink outline-none ring-brand focus:ring-2"
            />
          </div>
          {error ? (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-brand py-2.5 font-medium text-white transition hover:bg-brand-hover disabled:opacity-60"
          >
            {pending ? "Входим…" : "Войти"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-muted">
          Нет аккаунта?{" "}
          <Link href="/register" className="font-medium text-brand hover:underline">
            Регистрация
          </Link>
        </p>
        <p className="mt-4 text-center">
          <Link href="/" className="text-sm text-ink-muted hover:text-ink">
            На главную
          </Link>
        </p>
      </div>
    </div>
  );
}
