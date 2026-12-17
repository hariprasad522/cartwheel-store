import { useEffect, useState } from "react";
import { CompareContext } from "./compareContext";
import { COMPARE_KEY, MAX_COMPARE, loadCompare } from "../lib/compare";
import { useProducts } from "../lib/useProducts";

const CompareProvider = ({ children }) => {
  const { products } = useProducts();
  const [ids, setIds] = useState(loadCompare);

  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(ids));
    } catch {
      // storage blocked: compare still works for this visit
    }
  }, [ids]);

  const has = (id) => ids.includes(id);

  // Returns what happened, so the caller can tell the user.
  const toggle = (id) => {
    if (ids.includes(id)) {
      setIds((current) => current.filter((x) => x !== id));
      return "removed";
    }
    if (ids.length >= MAX_COMPARE) return "full";

    setIds((current) => [...current, id]);
    return "added";
  };

  const remove = (id) => setIds((current) => current.filter((x) => x !== id));

  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <CompareContext.Provider
      value={{ ids, items, count: ids.length, isFull: ids.length >= MAX_COMPARE, has, toggle, remove }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export default CompareProvider;