import { useEffect, useState } from "react";
import { BudgetContext } from "./budgetContext";
import { BUDGET_KEY, loadBudget } from "../lib/budget";

const BudgetProvider = ({ children }) => {
  const [limit, setLimit] = useState(loadBudget);

  useEffect(() => {
    try {
      localStorage.setItem(BUDGET_KEY, String(limit));
    } catch {
      // storage blocked: the budget still works for this visit
    }
  }, [limit]);

  return <BudgetContext.Provider value={{ limit, setLimit }}>{children}</BudgetContext.Provider>;
};

export default BudgetProvider;