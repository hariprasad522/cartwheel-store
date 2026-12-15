import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import ProductsProvider from './context/ProductsProvider.jsx'
import CartProvider from './context/CartProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ProductsProvider>
      
        <CartProvider>
          <App />
          </CartProvider>

      </ProductsProvider>
    </BrowserRouter>
  </StrictMode>,
)