import { useEffect, useState } from "react";
import { CartContext } from "./cartContext";
import { CART_KEY, clampQty, loadCart } from "../lib/cart";
import { useProducts } from "../lib/useProducts";

const CartProvider = ({ children }) => {
  const { products } = useProducts();
  const [items, setItems] = useState(loadCart); // runs loadCart once, on first render

  // Save every change.
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // storage blocked (private mode): the cart still works for this visit
    }
  }, [items]);

  const addItem = (id, qty = 1) =>
    setItems((current) => {
      const existing = current.find((i) => i.id === id);
      if (existing) {
        return current.map((i) => (i.id === id ? { ...i, qty: clampQty(i.qty + qty) } : i));
      }
      return [...current, { id, qty: clampQty(qty) }];
    });

  const setQty = (id, qty) =>
    setItems((current) => current.map((i) => (i.id === id ? { ...i, qty: clampQty(qty) } : i)));

  const removeItem = (id) => setItems((current) => current.filter((i) => i.id !== id));

  const clearCart = () => setItems([]);

  // Join each { id, qty } with its product. Skip any id that isn't in the catalogue.
  const lines = items
    .map((i) => ({ product: products.find((p) => p.id === i.id), qty: i.qty }))
    .filter((line) => line.product);

  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, lines, subtotal, count, addItem, setQty, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;