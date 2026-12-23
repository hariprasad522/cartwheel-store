import { useBudget } from "./useBudget";
import { useCart } from "./useCart";
import { useToast } from "./useToast";
import { MAX_QTY } from "../lib/cart";
import { purchaseSummary } from "../lib/budget";
import { formatINR } from "../lib/format";

export const useAddToCart = () => {
  const { items, addItem } = useCart();
  const { used, limit } = useBudget();
  const { show } = useToast();

  return (product, qty = 1) => {
    const inCart = items.find((i) => i.id === product.id)?.qty ?? 0;
    const room = MAX_QTY - inCart;

    if (room <= 0) {
      show({
        key: "cart",
        icon: "⚠",
        message: `You already have the maximum of ${MAX_QTY} of this item.`,
        action: { label: "View cart", to: "/cart" },
      });
      return;
    }

    const added = Math.min(qty, room);
    addItem(product.id, added);

    // "What does this purchase do to my budget?" The same rule as the Detail page.
    const { status, left } = purchaseSummary(product.price * added, used, limit);
    const action = { label: "View", to: "/cart" };

    if (status === "over") {
      show({
        key: "cart",
        icon: "⚠",
        message: `Added to cart. This puts you ${formatINR(-left)} over budget.`,
        action,
        duration: 8000,
      });
    } else {
      show({
        key: "cart",
        icon: "✓",
        message: added < qty ? `Added ${added}. The maximum is ${MAX_QTY} per item.` : "Added to cart",
        action,
      });
    }
  };
};