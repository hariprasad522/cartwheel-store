import { useEffect, useState } from "react";
import { WishlistContext } from "./wishlistContext";
import { WISHLIST_KEY, loadWishlist } from "../lib/wishlist";
import { useProducts } from "../lib/useProducts";

const WishlistProvider = ({ children }) => {
  const { products } = useProducts();
  const [ids, setIds] = useState(loadWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
    } catch {
      // storage blocked: the wishlist still works for this visit
    }
  }, [ids]);

  const has = (id) => ids.includes(id);

  // One function for both directions: save if absent, remove if present.
  const toggle = (id) =>
    setIds((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [id, ...current]
    );

  // Join each id with its product, newest first. Skip ids not in the catalogue.
  const saved = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <WishlistContext.Provider value={{ ids, saved, count: ids.length, has, toggle }}>
      {children}
    </WishlistContext.Provider>
  );
};

export default WishlistProvider;