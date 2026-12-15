export const CART_KEY = "cartwheel-cart";
export const MAX_QTY = 10;

// keep a quantity between 1 and MAX_QTY, whole numbers only
export const clampQty = (n) => Math.min(MAX_QTY, Math.max(1, Math.floor(n)));

// Read the saved cart. Never trust stored data: it can be missing, corrupted or edited by hand.
export const loadCart = () => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((i) => Number.isInteger(i?.id) && Number.isFinite(i?.qty))
      .map((i) => ({ id: i.id, qty: clampQty(i.qty) }));
  } catch {
    return [];
  }
};