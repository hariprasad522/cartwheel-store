import { useState } from "react";
import Badge from "../Badge";
import BudgetRing from "../BudgetRing";
import Button from "../Button";
import Container from "../Container";
import { useBudget } from "../../lib/useBudget";
import { MAX_LIMIT, MIN_LIMIT, leftLabel, parseBudget } from "../../lib/budget";
import { formatINR } from "../../lib/format";

const POPULAR = [999, 2500, 5000, 10000];

const Hero = ({ products }) => {
  const { limit, setLimit, used, left } = useBudget();
  const [text, setText] = useState(String(limit)); // what is typed in the box
  const [note, setNote] = useState(null); // { ok: true/false, text: "..." }

  const apply = (raw) => {
    const amount = parseBudget(raw);

    if (amount === null) {
      setNote({
        ok: false,
        text: `Enter a whole amount between ${formatINR(MIN_LIMIT)} and ${formatINR(MAX_LIMIT)}.`,
      });
      return;
    }

    setLimit(amount);
    setText(String(amount));

    const over = used - amount;
    setNote({
      ok: true,
      text:
        over > 0
          ? `Budget set to ${formatINR(amount)}. Your cart is already ${formatINR(over)} over.`
          : `Budget set to ${formatINR(amount)}.`,
    });
  };

  return (
    <Container className="grid items-center gap-10 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-14">
      {/* left column */}
      <div>
        <Badge>Budget-aware shopping</Badge>

        <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] tracking-tight lg:text-[68px]">
          Shop smarter.
          <br />
          Spend on <span className="rounded-lg bg-marigold px-2.5 text-on-marigold">purpose.</span>
        </h1>

        <p className="mt-4 max-w-md text-lg text-muted">
          Set a budget, compare up to three products and see every rupee before you check out.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            apply(text);
          }}
          className="mt-6 flex w-full max-w-lg items-center gap-2 rounded-xl border border-line bg-panel py-2 pr-2 pl-5 shadow-card focus-within:ring-2 focus-within:ring-ink"
        >
          <span aria-hidden="true" className="text-2xl font-bold">₹</span>
          <label htmlFor="budget-input" className="sr-only">Your budget in rupees</label>
          <input
            id="budget-input"
            inputMode="numeric"
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={note?.ok === false}
            aria-describedby="budget-note"
            className="min-w-0 flex-1 bg-transparent text-xl outline-none"
          />
          <Button type="submit" variant="accent">Set my budget</Button>
        </form>

        <p
          id="budget-note"
          aria-live="polite"
          className={`mt-2 min-h-5 text-sm font-medium ${note?.ok ? "text-safe" : "text-over"}`}
        >
          {note && (note.ok ? "✓ " : "⚠ ")}
          {note?.text}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-muted">
          Popular:
          {POPULAR.map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => apply(String(amount))}
              className="min-h-9 rounded-full border border-line bg-panel px-3 font-medium text-ink hover:border-ink"
            >
              {formatINR(amount)}
            </button>
          ))}
        </div>
      </div>

      {/* right column */}
      <div className="relative grid grid-cols-2 gap-3 rounded-xl border border-line bg-panel p-4 shadow-card">
        {products.length
          ? products.map((p) => (
              <img
                key={p.id}
                src={p.thumbnail}
                alt={p.title}
                className="aspect-square w-full rounded-lg bg-tile object-cover"
              />
            ))
          : Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="aspect-square animate-pulse rounded-lg bg-line" />
            ))}

        <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-xl border border-line bg-panel px-4 py-3 shadow-pop lg:-left-7 lg:bottom-9">
          <BudgetRing used={used} limit={limit} size={64} />
          <div>
            <p className="font-bold">{formatINR(used)} of {formatINR(limit)}</p>
            <p className="text-[13px] text-muted">{leftLabel(left)}</p>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Hero;