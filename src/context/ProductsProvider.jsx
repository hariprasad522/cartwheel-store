import { useEffect, useState } from "react";
import { ProductsContext } from "./productsContext";
import { normalizeProduct } from "../lib/products";

const ProductsProvider = ({ children }) => {
  const [state, setState] = useState({ products: [], loading: true, error: null });
  const [attempt, setAttempt] = useState(0); // bump this number to fetch again

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://dummyjson.com/products?limit=0", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) =>
        setState({
          products: data.products.map(normalizeProduct).filter(Boolean),
          loading: false,
          error: null,
        })
      )
      .catch((err) => {
        if (err.name !== "AbortError") {
          setState({ products: [], loading: false, error: err.message });
        }
      });

    return () => controller.abort();
  }, [attempt]);

  const refetch = () => {
    setState({ products: [], loading: true, error: null });
    setAttempt((a) => a + 1);
  };

  return (
    <ProductsContext.Provider value={{ ...state, refetch }}>
      {children}
    </ProductsContext.Provider>
  );
};

export default ProductsProvider;