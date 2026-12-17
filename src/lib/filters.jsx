import { CATEGORIES } from "./categories";
import { MIN_RATING, valueScore } from "./compare";

export const PAGE_SIZE = 12;
export const SLIDER_MAX = 20000;
export const DEFAULT_SORT = "value";

export const SORTS = [
  { value: "value", label: "Best value" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

// URL -> a clean, VALIDATED filters object. Never trust the address bar.
export const parseFilters = (params) => {
  const q = (params.get("q") ?? "").trim().slice(0, 80);

  const categories = [
    ...new Set(
      (params.get("category") ?? "")
        .split(",")
        .filter((slug) => CATEGORIES.some((c) => c.slug === slug))
    ),
  ];

  const maxRaw = Number(params.get("max"));
  const max = Number.isInteger(maxRaw) && maxRaw > 0 ? maxRaw : null;

  const sortRaw = params.get("sort");
  const sort = SORTS.some((s) => s.value === sortRaw) ? sortRaw : DEFAULT_SORT;

  const showRaw = Number(params.get("show"));
  const show = Number.isInteger(showRaw) && showRaw > PAGE_SIZE ? Math.min(showRaw, 1000) : PAGE_SIZE;

  return { q, categories, max, fits: params.get("fits") === "1", sort, show };
};

// filters object -> URL. Defaults are left out, so URLs stay short.
export const toSearchParams = ({ q, categories, max, fits, sort, show }) => {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (categories.length) params.set("category", categories.join(","));
  if (max) params.set("max", String(max));
  if (fits) params.set("fits", "1");
  if (sort !== DEFAULT_SORT) params.set("sort", sort);
  if (show > PAGE_SIZE) params.set("show", String(show));
  return params;
};

const sorters = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  value: (a, b) => {
    const goodA = a.rating >= MIN_RATING;
    const goodB = b.rating >= MIN_RATING;
    if (goodA !== goodB) return goodA ? -1 : 1; // well-rated products first
    return valueScore(b) - valueScore(a);
  },
};

export const applyFilters = (products, filters, left) => {
  const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);

  const matches = products.filter((p) => {
    const haystack = `${p.title} ${p.brand} ${p.category}`.toLowerCase();
    if (!words.every((w) => haystack.includes(w))) return false;
    if (filters.categories.length > 0 && !filters.categories.includes(p.category)) return false;
    if (filters.max && p.price > filters.max) return false;
    if (filters.fits && p.price > left) return false;
    return true;
  });

  return [...matches].sort(sorters[filters.sort]);
};

// How many filters are switched on (categories count as one group).
export const countActive = (f) =>
  [f.q, f.categories.length, f.max, f.fits].filter(Boolean).length;