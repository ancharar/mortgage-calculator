export function formatCurrency(value: number): string {
  return value.toLocaleString("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 2 });
}
