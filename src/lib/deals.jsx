import { MIN_RATING } from "./compare";

// Put a product id here to always feature that product.
// Leave it as null to let the rule choose.
const PINNED_ID = null;

export const pickDeal = (products, today = new Date()) => {
  const inStock = products.filter((p) => p.inStock);
  if (inStock.length === 0) return null;
TODO
  if (PINNED_ID !== null) {
    const pinned = inStock.find((p) => p.id === PINNED_ID);
    if (pinned) return pinned;
  }

  const decent = inStock.filter((p) => p.rating >= MIN_RATING && p.discount > 0);
  const pool = decent.length > 0 ? decent : inStock;

  const top = [...pool].sort((a, b) => b.discount - a.discount).slice(0, 5);
  const dayNumber = Math.floor(today.getTime() / 86400000);
  return top[dayNumber % top.length];
};