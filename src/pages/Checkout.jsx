import { useEffect, useState } from "react";
import { useProducts } from "../lib/useProducts";
import { useCart } from "../lib/useCart";
import { useBudget } from "../lib/useBudget";
import Button from "../components/Button";
import Container from "../components/Container";
import ErrorState from "../components/ErrorState";
import StateMessage from "../components/StateMessage";
import BudgetStatusBox from "../components/cart/BudgetStatusBox";
import { formatINR } from "../lib/format";

const makeOrderNumber = () => `CW-${Math.floor(100000 + Math.random() * 900000)}`;

const Checkout = () => {
  const { loading, error } = useProducts();
  const { lines, subtotal, clearCart } = useCart();
  const { limit } = useBudget();
  const [order, setOrder] = useState(null); // a snapshot, taken BEFORE the cart is cleared

  // Move keyboard / screen-reader focus to the confirmation heading.
  useEffect(() => {
    if (order) document.getElementById("page-heading")?.focus();
  }, [order]);

  if (error) {
    return (
      <Container className="py-12">
        <ErrorState />
      </Container>
    );
  }

  if (order) {
    return (
      <Container className="py-12">
        <StateMessage
          before={<p aria-hidden="true" className="mb-3 text-5xl text-safe">✓</p>}
          title="Order placed"
          text={`Order ${order.number} · ${formatINR(order.total)}. This is a demo store, so nothing will be shipped.`}
          action={{ label: "Continue shopping", to: "/products" }}
        />
      </Container>
    );
  }

  if (!loading && lines.length === 0) {
    return (
      <Container className="py-12">
        <StateMessage
          title="Nothing to check out"
          text="Your cart is empty. Add something you love first."
          action={{ label: "Start shopping", to: "/products" }}
        />
      </Container>
    );
  }

  const place = () => {
    setOrder({ number: makeOrderNumber(), total: subtotal });
    clearCart();
  };

  return (
    <Container className="pt-7">
      <h1
        id="page-heading"
        tabIndex={-1}
        className="font-display text-4xl font-bold tracking-tight outline-none md:text-[44px]"
      >
        Checkout
      </h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <ul className="grid gap-3 self-start">
          {loading
            ? Array.from({ length: 2 }, (_, i) => (
                <li key={i} className="h-24 animate-pulse rounded-xl bg-line" />
              ))
            : lines.map(({ product, qty }) => (
                <li
                  key={product.id}
                  className="flex items-center gap-4 rounded-xl border border-line bg-panel p-3 shadow-card"
                >
                  <img
                    src={product.thumbnail}
                    alt=""
                    className="size-16 shrink-0 rounded-lg bg-tile object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 font-semibold">{product.title}</p>
                    <p className="text-sm text-muted">
                      {qty} × {formatINR(product.price)}
                    </p>
                  </div>
                  <p className="font-bold tabular-nums">{formatINR(product.price * qty)}</p>
                </li>
              ))}
        </ul>

        <aside
          aria-label="Order total"
          className="self-start rounded-xl border border-line bg-panel p-6 shadow-card"
        >
          <h2 className="font-display text-2xl font-bold">Total</h2>
          <p className="my-4 flex items-center justify-between">
            <span>Subtotal</span>
            <b className="text-lg tabular-nums">{formatINR(subtotal)}</b>
          </p>

          <BudgetStatusBox subtotal={subtotal} limit={limit} />

          <p className="mt-4 text-sm text-muted">
            Demo store: no payment is taken and nothing is shipped.
          </p>

          <Button variant="accent" className="mt-4 w-full" disabled={loading} onClick={place}>
            Place order · {formatINR(subtotal)}
          </Button>
        </aside>
      </div>
    </Container>
  );
};

export default Checkout;