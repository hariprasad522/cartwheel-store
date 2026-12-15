import { useProducts } from "../../lib/useProducts";
import Button from "../Button";
import BudgetStatusBox from "./BudgetStatusBox";
import { formatINR } from "../../lib/format";
import { useRef } from "react";
import { useModal } from "../../lib/useModal";
import { useCart } from "../../lib/useCart";
import { useBudget } from "../../lib/useBudget";

const CartDrawer = ({ onClose }) => {
  const { loading } = useProducts();
  const { lines, subtotal, count } = useCart();
  const { limit } = useBudget();
  const isEmpty = !loading && lines.length === 0;

  const panelRef = useRef(null);
  useModal(panelRef, onClose);

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-ink/50"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        ref={panelRef}
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-md animate-[slide-in_0.25s_ease-out] flex-col bg-panel p-6 shadow-pop motion-reduce:animate-none"
      >
        <div className="flex items-center justify-between">
          <h2
            id="cart-drawer-title"
            className="font-display text-[28px] font-bold"
          >
            Your cart{!loading && ` (${count})`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="grid size-11 place-items-center rounded-lg border border-ink text-xl"
          >
            ×
          </button>
        </div>

        {loading && (
          <div className="mt-5 flex-1 space-y-3" aria-hidden="true">
            <div className="h-24 animate-pulse rounded-xl bg-line" />
            <div className="h-24 animate-pulse rounded-xl bg-line" />
          </div>
        )}

        {isEmpty && (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <h3 className="font-display text-2xl font-bold">
              Your cart is empty
            </h3>
            <p className="mt-2 max-w-xs text-muted">
              Your {formatINR(limit)} budget is untouched. Add something you
              love.
            </p>
            <Button to="/products" onClick={onClose} className="mt-5">
              Start shopping
            </Button>
          </div>
        )}

        {!loading && !isEmpty && (
          <>
            <ul className="mt-5 flex-1 space-y-3 overflow-y-auto">
              {lines.map(({ product, qty }) => (
                <li
                  key={product.id}
                  className="flex items-center gap-3 rounded-xl border border-line bg-panel p-3"
                >
                  <img
                    src={product.thumbnail}
                    alt=""
                    className="size-18 shrink-0 rounded-lg bg-tile object-cover"
                  />
                  <div className="min-w-0">
                    <p className="line-clamp-2 font-semibold">
                      {product.title}
                    </p>
                    <p className="text-[13px] text-muted">
                      {formatINR(product.price)} · Qty {qty}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-4 flex justify-between">
              <span>Subtotal</span>
              <b className="tabular-nums">{formatINR(subtotal)}</b>
            </p>

            <div className="my-3">
              <BudgetStatusBox subtotal={subtotal} limit={limit} size={44} />
            </div>

            <Button to="/cart" onClick={onClose} className="w-full">
              Review cart
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
