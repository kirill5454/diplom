"use server";

import { auth, signOut } from "@/auth";
import { FREE_SUBSCRIPTION_LIMIT } from "@/lib/constants";
import { db } from "@/lib/db";
import { subscriptions, users } from "@/lib/schema";
import { count, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const subscriptionInput = z.object({
  name: z.string().min(1).max(120),
  amountRub: z.coerce.number().positive().max(10_000_000),
  cycle: z.enum(["monthly", "yearly"]),
  nextRenewal: z.string().min(1),
  notes: z.string().max(500).optional(),
});

function dashboardError(message: string): never {
  redirect(`/dashboard?error=${encodeURIComponent(message)}`);
}

function parseDateLocal(s: string): Date | null {
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return null;
  return d;
}

export async function createSubscription(formData: FormData): Promise<void> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const parsed = subscriptionInput.safeParse({
    name: formData.get("name"),
    amountRub: formData.get("amountRub"),
    cycle: formData.get("cycle"),
    nextRenewal: formData.get("nextRenewal"),
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) {
    dashboardError("Проверьте поля формы.");
  }

  const { name, amountRub, cycle, notes } = parsed.data;
  const next = parseDateLocal(parsed.data.nextRenewal);
  if (!next) dashboardError("Некорректная дата.");

  const amountKopeks = Math.round(amountRub * 100);

  const userRows = db.select().from(users).where(eq(users.id, session.user.id)).get();
  if (!userRows) dashboardError("Пользователь не найден.");

  if (userRows.plan === "free") {
    const cnt = db
      .select({ n: count() })
      .from(subscriptions)
      .where(eq(subscriptions.userId, session.user.id))
      .get();
    const n = cnt?.n ?? 0;
    if (n >= FREE_SUBSCRIPTION_LIMIT) {
      dashboardError(
        `На бесплатном тарифе не больше ${FREE_SUBSCRIPTION_LIMIT} подписок. Оформите Pro или удалите лишнее.`,
      );
    }
  }

  db.insert(subscriptions)
    .values({
      userId: session.user.id,
      name: name.trim(),
      amountKopeks,
      cycle,
      nextRenewal: next,
      notes: notes?.trim() || null,
    })
    .run();

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function deleteSubscription(id: string): Promise<void> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  if (!id) dashboardError("Нет id.");

  const row = db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.id, id))
    .get();

  if (!row || row.userId !== session.user.id) {
    dashboardError("Подписка не найдена.");
  }

  db.delete(subscriptions).where(eq(subscriptions.id, id)).run();
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function updateSubscriptionFromForm(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  if (!id) dashboardError("Нет id.");
  await updateSubscription(id, formData);
}

async function updateSubscription(id: string, formData: FormData): Promise<void> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const row = db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.id, id))
    .get();

  if (!row || row.userId !== session.user.id) {
    dashboardError("Подписка не найдена.");
  }

  const parsed = subscriptionInput.safeParse({
    name: formData.get("name"),
    amountRub: formData.get("amountRub"),
    cycle: formData.get("cycle"),
    nextRenewal: formData.get("nextRenewal"),
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) dashboardError("Проверьте поля формы.");

  const { name, amountRub, cycle, notes } = parsed.data;
  const next = parseDateLocal(parsed.data.nextRenewal);
  if (!next) dashboardError("Некорректная дата.");

  const amountKopeks = Math.round(amountRub * 100);

  db.update(subscriptions)
    .set({
      name: name.trim(),
      amountKopeks,
      cycle,
      nextRenewal: next,
      notes: notes?.trim() || null,
    })
    .where(eq(subscriptions.id, id))
    .run();

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
