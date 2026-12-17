import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import ProductsProvider from "./context/ProductsProvider.jsx";
import CartProvider from "./context/CartProvider.jsx";
import BudgetProvider from "./context/BudgetProvider.jsx";
import WishlistProvider from "./context/WishlistProvider.jsx";
import CompareProvider from "./context/CompareProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ProductsProvider>
        <BudgetProvider>
          <CartProvider>
            <WishlistProvider>
              <CompareProvider>
                <App />
              </CompareProvider>
            </WishlistProvider>
          </CartProvider>
        </BudgetProvider>
      </ProductsProvider>
    </BrowserRouter>
  </StrictMode>,
);
