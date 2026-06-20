const currencyFormatter = new Intl.NumberFormat("zh-TW", {
  style: "currency",
  currency: "TWD",
  maximumFractionDigits: 0
});

const numberFormatter = new Intl.NumberFormat("zh-TW", {
  maximumFractionDigits: 2
});

const dateFormatter = new Intl.DateTimeFormat("zh-TW", {
  year: "numeric",
  month: "long"
});

export function formatCurrency(value) {
  if (!Number.isFinite(value)) return "—";
  return currencyFormatter.format(Math.round(value));
}

export function formatNumber(value, digits = 2) {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("zh-TW", {
    maximumFractionDigits: digits
  }).format(value);
}

export function formatPercent(ratio, digits = 1) {
  if (!Number.isFinite(ratio)) return "—";
  return `${formatNumber(ratio * 100, digits)}%`;
}

export function formatHours(hours) {
  if (!Number.isFinite(hours)) return "—";
  return `${formatNumber(hours, hours >= 100 ? 0 : 1)} 小時`;
}

export function formatMonths(months) {
  if (!Number.isFinite(months)) return "目前算不出來";
  if (months === 0) return "已經達成";
  if (months < 1) return "不到 1 個月";

  const wholeMonths = Math.ceil(months);
  const years = Math.floor(wholeMonths / 12);
  const remainder = wholeMonths % 12;
  if (years === 0) return `${wholeMonths} 個月`;
  if (remainder === 0) return `${years} 年`;
  return `${years} 年 ${remainder} 個月`;
}

export function formatDate(date) {
  return date instanceof Date && !Number.isNaN(date.valueOf())
    ? dateFormatter.format(date)
    : "—";
}

export function formatPlainNumber(value) {
  return Number.isFinite(value) ? numberFormatter.format(value) : "—";
}
