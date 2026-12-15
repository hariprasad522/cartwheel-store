import { useCart } from "./useCart";
import { getBudgetStatus } from "../lib/budget";
import { BUDGET } from "../data/mock";

export const useBudget = () => {
  const { subtotal } = useCart();
  const limit = BUDGET.limit; // L3 will make this real, settable state

  return {
    limit,
    used: subtotal, // what the cart costs IS what you've used
    left: limit - subtotal,
    status: getBudgetStatus(subtotal, limit),
  };
};