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

   const save = (id) => setIds((current) => (current.includes(id) ? current : [id, ...current]));
  const unsave = (id) => setIds((current) => current.filter((x) => x !== id));

  // Decides from the ids at click time, and says what it did.
  const toggle = (id) => {
    if (ids.includes(id)) {
      unsave(id);
      return "removed";
    }
    save(id);
    return "added";
  };

  // Join each id with its product, newest first. Skip ids not in the catalogue.
  const saved = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <WishlistContext.Provider value={{ ids, saved, count: ids.length, has, toggle, save, unsave }}>
      {children}
    </WishlistContext.Provider>
  );
};

export default WishlistProvider;