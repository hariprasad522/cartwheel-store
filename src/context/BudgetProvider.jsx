import { useStoredState } from "../lib/useStoredState";
import { BudgetContext } from "./budgetContext";
import { BUDGET_KEY, loadBudget } from "../lib/budget";

const BudgetProvider = ({ children }) => {
  const [limit, setLimit] = useStoredState(BUDGET_KEY, loadBudget);



  return <BudgetContext.Provider value={{ limit, setLimit }}>{children}</BudgetContext.Provider>;
};

export default BudgetProvider;