"use server";

import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";

export async function registerUser(formData: FormData): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "")
    .toLowerCase()
    .trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Укажите корректный email." };
  }
  if (password.length < 8) {
    return { error: "Пароль не короче 8 символов." };
  }

  const existing = db.select().from(users).where(eq(users.email, email)).get();
  if (existing) {
    return { error: "Этот email уже зарегистрирован." };
  }

  const passwordHash = await bcrypt.hash(password, 12);
  db.insert(users).values({ email, passwordHash, plan: "free" }).run();

  return {};
}
