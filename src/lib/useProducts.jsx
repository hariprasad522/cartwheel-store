import { useContext } from "react";
import { ProductsContext } from "../context/productsContext";

export const useProducts = () => {
  const value = useContext(ProductsContext);

  if (!value) {
    throw new Error("useProducts must be used inside <ProductsProvider>");
  }

  return value;
};