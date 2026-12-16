import { formatINR } from "./format";

export const getBudgetStatus = (used, limit) => {
  if (!limit) return "safe";
  const ratio = used / limit;
  if (ratio > 1) return "over";
  if (ratio > 0.8) return "warn";
  return "safe";
};

const TITLES = {
  safe: "✓ Budget check: within limit",
  warn: "⚠ Budget check: above 80% used",
  over: "⚠ Budget check: over budget",
};

// "What happens to my budget if I buy this?"
export const purchaseSummary = (price, used, limit) => {
  const after = used + price;
  const status = getBudgetStatus(after, limit);
  const left = limit - after;

  const short =
    status === "over"
      ? `Over budget by ${formatINR(-left)}`
      : `${status === "warn" ? "Close to your limit" : "Within budget"}. ${formatINR(left)} left.`;

  return { status, after, left, title: TITLES[status], short };
};

export const DEFAULT_LIMIT = 5000;
export const MIN_LIMIT = 100;
export const MAX_LIMIT = 10000000;
export const BUDGET_KEY = "cartwheel-budget";

// "₹ 5,000" or "5000" -> 5000. Anything invalid -> null.
export const parseBudget = (text) => {
  const cleaned = String(text).replace(/[₹,\s]/g, "");
  if (!/^\d+$/.test(cleaned)) return null;
  const n = Number(cleaned);
  return n >= MIN_LIMIT && n <= MAX_LIMIT ? n : null;
};

export const loadBudget = () => {
  try {
    return parseBudget(localStorage.getItem(BUDGET_KEY) ?? "") ?? DEFAULT_LIMIT;
  } catch {
    return DEFAULT_LIMIT;
  }
};

// "₹3,000 left" or "₹1,000 over"
export const leftLabel = (left) =>
  left < 0 ? `${formatINR(-left)} over` : `${formatINR(left)} left`;
