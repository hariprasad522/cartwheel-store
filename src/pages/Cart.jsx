import { useProducts } from "../lib/useProducts";
import Container from "../components/Container";
import CartItem from "../components/cart/CartItem";
import OrderSummary from "../components/cart/OrderSummary";
 import ErrorState from "../components/ErrorState";
 import StateMessage from "../components/StateMessage";
 import { useCart } from "../lib/useCart";
 import { useFocusOnShrink } from "../lib/useFocusOnShrink";

const Cart = () => {

   const { loading, error } = useProducts();
  const { lines, subtotal } = useCart();
  useFocusOnShrink(lines.length);
 

if (error) {
  return (
    <Container className="py-12">
      <ErrorState />
    </Container>
  );
}

 
  
if (!loading && lines.length === 0) {
  return (
    <Container className="py-12">
      <StateMessage
        title="Your cart is empty"
        text="Set a budget and add something you love."
        action={{ label: "Start shopping", to: "/products" }}
      />
    </Container>
  );
}
  return (
    <Container className="pt-7">
      <h1
  id="page-heading"
  tabIndex={-1}
  className="mb-6 font-display text-4xl font-bold tracking-tight outline-none md:text-[44px]"
>
  Your cart
</h1>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <ul className="grid gap-4">
           {loading
      ? Array.from({ length: 3 }, (_, i) => <li key={i} className="h-32 animate-pulse rounded-xl bg-line" />)
      : lines.map(({ product, qty }) => <CartItem key={product.id} product={product} qty={qty} />)}
        </ul>

        <OrderSummary subtotal={subtotal} />
      </div>
    </Container>
  );
};

export default Cart;