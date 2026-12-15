import BudgetRing from "../BudgetRing";
import { formatINR } from "../../lib/format";
import { purchaseSummary } from "../../lib/budget";
import { useBudget } from "../../lib/useBudget";

const BudgetCheck = ({ price }) => {

  const { used, limit } = useBudget();
const { status, after, left, title } = purchaseSummary(price, used, limit);

  const detail =
    status === "over"
      ? `This is ${formatINR(-left)} more than your ${formatINR(limit)} budget.`
      : `Uses ${formatINR(price)} of your ${formatINR(limit)} budget. ${formatINR(left)} would be left.`;

  return (
    <div
      className={`mt-5 flex items-center gap-4 rounded-xl border border-line p-4 shadow-card ${
        status === "over" ? "bg-over/10" : "bg-marigold-soft"
      }`}
    >
      <BudgetRing used={after} limit={limit} size={56} />
      <div>
        <p className="font-bold">{title}</p>
        <p className="text-sm text-muted">{detail}</p>
      </div>
    </div>
  );
};

export default BudgetCheck;