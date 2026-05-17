/** Приводит сумму за период к эквиваленту в месяц (в копейках). */
export function monthlyKopeksEquivalent(
  amountKopeks: number,
  cycle: "monthly" | "yearly",
): number {
  if (cycle === "monthly") return amountKopeks;
  return Math.round(amountKopeks / 12);
}

export function formatRubFromKopeks(kopeks: number): string {
  const rub = kopeks / 100;
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: rub % 1 === 0 ? 0 : 2,
  }).format(rub);
}
