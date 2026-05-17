import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { signOutAction } from "./actions";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-black/5 bg-surface-card">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/dashboard" className="text-lg font-semibold text-ink">
            Podpiski
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden text-ink-muted sm:inline">
              {session?.user?.email}
            </span>
            <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-hover">
              {session?.user?.plan === "pro" ? "Pro" : "Free"}
            </span>
            <Link
              href="/pricing"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Тарифы
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="text-ink-muted hover:text-ink transition-colors"
              >
                Выйти
              </button>
            </form>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
