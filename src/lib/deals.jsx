import { MIN_RATING } from "./compare";

export const pickDeal = (products) => {
  const inStock = products.filter((p) => p.inStock);
  const decent = inStock.filter((p) => p.rating >= MIN_RATING);
  const pool = decent.length > 0 ? decent : inStock;
  if (pool.length === 0) return null;

  return pool.reduce((best, p) => (p.discount > best.discount ? p : best));
};