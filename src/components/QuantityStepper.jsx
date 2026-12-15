import { MAX_QTY } from "../lib/cart";

const QuantityStepper = ({ value = 1, name = "", onChange, min = 1, max = MAX_QTY }) => {
  const suffix = name ? ` of ${name}` : "";

  return (
    <div className="flex items-center rounded-lg border border-line bg-panel">
      <button
        type="button"
        aria-label={`Decrease quantity${suffix}`}
        onClick={() => onChange?.(value - 1)}
        disabled={value <= min}
        className="size-11 text-xl disabled:opacity-40"
      >
        −
      </button>
      <output className="w-8 text-center font-bold">{value}</output>
      <button
        type="button"
        aria-label={`Increase quantity${suffix}`}
        onClick={() => onChange?.(value + 1)}
        disabled={value >= max}
        className="size-11 text-xl disabled:opacity-40"
      >
        +
      </button>
    </div>
  );
};

export default QuantityStepper;