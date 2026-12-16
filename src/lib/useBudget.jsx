import { useContext } from "react";
import { BudgetContext } from "../context/budgetContext";
import { useCart } from "./useCart";
import { getBudgetStatus } from "../lib/budget";

export const useBudget = () => {
  const settings = useContext(BudgetContext);
  if (!settings) throw new Error("useBudget must be used inside <BudgetProvider>");

  const { subtotal } = useCart();
  const { limit, setLimit } = settings;

  return {
    limit,
    setLimit,
    used: subtotal,
    left: limit - subtotal,
    status: getBudgetStatus(subtotal, limit),
  };
};