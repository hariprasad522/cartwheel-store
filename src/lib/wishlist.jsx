import { readJSON } from "./storage";

export const WISHLIST_KEY = "cartwheel-wishlist";

// Read the saved ids. Never trust stored data.
export const loadWishlist = () => {
  const parsed = readJSON(WISHLIST_KEY, []);
  if (!Array.isArray(parsed)) return [];

  return [...new Set(parsed.filter((id) => Number.isInteger(id)))];
};