export const COMPARE_KEY = "cartwheel-compare";
export const MAX_COMPARE = 3;
export const MIN_RATING = 3.5;

export const loadCompare = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(COMPARE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    const unique = [...new Set(parsed.filter((id) => Number.isInteger(id)))];
    return unique.slice(0, MAX_COMPARE); // never trust a saved list to respect the cap
  } catch {
    return [];
  }
};

// Highest rating per rupee, among products rated MIN_RATING or more.
// If none are rated that high, consider them all.
// With fewer than 2 products there is nothing to compare, so there is no winner.


export const valueScore = (p) => (p.price > 0 ? p.rating / p.price : 0);

export const pickBestValue = (products) => {
  if (products.length < 2) return null;

  const eligible = products.filter((p) => p.rating >= MIN_RATING);
  const pool = eligible.length > 0 ? eligible : products;

  return pool.reduce((best, p) => (valueScore(p) > valueScore(best) ? p : best));
};