export const WISHLIST_KEY = "cartwheel-wishlist";

// Read the saved ids. Never trust stored data.
export const loadWishlist = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(WISHLIST_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((id) => Number.isInteger(id)))];
  } catch {
    return [];
  }
};